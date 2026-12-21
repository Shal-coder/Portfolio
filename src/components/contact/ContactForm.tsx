'use client';

import { useRef, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { profile } from '@/data/profile';
import { contactSchema } from '@/lib/contact-schema';
import { getButtonClasses } from '@/components/ui/ButtonLink';

type FieldName = 'name' | 'email' | 'subject' | 'message';
type FieldErrors = Partial<Record<FieldName, string>>;

interface SubmitState {
  status: 'idle' | 'submitting' | 'success' | 'error';
  message?: string;
}

const initialValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // Spam honeypot
};

export function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [announcement, setAnnouncement] = useState('');

  const fieldRefs = useRef<
    Partial<Record<FieldName, HTMLInputElement | HTMLTextAreaElement | null>>
  >({});

  const validateField = (field: FieldName, value: string): string | undefined => {
    const partial = contactSchema.shape[field].safeParse(value);
    return partial.success ? undefined : partial.error.issues[0]?.message;
  };

  const handleChange = (field: FieldName, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    // Clear existing error once resolved while typing (non-intrusive UX)
    if (errors[field]) {
      const nextError = validateField(field, value);
      if (!nextError) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[field];
          return copy;
        });
      }
    }
    if (submitState.status === 'error') {
      setSubmitState({ status: 'idle' });
    }
  };

  const handleBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const value = values[field];
    if (!value && !touched[field]) {
      return;
    }
    const err = validateField(field, value);
    setErrors((prev) => {
      if (err) {
        setAnnouncement(`${field}: ${err}`);
        return { ...prev, [field]: err };
      }
      const copy = { ...prev };
      delete copy[field];
      return copy;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as FieldName | undefined;
        if (key && key in contactSchema.shape && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      setTouched({ name: true, email: true, subject: true, message: true });

      const firstInvalid = (['name', 'email', 'subject', 'message'] as FieldName[]).find((key) =>
        Boolean(nextErrors[key]),
      );
      if (firstInvalid) {
        fieldRefs.current[firstInvalid]?.focus();
        setAnnouncement(`Please fix the highlighted fields: ${nextErrors[firstInvalid]}`);
      }
      return;
    }

    setSubmitState({ status: 'submitting' });
    setErrors({});

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
          const firstInvalid = (['name', 'email', 'subject', 'message'] as FieldName[]).find(
            (key) => Boolean(data.fieldErrors?.[key]),
          );
          if (firstInvalid) fieldRefs.current[firstInvalid]?.focus();
        }
        setSubmitState({
          status: 'error',
          message:
            data.message ||
            'Something went wrong while sending your message. Please try again or email directly.',
        });
        return;
      }

      setValues(initialValues);
      setTouched({});
      setSubmitState({
        status: 'success',
        message: data.message || 'Thanks for reaching out! Your message has been sent.',
      });
    } catch {
      setSubmitState({
        status: 'error',
        message: 'Network error. Please check your connection or email directly.',
      });
    }
  };

  const inputBase =
    'mt-1.5 block w-full min-h-[48px] rounded-md border bg-bg px-3.5 py-2.5 text-base text-fg placeholder:text-fg-subtle/80 transition-colors';

  const inputState = (field: FieldName) =>
    errors[field]
      ? 'border-danger focus:border-danger'
      : 'border-border-strong/70 hover:border-border-strong focus:border-accent';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-heading"
      className="rounded-lg border border-border bg-surface p-6 shadow-subtle sm:p-8"
    >
      <h2 id="contact-form-heading" className="text-xl font-semibold tracking-tight text-fg">
        Send a message
      </h2>
      <p className="mt-1.5 text-sm text-fg-muted">
        All fields marked with <span aria-hidden="true">*</span>
        <span className="visually-hidden">an asterisk</span> are required.
      </p>

      {/* Polite live region for field-level blur announcements */}
      <div aria-live="polite" className="visually-hidden">
        {announcement}
      </div>

      {/* Spam honeypot: hidden visually and from assistive tech */}
      <div aria-hidden="true" className="visually-hidden">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => setValues((prev) => ({ ...prev, website: e.target.value }))}
        />
      </div>

      <div className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-sm font-medium text-fg">
              Full name <span aria-hidden="true">*</span>
            </label>
            <input
              ref={(el) => {
                fieldRefs.current.name = el;
              }}
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              enterKeyHint="next"
              value={values.name}
              onChange={(e) => handleChange('name', e.target.value)}
              onBlur={() => handleBlur('name')}
              aria-invalid={errors.name ? 'true' : 'false'}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              placeholder="Alex Rivera"
              className={`${inputBase} ${inputState('name')}`}
            />
            {errors.name ? (
              <p
                id="contact-name-error"
                className="mt-1.5 flex items-center gap-1.5 text-sm text-danger"
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{errors.name}</span>
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-fg">
              Email address <span aria-hidden="true">*</span>
            </label>
            <input
              ref={(el) => {
                fieldRefs.current.email = el;
              }}
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              value={values.email}
              onChange={(e) => handleChange('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              placeholder="you@example.com"
              className={`${inputBase} ${inputState('email')}`}
            />
            {errors.email ? (
              <p
                id="contact-email-error"
                className="mt-1.5 flex items-center gap-1.5 text-sm text-danger"
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-sm font-medium text-fg">
            Subject <span aria-hidden="true">*</span>
          </label>
          <input
            ref={(el) => {
              fieldRefs.current.subject = el;
            }}
            id="contact-subject"
            name="subject"
            type="text"
            required
            enterKeyHint="next"
            value={values.subject}
            onChange={(e) => handleChange('subject', e.target.value)}
            onBlur={() => handleBlur('subject')}
            aria-invalid={errors.subject ? 'true' : 'false'}
            aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
            placeholder="Internship inquiry, project collaboration, etc."
            className={`${inputBase} ${inputState('subject')}`}
          />
          {errors.subject ? (
            <p
              id="contact-subject-error"
              className="mt-1.5 flex items-center gap-1.5 text-sm text-danger"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errors.subject}</span>
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-sm font-medium text-fg">
            Message <span aria-hidden="true">*</span>
          </label>
          <p id="contact-message-hint" className="mt-0.5 text-xs text-fg-subtle">
            Minimum 10 characters.
          </p>
          <textarea
            ref={(el) => {
              fieldRefs.current.message = el;
            }}
            id="contact-message"
            name="message"
            required
            rows={5}
            value={values.message}
            onChange={(e) => handleChange('message', e.target.value)}
            onBlur={() => handleBlur('message')}
            aria-invalid={errors.message ? 'true' : 'false'}
            aria-describedby={
              errors.message ? 'contact-message-hint contact-message-error' : 'contact-message-hint'
            }
            placeholder="Tell me a bit about what you're working on or how I can help..."
            className={`${inputBase} min-h-[140px] resize-y ${inputState('message')}`}
          />
          {errors.message ? (
            <p
              id="contact-message-error"
              className="mt-1.5 flex items-center gap-1.5 text-sm text-danger"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errors.message}</span>
            </p>
          ) : null}
        </div>

        {submitState.status === 'success' ? (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-md border border-success/30 bg-success-soft p-4 text-sm text-success"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>{submitState.message}</p>
          </div>
        ) : null}

        {submitState.status === 'error' ? (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-md border border-danger/30 bg-danger-soft p-4 text-sm text-danger"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>
              {submitState.message}{' '}
              <a
                href={`mailto:${profile.email}`}
                className="font-semibold underline underline-offset-2"
              >
                {profile.email}
              </a>
            </p>
          </div>
        ) : null}

        <div className="pt-1">
          <button
            type="submit"
            disabled={submitState.status === 'submitting'}
            className={getButtonClasses('primary', 'lg', 'w-full sm:w-auto')}
          >
            {submitState.status === 'submitting' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Sending…</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send message</span>
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}

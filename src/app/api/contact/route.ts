import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { profile } from '@/data/profile';
import { contactSchema } from '@/lib/contact-schema';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === 'string' && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        message: 'Please fix the highlighted fields and try again.',
        fieldErrors,
      },
      { status: 400 },
    );
  }

  const { name, email, subject, message, website } = parsed.data;

  // Spam honeypot triggered: return neutral 200 without sending email
  if (website && website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: 'Thanks for reaching out! Your message has been received.',
    });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || profile.email;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';

  if (!apiKey || apiKey === 're_xxxxxxxxxxxxxxxxxxxxxxxxx') {
    return NextResponse.json(
      {
        ok: false,
        message:
          'The contact form email service is not configured yet (missing RESEND_API_KEY). Please email directly at',
      },
      { status: 503 },
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      html: `
        <div style="font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; color: #111827;">
          <h2 style="margin: 0 0 12px;">New portfolio inquiry</h2>
          <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p style="margin: 4px 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
          <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json(
        {
          ok: false,
          message: 'Unable to send email right now. Please try again later or email directly at',
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      message: 'Thanks for reaching out! Your message has been sent successfully.',
    });
  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json(
      {
        ok: false,
        message: 'Unexpected server error. Please try again later or email directly at',
      },
      { status: 500 },
    );
  }
}

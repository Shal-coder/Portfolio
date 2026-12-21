import { z } from 'zod';

/**
 * Shared validation schema for both the ContactForm client component and the
 * `/api/contact` route handler.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(100, 'Name must be 100 characters or fewer.'),
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email address.')
    .email('Please enter a valid email address.')
    .max(150, 'Email must be 150 characters or fewer.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Please enter a short subject (at least 3 characters).')
    .max(150, 'Subject must be 150 characters or fewer.'),
  message: z
    .string()
    .trim()
    .min(10, 'Please write a message of at least 10 characters.')
    .max(4000, 'Message must be 4,000 characters or fewer.'),
  /** Spam honeypot field — must stay empty for real submissions. */
  website: z.string().max(200).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

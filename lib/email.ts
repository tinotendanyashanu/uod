import { Resend } from 'resend';
import type { ReactElement } from 'react';
import type { QuoteRequest } from '@prisma/client';
import QuoteRequestEmail from '@/emails/QuoteRequestEmail';
import ContactRequestEmail from '@/emails/ContactRequestEmail';
import ProjectUpdateEmail from '@/emails/ProjectUpdateEmail';
import DocumentSharedEmail from '@/emails/DocumentSharedEmail';
import type { ContactRequestInput } from '@/lib/validation';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL ?? 'Urban Oasis <hello@urbanoasis.studio>';
const NOTIFY_EMAIL = process.env.STUDIO_NOTIFICATIONS_EMAIL ?? 'studio@urbanoasis.studio';

async function sendInternalEmail(subject: string, react: ReactElement) {
  if (!resend) {
    console.warn('Resend disabled. Skipping email send for subject:', subject);
    return;
  }

  await resend.emails.send({
    from: FROM_EMAIL,
    to: [NOTIFY_EMAIL],
    subject,
    react,
  });
}

export async function sendQuoteNotification(quote: QuoteRequest) {
  await sendInternalEmail(`New quote from ${quote.name}`, QuoteRequestEmail({ quote }));
}

export async function sendContactNotification(contact: ContactRequestInput) {
  await sendInternalEmail(`New contact from ${contact.name}`, ContactRequestEmail({ contact }));
}

export async function sendProjectUpdateNotification(recipient: string, projectName: string, title: string, body: string) {
  if (!resend) {
    console.warn('Resend disabled. Skipping project update email for', projectName);
    return;
  }

  await resend.emails.send({
    from: FROM_EMAIL,
    to: [recipient],
    subject: `${projectName}: ${title}`,
    react: ProjectUpdateEmail({ projectName, title, body }),
  });
}

export async function sendDocumentNotification(
  recipient: string,
  projectName: string,
  title: string,
  url: string,
  description?: string | null
) {
  if (!resend) {
    console.warn('Resend disabled. Skipping document email for', projectName);
    return;
  }

  await resend.emails.send({
    from: FROM_EMAIL,
    to: [recipient],
    subject: `${projectName}: ${title}`,
    react: DocumentSharedEmail({ projectName, title, url, description }),
  });
}

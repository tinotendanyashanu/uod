import type { ContactRequestInput } from '@/lib/validation';

export default function ContactRequestEmail({ contact }: { contact: ContactRequestInput }) {
  return (
    <div>
      <h1>New contact from {contact.name}</h1>
      <p>Email: {contact.email}</p>
      <p>Message:</p>
      <p>{contact.message}</p>
    </div>
  );
}

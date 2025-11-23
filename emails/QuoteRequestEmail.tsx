import type { QuoteRequest } from '@prisma/client';

type QuoteRequestEmailProps = {
  quote: QuoteRequest;
};

export default function QuoteRequestEmail({ quote }: QuoteRequestEmailProps) {
  return (
    <div>
      <h1>New quote request</h1>
      <p>Name: {quote.name}</p>
      <p>Email: {quote.email}</p>
      <p>Services: {quote.services}</p>
      {quote.budgetBand && <p>Budget: {quote.budgetBand}</p>}
      {quote.message && <p>Notes: {quote.message}</p>}
    </div>
  );
}

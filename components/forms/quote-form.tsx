'use client';

import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { quoteRequestSchema, type QuoteRequestInput } from '@/lib/validation';

const SERVICE_OPTIONS = ['Kitchen', 'Bathroom', 'Bedroom', 'Full home'];

export function QuoteForm() {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const form = useForm<QuoteRequestInput>({
    resolver: zodResolver(quoteRequestSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      services: [],
      budgetBand: '',
      timeline: '',
      message: '',
    },
  });

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = form;

  const onSubmit = handleSubmit(async (values) => {
    setStatus('idle');
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        throw new Error('Request failed');
      }

      setStatus('success');
      reset();
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4" aria-describedby="quote-status">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm text-ink-300">
          Name
          <Input {...register('name')} placeholder="Client or household name" />
          {errors.name && <span className="text-xs text-red-400">{errors.name.message}</span>}
        </label>
        <label className="space-y-2 text-sm text-ink-300">
          Email
          <Input {...register('email')} type="email" placeholder="name@example.com" />
          {errors.email && <span className="text-xs text-red-400">{errors.email.message}</span>}
        </label>
      </div>

      <label className="space-y-2 text-sm text-ink-300">
        Phone (optional)
        <Input {...register('phone')} type="tel" placeholder="WhatsApp or mobile" />
      </label>

      <div className="space-y-2 text-sm text-ink-300">
        <p>Services</p>
        <Controller
          control={control}
          name="services"
          render={({ field }) => (
            <select
              multiple
              value={field.value}
              onChange={(event) => {
                const selected = Array.from(event.target.selectedOptions).map((opt) => opt.value);
                field.onChange(selected);
              }}
              aria-label="Requested services"
              className="w-full rounded-2xl border border-ink-800 bg-ink-900/40 px-4 py-3 text-ink-100"
            >
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          )}
        />
        <span className="text-xs text-ink-500">Hold Ctrl/Cmd to select multiple.</span>
        {errors.services && <span className="text-xs text-red-400">{errors.services.message}</span>}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm text-ink-300">
          Budget band (USD)
          <Input {...register('budgetBand')} placeholder="$30k - $45k" />
        </label>
        <label className="space-y-2 text-sm text-ink-300">
          Ideal timeline
          <Input {...register('timeline')} placeholder="July 2025" />
        </label>
      </div>

      <label className="space-y-2 text-sm text-ink-300">
        Project notes
        <Textarea {...register('message')} rows={4} placeholder="Scope, inspiration, constraints" />
        {errors.message && <span className="text-xs text-red-400">{errors.message.message}</span>}
      </label>

      <Button type="submit" disabled={isSubmitting} className="w-full rounded-full">
        {isSubmitting ? 'Sending…' : 'Submit request'}
      </Button>

      <p id="quote-status" aria-live="polite" className="text-sm">
        {status === 'success' && <span className="text-emerald-300">Thanks! We will reply within 48 hours.</span>}
        {status === 'error' && <span className="text-red-400">Something went wrong. Please retry.</span>}
      </p>
    </form>
  );
}

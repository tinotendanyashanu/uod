'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { contactRequestSchema, type ContactRequestInput } from '@/lib/validation';

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sent' | 'error'>('idle');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactRequestInput>({
    resolver: zodResolver(contactRequestSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setStatus('idle');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        throw new Error('Failed');
      }

      setStatus('sent');
      reset();
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="space-y-2 text-sm text-ink-300">
        Name
        <Input {...register('name')} placeholder="Your full name" />
        {errors.name && <span className="text-xs text-red-400">{errors.name.message}</span>}
      </label>
      <label className="space-y-2 text-sm text-ink-300">
        Email
        <Input {...register('email')} type="email" placeholder="name@example.com" />
        {errors.email && <span className="text-xs text-red-400">{errors.email.message}</span>}
      </label>
      <label className="space-y-2 text-sm text-ink-300">
        Message
        <Textarea {...register('message')} rows={4} placeholder="How can we help?" />
        {errors.message && <span className="text-xs text-red-400">{errors.message.message}</span>}
      </label>
      <Button type="submit" disabled={isSubmitting} className="rounded-full px-8">
        {isSubmitting ? 'Sending…' : 'Send'}
      </Button>
      {status === 'sent' && <p className="text-sm text-emerald-300">Thanks, we will reply soon.</p>}
      {status === 'error' && <p className="text-sm text-red-400">Could not send. Try later.</p>}
    </form>
  );
}

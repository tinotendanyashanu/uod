import { z } from 'zod';

export const quoteRequestSchema = z.object({
  name: z.string().min(2, 'Tell us your name').max(80),
  email: z.string().email('Need a valid email'),
  phone: z.string().max(40).optional().or(z.literal('')),
  services: z.array(z.string()).min(1, 'Pick at least one service'),
  budgetBand: z.string().max(60).optional().or(z.literal('')),
  timeline: z.string().max(60).optional().or(z.literal('')),
  message: z.string().min(10, 'Share a short brief').max(2000).optional().or(z.literal('')),
});

export const contactRequestSchema = z.object({
  name: z.string().min(2, 'Name helps us personalize the reply').max(80),
  email: z.string().email('Need a valid email'),
  message: z.string().min(10, 'Give us at least a sentence').max(1500),
});

const projectStatusEnum = z.enum(['PLANNING', 'IN_PROGRESS', 'COMPLETED']);

export const projectCreateSchema = z.object({
  clientId: z.string().min(1, 'Client ID is required'),
  title: z.string().min(3).max(160),
  status: projectStatusEnum.optional(),
  budget: z.number().positive().optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
});

export const projectUpdateSchema = projectCreateSchema.partial();

export const documentCreateSchema = z.object({
  projectId: z.string().min(1, 'Project is required'),
  title: z.string().min(2).max(160),
  url: z.string().url('Provide a valid document URL'),
  description: z.string().max(500).optional(),
  type: z.string().max(40).optional(),
  size: z.number().int().positive().optional(),
  uploadedBy: z.string().max(80).optional(),
});

export const documentUpdateSchema = documentCreateSchema.partial();

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;
export type ContactRequestInput = z.infer<typeof contactRequestSchema>;
export type ProjectCreateInput = z.infer<typeof projectCreateSchema>;
export type ProjectUpdateInput = z.infer<typeof projectUpdateSchema>;
export type DocumentCreateInput = z.infer<typeof documentCreateSchema>;
export type DocumentUpdateInput = z.infer<typeof documentUpdateSchema>;

import { z } from 'zod';

export const AdCategorySchema = z.enum(['Real Estate', 'Job', 'Vehicle', 'Service', 'Matrimonial', 'Other']);
export type AdCategory = z.infer<typeof AdCategorySchema>;

export const ClassifiedAdSchema = z.object({
  id: z.string().optional(),
  timestamp: z.string().optional(),
  category: AdCategorySchema,
  title: z.string(),
  description: z.string(),
  contact_phone: z.string(),
  contact_email: z.string(),
  price: z.string(),
  location: z.string(),
  raw_text: z.string(),
  metadata: z.record(z.string()).optional().default({}),
});

export interface ClassifiedAd extends z.infer<typeof ClassifiedAdSchema> {
  id: string;
  timestamp: string;
}

export interface ExtractionResponse {
  data: Partial<ClassifiedAd>;
  error?: string;
}

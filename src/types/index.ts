import { z } from "zod";

export const ClassifiedAdSchema = z.object({
  id: z.string().optional(),
  timestamp: z.string().optional(),
  category: z.string(),
  title: z.string(),
  description: z.string(),
  contact_phone: z.string(),
  contact_email: z.string(),
  price: z.string(),
  location: z.string(),
  raw_text: z.string(),
  metadata: z.record(z.string(), z.string()),
});

export const AdsListSchema = z.object({
  ads: z.array(ClassifiedAdSchema),
});

export type ClassifiedAd = z.infer<typeof ClassifiedAdSchema>;
export type AdsList = z.infer<typeof AdsListSchema>;

export interface ExtractionResponse {
  data: ClassifiedAd[];
  error?: string;
}

export type AdCategory = 'Real Estate' | 'Job' | 'Vehicle' | 'Service' | 'Matrimonial' | 'Other';

export interface ClassifiedAd {
  id: string;             // UUID for local tracking
  timestamp: string;      // ISO Date
  category: AdCategory;
  title: string;          // The bold header text
  description: string;    // The full body text
  contact_phone: string;  // Extracted phone numbers (comma separated)
  contact_email: string;  // Extracted emails
  price: string;          // Price, Salary, Rent (normalized string)
  location: string;       // City, Area, District
  raw_text: string;       // Full OCR dump for search
  metadata: Record<string, string>; // Flexible JSON for specifics
}

export interface ExtractionResponse {
  data: Partial<ClassifiedAd>;
  error?: string;
}

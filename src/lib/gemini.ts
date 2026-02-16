import { GoogleGenAI } from '@google/genai';

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn('GEMINI_API_KEY is not defined in environment variables');
}

export const genAI = new GoogleGenAI({
  apiKey: apiKey || '',
});

export const GEMINI_MODEL = 'gemini-1.5-flash';

/**
 * System prompt to guide Gemini in extracting classified ad data.
 */
export const EXTRACTION_PROMPT = `
Extract data from this newspaper classified ad image. 
Return ONLY a valid JSON object matching the following structure. 
Do not include any markdown formatting or extra text.

{
  "category": "Real Estate | Job | Vehicle | Service | Matrimonial | Other",
  "title": "Short headline of the ad",
  "description": "The complete text of the ad",
  "contact_phone": "Extracted phone numbers",
  "contact_email": "Extracted email addresses",
  "price": "Extracted price, salary, or rent details",
  "location": "City, area or district mentioned",
  "raw_text": "Complete OCR dump of the image text",
  "metadata": {
    "key": "value"
  }
}

Guidelines:
1. If a field is not found, use an empty string.
2. For 'category', choose the most appropriate one from the list.
3. 'raw_text' should contain everything you can read in the image.
4. 'metadata' can include specific details like "bedrooms", "model_year", "experience_required" if relevant.
`;

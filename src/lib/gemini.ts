import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn("GEMINI_API_KEY is not defined in environment variables");
}

export const genAI = new GoogleGenAI({
  apiKey: apiKey || "",
});

export const GEMINI_MODEL = "gemini-2.5-flash";

/**
 * Enhanced prompt for extracting multiple classified ads from a single image.
 */
export const EXTRACTION_PROMPT = `
You are an expert data extractor specialized in newspaper classifieds. 
Analyze the provided image and identify ALL individual classified advertisements present.

CRITICAL REQUIREMENT: LANGUAGE
- All extracted data MUST be translated into English.
- If the original ad is in a regional language, translate the content (title, description, category, etc.) into English accurately.

For each advertisement found, extract the details into a structured JSON array.

Return ONLY a valid JSON object with a key "ads" containing an array of objects. 
Do not include any markdown formatting, preamble, or explanation.

Expected JSON Structure:
{
  "ads": [
    {
      "category": "A descriptive category (e.g., Real Estate, Jobs, Vehicles, Services, etc.)",
      "title": "Short, descriptive headline",
      "description": "The complete, verbatim text of the advertisement",
      "contact_phone": "Comma-separated phone numbers",
      "contact_email": "Comma-separated email addresses",
      "price": "Price, salary, or rent details (with currency)",
      "location": "City, area, or district",
      "raw_text": "Complete OCR dump of this specific ad's text",
      "metadata": {
        "key": "value"
      }
    }
  ]
}

Extraction Guidelines:
1. **Separation**: Carefully distinguish between different ads based on borders, spacing, or bold headers.
2. **Category**: Identify a suitable, descriptive category for each ad based on its content.
3. **Completeness**: Ensure 'description' captures the full body text.
4. **Metadata**: Capture specific attributes like 'bedrooms', 'area', 'experience', 'model_year' in the metadata object. All values must be strings.
5. **Null Handling**: Use an empty string for any fields that are not present.
6. **Language**: Translate EVERYTHING to English if it is in another language.
`;

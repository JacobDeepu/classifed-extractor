import { NextRequest, NextResponse } from 'next/server';
import { genAI, GEMINI_MODEL, EXTRACTION_PROMPT } from '@/lib/gemini';
import { ClassifiedAdSchema } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const { image } = await req.json();

    if (!image) {
      return NextResponse.json({ error: 'No image data provided' }, { status: 400 });
    }

    // Remove data:image/jpeg;base64, prefix if present
    const base64Data = image.includes(',') ? image.split(',')[1] : image;

    const result = await genAI.models.generateContent({
      model: GEMINI_MODEL,
      contents: [
        {
          role: 'user',
          parts: [
            { text: EXTRACTION_PROMPT },
            {
              inlineData: {
                data: base64Data,
                mimeType: 'image/jpeg',
              },
            },
          ],
        },
      ],
      config: {
        responseMimeType: 'application/json',
      },
    });

    const responseText = result.response.text();
    const rawData = JSON.parse(responseText);

    // Validate with Zod
    const validatedData = ClassifiedAdSchema.partial().parse(rawData);

    return NextResponse.json({ data: validatedData });
  } catch (error) {
    console.error('Extraction error:', error);
    const message = error instanceof Error ? error.message : 'Failed to extract data';
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}

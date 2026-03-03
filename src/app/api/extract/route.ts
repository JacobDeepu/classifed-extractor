import { NextRequest, NextResponse } from "next/server";
import { genAI, GEMINI_MODEL, EXTRACTION_PROMPT } from "@/lib/gemini";
import { AdsListSchema } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const { image } = await req.json();

    if (!image) {
      return NextResponse.json(
        { error: "No image data provided" },
        { status: 400 },
      );
    }

    const base64Data = image.includes(",") ? image.split(",")[1] : image;

    const result = await genAI.models.generateContent({
      model: GEMINI_MODEL,
      contents: [
        {
          inlineData: {
            data: base64Data,
            mimeType: "image/jpeg",
          },
        },
        { text: EXTRACTION_PROMPT },
      ],
      config: {
        responseMimeType: "application/json",
      },
    });

    const responseText = result.text;

    if (!responseText) {
      throw new Error("No text generated from AI");
    }

    const rawData = JSON.parse(responseText);

    // Validate the list of ads
    const validatedData = AdsListSchema.parse(rawData);

    return NextResponse.json({ data: validatedData.ads });
  } catch (error) {
    console.error("Extraction error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to extract data";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

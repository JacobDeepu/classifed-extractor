import { NextRequest, NextResponse } from 'next/server';
import { sheets, GOOGLE_SHEET_ID } from '@/lib/sheets';
import { ClassifiedAd } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const data: ClassifiedAd = await req.json();

    if (!GOOGLE_SHEET_ID) {
      throw new Error('GOOGLE_SHEET_ID is not configured');
    }

    // Prepare row data based on the schema
    const row = [
      data.timestamp,
      data.category,
      data.title,
      data.price,
      data.location,
      data.contact_phone,
      data.contact_email,
      data.description,
      data.id,
      JSON.stringify(data.metadata),
    ];

    await sheets.spreadsheets.values.append({
      spreadsheetId: GOOGLE_SHEET_ID,
      range: 'Sheet1!A:J', // Adjust sheet name if necessary
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [row],
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Save error:', error);
    const message = error instanceof Error ? error.message : 'Failed to save to Google Sheets';
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}

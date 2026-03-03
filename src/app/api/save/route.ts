import { NextRequest, NextResponse } from 'next/server';
import { sheets, GOOGLE_SHEET_ID, ensureSheetFormatted } from '@/lib/sheets';
import { ClassifiedAd } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const data: ClassifiedAd = await req.json();

    if (!GOOGLE_SHEET_ID) {
      throw new Error('GOOGLE_SHEET_ID is not configured');
    }

    // Ensure headers and formatting exist
    await ensureSheetFormatted(GOOGLE_SHEET_ID);

    // Format timestamp to a human-readable local string (e.g., "Feb 20, 2026, 6:00 PM")
    const formattedTimestamp = data.timestamp 
      ? new Date(data.timestamp).toLocaleString('en-IN', { 
          dateStyle: 'medium', 
          timeStyle: 'short' 
        })
      : new Date().toLocaleString('en-IN', { 
          dateStyle: 'medium', 
          timeStyle: 'short' 
        });

    // Format metadata into a human-readable string (e.g., "Key1: Value1 | Key2: Value2")
    const formattedMetadata = data.metadata 
      ? Object.entries(data.metadata)
          .map(([key, value]) => `${key}: ${value}`)
          .join(' | ')
      : 'None';

    // Prepare row data based on the schema, ensuring all fields are present
    const row = [
      formattedTimestamp,
      data.category || 'Unknown',
      data.title || 'Untitled',
      data.price || 'N/A',
      data.location || 'Unknown',
      data.contact_phone || 'N/A',
      data.contact_email || 'N/A',
      data.description || '',
      data.id || '',
      formattedMetadata,
    ];

    console.log('Appending row to Google Sheets:', row);

    await sheets.spreadsheets.values.append({
      spreadsheetId: GOOGLE_SHEET_ID,
      range: 'Sheet1!A:J',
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

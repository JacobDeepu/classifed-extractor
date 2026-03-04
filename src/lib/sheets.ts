import { google } from 'googleapis';

const SHEET_ID = process.env.GOOGLE_SHEET_ID;
const CLIENT_EMAIL = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
// Handle escaped newlines in the private key from env
const PRIVATE_KEY = process.env.GOOGLE_SERVICE_ACCOUNT_KEY?.replace(/\\n/g, '\n');

if (!SHEET_ID || !CLIENT_EMAIL || !PRIVATE_KEY) {
  console.warn('Google Sheets credentials are not fully defined in environment variables');
}

export const auth = new google.auth.GoogleAuth({
  credentials: {
    client_email: CLIENT_EMAIL,
    private_key: PRIVATE_KEY,
  },
  scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

export const sheets = google.sheets({ version: 'v4', auth });

export const GOOGLE_SHEET_ID = SHEET_ID;

export const HEADERS = [
  'Timestamp',
  'Category',
  'Title',
  'Price',
  'Location',
  'Phone',
  'Email',
  'Description',
  'Ad ID',
  'Metadata'
];

export async function ensureSheetFormatted(spreadsheetId: string) {
  try {
    // 1. Check if sheet is empty by trying to get the first row
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: 'Sheet1!A1:J1',
    });

    const hasHeaders = response.data.values && response.data.values[0] && response.data.values[0][0] === HEADERS[0];

    if (!hasHeaders) {
      // 2. Add headers
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: 'Sheet1!A1:J1',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: [HEADERS],
        },
      });

      // 3. Apply formatting (Colors, Borders, Column Widths)
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId,
        requestBody: {
          requests: [
            // Format Header Row
            {
              repeatCell: {
                range: { startRowIndex: 0, endRowIndex: 1, startColumnIndex: 0, endColumnIndex: 10 },
                cell: {
                  userEnteredFormat: {
                    backgroundColor: { red: 0.31, green: 0.27, blue: 0.90 }, // Indigo
                    textFormat: { foregroundColor: { red: 1, green: 1, blue: 1 }, bold: true, fontSize: 10 },
                    horizontalAlignment: 'CENTER',
                  }
                },
                fields: 'userEnteredFormat(backgroundColor,textFormat,horizontalAlignment)'
              }
            },
            // Freeze Header
            {
              updateSheetProperties: {
                properties: { gridProperties: { frozenRowCount: 1 } },
                fields: 'gridProperties.frozenRowCount'
              }
            },
            // Set Column Widths
            {
              updateDimensionProperties: {
                range: { dimension: 'COLUMNS', startIndex: 0, endIndex: 1 },
                properties: { pixelSize: 160 }, fields: 'pixelSize'
              }
            },
            {
              updateDimensionProperties: {
                range: { dimension: 'COLUMNS', startIndex: 2, endIndex: 3 },
                properties: { pixelSize: 200 }, fields: 'pixelSize'
              }
            },
            {
              updateDimensionProperties: {
                range: { dimension: 'COLUMNS', startIndex: 7, endIndex: 8 },
                properties: { pixelSize: 400 }, fields: 'pixelSize'
              }
            },
            // Add Borders to everything (up to 1000 rows for now)
            {
              updateBorders: {
                range: { startRowIndex: 0, endRowIndex: 1000, startColumnIndex: 0, endColumnIndex: 10 },
                top: { style: 'SOLID', width: 1, color: { red: 0.8, green: 0.8, blue: 0.8 } },
                bottom: { style: 'SOLID', width: 1, color: { red: 0.8, green: 0.8, blue: 0.8 } },
                left: { style: 'SOLID', width: 1, color: { red: 0.8, green: 0.8, blue: 0.8 } },
                right: { style: 'SOLID', width: 1, color: { red: 0.8, green: 0.8, blue: 0.8 } },
                innerHorizontal: { style: 'SOLID', width: 1, color: { red: 0.8, green: 0.8, blue: 0.8 } },
                innerVertical: { style: 'SOLID', width: 1, color: { red: 0.8, green: 0.8, blue: 0.8 } },
              }
            }
          ]
        }
      });
    }
  } catch (error) {
    console.error('Formatting error:', error);
  }
}

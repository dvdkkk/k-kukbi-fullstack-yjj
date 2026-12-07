const SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/1qGjGea8cKHfza8-TKSY7KCivIjKYZiRngCgSWeMZ2OA/export?format=csv&gid=0';

/**
 * RFC-4180 compliant CSV parser that properly handles quoted multi-line cells
 * and escaped double-quotes.
 */
export function parseCsv(csvText: string): string[][] {
  const cleanText = csvText.replace(/^\uFEFF/, '');
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = '';
  let inQuotes = false;

  for (let i = 0; i < cleanText.length; i++) {
    const char = cleanText[i];
    const nextChar = cleanText[i + 1];

    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        currentCell += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else if (char === '\r' && nextChar === '\n') {
        currentCell += '\n';
        i++;
      } else {
        currentCell += char;
      }
    } else {
      if (char === '"') {
        inQuotes = true;
      } else if (char === ',') {
        currentRow.push(currentCell);
        currentCell = '';
      } else if (char === '\r' && nextChar === '\n') {
        currentRow.push(currentCell);
        rows.push(currentRow);
        currentRow = [];
        currentCell = '';
        i++;
      } else if (char === '\n' || char === '\r') {
        currentRow.push(currentCell);
        rows.push(currentRow);
        currentRow = [];
        currentCell = '';
      } else {
        currentCell += char;
      }
    }
  }

  if (currentCell.length > 0 || currentRow.length > 0) {
    currentRow.push(currentCell);
    rows.push(currentRow);
  }

  return rows;
}

/**
 * Fetches cell D8 (row 8, column 4 -> 0-based [7][3]) from '시트1' (gid=0)
 * of the configured Google Spreadsheet, bypassing caches on every request.
 */
export async function fetchScheduleFromSheet(signal?: AbortSignal): Promise<string | null> {
  const cacheBustedUrl = `${SHEET_CSV_URL}&_t=${Date.now()}`;
  const response = await fetch(cacheBustedUrl, {
    method: 'GET',
    cache: 'no-store',
    signal,
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch spreadsheet CSV: ${response.status}`);
  }

  const csvText = await response.text();
  const rows = parseCsv(csvText);

  // D8 -> row index 7, column index 3
  const d8Value = rows[7]?.[3]?.trim();
  return d8Value ? d8Value : null;
}

/**
 * Google Sheets live schedule fetcher for '시트1' cells (e.g. D8, D9).
 */

const DEFAULT_GOOGLE_SHEET_URL =
  'https://docs.google.com/spreadsheets/d/1qGjGea8cKHfza8-TKSY7KCivIjKYZiRngCgSWeMZ2OA/export?format=csv&gid=0';

export const GOOGLE_SHEET_CONFIG = {
  sheetUrl:
    (import.meta.env.VITE_GOOGLE_SHEET_URL as string | undefined) || DEFAULT_GOOGLE_SHEET_URL,
  sheetName: '시트1',
  localCsvPath: '/assets/aistudio/___________-___________5fefe8b4',
};

/**
 * Converts an A1-style cell reference (e.g. "D8", "D9") to 0-based row and column indices.
 */
function parseCellRef(cellRef: string): { rowIndex: number; colIndex: number } {
  const match = cellRef.trim().toUpperCase().match(/^([A-Z]+)([0-9]+)$/);
  if (!match) {
    throw new Error(`Invalid cell reference: ${cellRef}`);
  }
  const [, colLetters, rowDigits] = match;
  let colIndex = 0;
  for (let i = 0; i < colLetters.length; i++) {
    colIndex = colIndex * 26 + (colLetters.charCodeAt(i) - 64);
  }
  colIndex -= 1;
  const rowIndex = parseInt(rowDigits, 10) - 1;
  return { rowIndex, colIndex };
}

/**
 * Parses an RFC-4180 compliant CSV string into a 2D array of strings,
 * accurately handling commas, escaped quotes, and embedded newlines inside quoted cells.
 */
export function parseCsv(csvText: string): string[][] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = '';
  let inQuotes = false;

  const normalized = csvText.replace(/^\uFEFF/, '');

  for (let i = 0; i < normalized.length; i++) {
    const char = normalized[i];
    const nextChar = normalized[i + 1];

    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        currentCell += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else if (char === '\r' && nextChar === '\n') {
        currentCell += '\n';
        i++;
      } else if (char === '\r') {
        currentCell += '\n';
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

function buildGoogleSheetEndpoints(
  rawUrl: string,
  sheetName: string,
  cellRef: string
): {
  singleCellUrl?: string;
  fullSheetUrl?: string;
} {
  let trimmed = rawUrl.trim();
  if (!trimmed) return {};
  if (!/^https?:\/\//i.test(trimmed)) {
    trimmed = `https://${trimmed}`;
  }

  const cacheBuster = Date.now();

  // Published-to-web URL: /spreadsheets/d/e/2PACX-.../pub...
  const publishedMatch = trimmed.match(/\/spreadsheets\/d\/e\/([a-zA-Z0-9-_]+)/);
  if (publishedMatch) {
    const pubId = publishedMatch[1];
    const gidMatch = trimmed.match(/[?&#]gid=([0-9]+)/);
    const gidParam = gidMatch ? `gid=${gidMatch[1]}&single=true&` : '';
    return {
      fullSheetUrl: `https://docs.google.com/spreadsheets/d/e/${pubId}/pub?${gidParam}output=csv&_t=${cacheBuster}`,
    };
  }

  // Standard Google Sheet URL: /spreadsheets/d/{SPREADSHEET_ID}/...
  const idMatch = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (idMatch) {
    const spreadsheetId = idMatch[1];
    const gidMatch = trimmed.match(/[?&#]gid=([0-9]+)/);
    const gidParam = gidMatch ? `&gid=${gidMatch[1]}` : '';

    return {
      fullSheetUrl: `https://docs.google.com/spreadsheets/d/${spreadsheetId}/export?format=csv${gidParam}&_t=${cacheBuster}`,
      singleCellUrl: `https://docs.google.com/spreadsheets/d/${spreadsheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(
        sheetName
      )}&range=${encodeURIComponent(cellRef)}&headers=0&_t=${cacheBuster}`,
    };
  }

  // Direct CSV URL fallback
  const sep = trimmed.includes('?') ? '&' : '?';
  return {
    fullSheetUrl: `${trimmed}${sep}_t=${cacheBuster}`,
  };
}

function isCsvResponse(res: Response, bodyText: string): boolean {
  const contentType = (res.headers.get('content-type') || '').toLowerCase();
  if (contentType.includes('text/html') || contentType.includes('application/json')) {
    return false;
  }
  const trimmed = bodyText.trimStart().toLowerCase();
  if (
    trimmed.startsWith('<!doctype') ||
    trimmed.startsWith('<html') ||
    trimmed.startsWith('<script') ||
    trimmed.startsWith('<style')
  ) {
    return false;
  }
  return true;
}

/**
 * Fetches a specific cell (e.g. 'D8', 'D9', 'D10', 'D11') of '시트1' on every page load / refresh (cache bypassed).
 * Extracts only the current cell value and preserves internal line breaks.
 */
export async function fetchScheduleCell(cellRef: string, fallbackValue: string): Promise<string> {
  const { sheetUrl, sheetName, localCsvPath } = GOOGLE_SHEET_CONFIG;
  const { rowIndex, colIndex } = parseCellRef(cellRef);

  if (sheetUrl) {
    const { fullSheetUrl, singleCellUrl } = buildGoogleSheetEndpoints(sheetUrl, sheetName, cellRef);

    // 1. Prefer gviz single-cell query explicitly targeting '시트1' by sheet name
    if (singleCellUrl) {
      try {
        const res = await fetch(singleCellUrl, { cache: 'no-store' });
        if (res.status === 401 || res.status === 403) {
          console.warn(
            `[GoogleSheet] ${cellRef} 접근 거부(HTTP ${res.status}): 시트 공유 설정을 "링크가 있는 모든 사용자(뷰어)"로 변경하거나 웹에 게시(CSV)해 주세요.`
          );
        } else if (res.ok) {
          const csvText = await res.text();
          if (isCsvResponse(res, csvText)) {
            const rows = parseCsv(csvText);
            const cellVal = rows[0]?.[0]?.trim();
            if (cellVal) return cellVal;
          }
        }
      } catch {
        // Fall through to full-sheet export endpoint
      }
    }

    // 2. Try full-sheet CSV export endpoint
    if (fullSheetUrl) {
      try {
        const res = await fetch(fullSheetUrl, { cache: 'no-store' });
        if (res.status === 401 || res.status === 403) {
          console.warn(
            `[GoogleSheet] 전체 시트 접근 거부(HTTP ${res.status}): 시트 공유 설정을 "링크가 있는 모든 사용자(뷰어)"로 변경하거나 웹에 게시(CSV)해 주세요.`
          );
        } else if (res.ok) {
          const csvText = await res.text();
          if (isCsvResponse(res, csvText)) {
            const rows = parseCsv(csvText);
            const cellVal = rows[rowIndex]?.[colIndex]?.trim();
            if (cellVal) return cellVal;
          }
        }
      } catch {
        // Fall through to local CSV fallback
      }
    }
  }

  try {
    const res = await fetch(`${localCsvPath}?_t=${Date.now()}`, { cache: 'no-store' });
    if (res.ok) {
      const csvText = await res.text();
      if (isCsvResponse(res, csvText)) {
        const rows = parseCsv(csvText);
        const cellVal = rows[rowIndex]?.[colIndex]?.trim();
        if (cellVal) return cellVal;
      }
    }
  } catch {
    // Ignore and return fallback
  }

  return fallbackValue;
}

export async function fetchScheduleD8(fallbackValue: string): Promise<string> {
  return fetchScheduleCell('D8', fallbackValue);
}

export async function fetchScheduleD9(fallbackValue: string): Promise<string> {
  return fetchScheduleCell('D9', fallbackValue);
}

export async function fetchScheduleD10(fallbackValue: string): Promise<string> {
  return fetchScheduleCell('D10', fallbackValue);
}

export async function fetchScheduleD11(fallbackValue: string): Promise<string> {
  return fetchScheduleCell('D11', fallbackValue);
}


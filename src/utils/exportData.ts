/**
 * Utilitas ekspor dan impor data format CSV (kompatibel Microsoft Excel & Google Sheets).
 */

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function flattenValue(val: unknown): string {
  if (val === null || val === undefined) return "";
  if (typeof val === "string" || typeof val === "number" || typeof val === "boolean") {
    return String(val);
  }
  return JSON.stringify(val);
}

function escapeCsvCell(text: string): string {
  const clean = text.replace(/"/g, '""');
  return `"${clean}"`;
}

/** Ekspor koleksi data ke format CSV */
export function exportToCsv(filenamePrefix: string, rows: Record<string, unknown>[]) {
  if (rows.length === 0) {
    const emptyBlob = new Blob(["\uFEFFTidak ada data"], { type: "text/csv;charset=utf-8;" });
    triggerDownload(emptyBlob, `${filenamePrefix}_${new Date().toISOString().slice(0, 10)}.csv`);
    return;
  }

  const headers = Array.from(
    rows.reduce((set, row) => {
      Object.keys(row).forEach((k) => set.add(k));
      return set;
    }, new Set<string>())
  );

  const lines: string[] = [headers.map(escapeCsvCell).join(",")];
  for (const row of rows) {
    const cells = headers.map((h) => escapeCsvCell(flattenValue(row[h])));
    lines.push(cells.join(","));
  }

  const csvContent = "\uFEFF" + lines.join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const dateStr = new Date().toISOString().slice(0, 10);
  triggerDownload(blob, `${filenamePrefix}_${dateStr}.csv`);
}

/** Parse teks CSV menjadi array objek berdasarkan baris header */
export function parseCsvText(rawText: string): Record<string, string>[] {
  const text = rawText.replace(/^\uFEFF/, "").trim();
  if (!text) return [];

  const matrix: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(cell);
        cell = "";
      } else if (ch === "\r" && next === "\n") {
        row.push(cell);
        matrix.push(row);
        row = [];
        cell = "";
        i++;
      } else if (ch === "\n" || ch === "\r") {
        row.push(cell);
        matrix.push(row);
        row = [];
        cell = "";
      } else {
        cell += ch;
      }
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    matrix.push(row);
  }

  if (matrix.length < 2) return [];

  const headers = matrix[0].map((h) => h.trim());
  const records: Record<string, string>[] = [];

  for (let r = 1; r < matrix.length; r++) {
    const values = matrix[r];
    if (values.every((v) => !v.trim())) continue;
    const obj: Record<string, string> = {};
    headers.forEach((h, idx) => {
      if (h) obj[h] = (values[idx] ?? "").trim();
    });
    records.push(obj);
  }

  return records;
}

export function readCsvFile(file: File): Promise<Record<string, string>[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const text = typeof reader.result === "string" ? reader.result : "";
        resolve(parseCsvText(text));
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error("Gagal membaca file CSV."));
    reader.readAsText(file, "utf-8");
  });
}

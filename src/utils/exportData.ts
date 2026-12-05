/**
 * Utilitas ekspor data ke format NoSQL JSON (MongoDB/Firestore-ready) dan CSV.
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

/** Ekspor satu koleksi dokumen NoSQL (array JSON dengan _id, createdAt, updatedAt) */
export function exportToNoSqlJson(collectionName: string, documents: unknown[]) {
  const payload = {
    schema: "nosql-document-v1",
    collection: collectionName,
    exportedAt: new Date().toISOString(),
    totalDocuments: documents.length,
    documents,
  };
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: "application/json;charset=utf-8" });
  const dateStr = new Date().toISOString().slice(0, 10);
  triggerDownload(blob, `${collectionName}_nosql_${dateStr}.json`);
}

/** Ekspor seluruh koleksi database ke satu bundel NoSQL JSON */
export function exportFullNoSqlDatabase(collections: Record<string, unknown[]>) {
  const counts: Record<string, number> = {};
  for (const [key, docs] of Object.entries(collections)) {
    counts[key] = docs.length;
  }

  const payload = {
    schema: "nosql-database-bundle-v1",
    database: "desa_digital",
    exportedAt: new Date().toISOString(),
    counts,
    collections,
  };
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: "application/json;charset=utf-8" });
  const dateStr = new Date().toISOString().slice(0, 10);
  triggerDownload(blob, `desa_digital_nosql_backup_${dateStr}.json`);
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

/** Ekspor koleksi dokumen ke format CSV (kompatibel Microsoft Excel / Google Sheets) */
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

import React, { useRef, useState } from "react";
import { exportToCsv, readCsvFile } from "../../utils/exportData";

interface ExportButtonsProps {
  collectionName: string;
  csvRows: Record<string, unknown>[];
  onImportRows?: (rows: Record<string, string>[]) => number | void;
}

export const ExportButtons: React.FC<ExportButtonsProps> = ({
  collectionName,
  csvRows,
  onImportRows,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [importMsg, setImportMsg] = useState<string>("");

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onImportRows) return;
    try {
      const rows = await readCsvFile(file);
      if (rows.length === 0) {
        setImportMsg("File CSV kosong atau format header tidak valid.");
      } else {
        const count = onImportRows(rows);
        setImportMsg(
          typeof count === "number"
            ? `${count} baris berhasil diimpor.`
            : `${rows.length} baris berhasil diimpor.`
        );
      }
    } catch {
      setImportMsg("Gagal membaca file CSV.");
    } finally {
      e.target.value = "";
      setTimeout(() => setImportMsg(""), 4000);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {importMsg && (
        <span className="text-caption font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded">
          {importMsg}
        </span>
      )}

      {onImportRows && (
        <>
          <input
            ref={fileRef}
            type="file"
            accept=".csv,text/csv"
            onChange={handleFileSelected}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 px-3 py-1.5 rounded-md text-xs font-semibold transition inline-flex items-center gap-1.5"
          >
            <svg viewBox="0 0 20 20" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
              <path
                d="M10 13V4M10 4L6.5 7.5M10 4L13.5 7.5M4 14.5V16H16V14.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Impor CSV</span>
          </button>
        </>
      )}

      <button
        type="button"
        onClick={() => exportToCsv(collectionName, csvRows)}
        className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 px-3 py-1.5 rounded-md text-xs font-semibold transition inline-flex items-center gap-1.5"
      >
        <svg viewBox="0 0 20 20" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
          <path
            d="M10 4V13M10 13L6.5 9.5M10 13L13.5 9.5M4 14.5V16H16V14.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>Ekspor CSV</span>
      </button>
    </div>
  );
};

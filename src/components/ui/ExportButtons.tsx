import React from "react";
import { exportToCsv, exportToNoSqlJson } from "../../utils/exportData";

interface ExportButtonsProps {
  collectionName: string;
  documents: unknown[];
  csvRows: Record<string, unknown>[];
}

export const ExportButtons: React.FC<ExportButtonsProps> = ({
  collectionName,
  documents,
  csvRows,
}) => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => exportToCsv(collectionName, csvRows)}
        className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 px-3 py-1.5 rounded-md text-xs font-semibold transition"
      >
        Ekspor CSV
      </button>
      <button
        type="button"
        onClick={() => exportToNoSqlJson(collectionName, documents)}
        className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 px-3 py-1.5 rounded-md text-xs font-semibold transition"
      >
        Ekspor JSON
      </button>
    </div>
  );
};

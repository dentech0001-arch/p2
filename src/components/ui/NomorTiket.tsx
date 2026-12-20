import React, { useRef, useState } from "react";

export const NomorTiket: React.FC<{ nomor: string }> = ({ nomor }) => {
  const [result, setResult] = useState<"idle" | "copied" | "manual">("idle");
  const text = useRef<HTMLElement>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(nomor);
      setResult("copied");
    } catch {
      if (text.current) window.getSelection()?.selectAllChildren(text.current);
      setResult("manual");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <code ref={text} className="select-all font-bold text-desa-blueDeep [overflow-wrap:anywhere]">
        {nomor}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label={`Salin nomor tiket ${nomor}`}
        className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-desa-blueSky hover:border-desa-blue px-3 py-2 text-sm font-semibold text-desa-blue"
      >
        <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="7" y="7" width="10" height="11" rx="2" />
          <path d="M12 4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2" />
        </svg>
        <span aria-live="polite">{result === "copied" ? "Tersalin" : "Salin"}</span>
      </button>
      {result === "manual" && (
        <p role="status" className="w-full text-sm">Pilih nomor tiket di atas lalu gunakan menu Salin di perangkat Anda.</p>
      )}
    </div>
  );
};

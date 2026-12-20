import React, { useEffect } from "react";

interface AdminModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export const AdminModal: React.FC<AdminModalProps> = ({ open, title, onClose, children }) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-[1px] flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg border border-slate-200 shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50 shrink-0">
          <h3 className="font-semibold text-base text-desa-dark">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup form"
            className="w-7 h-7 rounded-md text-slate-500 hover:text-desa-dark hover:bg-slate-200/70 flex items-center justify-center transition"
          >
            <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
              <path
                d="M5 5L15 15M15 5L5 15"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
        <div className="p-5 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
};

interface AddIconButtonProps {
  onClick: () => void;
  title?: string;
}

export const AddIconButton: React.FC<AddIconButtonProps> = ({
  onClick,
  title = "Tambah Data",
}) => (
  <button
    type="button"
    onClick={onClick}
    title={title}
    aria-label={title}
    className="w-9 h-9 rounded-md bg-desa-blue hover:bg-desa-blueDeep text-white flex items-center justify-center transition shadow-xs shrink-0"
  >
    <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5" aria-hidden="true">
      <path
        d="M10 4.5V15.5M4.5 10H15.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  </button>
);

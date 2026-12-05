import React from "react";

interface State {
  hasError: boolean;
  errorMsg: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMsg: "" };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorMsg: error?.message || "Terjadi kesalahan render." };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
          <div className="max-w-md w-full bg-white border border-red-200 rounded-xl p-6 space-y-3">
            <h1 className="font-bold text-lg text-red-700">Terjadi Kesalahan Tampilan</h1>
            <p className="text-sm text-slate-600">{this.state.errorMsg}</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg"
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

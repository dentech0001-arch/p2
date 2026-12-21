import { ChevronDown } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useDesaData } from "../../context/DesaDataContext";
import { DAFTAR_JENIS_SURAT_DESA } from "../../data/jenisSuratList";

interface SuratOnlineSectionProps {
  onGoTracking: (nomorTiket: string) => void;
}

export const SuratOnlineSection: React.FC<SuratOnlineSectionProps> = ({ onGoTracking }) => {
  const { session } = useAuth();
  const { ajukanSuratBaru } = useDesaData();
  const [searchParams] = useSearchParams();

  const initialKode = (() => {
    const param = searchParams.get("surat");
    const found = DAFTAR_JENIS_SURAT_DESA.find((j) => j.kode === param);
    return found ? found.kode : DAFTAR_JENIS_SURAT_DESA[0].kode;
  })();

  const [kodeSurat, setKodeSurat] = useState(initialKode);
  const [keperluan, setKeperluan] = useState("");
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});
  const [syaratFiles, setSyaratFiles] = useState<Record<string, string>>({});

  const warga = session?.warga;
  const selectedSuratMeta =
    DAFTAR_JENIS_SURAT_DESA.find((j) => j.kode === kodeSurat) || DAFTAR_JENIS_SURAT_DESA[0];

  const categories = ["Kependudukan", "Usaha & Ekonomi", "Sosial & Kesejahteraan", "Pertanahan & Umum"] as const;

  useEffect(() => {
    setFieldValues({});
    setSyaratFiles({});
  }, [kodeSurat]);

  const handleFieldChange = (key: string, val: string) => {
    setFieldValues((prev) => ({ ...prev, [key]: val }));
  };

  const handleFileChange = (syaratLabel: string, fileName: string) => {
    setSyaratFiles((prev) => ({ ...prev, [syaratLabel]: fileName }));
  };

  const isSyaratOpsional = (label: string) => label.toLowerCase().includes("opsional");

  const handleAjukan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!warga) return;

    const dokumenSyarat = selectedSuratMeta.syarat.map((sy) => {
      const uploaded = syaratFiles[sy];
      const optional = isSyaratOpsional(sy);
      return {
        namaSyarat: sy,
        namaFile: uploaded || (optional ? "Tidak dilampirkan (Opsional)" : "lampiran_dokumen.jpg"),
        terpenuhi: Boolean(uploaded),
      };
    });

    const nomorTiket = ajukanSuratBaru({
      pemohon: {
        nama: warga.nama,
        nik: warga.nik,
        noHp: warga.noHp,
      },
      kodeSurat: selectedSuratMeta.kode,
      jenisSurat: selectedSuratMeta.nama,
      kategoriSurat: selectedSuratMeta.kategori,
      keperluan: keperluan || "Keperluan Administrasi Umum",
      dataTambahan: fieldValues,
      dokumenSyarat,
    });

    onGoTracking(nomorTiket);
  };

  return (
    <div>
      <form
        onSubmit={handleAjukan}
        className="bg-white p-4 sm:p-7 rounded-card border border-slate-200 grid lg:grid-cols-2 items-start gap-7 lg:gap-12"
      >
        <div className="space-y-5 min-w-0">
          <div>
            <h2 className="text-xl font-bold">Pengajuan surat</h2>
            <p className="text-sm text-slate-500 mt-1">Bagian bertanda <span className="text-red-700">*</span> wajib diisi.</p>
          </div>
          <div>
            <label htmlFor="jenis-surat" className="block text-sm font-semibold mb-1.5">Jenis surat</label>
            <div className="relative flex items-center gap-2 justify-between p-3 border border-desa-field rounded-md focus-within:ring-2 focus-within:ring-desa-blue">
              <span aria-hidden="true" className="font-medium">{selectedSuratMeta.nama}</span>
              <ChevronDown aria-hidden="true" className="shrink-0 text-desa-blue" size={20} />
              <select
                id="jenis-surat"
                value={kodeSurat}
                onChange={(e) => setKodeSurat(e.target.value)}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              >
                {categories.map((cat) => (
                  <optgroup key={cat} label={`— Kategori ${cat} —`}>
                    {DAFTAR_JENIS_SURAT_DESA.filter((item) => item.kategori === cat).map((item) => (
                      <option key={item.kode} value={item.kode}>
                        [{item.kode}] {item.nama}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
          </div>

          {warga && (
            <div className="py-3 border-y border-slate-200 text-sm text-slate-600 grid sm:grid-cols-2 gap-2">
              <div>
                <span className="text-slate-600 block">Pemohon</span>
                <strong className="text-desa-dark">{warga.nama}</strong>
              </div>
              <div>
                <span className="text-slate-600 block">NIK</span>
                <strong className="font-mono text-desa-dark">•••• •••• •••• {warga.nik.slice(-4)}</strong>
              </div>
            </div>
          )}

          <div className="space-y-3 pt-1">
            {selectedSuratMeta.fieldTambahan.map((field) => (
              <div key={field.key}>
                <label htmlFor={field.key} className="block text-sm font-semibold text-desa-dark mb-1.5">
                  {field.label} {field.required && <span className="text-red-700">*</span>}
                </label>
                {field.type === "textarea" ? (
                  <textarea
                    rows={2}
                    id={field.key}
                    value={fieldValues[field.key] || ""}
                    onChange={(e) => handleFieldChange(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full p-2.5 border border-slate-300 rounded-md text-base"
                    required={field.required}
                  />
                ) : (
                  <input
                    type={field.type || "text"}
                    id={field.key}
                    value={fieldValues[field.key] || ""}
                    onChange={(e) => handleFieldChange(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full p-2.5 border border-slate-300 rounded-md text-base"
                    required={field.required}
                  />
                )}
              </div>
            ))}

            <div>
              <label htmlFor="keperluan-surat" className="block text-sm font-semibold text-desa-dark mb-1.5">
                Keperluan surat <span className="text-red-700">*</span>
              </label>
              <input
                type="text"
                id="keperluan-surat"
                value={keperluan}
                onChange={(e) => setKeperluan(e.target.value)}
                placeholder="Misalnya untuk melamar pekerjaan"
                className="w-full p-2.5 border border-slate-300 rounded-md text-base"
                required
              />
            </div>
          </div>
        </div>
        <div key={kodeSurat} className="min-w-0">
          <h2 className="text-xl font-bold">Dokumen persyaratan</h2>
          <p className="mt-1 text-sm text-slate-500">Unggah foto atau PDF yang terbaca jelas.</p>

          {selectedSuratMeta.syarat.map((syaratLabel, index) => {
            const opsional = isSyaratOpsional(syaratLabel);
            return (
              <div key={syaratLabel} className="py-4 border-b border-slate-200 space-y-2">
                <label htmlFor={`file-${index}`} className="block text-sm font-semibold text-desa-dark">
                  {index + 1}. {syaratLabel}{" "}
                  {!opsional && <span className="text-red-700">*</span>}
                </label>
                <div className="relative flex items-center gap-3 rounded focus-within:ring-2 focus-within:ring-desa-blue">
                  <span aria-hidden="true" className="shrink-0 px-3 py-2.5 rounded text-sm font-semibold bg-desa-blueLight text-desa-blue">
                    Pilih berkas
                  </span>
                  <span aria-hidden="true" className="text-sm text-slate-600 [overflow-wrap:anywhere]">
                    {syaratFiles[syaratLabel] || "Belum dipilih"}
                  </span>
                  <input
                    id={`file-${index}`}
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => handleFileChange(syaratLabel, e.target.files?.[0]?.name || "")}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    required={!opsional}
                  />
                </div>
              </div>
            );
          })}
          <button type="submit" className="w-full action-surat px-5 py-3 rounded-md mt-6">
            Kirim Pengajuan Surat
          </button>
        </div>
      </form>
    </div>
  );
};

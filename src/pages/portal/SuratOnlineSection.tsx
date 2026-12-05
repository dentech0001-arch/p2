import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useDesaData } from "../../context/DesaDataContext";
import { DAFTAR_JENIS_SURAT_DESA } from "../../data/jenisSuratList";

interface SuratOnlineSectionProps {
  onGoTracking?: () => void;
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
  const [submittedAlert, setSubmittedAlert] = useState(false);
  const [formKey, setFormKey] = useState(0);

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

    ajukanSuratBaru({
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

    setKeperluan("");
    setFieldValues({});
    setSyaratFiles({});
    setFormKey((k) => k + 1);
    setSubmittedAlert(true);
  };

  return (
    <div className="max-w-3xl">
      <form
        key={formKey}
        onSubmit={handleAjukan}
        className="bg-white p-6 rounded-card border border-slate-200 shadow-xs space-y-5"
      >
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div>
            <h2 className="font-heading text-xl font-bold text-desa-dark">Form Pengajuan Surat</h2>
            <p className="text-xs text-slate-500">Isi data dan unggah seluruh berkas syarat yang berlaku.</p>
          </div>
          <span className="text-xs font-bold bg-desa-blueLight text-desa-blue px-2.5 py-1 rounded">
            {selectedSuratMeta.kode}
          </span>
        </div>

        {submittedAlert && (
          <div className="p-3.5 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-lg text-sm flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold">
              Pengajuan berhasil dikirim! Berkas masuk ke antrean Perangkat Desa.
            </span>
            {onGoTracking && (
              <button
                type="button"
                onClick={onGoTracking}
                className="text-xs font-bold text-emerald-900 underline"
              >
                Pantau di Tracking Surat →
              </button>
            )}
          </div>
        )}

        <div>
          <label className="block text-sm font-semibold mb-1">Pilih Jenis Surat Administrasi</label>
          <select
            value={kodeSurat}
            onChange={(e) => setKodeSurat(e.target.value)}
            className="w-full p-3 border border-slate-300 rounded-lg bg-white text-sm font-medium focus:outline-desa-blue"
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

        {warga && (
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-600 grid sm:grid-cols-2 gap-2">
            <div>
              <span className="text-slate-400 block">Nama Pemohon</span>
              <strong className="text-desa-dark">{warga.nama}</strong>
            </div>
            <div>
              <span className="text-slate-400 block">NIK</span>
              <strong className="font-mono text-desa-dark">{warga.nik}</strong>
            </div>
          </div>
        )}

        <div className="space-y-3 pt-1">
          <p className="text-xs font-bold uppercase text-desa-blue">
            Data Isian Khusus ({selectedSuratMeta.kode})
          </p>

          {selectedSuratMeta.fieldTambahan.map((field) => (
            <div key={field.key}>
              <label className="block text-xs font-semibold text-desa-dark mb-1">
                {field.label} {field.required && <span className="text-red-500">*</span>}
              </label>
              {field.type === "textarea" ? (
                <textarea
                  rows={2}
                  value={fieldValues[field.key] || ""}
                  onChange={(e) => handleFieldChange(field.key, e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
                  required={field.required}
                />
              ) : (
                <input
                  type={field.type || "text"}
                  value={fieldValues[field.key] || ""}
                  onChange={(e) => handleFieldChange(field.key, e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
                  required={field.required}
                />
              )}
            </div>
          ))}

          <div>
            <label className="block text-xs font-semibold text-desa-dark mb-1">
              Keperluan / Keterangan Tambahan <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={keperluan}
              onChange={(e) => setKeperluan(e.target.value)}
              placeholder="Contoh: Persyaratan melamar pekerjaan / pengajuan KUR"
              className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
              required
            />
          </div>
        </div>

        <div className="p-4 bg-desa-blueLight rounded-lg border border-desa-blueSky space-y-3">
          <p className="text-xs font-bold text-desa-blue uppercase">
            Upload Dokumen Persyaratan ({selectedSuratMeta.syarat.length} Berkas)
          </p>

          {selectedSuratMeta.syarat.map((syaratLabel, index) => {
            const opsional = isSyaratOpsional(syaratLabel);
            return (
              <div key={syaratLabel} className="bg-white p-3 rounded-lg border border-slate-200 space-y-1">
                <label className="block text-xs font-semibold text-desa-dark">
                  {index + 1}. {syaratLabel}{" "}
                  {opsional ? (
                    <span className="text-[11px] font-medium text-slate-400">(Tidak wajib)</span>
                  ) : (
                    <span className="text-red-500">*</span>
                  )}
                </label>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => handleFileChange(syaratLabel, e.target.files?.[0]?.name || "")}
                  className="w-full text-xs text-slate-600 file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-desa-blueLight file:text-desa-blue"
                  required={!opsional}
                />
                {syaratFiles[syaratLabel] && (
                  <p className="text-[11px] text-emerald-700 font-medium">
                    Terunggah: {syaratFiles[syaratLabel]}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <button
          type="submit"
          className="w-full bg-desa-orange hover:bg-desa-orangeBright text-white px-5 py-3 rounded-card font-semibold transition shadow-xs"
        >
          Kirim Pengajuan Surat
        </button>
      </form>
    </div>
  );
};

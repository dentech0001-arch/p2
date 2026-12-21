import React, { useEffect, useState } from "react";
import { useDesaData } from "../../../context/DesaDataContext";
import { ExportButtons } from "../../../components/ui/ExportButtons";
import { DesaLogo } from "../../../components/brand/DesaLogo";
import { DesaSettings } from "../../../types/desa";

export const CrudTampilanView: React.FC = () => {
  const { desaSettings, updateDesaSettings, resetDesaSettings, importCsvCollection } = useDesaData();
  const [form, setForm] = useState<DesaSettings>(desaSettings);
  const [misiText, setMisiText] = useState(desaSettings.misiDesa.join("\n"));
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setForm(desaSettings);
    setMisiText(desaSettings.misiDesa.join("\n"));
  }, [desaSettings]);

  const setField = <K extends keyof DesaSettings>(key: K, value: DesaSettings[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: "logoUrl" | "heroFotoUrl" | "fotoKadesUrl"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setField(field, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const misiDesa = misiText
      .split("\n")
      .map((m) => m.trim())
      .filter(Boolean);

    updateDesaSettings({
      ...form,
      misiDesa: misiDesa.length > 0 ? misiDesa : desaSettings.misiDesa,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3500);
  };

  const csvRows = [
    {
      _id: desaSettings._id,
      namaDesa: desaSettings.namaDesa,
      kecamatan: desaSettings.kecamatan,
      kabupaten: desaSettings.kabupaten,
      noWa: desaSettings.noWa,
      noHotlineDisplay: desaSettings.noHotlineDisplay,
      alamatKantor: desaSettings.alamatKantor,
      namaKades: desaSettings.namaKades,
      skorIdm: desaSettings.skorIdm,
      skorSdgs: desaSettings.skorSdgs,
      updatedAt: desaSettings.updatedAt,
    },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="bg-white p-4 rounded-lg border border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold text-base text-desa-dark">
            Pengaturan Identitas & Tampilan Website Desa
          </h3>
          <p className="text-xs text-slate-500">
            Seluruh perubahan di halaman ini langsung diterapkan ke Header, Footer, Login, dan Halaman Publik.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ExportButtons
            collectionName="pengaturan_desa"
            csvRows={csvRows}
            onImportRows={(rows) => importCsvCollection("pengaturan_desa", rows)}
          />
          <button
            type="button"
            onClick={() => {
              resetDesaSettings();
              setSavedNotice(false);
            }}
            className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 px-3 py-1.5 rounded-md text-xs font-semibold transition"
          >
            Reset Default
          </button>
          <button
            type="submit"
            className="bg-desa-blue hover:bg-desa-blueDeep text-white px-4 py-1.5 rounded-md text-xs font-semibold transition"
          >
            Simpan Tampilan
          </button>
        </div>
      </div>

      {savedNotice && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs font-semibold">
          Pengaturan tampilan desa berhasil disimpan dan langsung aktif di portal publik.
        </div>
      )}

      {/* 1. Identitas & Logo Desa */}
      <div className="bg-white p-5 rounded-lg border border-slate-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-slate-100">
          <div>
            <h4 className="font-semibold text-sm text-desa-dark">1. Identitas & Logo Desa</h4>
            <p className="text-xs text-slate-500">Tampil di Navbar, Footer, dan semua halaman Login.</p>
          </div>
          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
            <DesaLogo
              variant="dark"
              size="sm"
              namaDesa={form.namaDesa}
              subtitle={`${form.kecamatan} • ${form.kabupaten}`}
              logoUrl={form.logoUrl}
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Nama Desa</label>
            <input
              value={form.namaDesa}
              onChange={(e) => setField("namaDesa", e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-md text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Kecamatan</label>
            <input
              value={form.kecamatan}
              onChange={(e) => setField("kecamatan", e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-md text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Kabupaten / Kota</label>
            <input
              value={form.kabupaten}
              onChange={(e) => setField("kabupaten", e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-md text-sm"
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Tagline Header</label>
            <input
              value={form.tagline}
              onChange={(e) => setField("tagline", e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-md text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">URL Logo Desa (Opsional)</label>
            <input
              value={form.logoUrl}
              onChange={(e) => setField("logoUrl", e.target.value)}
              placeholder="https://... atau upload file"
              className="w-full p-2 border border-slate-300 rounded-md text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <label className="inline-flex items-center gap-2 bg-slate-50 border border-slate-300 px-3 py-1.5 rounded-md cursor-pointer hover:bg-slate-100 font-medium">
            <span>Upload File Logo (PNG/SVG/JPG)</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, "logoUrl")}
              className="hidden"
            />
          </label>
          {form.logoUrl && (
            <button
              type="button"
              onClick={() => setField("logoUrl", "")}
              className="text-red-700 font-semibold hover:underline"
            >
              Hapus Logo Kustom
            </button>
          )}
        </div>
      </div>

      {/* 2. Kontak WhatsApp, Alamat & Jam Layanan */}
      <div className="bg-white p-5 rounded-lg border border-slate-200 space-y-4">
        <h4 className="font-semibold text-sm text-desa-dark pb-2 border-b border-slate-100">
          2. Nomor WhatsApp, Alamat Kantor & Jam Layanan
        </h4>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Nomor WA Link (Format 628...)
            </label>
            <input
              value={form.noWa}
              onChange={(e) => setField("noWa", e.target.value.replace(/[^\d]/g, ""))}
              placeholder="6281200000000"
              className="w-full p-2 border border-slate-300 rounded-md text-sm font-mono"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Nomor Hotline Tampil
            </label>
            <input
              value={form.noHotlineDisplay}
              onChange={(e) => setField("noHotlineDisplay", e.target.value)}
              placeholder="0812-0000-0000"
              className="w-full p-2 border border-slate-300 rounded-md text-sm font-mono"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Jam Layanan Senin–Kamis</label>
            <input
              value={form.jamPelayanan}
              onChange={(e) => setField("jamPelayanan", e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-md text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Jam Layanan Jumat</label>
            <input
              value={form.jamJumat}
              onChange={(e) => setField("jamJumat", e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-md text-sm"
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Alamat Kantor Desa</label>
            <input
              value={form.alamatKantor}
              onChange={(e) => setField("alamatKantor", e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-md text-sm"
              required
            />
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Deskripsi Kantor (Footer)</label>
            <input
              value={form.deskripsiKantor}
              onChange={(e) => setField("deskripsiKantor", e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-md text-sm"
              required
            />
          </div>
        </div>
      </div>

      {/* 3. Tampilan Hero Beranda & Sambutan Kepala Desa */}
      <div className="bg-white p-5 rounded-lg border border-slate-200 space-y-4">
        <h4 className="font-semibold text-sm text-desa-dark pb-2 border-b border-slate-100">
          3. Hero Beranda & Sambutan Kepala Desa
        </h4>
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Judul Utama Hero</label>
            <input
              value={form.heroJudul}
              onChange={(e) => setField("heroJudul", e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-md text-sm"
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Subjudul Hero</label>
            <textarea
              rows={2}
              value={form.heroSubjudul}
              onChange={(e) => setField("heroSubjudul", e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-md text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Foto beranda (opsional)</label>
            <input
              placeholder="Kosongkan untuk memakai ilustrasi desa"
              value={form.heroFotoUrl}
              onChange={(e) => setField("heroFotoUrl", e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-md text-sm"
            />
            <label className="inline-block mt-1.5 text-xs text-desa-blue font-semibold cursor-pointer hover:underline">
              Upload Foto Wilayah
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, "heroFotoUrl")}
                className="hidden"
              />
            </label>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">URL Foto Kepala Desa</label>
            <input
              value={form.fotoKadesUrl}
              onChange={(e) => setField("fotoKadesUrl", e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-md text-sm"
            />
            <label className="inline-block mt-1.5 text-xs text-desa-blue font-semibold cursor-pointer hover:underline">
              Upload Foto Kepala Desa
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, "fotoKadesUrl")}
                className="hidden"
              />
            </label>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Nama Kepala Desa</label>
            <input
              value={form.namaKades}
              onChange={(e) => setField("namaKades", e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-md text-sm"
              required
            />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Dusun</label>
              <input
                value={form.jumlahDusun}
                onChange={(e) => setField("jumlahDusun", e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-md text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">RW</label>
              <input
                value={form.jumlahRw}
                onChange={(e) => setField("jumlahRw", e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-md text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">RT</label>
              <input
                value={form.jumlahRt}
                onChange={(e) => setField("jumlahRt", e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-md text-sm"
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Teks Sambutan Kepala Desa</label>
            <textarea
              rows={3}
              value={form.sambutanKades}
              onChange={(e) => setField("sambutanKades", e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-md text-sm"
              required
            />
          </div>
        </div>
      </div>

      {/* 4. Profil Wilayah & Baseline Statistik */}
      <div className="bg-white p-5 rounded-lg border border-slate-200 space-y-4">
        <h4 className="font-semibold text-sm text-desa-dark pb-2 border-b border-slate-100">
          4. Profil Wilayah, Visi Misi & Indeks Desa
        </h4>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Luas Wilayah</label>
            <input value={form.luasWilayah} onChange={(e) => setField("luasWilayah", e.target.value)} className="w-full p-2 border border-slate-300 rounded-md text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Batas Utara</label>
            <input value={form.batasUtara} onChange={(e) => setField("batasUtara", e.target.value)} className="w-full p-2 border border-slate-300 rounded-md text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Batas Selatan</label>
            <input value={form.batasSelatan} onChange={(e) => setField("batasSelatan", e.target.value)} className="w-full p-2 border border-slate-300 rounded-md text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Batas Timur</label>
            <input value={form.batasTimur} onChange={(e) => setField("batasTimur", e.target.value)} className="w-full p-2 border border-slate-300 rounded-md text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Batas Barat</label>
            <input value={form.batasBarat} onChange={(e) => setField("batasBarat", e.target.value)} className="w-full p-2 border border-slate-300 rounded-md text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Skor IDM</label>
            <input type="number" step="0.0001" value={form.skorIdm} onChange={(e) => setField("skorIdm", Number(e.target.value))} className="w-full p-2 border border-slate-300 rounded-md text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Status IDM</label>
            <input value={form.statusIdm} onChange={(e) => setField("statusIdm", e.target.value)} className="w-full p-2 border border-slate-300 rounded-md text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Skor SDGs (0-100)</label>
            <input type="number" step="0.1" value={form.skorSdgs} onChange={(e) => setField("skorSdgs", Number(e.target.value))} className="w-full p-2 border border-slate-300 rounded-md text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Total Penduduk Dasar</label>
            <input type="number" value={form.jumlahPendudukDasar} onChange={(e) => setField("jumlahPendudukDasar", Number(e.target.value))} className="w-full p-2 border border-slate-300 rounded-md text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Jumlah KK Dasar</label>
            <input type="number" value={form.jumlahKkDasar} onChange={(e) => setField("jumlahKkDasar", Number(e.target.value))} className="w-full p-2 border border-slate-300 rounded-md text-sm" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Sejarah Singkat Desa</label>
            <textarea rows={3} value={form.sejarahDesa} onChange={(e) => setField("sejarahDesa", e.target.value)} className="w-full p-2 border border-slate-300 rounded-md text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Visi Desa</label>
            <input value={form.visiDesa} onChange={(e) => setField("visiDesa", e.target.value)} className="w-full p-2 border border-slate-300 rounded-md text-sm mb-2" />
            <label className="block text-xs font-semibold text-slate-600 mb-1">Misi Desa (1 baris per poin)</label>
            <textarea rows={2} value={misiText} onChange={(e) => setMisiText(e.target.value)} className="w-full p-2 border border-slate-300 rounded-md text-sm" />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="bg-desa-blue hover:bg-desa-blueDeep text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition"
        >
          Simpan Semua Pengaturan Tampilan
        </button>
      </div>
    </form>
  );
};

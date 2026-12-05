import React, { useState } from "react";
import { useDesaData } from "../../../context/DesaDataContext";
import { LembagaDesa } from "../../../types/desa";
import { ExportButtons } from "../../../components/ui/ExportButtons";

export const CrudLembagaView: React.FC = () => {
  const { lembagaList, tambahLembaga, editLembaga, hapusLembaga } = useDesaData();

  const [editLembagaId, setEditLembagaId] = useState<string | null>(null);
  const [namaLembaga, setNamaLembaga] = useState("");
  const [kepanjangan, setKepanjangan] = useState("");
  const [ketua, setKetua] = useState("");
  const [sekretaris, setSekretaris] = useState("");
  const [bendahara, setBendahara] = useState("");
  const [jumlahAnggota, setJumlahAnggota] = useState("10");
  const [tahunBerdiri, setTahunBerdiri] = useState("2020");
  const [alamatSekretariat, setAlamatSekretariat] = useState("Balai Desa");
  const [deskripsi, setDeskripsi] = useState("");
  const [tugasText, setTugasText] = useState("");
  const [programText, setProgramText] = useState("");

  const resetForm = () => {
    setEditLembagaId(null);
    setNamaLembaga("");
    setKepanjangan("");
    setKetua("");
    setSekretaris("");
    setBendahara("");
    setJumlahAnggota("10");
    setTahunBerdiri("2020");
    setAlamatSekretariat("Balai Desa");
    setDeskripsi("");
    setTugasText("");
    setProgramText("");
  };

  const handleEdit = (l: LembagaDesa) => {
    setEditLembagaId(l._id);
    setNamaLembaga(l.nama);
    setKepanjangan(l.kepanjangan);
    setKetua(l.ketua);
    setSekretaris(l.sekretaris);
    setBendahara(l.bendahara);
    setJumlahAnggota(String(l.jumlahAnggota));
    setTahunBerdiri(l.tahunBerdiri);
    setAlamatSekretariat(l.alamatSekretariat);
    setDeskripsi(l.deskripsi);
    setTugasText(l.tugasPokok.join("\n"));
    setProgramText(l.programKerja.join("\n"));
  };

  const handleSaveLembaga = (e: React.FormEvent) => {
    e.preventDefault();
    const tugasPokok = tugasText.split("\n").map((t) => t.trim()).filter(Boolean);
    const programKerja = programText.split("\n").map((p) => p.trim()).filter(Boolean);

    const payload = {
      nama: namaLembaga,
      kepanjangan,
      ketua,
      sekretaris: sekretaris || "-",
      bendahara: bendahara || "-",
      jumlahAnggota: Number(jumlahAnggota) || 1,
      tahunBerdiri: tahunBerdiri || "2020",
      alamatSekretariat: alamatSekretariat || "Balai Desa",
      deskripsi: deskripsi || `${namaLembaga} (${kepanjangan}) merupakan lembaga mitra desa.`,
      tugasPokok: tugasPokok.length > 0 ? tugasPokok : ["Membantu pelaksanaan program pemberdayaan warga desa"],
      programKerja: programKerja.length > 0 ? programKerja : ["Rapat koordinasi rutin bersama pemerintah desa"],
    };

    if (editLembagaId) {
      editLembaga(editLembagaId, payload);
    } else {
      tambahLembaga(payload);
    }
    resetForm();
  };

  const csvRows = lembagaList.map((l) => ({
    _id: l._id,
    slug: l.slug,
    nama: l.nama,
    kepanjangan: l.kepanjangan,
    ketua: l.ketua,
    sekretaris: l.sekretaris,
    bendahara: l.bendahara,
    jumlahAnggota: l.jumlahAnggota,
    tahunBerdiri: l.tahunBerdiri,
    alamatSekretariat: l.alamatSekretariat,
    updatedAt: l.updatedAt,
  }));

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <form onSubmit={handleSaveLembaga} className="bg-desa-white p-6 rounded-card border border-slate-200 space-y-2.5 h-fit">
        <div className="flex justify-between items-center">
          <h3 className="font-heading text-xl font-bold text-desa-dark">
            {editLembagaId ? "Edit Lembaga Desa" : "Tambah Lembaga Desa"}
          </h3>
          {editLembagaId && (
            <button type="button" onClick={resetForm} className="text-xs text-slate-500 underline">
              Batal
            </button>
          )}
        </div>

        <input value={namaLembaga} onChange={(e) => setNamaLembaga(e.target.value)} placeholder="Singkatan (mis: BPD / PKK)" className="w-full p-2.5 border rounded-lg text-sm" required />
        <input value={kepanjangan} onChange={(e) => setKepanjangan(e.target.value)} placeholder="Kepanjangan Lembaga" className="w-full p-2.5 border rounded-lg text-sm" required />
        <input value={ketua} onChange={(e) => setKetua(e.target.value)} placeholder="Nama Ketua" className="w-full p-2.5 border rounded-lg text-sm" required />
        <div className="grid grid-cols-2 gap-2">
          <input value={sekretaris} onChange={(e) => setSekretaris(e.target.value)} placeholder="Sekretaris" className="w-full p-2.5 border rounded-lg text-sm" />
          <input value={bendahara} onChange={(e) => setBendahara(e.target.value)} placeholder="Bendahara" className="w-full p-2.5 border rounded-lg text-sm" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <input type="number" value={jumlahAnggota} onChange={(e) => setJumlahAnggota(e.target.value)} placeholder="Jml Anggota" className="w-full p-2.5 border rounded-lg text-sm" />
          <input value={tahunBerdiri} onChange={(e) => setTahunBerdiri(e.target.value)} placeholder="Thn Berdiri" className="w-full p-2.5 border rounded-lg text-sm" />
        </div>
        <input value={alamatSekretariat} onChange={(e) => setAlamatSekretariat(e.target.value)} placeholder="Lokasi Sekretariat" className="w-full p-2.5 border rounded-lg text-sm" />
        <textarea value={deskripsi} onChange={(e) => setDeskripsi(e.target.value)} rows={2} placeholder="Deskripsi profil lembaga..." className="w-full p-2.5 border rounded-lg text-sm" />
        <textarea value={tugasText} onChange={(e) => setTugasText(e.target.value)} rows={2} placeholder="Tugas pokok (1 baris per poin)" className="w-full p-2.5 border rounded-lg text-sm" />
        <textarea value={programText} onChange={(e) => setProgramText(e.target.value)} rows={2} placeholder="Program kerja (1 baris per poin)" className="w-full p-2.5 border rounded-lg text-sm" />

        <button type="submit" className="w-full bg-desa-orange text-white px-4 py-2.5 rounded-card text-sm font-semibold">
          {editLembagaId ? "Update Lembaga" : "+ Tambah Lembaga"}
        </button>
      </form>

      <div className="lg:col-span-2 bg-desa-white p-6 rounded-card border border-slate-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-heading text-xl font-bold text-desa-dark">
            Daftar Lembaga Desa ({lembagaList.length})
          </h3>
          <ExportButtons collectionName="lembaga_desa" documents={lembagaList} csvRows={csvRows} />
        </div>

        <div className="divide-y divide-slate-200">
          {lembagaList.map((l) => (
            <div key={l._id} className="py-3 flex justify-between items-start gap-4 text-sm">
              <div className="space-y-0.5">
                <p className="font-bold text-desa-dark">
                  {l.nama} <span className="font-normal text-slate-500">({l.kepanjangan})</span>
                </p>
                <p className="text-xs text-slate-600">
                  Ketua: {l.ketua} • Anggota: {l.jumlahAnggota} • Berdiri: {l.tahunBerdiri}
                </p>
                <p className="text-xs text-slate-500">{l.alamatSekretariat}</p>
              </div>
              <div className="space-x-2 whitespace-nowrap">
                <button onClick={() => handleEdit(l)} className="text-desa-blue text-xs font-semibold hover:underline">
                  Edit
                </button>
                <button onClick={() => hapusLembaga(l._id)} className="text-red-600 text-xs font-semibold hover:underline">
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

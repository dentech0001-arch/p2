import React, { useState } from "react";
import { useDesaData } from "../../../context/DesaDataContext";
import { LembagaDesa } from "../../../types/desa";
import { ExportButtons } from "../../../components/ui/ExportButtons";
import { AddIconButton, AdminModal } from "../../../components/ui/AdminModal";

export const CrudLembagaView: React.FC = () => {
  const { lembagaList, tambahLembaga, editLembaga, hapusLembaga, importCsvCollection } = useDesaData();

  const [modalOpen, setModalOpen] = useState(false);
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

  const openAddModal = () => {
    resetForm();
    setModalOpen(true);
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
    setModalOpen(true);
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
    setModalOpen(false);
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
    <div className="bg-white p-5 rounded-lg border border-slate-200 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-semibold text-base text-desa-dark">
          Daftar Lembaga Desa ({lembagaList.length})
        </h3>
        <div className="flex flex-wrap items-center gap-2">
          <ExportButtons
            collectionName="lembaga_desa"
            csvRows={csvRows}
            onImportRows={(rows) => importCsvCollection("lembaga_desa", rows)}
          />
          <AddIconButton onClick={openAddModal} title="Tambah Lembaga Desa" />
        </div>
      </div>

      <AdminModal
        open={modalOpen}
        title={editLembagaId ? "Edit Lembaga Desa" : "Tambah Lembaga Desa"}
        onClose={() => {
          setModalOpen(false);
          resetForm();
        }}
      >
        <form onSubmit={handleSaveLembaga} className="space-y-2.5">
          <input value={namaLembaga} onChange={(e) => setNamaLembaga(e.target.value)} placeholder="Singkatan (mis: BPD / PKK)" className="w-full p-2.5 border border-slate-300 rounded-md text-sm" required />
          <input value={kepanjangan} onChange={(e) => setKepanjangan(e.target.value)} placeholder="Kepanjangan Lembaga" className="w-full p-2.5 border border-slate-300 rounded-md text-sm" required />
          <input value={ketua} onChange={(e) => setKetua(e.target.value)} placeholder="Nama Ketua" className="w-full p-2.5 border border-slate-300 rounded-md text-sm" required />
          <div className="grid grid-cols-2 gap-2">
            <input value={sekretaris} onChange={(e) => setSekretaris(e.target.value)} placeholder="Sekretaris" className="w-full p-2.5 border border-slate-300 rounded-md text-sm" />
            <input value={bendahara} onChange={(e) => setBendahara(e.target.value)} placeholder="Bendahara" className="w-full p-2.5 border border-slate-300 rounded-md text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input type="number" value={jumlahAnggota} onChange={(e) => setJumlahAnggota(e.target.value)} placeholder="Jml Anggota" className="w-full p-2.5 border border-slate-300 rounded-md text-sm" />
            <input value={tahunBerdiri} onChange={(e) => setTahunBerdiri(e.target.value)} placeholder="Thn Berdiri" className="w-full p-2.5 border border-slate-300 rounded-md text-sm" />
          </div>
          <input value={alamatSekretariat} onChange={(e) => setAlamatSekretariat(e.target.value)} placeholder="Lokasi Sekretariat" className="w-full p-2.5 border border-slate-300 rounded-md text-sm" />
          <textarea value={deskripsi} onChange={(e) => setDeskripsi(e.target.value)} rows={2} placeholder="Deskripsi profil lembaga..." className="w-full p-2.5 border border-slate-300 rounded-md text-sm" />
          <textarea value={tugasText} onChange={(e) => setTugasText(e.target.value)} rows={2} placeholder="Tugas pokok (1 baris per poin)" className="w-full p-2.5 border border-slate-300 rounded-md text-sm" />
          <textarea value={programText} onChange={(e) => setProgramText(e.target.value)} rows={2} placeholder="Program kerja (1 baris per poin)" className="w-full p-2.5 border border-slate-300 rounded-md text-sm" />

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                setModalOpen(false);
                resetForm();
              }}
              className="px-4 py-2 rounded-md border border-slate-300 text-xs font-semibold text-slate-600"
            >
              Batal
            </button>
            <button type="submit" className="bg-desa-orange hover:bg-desa-orangeBright text-white px-4 py-2 rounded-md text-xs font-semibold">
              {editLembagaId ? "Update Lembaga" : "Simpan Lembaga"}
            </button>
          </div>
        </form>
      </AdminModal>

      <div className="divide-y divide-slate-200">
        {lembagaList.map((l) => (
          <div key={l._id} className="py-3 flex justify-between items-start gap-4 text-sm">
            <div className="space-y-0.5 min-w-0">
              <p className="font-semibold text-desa-dark">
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
  );
};

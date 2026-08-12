import { useState } from "react";
import { createPostingan } from "../../services/postinganService";
import "../../styles/MenuCreate.css";

function BlogCreate({ setCurrentPage }) {
  const [judul, setJudul] = useState("");
  const [konten, setKonten] = useState("");
  const [kontenPendek, setKontenPendek] = useState("");
  const [judulSeo, setJudulSeo] = useState("");
  const [deskripsiSeo, setDeskripsiSeo] = useState("");
  const [judulEn, setJudulEn] = useState("");
  const [kontenEn, setKontenEn] = useState("");
  const [kontenPendekEn, setKontenPendekEn] = useState("");
  const [judulSeoEn, setJudulSeoEn] = useState("");
  const [deskripsiSeoEn, setDeskripsiSeoEn] = useState("");
  const [gambar, setGambar] = useState(null);

  const handleSubmit = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      await createPostingan({
        userId: user.id,
        namaUser: user.nama,

        kategori: "Blog",
        tipe: "List",
        diposting_oleh: user.username,

        judul,
        judul_en: judulEn,

        slug: judul.toLowerCase().trim().replace(/\s+/g, "-"),

        konten,
        konten_en: kontenEn,

        konten_pendek: kontenPendek,
        konten_pendek_en: kontenPendekEn,

        gambar: "",

        judul_seo: judulSeo,
        judul_seo_en: judulSeoEn,

        deskripsi_seo: deskripsiSeo,
        deskripsi_seo_en: deskripsiSeoEn,

        status: "Pending",
      });

      alert("Postingan berhasil disimpan.");

      setCurrentPage("blogPage");
    } catch (err) {
      console.log(err);

      alert("Gagal menyimpan postingan.");
    }
  };

  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Buat Postingan</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Buat</h3>
        </div>

        <div className="create-body">
          {}

          <div className="form-group">
            <label>Judul</label>

            <input
              type="text"
              placeholder="Masukkan Judul Postingan"
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Judul (English)</label>

            <input
              type="text"
              placeholder="Enter Post Title"
              value={judulEn}
              onChange={(e) => setJudulEn(e.target.value)}
            />
          </div>

          {}

          <div className="form-group">
            <label>Konten</label>

            <textarea
              rows="8"
              placeholder="Masukkan Konten"
              value={konten}
              onChange={(e) => setKonten(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Konten (English)</label>

            <textarea
              rows="8"
              placeholder="Enter Content"
              value={kontenEn}
              onChange={(e) => setKontenEn(e.target.value)}
            />
          </div>

          {}

          <div className="form-group">
            <label>Konten Pendek</label>

            <textarea
              rows="4"
              placeholder="Masukkan Konten Pendek"
              value={kontenPendek}
              onChange={(e) => setKontenPendek(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Konten Pendek (English)</label>

            <textarea
              rows="4"
              placeholder="Enter Short Content"
              value={kontenPendekEn}
              onChange={(e) => setKontenPendekEn(e.target.value)}
            />
          </div>

          {}

          <div className="form-group">
            <label>Gambar</label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setGambar(e.target.files[0])}
            />
          </div>

          {}

          <div className="form-section-title">
            <h3>Setting SEO</h3>
          </div>

          <div className="form-group">
            <label>Judul SEO</label>

            <input
              type="text"
              placeholder="Masukkan Judul SEO"
              value={judulSeo}
              onChange={(e) => setJudulSeo(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Judul SEO (English)</label>

            <input
              type="text"
              placeholder="Enter SEO Title"
              value={judulSeoEn}
              onChange={(e) => setJudulSeoEn(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Deskripsi SEO</label>

            <textarea
              rows="5"
              placeholder="Masukkan Deskripsi SEO"
              value={deskripsiSeo}
              onChange={(e) => setDeskripsiSeo(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Deskripsi SEO (English)</label>

            <textarea
              rows="5"
              placeholder="Enter SEO Description"
              value={deskripsiSeoEn}
              onChange={(e) => setDeskripsiSeoEn(e.target.value)}
            />
          </div>

          <div className="form-button">
            <button className="btn-save" onClick={handleSubmit}>
              Simpan
            </button>

            <button
              className="btn-back-form"
              onClick={() => setCurrentPage("blogPage")}
            >
              Kembali
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BlogCreate;

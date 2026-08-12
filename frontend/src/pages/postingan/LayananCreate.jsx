import { useState } from "react";
import "../../styles/MenuCreate.css";
import { createLayanan } from "../../services/layananService";

function LayananCreate({ setCurrentPage }) {
  const [judul, setJudul] = useState("");
  const [judulEn, setJudulEn] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [deskripsiEn, setDeskripsiEn] = useState("");
  const [gambar, setGambar] = useState(null);
  const [tipe, setTipe] = useState("");
  const [preview, setPreview] = useState("");

  const handleSubmit = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const formData = new FormData();

      formData.append("judul", judul);
      formData.append("judul_en", judulEn);

      formData.append(
        "slug",
        judul
          .toLowerCase()
          .trim()
          .replace(/\s+/g, "-")
      );

      formData.append("deskripsi", deskripsi);
      formData.append("deskripsi_en", deskripsiEn);

      formData.append("tipe", tipe);
      formData.append("dibuat_oleh", user.nama);

      if (gambar) {
        formData.append("gambar", gambar);
      }

      await createLayanan(formData);

      alert("Layanan berhasil disimpan.");

      setCurrentPage("");

      setTimeout(() => {
        setCurrentPage("layananPage");
      }, 10);
    } catch (err) {
      console.log(err);

      alert("Gagal menyimpan layanan.");
    }
  };

  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Buat Layanan</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Buat</h3>
        </div>

        <div className="create-body">

          <div className="form-group">
            <label>Judul Layanan</label>

            <input
              type="text"
              placeholder="Masukkan Judul Layanan"
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Judul Layanan (English)</label>

            <input
              type="text"
              placeholder="Enter Service Title"
              value={judulEn}
              onChange={(e) => setJudulEn(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Deskripsi Layanan</label>

            <textarea
              rows="8"
              placeholder="Masukkan Deskripsi Layanan"
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Deskripsi Layanan (English)</label>

            <textarea
              rows="8"
              placeholder="Enter Service Description"
              value={deskripsiEn}
              onChange={(e) => setDeskripsiEn(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Upload Gambar</label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];

                if (file) {
                  setGambar(file);
                  setPreview(URL.createObjectURL(file));
                }
              }}
            />

            {preview && (
              <div style={{ marginTop: "15px" }}>
                <img
                  src={preview}
                  alt="Preview"
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                  }}
                />
              </div>
            )}
          </div>

          <div className="form-group">
            <label>Tipe Layanan</label>

            <select
              value={tipe}
              onChange={(e) => setTipe(e.target.value)}
            >
              <option value="">
                Pilih Tipe Layanan
              </option>

              <option value="Layanan">
                Layanan
              </option>

              <option value="Layanan Produk">
                Layanan Produk
              </option>
            </select>
          </div>

          <div className="form-button">
            <button
              className="btn-save"
              onClick={handleSubmit}
            >
              Simpan
            </button>

            <button
              className="btn-back-form"
              onClick={() => setCurrentPage("layananPage")}
            >
              Kembali
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default LayananCreate;
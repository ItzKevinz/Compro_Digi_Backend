import { useEffect, useState } from "react";
import "../../styles/MenuCreate.css";
import { getLayananById, updateLayanan } from "../../services/layananService";

function LayananEdit({ layananId, setCurrentPage }) {
  const [judul, setJudul] = useState("");
  const [judulEn, setJudulEn] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [deskripsiEn, setDeskripsiEn] = useState("");
  const [gambar, setGambar] = useState(null);
  const [preview, setPreview] = useState("");
  const [tipe, setTipe] = useState("");

  const loadLayanan = async () => {
    try {
      const data = await getLayananById(layananId);

      setJudul(data.judul);
      setDeskripsi(data.deskripsi);
      setTipe(data.tipe);
      setJudulEn(data.judul_en);
      setDeskripsiEn(data.deskripsi_en);

      setPreview(`http://localhost:5000/uploads/layanan/${data.gambar}`);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (layananId) {
      loadLayanan();
    }
  }, [layananId]);

  const handleSubmit = async () => {
    try {
      const formData = new FormData();

      formData.append("judul", judul);
      formData.append("judul_en", judulEn);

      formData.append("slug", judul.toLowerCase().trim().replace(/\s+/g, "-"));

      formData.append("deskripsi", deskripsi);
      formData.append("deskripsi_en", deskripsiEn);

      formData.append("tipe", tipe);

      if (gambar) {
        formData.append("gambar", gambar);
      }

      await updateLayanan(layananId, formData);

      alert("Layanan berhasil diperbarui.");

      setCurrentPage("layananPage");
    } catch (err) {
      console.log(err);

      alert("Gagal memperbarui layanan.");
    }
  };

  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Edit Layanan</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Edit</h3>
        </div>

        <div className="create-body">
          <div className="form-group">
            <label>Judul Layanan</label>

            <input
              type="text"
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Judul Layanan (English)</label>

            <input
              type="text"
              value={judulEn}
              onChange={(e) => setJudulEn(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Deskripsi Layanan</label>

            <textarea
              rows="8"
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Deskripsi Layanan (English)</label>

            <textarea
              rows="8"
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
              <div
                style={{
                  marginTop: "15px",
                }}
              >
                <img src={preview} alt="preview" className="preview-image" />
              </div>
            )}
          </div>

          <div className="form-group">
            <label>Tipe Layanan</label>

            <select value={tipe} onChange={(e) => setTipe(e.target.value)}>
              <option value="">Pilih Tipe</option>

              <option value="Layanan">Layanan</option>

              <option value="Layanan Produk">Layanan Produk</option>
            </select>
          </div>

          <div className="form-button">
            <button className="btn-save" onClick={handleSubmit}>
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

export default LayananEdit;

import "../../styles/MenuCreate.css";
import { useState } from "react";
import axios from "axios";

function SertifikatCreate({ setCurrentPage }) {
  const [nama, setNama] = useState("");

  const [gambar, setGambar] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleGambar = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setGambar(file);

    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    try {
      const formData = new FormData();

      formData.append("nama", nama);

      if (gambar) {
        formData.append("gambar", gambar);
      }

      await axios.post("http://localhost:5000/api/sertifikat", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Data berhasil ditambahkan");

      setCurrentPage("sertifikatPage");
    } catch (err) {
      console.log(err);

      alert("Gagal menambahkan data");
    }
  };

  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Tambah Sertifikat</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Tambah</h3>
        </div>

        <div className="create-body">
          <div className="form-group">
            <label>Nama Sertifikat</label>

            <input
              type="text"
              placeholder="Masukkan Nama Sertifikat"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Gambar Sertifikat</label>

            <label className="icon-upload-box">
              {preview ? (
                <img src={preview} alt="Preview" />
              ) : (
                <span>Pilih Gambar</span>
              )}

              <input
                type="file"
                accept="image/*"
                className="input-file"
                onChange={handleGambar}
              />
            </label>
          </div>

          <div className="form-button">
            <button className="btn-save" onClick={handleSubmit}>
              Simpan
            </button>

            <button
              className="btn-back-form"
              onClick={() => setCurrentPage("sertifikatPage")}
            >
              Kembali
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SertifikatCreate;

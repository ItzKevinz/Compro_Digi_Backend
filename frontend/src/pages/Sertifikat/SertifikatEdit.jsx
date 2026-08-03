import "../../styles/MenuCreate.css";
import { useEffect, useState } from "react";
import axios from "axios";

function SertifikatEdit({ selectedSertifikat, setCurrentPage }) {
  const [nama, setNama] = useState("");
  const [gambar, setGambar] = useState(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (selectedSertifikat) {
      setNama(selectedSertifikat.nama);
      setPreview(`http://localhost:5000${selectedSertifikat.gambar}`);
    }
  }, [selectedSertifikat]);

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

      await axios.put(
        `http://localhost:5000/api/sertifikat/${selectedSertifikat.id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      alert("Data berhasil diupdate");

      setCurrentPage("sertifikatPage");
    } catch (err) {
      console.log(err);
      alert("Gagal update data");
    }
  };

  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Edit Sertifikat</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Edit</h3>
        </div>

        <div className="create-body">
          <div className="form-group">
            <label>Nama Sertifikat</label>

            <input
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Upload Gambar Sertifikat</label>

            <label className="icon-upload-box">
              {preview ? (
                <img src={preview} alt="Preview" />
              ) : (
                <span>Pilih Gambar</span>
              )}

              <input
                type="file"
                className="input-file"
                accept="image/*"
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

export default SertifikatEdit;

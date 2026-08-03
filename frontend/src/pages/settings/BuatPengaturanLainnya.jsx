import { useState } from "react";
import axios from "axios";
import "../../styles/BuatPengaturanLainnya.css";

function BuatPengaturanLainnya({ setCurrentPage }) {
  const [namaSetting, setNamaSetting] = useState("");
  const [gambar, setGambar] = useState(null);
  const [preview, setPreview] = useState("");

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setGambar(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const simpanData = async () => {
    try {
      const formData = new FormData();
      const user = JSON.parse(localStorage.getItem("user"));

      formData.append("userId", user.id);
      formData.append("namaUser", user.nama);

      formData.append("nama_setting", namaSetting);
      formData.append("gambar", gambar);

      await axios.post("http://localhost:5000/api/settings", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Berhasil disimpan!");

      setCurrentPage("pengaturanLainnya");
    } catch (err) {
      console.log(err);
      alert("Gagal menyimpan.");
    }
  };

  return (
    <div className="buat-setting-page">
      <div className="page-header">
        <h2>Buat Pengaturan Lainnya</h2>
      </div>

      <div className="setting-form-card">
        <div className="card-title">
          <h3>Buat</h3>
        </div>

        <div className="card-body">
          <div className="form-group">
            <label>Nama Pengaturan</label>

            <input
              type="text"
              value={namaSetting}
              placeholder="Masukkan Nama Pengaturan"
              onChange={(e) => setNamaSetting(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Upload Gambar Isi Pengaturan</label>

            <input type="file" onChange={handleImage} />
          </div>

          {preview && (
            <div className="preview-image">
              <img src={preview} alt="" />
            </div>
          )}

          <div className="button-area">
            <button className="btn-save" onClick={simpanData}>
              Simpan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BuatPengaturanLainnya;

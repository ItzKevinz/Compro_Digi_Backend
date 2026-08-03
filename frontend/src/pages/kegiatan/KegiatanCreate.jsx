import "../../styles/MenuCreate.css";
import { useState } from "react";
import axios from "axios";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/material_blue.css";

function KegiatanCreate({ setCurrentPage }) {
  const [deskripsi, setDeskripsi] = useState("");
  const [tipe, setTipe] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [foto, setFoto] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("deskripsi", deskripsi);
      formData.append("tipe", tipe);
      formData.append("tanggal", tanggal);
      formData.append("foto", foto);

      await axios.post("http://localhost:5000/api/kegiatan", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Kegiatan berhasil ditambahkan.");

      setCurrentPage("kegiatanPage");
    } catch (err) {
      console.log(err);

      alert("Gagal menambahkan kegiatan.");
    }
  };

  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Tambah Kegiatan</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Tambah</h3>
        </div>

        <form className="create-body" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Deskripsi Kegiatan</label>

            <input
              type="text"
              className="form-input"
              placeholder="Masukkan Deskripsi Kegiatan"
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Tipe</label>

            <select
              className="form-input"
              value={tipe}
              onChange={(e) => setTipe(e.target.value)}
              required
            >
              <option value="">Pilih Tipe</option>
              <option value="Gambar">Gambar</option>
              <option value="Video">Video</option>
            </select>
          </div>

          <div className="form-group">
  <label>Tanggal Kegiatan</label>

  <Flatpickr
    value={tanggal}
    options={{
      dateFormat: "Y-m-d",
      allowInput: false,
      disableMobile: true,
    }}
    onChange={(selectedDates, dateStr) => {
      setTanggal(dateStr);
    }}
    className="form-input"
    placeholder="Pilih Tanggal Kegiatan"
  />
</div>

          <div className="form-group">
            <label>Foto Kegiatan</label>

            <input
              type="file"
              className="form-input"
              accept="image/*"
              onChange={(e) => setFoto(e.target.files[0])}
              required
            />
          </div>

          <div className="button-group">
            <button type="submit" className="btn-save">
              Simpan
            </button>

            <button
              type="button"
              className="btn-cancel"
              onClick={() => setCurrentPage("kegiatanPage")}
            >
              Kembali
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default KegiatanCreate;

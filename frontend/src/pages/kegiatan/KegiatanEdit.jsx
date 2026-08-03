import "../../styles/MenuCreate.css";
import { useState, useEffect } from "react";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/material_blue.css";
import axios from "axios";

function KegiatanEdit({ selectedKegiatan, setCurrentPage }) {
  const [deskripsi, setDeskripsi] = useState("");
  const [tipe, setTipe] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [preview, setPreview] = useState("");
  const [foto, setFoto] = useState(null);

  useEffect(() => {
    if (selectedKegiatan) {
      setDeskripsi(selectedKegiatan.deskripsi);
      setTipe(selectedKegiatan.tipe);
      setTanggal(selectedKegiatan.tanggal);

      setPreview(
        `http://localhost:5000/uploads/kegiatan/${selectedKegiatan.foto}`,
      );
    }
  }, [selectedKegiatan]);

  const updateKegiatan = async () => {
    try {
      const formData = new FormData();

      formData.append("deskripsi", deskripsi);
      formData.append("tipe", tipe);
      formData.append("tanggal", tanggal);

      if (foto) {
        formData.append("foto", foto);
      }

      await axios.put(
        `http://localhost:5000/api/kegiatan/${selectedKegiatan.id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      alert("Kegiatan berhasil diperbarui.");

      setCurrentPage("kegiatanPage");
    } catch (err) {
      console.log(err);
      alert("Gagal mengubah kegiatan.");
    }
  };

  if (!selectedKegiatan) {
    return (
      <div className="menu-page">
        <div className="page-title">
          <h2>Edit Kegiatan</h2>
        </div>

        <div className="create-card">
          <div className="create-body">
            <h3>Data tidak ditemukan.</h3>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Edit Kegiatan</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Edit</h3>
        </div>

        <div className="create-body">
          <div className="form-group">
            <label>Deskripsi Kegiatan</label>

            <input
              type="text"
              className="form-input"
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Tipe</label>

            <select
              className="form-input"
              value={tipe}
              onChange={(e) => setTipe(e.target.value)}
            >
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
              onChange={(e) => {
                const file = e.target.files[0];

                if (!file) return;

                setFoto(file);
                setPreview(URL.createObjectURL(file));
              }}
            />

            <br />

            {preview && <img src={preview} alt="" className="preview-image" />}
          </div>

          <div className="button-group">
            <button className="btn-save" onClick={updateKegiatan}>
              Simpan
            </button>

            <button
              className="btn-cancel"
              onClick={() => setCurrentPage("kegiatanPage")}
            >
              Kembali
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default KegiatanEdit;

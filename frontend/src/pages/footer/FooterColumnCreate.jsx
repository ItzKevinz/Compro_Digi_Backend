import "../../styles/HomeMitra.css";
import { useState } from "react";
import axios from "axios";

function FooterColumnCreate({ setCurrentPage }) {
  const [nama, setNama] = useState("");
  const [footerColumn, setFooterColumn] = useState("");

  const handleSubmit = async () => {

    if (!nama || !footerColumn) {
      alert("Semua field wajib diisi.");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/footer-columns", {
        nama,
        footer_column: footerColumn,
      });

      alert("Footer Column berhasil ditambahkan.");

      setCurrentPage("footerColumnPage");
    } catch (err) {
      console.log(err);

      alert("Gagal menambahkan data.");
    }
  };
  return (
    <div className="mitra-page">
  <div className="mitra-header">
    <h1>Tambah Footer Column</h1>
  </div>

  <div className="mitra-card">
    <div className="mitra-card-title">
      Form Tambah Footer Column
    </div>

    <div className="mitra-card-body">

      <div className="mitra-form-group">
        <label>Nama Footer Column</label>

        <input
          className="mitra-input"
          type="text"
          placeholder="Masukkan Nama Footer Column"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />
      </div>

      <div className="mitra-form-group">
        <label>Column</label>

        <select
          className="mitra-input"
          value={footerColumn}
          onChange={(e) => setFooterColumn(e.target.value)}
        >
          <option value="">Pilih Column</option>
          <option value="Footer Column 1">Footer Column 1</option>
          <option value="Footer Column 2">Footer Column 2</option>
          <option value="Footer Column 3">Footer Column 3</option>
          <option value="Footer Column 4">Footer Column 4</option>
        </select>
      </div>

      <div className="button-area">
        <button
          className="btn-save"
          onClick={handleSubmit}
        >
          Simpan
        </button>

        <button
          className="btn-secondary"
          onClick={() => setCurrentPage("footerColumnPage")}
        >
          Kembali
        </button>
      </div>

    </div>
  </div>
</div>
  );
}

export default FooterColumnCreate;

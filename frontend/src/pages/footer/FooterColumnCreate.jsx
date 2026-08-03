import "../../styles/FooterColumnCreate.css";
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
    <div className="footer-create-page">
      {/* TITLE */}

      <div className="page-title">
        <h2>Tambah Footer Column</h2>
      </div>

      {/* CARD */}

      <div className="create-card">
        <div className="create-header">
          <h3>Form Tambah Footer Column</h3>
        </div>

        <div className="create-body">
          {/* Nama */}

          <div className="form-group">
            <label>Nama Footer Column</label>

            <input
              type="text"
              placeholder="Masukkan Nama Footer Column"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
            />
          </div>

          {/* Column */}

          <div className="form-group">
            <label>Column</label>

            <select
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

          {/* BUTTON */}

          <div className="form-button">
<button
    className="btn-save"
    onClick={handleSubmit}
>
    Simpan
</button>

            <button
              className="btn-back-form"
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

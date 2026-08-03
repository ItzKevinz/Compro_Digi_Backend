import "../../styles/FooterColumnEdit.css";
import { useState } from "react";
import axios from "axios";

function FooterColumnEdit({ setCurrentPage, selectedFooterColumn }) {
  const [nama, setNama] = useState(selectedFooterColumn?.nama || "");

  const [column, setColumn] = useState(
    selectedFooterColumn?.footer_column || "Footer Column 1",
  );

  const handleUpdate = async () => {
    if (!nama || !column) {
      alert("Semua field wajib diisi.");

      return;
    }

    try {
      await axios.put(
        `http://localhost:5000/api/footer-columns/${selectedFooterColumn.id}`,

        {
          nama,
          footer_column: column,
        },
      );

      alert("Footer Column berhasil diupdate.");

      setCurrentPage("footerColumnPage");
    } catch (err) {
      console.log(err);

      alert("Gagal update data.");
    }
  };

  return (
    <div className="footer-edit-page">
      {/* PAGE TITLE */}

      <div className="page-title-box">
        <h2>Edit Footer Column</h2>
      </div>

      {/* CARD */}

      <div className="edit-card">
        <div className="card-header">
          <h3>Edit</h3>
        </div>

        <div className="card-body">
          <div className="form-group">
            <label>Nama Footer Column</label>

            <input
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Column</label>

            <select value={column} onChange={(e) => setColumn(e.target.value)}>
              <option>Footer Column 1</option>
              <option>Footer Column 2</option>
              <option>Footer Column 3</option>
              <option>Footer Column 4</option>
            </select>
          </div>

<div className="form-button">

    <button
        className="btn-save"
        onClick={handleUpdate}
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

export default FooterColumnEdit;

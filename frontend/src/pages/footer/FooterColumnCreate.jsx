import "../../styles/HomeMitra.css";
import { useState, useEffect } from "react";
import axios from "axios";

function FooterColumnCreate({ setCurrentPage }) {
  const [nama, setNama] = useState("");
  const [namaEn, setNamaEn] = useState("");
  const [footerColumn, setFooterColumn] = useState("");

  const [footerList, setFooterList] = useState([]);


  const loadFooter = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/footer?type=settings"
      );

      setFooterList(res.data);
    } catch (err) {
      console.log("Gagal mengambil data footer:", err);
    }
  };


  useEffect(() => {
    loadFooter();
  }, []);


  const handleSubmit = async () => {
    if (!nama || !namaEn || !footerColumn) {
      alert("Semua field wajib diisi.");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/footer-columns",
        {
          nama,
          nama_en: namaEn,
          footer_column: footerColumn,
        }
      );

      alert("Footer Column berhasil ditambahkan.");

      setCurrentPage("footerColumnPage");
    } catch (err) {
      console.log(err);
      console.log(err.response?.data);

      alert(
        err.response?.data?.message ||
          "Gagal menambahkan data."
      );
    }
  };


  return (
    <div className="mitra-page">

      {/* ====================================
          HEADER
      ==================================== */}

      <div className="mitra-header">
        <h1>Tambah Footer Column</h1>
      </div>

      {/* ====================================
          CARD
      ==================================== */}

      <div className="mitra-card">

        <div className="mitra-card-title">
          Form Tambah Footer Column
        </div>

        <div className="mitra-card-body">

          {/* ====================================
              NAMA FOOTER COLUMN
          ==================================== */}

          <div className="mitra-form-group">
            <label>Nama Footer Column</label>

            <input
              className="mitra-input"
              type="text"
              placeholder="Masukkan Nama Footer Column"
              value={nama}
              onChange={(e) =>
                setNama(e.target.value)
              }
            />
          </div>

          {/* ====================================
              NAMA ENGLISH
          ==================================== */}

          <div className="mitra-form-group">
            <label>
              Nama Footer Column (English)
            </label>

            <input
              className="mitra-input"
              type="text"
              placeholder="Enter Footer Column Name"
              value={namaEn}
              onChange={(e) =>
                setNamaEn(e.target.value)
              }
            />
          </div>

          {/* ====================================
              PARENT COLUMN
          ==================================== */}

          <div className="mitra-form-group">
            <label>Column</label>

            <select
              className="mitra-input"
              value={footerColumn}
              onChange={(e) =>
                setFooterColumn(e.target.value)
              }
            >
              <option value="">
                Pilih Column
              </option>

              {footerList.map((item) => (
                <option
                  key={item.id}
                  value={item.nama}
                >
                  {item.nama}
                </option>
              ))}
            </select>
          </div>

          {/* ====================================
              BUTTON
          ==================================== */}

          <div className="button-area">

            <button
              className="btn-save"
              onClick={handleSubmit}
            >
              Simpan
            </button>

            <button
              className="btn-secondary"
              onClick={() =>
                setCurrentPage("footerColumnPage")
              }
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
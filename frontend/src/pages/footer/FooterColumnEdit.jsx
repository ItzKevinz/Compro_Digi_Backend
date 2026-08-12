import "../../styles/FooterColumnEdit.css";
import { useState, useEffect } from "react";
import axios from "axios";

function FooterColumnEdit({
  setCurrentPage,
  selectedFooterColumn,
}) {
  const [nama, setNama] = useState(
    selectedFooterColumn?.nama || ""
  );

  const [namaEn, setNamaEn] = useState(
    selectedFooterColumn?.nama_en || ""
  );

  const [column, setColumn] = useState(
    selectedFooterColumn?.footer_column || ""
  );

  const [footerList, setFooterList] = useState([]);


  const loadFooter = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/footer"
      );

      setFooterList(res.data);
    } catch (err) {
      console.log("Gagal mengambil data footer:", err);
    }
  };

  useEffect(() => {
    loadFooter();
  }, []);


  const handleUpdate = async () => {
    if (!nama || !namaEn || !column) {
      alert("Semua field wajib diisi.");
      return;
    }

    try {
      await axios.put(
        `http://localhost:5000/api/footer-columns/${selectedFooterColumn.id}`,
        {
          nama,
          nama_en: namaEn,
          footer_column: column,
        }
      );

      alert("Footer Column berhasil diupdate.");

      setCurrentPage("footerColumnPage");
    } catch (err) {
      console.log(err);
      console.log(err.response?.data);

      alert(
        err.response?.data?.message ||
        "Gagal update data."
      );
    }
  };

  return (
    <div className="footer-edit-page">

      <div className="page-title-box">
        <h2>Edit Footer Column</h2>
      </div>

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
              onChange={(e) =>
                setNama(e.target.value)
              }
            />

          </div>


          <div className="form-group">

            <label>
              Nama Footer Column (English)
            </label>

            <input
              type="text"
              placeholder="Enter Footer Column Name"
              value={namaEn}
              onChange={(e) =>
                setNamaEn(e.target.value)
              }
            />

          </div>


          <div className="form-group">

            <label>Column</label>

            <select
              value={column}
              onChange={(e) =>
                setColumn(e.target.value)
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

          <div className="form-button">

            <button
              className="btn-save"
              onClick={handleUpdate}
            >
              Simpan
            </button>

            <button
              className="btn-back-form"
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

export default FooterColumnEdit;
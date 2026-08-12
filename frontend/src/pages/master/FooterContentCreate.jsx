import { useEffect, useState } from "react";
import axios from "axios";

function FooterContentCreate({
  footerColumnId,
  setCurrentPage,
}) {
  const [footerColumn, setFooterColumn] = useState(null);

  const [nama, setNama] = useState("");
  const [isi, setIsi] = useState("");
  const [isiEn, setIsiEn] = useState("");
  const [gambar, setGambar] = useState(null);

  const [loading, setLoading] = useState(true);

  // ==========================
  // LOAD FOOTER COLUMN
  // ==========================

  const loadFooterColumn = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/footer-columns/${footerColumnId}`
      );

      setFooterColumn(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (footerColumnId) {
      loadFooterColumn();
    }
  }, [footerColumnId]);

  // ==========================
  // SUBMIT
  // ==========================

  const handleSubmit = async () => {
    if (!nama || !isi) {
      alert("Nama dan isi konten wajib diisi.");
      return;
    }

    if (!footerColumn?.footer_column) {
      alert("Footer Column tidak ditemukan.");
      return;
    }

    try {
      const formData = new FormData();

      formData.append("nama", nama);
      formData.append("isi", isi);
      formData.append("isi_en", isiEn);

      // Column otomatis
      formData.append(
        "footer_column",
        footerColumn.footer_column
      );

      if (gambar) {
        formData.append("gambar", gambar);
      }

      await axios.post(
        "http://localhost:5000/api/footer",
        formData
      );

      alert("Konten Footer berhasil ditambahkan.");

      // Kembali ke halaman content column
      setCurrentPage(
        `footerContent_${footerColumnId}`
      );

    } catch (err) {
      console.log(err);
      console.log(err.response?.data);

      alert(
        err.response?.data?.message ||
          "Gagal menambahkan konten."
      );
    }
  };

  // ==========================
  // LOADING
  // ==========================

  if (loading) {
    return <h3>Loading...</h3>;
  }

  if (!footerColumn) {
    return <h3>Footer Column tidak ditemukan.</h3>;
  }

  // ==========================
  // UI
  // ==========================

  return (
    <div className="footer-content-page">

      <div className="page-title">
        <h2>
          Tambah Konten {footerColumn.nama}
        </h2>
      </div>

      <div className="create-card">

        <div className="create-header">
          <h3>Form Tambah Konten</h3>
        </div>

        <div className="create-body">

          {/* NAMA */}
          <div className="form-group">
            <label>Nama Konten</label>

            <input
              type="text"
              placeholder="Contoh: Alamat"
              value={nama}
              onChange={(e) =>
                setNama(e.target.value)
              }
            />
          </div>

          {/* ISI */}
          <div className="form-group">
            <label>Isi Konten</label>
            <textarea
              rows="5"
              placeholder="Masukkan isi konten"
              value={isi}
              onChange={(e) =>
                setIsi(e.target.value)
              }
            />
          </div>

          {/* ENGLISH */}
          <div className="form-group">
            <label>Isi Konten (English)</label>
            <textarea
              rows="5"
              placeholder="Enter content"
              value={isiEn}
              onChange={(e) =>
                setIsiEn(e.target.value)
              }
            />
          </div>

          {/* GAMBAR */}
          <div className="form-group">
            <label>Gambar</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setGambar(e.target.files[0])
              }
            />
          </div>

          {/* COLUMN */}
          <div className="form-group">
            <label>Column</label>
            <input
              type="text"
              value={footerColumn.footer_column || ""}
              readOnly
            />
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
              onClick={() =>
                setCurrentPage(
                  `footerContent_${footerColumnId}`
                )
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

export default FooterContentCreate;
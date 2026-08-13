import "../../styles/FooterContentEdit.css";
import { useState } from "react";
import axios from "axios";

function FooterContentEdit({
  setCurrentPage,
  selectedFooter,
  footerColumnId,
}) {
  const [nama, setNama] = useState(
    selectedFooter?.nama || ""
  );

  const [isi, setIsi] = useState(
    selectedFooter?.isi || ""
  );

  const [isiEn, setIsiEn] = useState(
    selectedFooter?.isi_en || ""
  );

  const [gambar, setGambar] = useState(null);

  const [loading, setLoading] = useState(false);


  const handleUpdate = async () => {
    if (!nama || !isi) {
      alert("Nama dan isi konten wajib diisi.");
      return;
    }

    // Pastikan data footer column masih ada
    if (!selectedFooter?.footer_column) {
      alert("Footer Column tidak ditemukan.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();


      formData.append("nama", nama);
      formData.append("isi", isi);
      formData.append("isi_en", isiEn);


      formData.append(
        "footer_column",
        selectedFooter.footer_column
      );


      if (gambar) {
        formData.append("gambar", gambar);
      }


      await axios.put(
        `http://localhost:5000/api/footer/${selectedFooter.id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Konten Footer berhasil diupdate.");

      // Kembali ke halaman content column
      setCurrentPage(
        `footerContent_${footerColumnId}`
      );

    } catch (err) {
      console.log(err);
      console.log(err.response?.data);

      alert(
        err.response?.data?.message ||
          "Gagal mengupdate konten footer."
      );
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="footer-content-edit-page">

      {/* ====================================
          PAGE TITLE
      ==================================== */}

      <div className="page-title-box">
        <h2>Edit Konten Footer</h2>
      </div>

      {/* ====================================
          FORM CARD
      ==================================== */}

      <div className="edit-card">

        <div className="card-header">
          <h3>
            Edit Konten {selectedFooter?.nama || ""}
          </h3>
        </div>

        <div className="card-body">

          {/* ====================================
              NAMA
          ==================================== */}

          <div className="form-group">
            <label>Nama Konten</label>

            <input
              type="text"
              value={nama}
              onChange={(e) =>
                setNama(e.target.value)
              }
              placeholder="Masukkan nama konten"
            />
          </div>

          {/* ====================================
              ISI INDONESIA
          ==================================== */}

          <div className="form-group">
            <label>Isi Konten</label>

            <textarea
              value={isi}
              onChange={(e) =>
                setIsi(e.target.value)
              }
              placeholder="Masukkan isi konten"
              rows="6"
            />
          </div>

          {/* ====================================
              ISI ENGLISH
          ==================================== */}

          <div className="form-group">
            <label>Isi Konten (English)</label>

            <textarea
              value={isiEn}
              onChange={(e) =>
                setIsiEn(e.target.value)
              }
              placeholder="Enter content"
              rows="6"
            />
          </div>

          {/* ====================================
              GAMBAR
          ==================================== */}

          <div className="form-group">
            <label>Gambar</label>

            {selectedFooter?.gambar && (
              <div className="current-image">
                <p>Gambar saat ini:</p>

                <img
                  src={`http://localhost:5000/uploads/settings/${selectedFooter.gambar}`}
                  alt={selectedFooter.nama}
                />
              </div>
            )}

            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setGambar(e.target.files[0])
              }
            />

            <small>
              Kosongkan jika tidak ingin mengganti gambar.
            </small>
          </div>

          {/* ====================================
              COLUMN
          ==================================== */}

          <div className="form-group">
            <label>Column</label>

            <input
              type="text"
              value={
                selectedFooter?.footer_column || ""
              }
              readOnly
            />
          </div>

          {/* ====================================
              BUTTON
          ==================================== */}

          <div className="form-button">

            <button
              className="btn-save"
              onClick={handleUpdate}
              disabled={loading}
            >
              {loading
                ? "Menyimpan..."
                : "Simpan"}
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

export default FooterContentEdit;
import "../../styles/MenuCreate.css";
import { useState } from "react";
import { createPostinganMenu } from "../../services/postinganMenuService";

function SemuaPostinganCreate({ setCurrentPage }) {
  const [nama, setNama] = useState("");
  const [slug, setSlug] = useState("");
  const [urutan, setUrutan] = useState(1);
  const [status, setStatus] = useState("Publish");

  const generateSlug = (text) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "")
      .replace(/--+/g, "-");
  };

  const handleSubmit = async () => {
    try {
      if (!nama || !slug) {
        alert("Lengkapi data terlebih dahulu.");
        return;
      }

      await createPostinganMenu({
        nama,
        slug,
        urutan,
        status,
      });

      alert("Menu postingan berhasil ditambahkan.");

      setCurrentPage("semuaPostinganPage");
    } catch (err) {
      console.log(err);

      alert("Gagal menambahkan menu postingan.");
    }
  };

  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Tambah Postingan</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Tambah</h3>
        </div>

        <div className="create-body">
          <div className="form-group">
            <label>Judul</label>

            <input
              type="text"
              value={nama}
              placeholder="Masukkan Judul"
              onChange={(e) => {
                setNama(e.target.value);
                setSlug(generateSlug(e.target.value));
              }}
            />
          </div>

          <div className="form-group">
            <label>Slug</label>

            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Urutan</label>

            <input
              type="number"
              value={urutan}
              onChange={(e) => setUrutan(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Status</label>

            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="Publish">Publish</option>
              <option value="Draft">Draft</option>
            </select>
          </div>

          <div className="form-button">
            <button className="btn-save" onClick={handleSubmit}>
              Simpan
            </button>

            <button
              className="btn-back-form"
              onClick={() => setCurrentPage("semuaPostinganPage")}
            >
              Kembali
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SemuaPostinganCreate;

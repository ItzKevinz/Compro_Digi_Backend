import "../../styles/MenuCreate.css";
import { useEffect, useState } from "react";
import {
  getPostinganMenuById,
  updatePostinganMenu,
} from "../../services/postinganMenuService";

function SemuaPostinganEdit({
  setCurrentPage,
  selectedPostingan,
}) {
  const [judul, setJudul] = useState("");
  const [slug, setSlug] = useState("");
  const [urutan, setUrutan] = useState(1);
  const [tampilkan, setTampilkan] = useState("");

  useEffect(() => {
    if (selectedPostingan) {
      loadPostingan();
    }
  }, [selectedPostingan]);

  const loadPostingan = async () => {
    try {
      const res = await getPostinganMenuById(selectedPostingan);

      const data = res.data;

      setJudul(data.nama);
      setSlug(data.slug);
      setUrutan(data.urutan);
      setTampilkan(data.status === "Publish" ? "Ya" : "Tidak");
    } catch (err) {
      console.log(err);
    }
  };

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
      if (!judul || !slug) {
        alert("Lengkapi data terlebih dahulu.");
        return;
      }

      await updatePostinganMenu(selectedPostingan, {
        nama: judul,
        slug,
        urutan,
        status: tampilkan === "Ya" ? "Publish" : "Draft",
      });

      alert("Postingan berhasil diupdate.");

      setCurrentPage("semuaPostinganPage");
    } catch (err) {
      console.log(err);
      alert("Gagal update postingan.");
    }
  };

  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Edit Postingan</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Edit</h3>
        </div>

        <div className="create-body">
          <div className="form-group">
            <label>Judul</label>

            <input
              type="text"
              value={judul}
              onChange={(e) => {
                setJudul(e.target.value);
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
              min="1"
              value={urutan}
              onChange={(e) => setUrutan(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Tampilkan?</label>

            <select
              value={tampilkan}
              onChange={(e) => setTampilkan(e.target.value)}
            >
              <option value="">Pilih</option>
              <option value="Ya">Ya</option>
              <option value="Tidak">Tidak</option>
            </select>
          </div>

          <div className="form-button">
            <button
              className="btn-save"
              onClick={handleSubmit}
            >
              Update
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

export default SemuaPostinganEdit;
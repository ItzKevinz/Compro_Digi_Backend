import "../../styles/MenuCreate.css";
import { useEffect, useState } from "react";
import { getPageTemplates } from "../../services/pageTemplatesService";
import {
  getHalamanById,
  updateHalaman,
} from "../../services/halamanService";

function HalamanEdit({ setCurrentPage, selectedHalaman }) {
  const [judul, setJudul] = useState("");
  const [menu, setMenu] = useState("");
  const [slug, setSlug] = useState("");
  const [urutan, setUrutan] = useState(1);
  const [tampilkan, setTampilkan] = useState("");
  const [templateId, setTemplateId] = useState("");

  const [templates, setTemplates] = useState([]);

  useEffect(() => {
    loadTemplates();
  }, []);

  useEffect(() => {
    if (selectedHalaman) {
      loadHalaman();
    }
  }, [selectedHalaman]);

  const loadTemplates = async () => {
    try {
      const data = await getPageTemplates();
      setTemplates(data);
    } catch (err) {
      console.log(err);
    }
  };

  const loadHalaman = async () => {
    try {
      const res = await getHalamanById(selectedHalaman);

      const data = res.data;

      setJudul(data.nama);
      setMenu(data.menu);
      setSlug(data.slug);
      setUrutan(data.urutan);
      setTemplateId(data.template_id);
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
      if (!judul || !slug || !menu || !templateId) {
        alert("Lengkapi data terlebih dahulu.");
        return;
      }

      await updateHalaman(selectedHalaman, {
        template_id: templateId,
        nama: judul,
        slug,
        menu,
        icon: "",
        urutan,
        status: tampilkan === "Ya" ? "Publish" : "Draft",
      });

      alert("Halaman berhasil diupdate.");

      setCurrentPage("halamanPage");
    } catch (err) {
      console.log(err);
      alert("Gagal update halaman.");
    }
  };

  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Edit Halaman</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Edit</h3>
        </div>

        <div className="create-body">
          <div className="form-group">
            <label>Judul Halaman</label>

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
            <label>Menu</label>

            <select
              value={menu}
              onChange={(e) => setMenu(e.target.value)}
            >
              <option value="">Pilih Menu</option>
              <option>Blog</option>
              <option>FAQ</option>
              <option>Home - Tentang Digi</option>
              <option>Karir</option>
              <option>Kegiatan</option>
              <option>Layanan</option>
              <option>Mitra</option>
              <option>Produk</option>
              <option>Sertifikasi</option>
              <option>Visi Misi</option>
            </select>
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
            <label>Tampilkan Halaman?</label>

            <select
              value={tampilkan}
              onChange={(e) => setTampilkan(e.target.value)}
            >
              <option value="">Pilih</option>
              <option value="Ya">Ya</option>
              <option value="Tidak">Tidak</option>
            </select>
          </div>

          <div className="form-group">
            <label>Template</label>

            <select
              value={templateId}
              onChange={(e) => setTemplateId(e.target.value)}
            >
              <option value="">Pilih Template</option>

              {templates.map((template) => (
                <option key={template.id} value={template.id}>
                  {template.name}
                </option>
              ))}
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
              onClick={() => setCurrentPage("halamanPage")}
            >
              Kembali
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HalamanEdit;
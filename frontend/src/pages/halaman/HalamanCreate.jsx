import "../../styles/MenuCreate.css";
import { useEffect, useState } from "react";
import { getPageTemplates } from "../../services/pageTemplatesService";
import { createHalaman } from "../../services/halamanService";

function HalamanCreate({ setCurrentPage }) {
  const [judul, setJudul] = useState("");
  const [menu, setMenu] = useState("");
  const [slug, setSlug] = useState("");
  const [urutan, setUrutan] = useState(1);
  const [tampilkan, setTampilkan] = useState("");
  const [templateId, setTemplateId] = useState("");

  const [templates, setTemplates] = useState([]);

  useEffect(() => {
    if (menu) {
      loadTemplates(menu);
    } else {
      setTemplates([]);
      setTemplateId("");
    }
  }, [menu]);

  const loadTemplates = async (menu) => {
    try {
      console.log("Menu dipilih:", menu);
      const data = await getPageTemplates(menu);

      setTemplates(data);

      console.log("Template :", data);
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

      await createHalaman({
        template_id: templateId,

        nama: judul,

        slug,

        menu,

        icon: "",

        urutan,

        status: "Pending"
      });

      alert("Halaman berhasil ditambahkan.");

      setCurrentPage("halamanPage");
    } catch (err) {
      console.log(err);

      alert("Gagal menyimpan halaman.");
    }
  };

  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Tambah Halaman</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Tambah</h3>
        </div>

        <div className="create-body">
          {/* Judul */}

          <div className="form-group">
            <label>Judul Halaman</label>

            <input
              type="text"
              placeholder="Masukkan Nama"
              value={judul}
              onChange={(e) => {
                const value = e.target.value;

                setJudul(value);

                setSlug(generateSlug(value));
              }}
            />
          </div>

          {/* Menu */}

          <div className="form-group">
            <label>Menu</label>

            <select
              value={menu}
              onChange={(e) => {
                setMenu(e.target.value);
                setTemplateId("");
              }}
            >
              <option value="">Pilih Menu</option>

              <option value="Pengaturan Umum">Pengaturan Umum</option>

              <option value="Postingan">Postingan</option>
            </select>
          </div>

          {/* Slug */}

          <div className="form-group">
            <label>Slug</label>

            <input
              type="text"
              placeholder="Slug Otomatis"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
            />
          </div>

          {/* Urutan */}

          <div className="form-group">
            <label>Urutan</label>

            <input
              type="number"
              min="1"
              placeholder="Masukkan Urutan"
              value={urutan}
              onChange={(e) => setUrutan(e.target.value)}
            />
          </div>

          {/* tampilkan */}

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

          {/* Template */}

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
            <button className="btn-save" onClick={handleSubmit}>
              Simpan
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

export default HalamanCreate;

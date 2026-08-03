import "../../styles/MenuCreate.css";
import { useEffect, useState } from "react";
import axios from "axios";

function MenuEdit({ setCurrentPage, selectedMenu }) {
  const [namaMenu, setNamaMenu] = useState("");
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState("");
  const [submenus, setSubmenus] = useState([]);

  useEffect(() => {
    if (selectedMenu) {
      loadMenu();
    }
  }, []);

  const loadMenu = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/menus/${selectedMenu.id}`
      );

      setNamaMenu(res.data.nama_menu);
      setUrl(res.data.url);
      setStatus(res.data.status);
      setSubmenus(res.data.submenu || []);
    } catch (err) {
      console.log(err);
      alert("Gagal mengambil data menu.");
    }
  };

  const tambahSubMenu = () => {
    setSubmenus([
      ...submenus,
      {
        nama_submenu: "",
        url: "",
        status: "Aktif",
      },
    ]);
  };

  const handleSubmenuChange = (index, field, value) => {
    const data = [...submenus];
    data[index][field] = value;
    setSubmenus(data);
  };

  const hapusSubmenu = (index) => {
    const data = [...submenus];
    data.splice(index, 1);
    setSubmenus(data);
  };

  const handleSubmit = async () => {
    if (!namaMenu) {
      alert("Nama menu wajib diisi.");
      return;
    }

    try {
      await axios.put(
        `http://localhost:5000/api/menus/${selectedMenu.id}`,
        {
          nama_menu: namaMenu,
          url,
          status,
          submenu: submenus,
        }
      );

      alert("Menu berhasil diperbarui.");

      setCurrentPage("menuPage");
    } catch (err) {
      console.log(err);
      alert("Gagal memperbarui menu.");
    }
  };

  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Edit Menu</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Form Edit Menu</h3>
        </div>

        <div className="create-body">
          <div className="form-group">
            <label>Nama Menu</label>

            <input
              type="text"
              placeholder="Masukkan Nama Menu"
              value={namaMenu}
              onChange={(e) => setNamaMenu(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>
              URL
              <span className="note-url">
                * Kosongkan jika menu bukan link
              </span>
            </label>

            <input
              type="text"
              placeholder="/tentang-kami"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Status Menu</label>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">Pilih Status</option>
              <option value="Aktif">Aktif</option>
              <option value="Nonaktif">Nonaktif</option>
            </select>
          </div>

          <div className="form-group">
            <label>Sub Menu</label>

            <hr />

            {submenus.map((item, index) => (
              <div key={index} className="submenu-box">
                <div className="form-group">
                  <label>Nama Sub Menu</label>

                  <input
                    type="text"
                    value={item.nama_submenu}
                    placeholder="Masukkan Nama Sub Menu"
                    onChange={(e) =>
                      handleSubmenuChange(
                        index,
                        "nama_submenu",
                        e.target.value
                      )
                    }
                  />
                </div>

                <div className="form-group">
                  <label>
                    URL
                    <span className="note-url">
                      *Isi jika menu mengarah ke website lain
                    </span>
                  </label>

                  <input
                    type="text"
                    value={item.url}
                    placeholder="Masukkan URL"
                    onChange={(e) =>
                      handleSubmenuChange(index, "url", e.target.value)
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Status Menu</label>

                  <select
                    value={item.status}
                    onChange={(e) =>
                      handleSubmenuChange(index, "status", e.target.value)
                    }
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Nonaktif">Nonaktif</option>
                  </select>
                </div>

                <button
                  type="button"
                  className="btn-delete-submenu"
                  onClick={() => hapusSubmenu(index)}
                >
                  Hapus Sub Menu
                </button>

                <hr />
              </div>
            ))}

            <button
              type="button"
              className="btn-add-submenu"
              onClick={tambahSubMenu}
            >
              + Tambah Sub Menu
            </button>
          </div>

          <div className="form-button">
            <button className="btn-save" onClick={handleSubmit}>
              Simpan
            </button>

            <button
              className="btn-back-form"
              onClick={() => setCurrentPage("menuPage")}
            >
              Kembali
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MenuEdit;
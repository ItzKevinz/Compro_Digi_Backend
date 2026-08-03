import "../../styles/MenuCreate.css";
import { useState } from "react";
import axios from "axios";

function MenuCreate({ setCurrentPage }) {
  const [namaMenu, setNamaMenu] = useState("");
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState("");
  const [submenus, setSubmenus] = useState([]);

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

  const user = JSON.parse(localStorage.getItem("user"));

await axios.post(
    "http://localhost:5000/api/menus",
    {
        nama_menu: namaMenu,
        url,
        status,
        submenu: submenus,
        created_by: user.id
    }
);

  alert("Menu berhasil ditambahkan.");

  setNamaMenu("");
  setUrl("");
  setStatus("Aktif");
  setSubmenus([]);

  setCurrentPage("menuPage");

} catch (err) {

  console.log(err);

  alert("Gagal menambahkan menu.");

}
  };

  return (
    <div className="footer-create-page">
      {/* TITLE */}

      <div className="page-title">
        <h2>Tambah Menu</h2>
      </div>

      {/* CARD */}

      <div className="create-card">
        <div className="create-header">
          <h3>Form Tambah Menu</h3>
        </div>

        <div className="create-body">
          {/* Nama */}

          <div className="form-group">
            <label>Nama Menu</label>

            <input
              type="text"
              placeholder="Masukkan Nama Menu"
              value={namaMenu}
              onChange={(e) => setNamaMenu(e.target.value)}
            />
          </div>

          {/* URL */}

          <div className="form-group">
            <label>
              URL
              <span className="note-url">* Kosongkan jika menu bukan link</span>
            </label>

            <input
              type="text"
              placeholder="/tentang-kami"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>

          {/* STATUS */}

          <div className="form-group">
            <label>Status Menu</label>

            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">Pilih Status</option>

              <option value="Aktif">Aktif</option>

              <option value="Nonaktif">Nonaktif</option>
            </select>
          </div>

          {/* SUBMENU */}

          <div className="form-group">
            <label>Sub Menu</label>

            <hr />

            {submenus.map((item, index) => (
              <div key={index} className="submenu-box">
                {/* Nama */}

                <div className="form-group">
                  <label>Nama Menu</label>

                  <input
                    type="text"
                    placeholder="Masukkan Nama Menu"
                    value={item.nama_submenu}
                    onChange={(e) =>
                      handleSubmenuChange(
                        index,

                        "nama_submenu",

                        e.target.value,
                      )
                    }
                  />
                </div>

                {/* URL */}

                <div className="form-group">
                  <label>
                    URL
                    <span className="note-url">
                      *Isi jika menu mengarah ke website lain
                    </span>
                  </label>

                  <input
                    type="text"
                    placeholder="Masukkan URL"
                    value={item.url}
                    onChange={(e) =>
                      handleSubmenuChange(
                        index,

                        "url",

                        e.target.value,
                      )
                    }
                  />
                </div>

                {/* STATUS */}

                <div className="form-group">
                  <label>Status Menu</label>

                  <select
                    value={item.status}
                    onChange={(e) =>
                      handleSubmenuChange(
                        index,

                        "status",

                        e.target.value,
                      )
                    }
                  >
                    <option>Aktif</option>

                    <option>Nonaktif</option>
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

          {/* BUTTON */}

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

export default MenuCreate;

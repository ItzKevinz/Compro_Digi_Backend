import "../../styles/MenuCreate.css";
import { useState } from "react";
import { createTipePostingan } from "../../services/tipePostinganService";

function TipeCreate({ setCurrentPage }) {
  const [tipe, setTipe] = useState("");
  const [menu, setMenu] = useState("");

const menus = [
  "Beranda",
  "Tentang Digi",
  "Produk",
  "Layanan",
  "Mitra",
  "Kegiatan",
  "Info",
];

  const handleSubmit = async () => {
  try {
    if (!tipe || !menu) {
      alert("Lengkapi data terlebih dahulu.");
      return;
    }

    await createTipePostingan({
      tipe,
      menu,
    });

    alert("Tipe berhasil ditambahkan.");

    setCurrentPage("tipePostingan");

  } catch (err) {

    console.log(err);

    alert("Gagal menyimpan tipe.");

  }
};

  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Tambah Tipe Postingan</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Tambah</h3>
        </div>

        <div className="create-body">
          {/* Tipe */}

          <div className="form-group">
            <label>Tipe</label>

            <input
              type="text"
              placeholder="Masukkan Tipe"
              value={tipe}
              onChange={(e) => setTipe(e.target.value)}
            />
          </div>

          {/* Menu */}

          <div className="form-group">
            <label>Menu</label>

            <select
              value={menu}
              onChange={(e) => setMenu(e.target.value)}
            >
              <option value="">Pilih Menu</option>

              {menus.map((item, index) => (
                <option key={index} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="form-button">
            <button
              className="btn-save"
              onClick={handleSubmit}
            >
              Simpan
            </button>

            <button
              className="btn-back-form"
              onClick={() => setCurrentPage("tipePostingan")}
            >
              Kembali
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TipeCreate;
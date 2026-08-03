import "../../styles/MenuCreate.css";
import { useEffect, useState } from "react";
import {
  getTipePostinganById,
  updateTipePostingan,
} from "../../services/tipePostinganService";

function TipeEdit({ setCurrentPage, tipeId }) {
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

  useEffect(() => {
    if (tipeId) {
      loadTipe();
    }
  }, [tipeId]);

  const loadTipe = async () => {
    try {
      const data = await getTipePostinganById(tipeId);

      setTipe(data.tipe);
      setMenu(data.menu);

    } catch (err) {

      console.log(err);

    }
  };

  const handleSubmit = async () => {
    try {

      if (!tipe || !menu) {
        alert("Lengkapi data terlebih dahulu.");
        return;
      }

      await updateTipePostingan(tipeId, {
        tipe,
        menu,
      });

      alert("Tipe berhasil diupdate.");

      setCurrentPage("tipePostingan");

    } catch (err) {

      console.log(err);

      alert("Gagal mengupdate tipe.");

    }
  };

  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Edit Tipe Postingan</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Edit</h3>
        </div>

        <div className="create-body">

          <div className="form-group">
            <label>Tipe</label>

            <input
              type="text"
              value={tipe}
              onChange={(e) => setTipe(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Menu</label>

            <select
              value={menu}
              onChange={(e) => setMenu(e.target.value)}
            >
              <option value="">Pilih Menu</option>

              {menus.map((item) => (
                <option
                  key={item}
                  value={item}
                >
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
              Update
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

export default TipeEdit;
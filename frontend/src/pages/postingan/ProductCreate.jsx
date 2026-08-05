import { useState } from "react";
import axios from "axios";
import "../../styles/ProductCreate.css";

function ProductCreate({ setCurrentPage }) {
  const [form, setForm] = useState({
    nama_produk: "",

    deskripsi: "",

    kelebihan: "",

    kekurangan: "",
  });

  const [gambar, setGambar] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,

      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async () => {

  // Validasi
  if (
    !form.nama_produk.trim() ||
    !form.deskripsi.trim() ||
    !form.kelebihan.trim() ||
    !form.kekurangan.trim()
  ) {
    alert("Semua field wajib diisi!");
    return;
  }

  try {

const data = new FormData();

// Ambil user yang login
const user = JSON.parse(localStorage.getItem("user"));

// Kirim ke backend
data.append("userId", user.id);
data.append("namaUser", user.nama);

// Data produk
data.append("nama_produk", form.nama_produk);
data.append("deskripsi", form.deskripsi);
data.append("kelebihan", form.kelebihan);
data.append("kekurangan", form.kekurangan);

    if (gambar) {
      data.append("gambar", gambar);
    }

    await axios.post(
      "http://localhost:5000/api/products",
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    alert("Produk berhasil ditambahkan!");

    setCurrentPage("productsSetting");

  } catch (err) {

    console.log(err);
    console.log(err.response?.data);

    alert(
      err.response?.data?.message ||
      "Gagal menambahkan produk!"
    );
  }
};
  return (
  <div className="footer-create-page">
    <div className="page-title">
      <h2>Buat Produk</h2>
    </div>

    <div className="create-card">
      <div className="create-header">
        <h3>Buat</h3>
      </div>

      <div className="create-body">
        <div className="form-group">
          <label>Nama Produk</label>

          <input
            type="text"
            name="nama_produk"
            value={form.nama_produk}
            onChange={handleChange}
            placeholder="Masukkan Nama Produk"
          />
        </div>

        <div className="form-group">
          <label>Deskripsi Produk</label>

          <textarea
            rows="5"
            name="deskripsi"
            value={form.deskripsi}
            onChange={handleChange}
            placeholder="Masukkan Deskripsi Produk"
          />
        </div>

        <div className="form-group">
          <label>Kelebihan Produk</label>

          <textarea
            rows="5"
            name="kelebihan"
            value={form.kelebihan}
            onChange={handleChange}
            placeholder="Masukkan Kelebihan Produk"
          />
        </div>

        <div className="form-group">
          <label>Kekurangan Produk</label>

          <textarea
            rows="5"
            name="kekurangan"
            value={form.kekurangan}
            onChange={handleChange}
            placeholder="Masukkan Kekurangan Produk"
          />
        </div>

        <div className="form-group">
          <label>Upload Gambar</label>

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setGambar(e.target.files[0])}
          />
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
            onClick={() => setCurrentPage("productsSetting")}
          >
            Kembali
          </button>
        </div>
      </div>
    </div>
  </div>
);
}



export default ProductCreate;

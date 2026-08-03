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
    <div className="pc-page">
      <div className="pc-header">
        <h1>Tambah Produk</h1>
      </div>

      <div className="pc-card">
        <div className="pc-card-title">Tambah</div>

        <div className="pc-body">
          <div className="pc-group">
            <label>Nama Produk</label>

            <input
              type="text"
              name="nama_produk"
              value={form.nama_produk}
              onChange={handleChange}
              placeholder="Masukkan Nama Produk"
            />
          </div>

          <div className="pc-group">
            <label>Deskripsi Produk</label>

            <textarea
              rows="5"
              name="deskripsi"
              value={form.deskripsi}
              onChange={handleChange}
              placeholder="Masukkan Deskripsi Produk"
            />
          </div>

          <div className="pc-group">
            <label>Kelebihan Produk</label>

            <textarea
              rows="5"
              name="kelebihan"
              value={form.kelebihan}
              onChange={handleChange}
              placeholder="Masukkan Kelebihan Produk"
            />
          </div>

          <div className="pc-group">
            <label>Kekurangan Produk</label>

            <textarea
              rows="5"
              name="kekurangan"
              value={form.kekurangan}
              onChange={handleChange}
              placeholder="Masukkan Kekurangan Produk"
            />
          </div>

          <div className="pc-group">
            <label>Gambar Produk</label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setGambar(e.target.files[0])}
            />
          </div>

          <button
            className="pc-back"
            onClick={() => setCurrentPage("productsSetting")}
          >
            ← Kembali
          </button>

          <button className="pc-save" onClick={handleSubmit}>
            Simpan
          </button>
        </div>
      </div>
    </div>
  );
}



export default ProductCreate;

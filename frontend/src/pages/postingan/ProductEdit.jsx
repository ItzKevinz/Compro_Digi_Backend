import { useState, useEffect } from "react";
import axios from "axios";
import "../../styles/ProductEdit.css";

function ProductEdit({
  setCurrentPage,

  selectedProduct,
}) {
  const [gambar, setGambar] = useState(null);

  const [preview, setPreview] = useState("");

  const [form, setForm] = useState({
    nama_produk: "",
    nama_produk_en: "",

    deskripsi: "",
    deskripsi_en: "",

    kelebihan: "",
    kelebihan_en: "",

    kekurangan: "",
    kekurangan_en: "",
  });

  useEffect(() => {
    if (selectedProduct) {
      loadProduct();
    }
  }, [selectedProduct]);

  const loadProduct = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/products/${selectedProduct}`,
      );

      setForm({
        nama_produk: res.data.nama_produk || "",
        nama_produk_en: res.data.nama_produk_en || "",

        deskripsi: res.data.deskripsi || "",
        deskripsi_en: res.data.deskripsi_en || "",

        kelebihan: res.data.kelebihan || "",
        kelebihan_en: res.data.kelebihan_en || "",

        kekurangan: res.data.kekurangan || "",
        kekurangan_en: res.data.kekurangan_en || "",
      });

      setPreview(`http://localhost:5000/uploads/products/${res.data.gambar}`);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,

      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      const data = new FormData();

      const user = JSON.parse(localStorage.getItem("user"));

      data.append("userId", user.id);
      data.append("namaUser", user.nama);

      data.append("nama_produk", form.nama_produk);
      data.append("nama_produk_en", form.nama_produk_en);
      data.append("deskripsi", form.deskripsi);
      data.append("deskripsi_en", form.deskripsi_en);
      data.append("kelebihan", form.kelebihan);
      data.append("kelebihan_en", form.kelebihan_en);
      data.append("kekurangan", form.kekurangan);
      data.append("kekurangan_en", form.kekurangan_en);

      if (gambar) {
        data.append("gambar", gambar);
      }

      await axios.put(
        `http://localhost:5000/api/products/${selectedProduct}`,

        data,

        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      alert("Produk berhasil diperbarui!");

      setCurrentPage("productsSetting");
    } catch (err) {
      console.log(err);

      console.log(err.response);

      console.log(err.response?.data);

      alert("Gagal memperbarui produk");
    }
  };

  return (
    <div className="product-edit">
      <div className="page-title">
        <h2>Edit Produk</h2>
      </div>

      <div className="edit-card">
        <div className="edit-header">
          <h3>Edit</h3>
        </div>

        <div className="edit-body">
          <div className="form-group">
            <label>Nama Produk</label>
            <input
              type="text"
              name="nama_produk"
              value={form.nama_produk}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Nama Produk (English)</label>

            <input
              type="text"
              name="nama_produk_en"
              value={form.nama_produk_en}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Deskripsi Produk</label>

            <textarea
              rows="5"
              name="deskripsi"
              value={form.deskripsi}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Deskripsi Produk (English)</label>

            <textarea
              rows="5"
              name="deskripsi_en"
              value={form.deskripsi_en}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Kelebihan Produk</label>

            <textarea
              rows="5"
              name="kelebihan"
              value={form.kelebihan}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Kelebihan Produk (English)</label>

            <textarea
              rows="5"
              name="kelebihan_en"
              value={form.kelebihan_en}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Kekurangan Produk</label>

            <textarea
              rows="5"
              name="kekurangan"
              value={form.kekurangan}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Kekurangan Produk (English)</label>

            <textarea
              rows="5"
              name="kekurangan_en"
              value={form.kekurangan_en}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Gambar Produk</label>

            <input
              type="file"
              onChange={(e) => {
                const file = e.target.files[0];

                if (!file) return;

                setGambar(file);

                setPreview(URL.createObjectURL(file));
              }}
            />

            {preview && (
              <img src={preview} className="preview-image" alt="preview" />
            )}
          </div>

          <button type="button" className="btn-save" onClick={handleSubmit}>
            Simpan
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductEdit;

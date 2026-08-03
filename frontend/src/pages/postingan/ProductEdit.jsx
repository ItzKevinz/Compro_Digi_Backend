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

    deskripsi: "",

    kelebihan: "",

    kekurangan: "",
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
        nama_produk: res.data.nama_produk,

        deskripsi: res.data.deskripsi,

        kelebihan: res.data.kelebihan,

        kekurangan: res.data.kekurangan || "",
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
    }catch (err) {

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
            <label>Deskripsi Produk</label>

            <textarea
              rows="5"
              name="deskripsi"
              value={form.deskripsi}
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
            <label>Kekurangan Produk</label>

            <textarea
              rows="5"
              name="kekurangan"
              value={form.kekurangan}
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

<button
    type="button"
    className="btn-save"
    onClick={handleSubmit}
>
    Simpan
</button>
        </div>  
      </div>
    </div>
  );
}

export default ProductEdit;

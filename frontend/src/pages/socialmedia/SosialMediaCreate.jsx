import "../../styles/MenuCreate.css";
import { useState } from "react";
import axios from "axios";

function SosialMediaCreate({ setCurrentPage }) {
  const [nama, setNama] = useState("");
  const [url, setUrl] = useState("");
  const [order, setOrder] = useState(1);

  const [logo, setLogo] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleLogo = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setLogo(file);

    setPreview(URL.createObjectURL(file));
  };

const handleSubmit = async () => {

    if (!nama || !url || !logo) {

        alert("Semua field wajib diisi.");

        return;

    }

    try {

        const user = JSON.parse(localStorage.getItem("user"));

        const formData = new FormData();

        formData.append("nama", nama);
        formData.append("url", url);
        formData.append("order_number", order);
        formData.append("created_by", user.id);
        formData.append("icon", logo);

        await axios.post(

            "http://localhost:5000/api/social-media",

            formData,

            {

                headers: {

                    "Content-Type": "multipart/form-data"

                }

            }

        );

        alert("Sosial Media berhasil ditambahkan.");

        setCurrentPage("socialMediaPage");

    } catch (err) {

        console.log(err);

        alert("Gagal menambahkan sosial media.");

    }

};

  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Tambah Sosial Media</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Tambah</h3>
        </div>

        <div className="create-body">
          <div className="form-group">
            <label>Nama Sosial Media</label>

            <input
              type="text"
              placeholder="Masukkan Nama Sosial Media"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>URL</label>

            <input
              type="text"
              placeholder="https://"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Upload Logo</label>

            <input type="file" accept="image/*" onChange={handleLogo} />
          </div>

          <div className="form-group">
            <label>Preview Logo</label>

            <div className="logo-preview">
              {preview ? (
                <img src={preview} alt="Preview" className="preview-image" />
              ) : (
                <span>Belum ada gambar</span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label>Order</label>

            <input
              type="number"
              value={order}
              onChange={(e) => setOrder(e.target.value)}
            />
          </div>

          <div className="form-button">
            <button className="btn-save" onClick={handleSubmit}>
              Simpan
            </button>

            <button
              className="btn-back-form"
              onClick={() => setCurrentPage("socialMediaPage")}
            >
              Kembali
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SosialMediaCreate;

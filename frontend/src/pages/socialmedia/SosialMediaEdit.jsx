import "../../styles/MenuCreate.css";
import { useEffect, useState } from "react";
import axios from "axios";

function SosialMediaEdit({
  selectedSocialMedia,
  setCurrentPage,
}) {

  const [nama, setNama] = useState("");
  const [url, setUrl] = useState("");
  const [order, setOrder] = useState("");

  const [logo, setLogo] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {

    if (selectedSocialMedia) {

      setNama(selectedSocialMedia.nama);
      setUrl(selectedSocialMedia.url);
      setOrder(selectedSocialMedia.order_number);

      if (selectedSocialMedia.icon) {

        setPreview(
          `http://localhost:5000/uploads/social-media/${selectedSocialMedia.icon}`
        );

      }

    }

  }, [selectedSocialMedia]);

  const handleLogo = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    setLogo(file);

    setPreview(URL.createObjectURL(file));

  };

  const handleSubmit = async () => {

    try {

      const formData = new FormData();

      formData.append("nama", nama);
      formData.append("url", url);
      formData.append("order_number", order);

      if (logo) {

        formData.append("icon", logo);

      }

      await axios.put(

        `http://localhost:5000/api/social-media/${selectedSocialMedia.id}`,

        formData,

        {

          headers: {

            "Content-Type": "multipart/form-data"

          }

        }

      );

      alert("Sosial Media berhasil diupdate.");

      setCurrentPage("socialMediaPage");

    } catch (err) {

      console.log(err);

      alert("Gagal mengupdate sosial media.");

    }

  };

  return (
    <div className="footer-create-page">

      <div className="page-title">
        <h2>Edit Sosial Media</h2>
      </div>

      <div className="create-card">

        <div className="create-header">
          <h3>Edit</h3>
        </div>

        <div className="create-body">

          <div className="form-group">

            <label>Nama Sosial Media</label>

            <input
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
            />

          </div>

          <div className="form-group">

            <label>URL</label>

            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />

          </div>

          <div className="form-group">

            <label>Icon</label>

            <label className="icon-upload-box">

              {preview && (

                <img
                  src={preview}
                  alt="Logo"
                />

              )}

              <input
                type="file"
                accept="image/*"
                className="input-file"
                onChange={handleLogo}
              />

            </label>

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

            <button
              className="btn-save"
              onClick={handleSubmit}
            >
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

export default SosialMediaEdit;
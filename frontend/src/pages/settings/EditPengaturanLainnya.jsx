import { useEffect, useState } from "react";
import "../../styles/EditPengaturanLainnya.css";
import axios from "axios";

function EditPengaturanLainnya({ setCurrentPage, selectedSetting }) {
  const [namaSetting, setNamaSetting] = useState("");

  const [preview, setPreview] = useState("");

  const [gambar, setGambar] = useState(null);

  useEffect(() => {
    if (selectedSetting) {
      setNamaSetting(selectedSetting.nama_setting);

      setPreview(
        `http://localhost:5000/uploads/settings/${selectedSetting.isi_setting}`,
      );
    }
  }, [selectedSetting]);

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setGambar(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const simpanPerubahan = async () => {
    try {
      const formData = new FormData();
      const user = JSON.parse(localStorage.getItem("user"));

      formData.append("userId", user.id);
formData.append("namaUser", user.nama);

      formData.append("nama_setting", namaSetting);

      if (gambar) {
        formData.append("gambar", gambar);
      }

      await axios.put(
        `http://localhost:5000/api/settings/${selectedSetting.id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      alert("Berhasil diupdate!");

      setCurrentPage("pengaturanLainnya");
    } catch (err) {
      console.log(err);

      alert("Gagal mengupdate.");
    }
  };

  return (
    <div className="product-edit">
      <div className="page-title">
        <h2>Edit Pengaturan Lainnya</h2>
      </div>

      <div className="edit-card">
        <div className="edit-header">
          <h3>Edit</h3>
        </div>

        <div className="edit-body">
          <div className="form-group">
            <label>Nama Pengaturan</label>

            <input
              type="text"
              value={namaSetting}
              onChange={(e) => setNamaSetting(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Upload Gambar Isi Pengaturan</label>

            <input type="file" onChange={handleImage} />

            {preview && <img src={preview} className="preview-image" alt="" />}
          </div>

          <button className="btn-save" onClick={simpanPerubahan}>
            Simpan
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditPengaturanLainnya;

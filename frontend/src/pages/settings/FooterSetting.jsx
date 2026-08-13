import { useState, useEffect } from "react";
import axios from "axios";

import "../../styles/FooterSetting.css";
import "../../styles/MenuCreate.css";
import "../../styles/Table.css";

function FooterSetting() {
  const [mode, setMode] = useState("list");

  const [footerData, setFooterData] = useState([]);

  const [selectedFooter, setSelectedFooter] = useState(null);

  const [formData, setFormData] = useState({
    nama: "",
    isi: "",
    isi_en: "",
    gambar: null,
  });

  const [editData, setEditData] = useState({
    nama: "",
    isi: "",
    isi_en: "",
    gambar: null,
  });

  const loadFooter = async () => {
    try {
      const res = await axios.get(
  "http://localhost:5000/api/footer?type=settings"
);

      setFooterData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadFooter();
  }, []);

  const createFooter = async () => {
    try {
      const form = new FormData();

      form.append("nama", formData.nama);
      form.append("isi", formData.isi);
      form.append("isi_en", formData.isi_en);

      if (formData.gambar) {
        form.append("gambar", formData.gambar);
      }

      await axios.post("http://localhost:5000/api/footer", form, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      loadFooter();

      setFormData({
        nama: "",
        isi: "",
        isi_en: "",
        gambar: null,
      });

      setMode("list");
    } catch (err) {
      console.log(err);

      alert("Gagal menambah footer");
    }
  };

  const updateFooter = async () => {
    try {
      const form = new FormData();

      form.append("nama", editData.nama);
      form.append("isi", editData.isi);
      form.append("isi_en", editData.isi_en);

      if (editData.gambar) {
        form.append("gambar", editData.gambar);
      }

      await axios.put(
        `http://localhost:5000/api/footer/${selectedFooter.id}`,

        form,

        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      loadFooter();

      setMode("list");
    } catch (err) {
      console.log(err);

      alert("Gagal mengupdate footer");
    }
  };

  const deleteFooter = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/footer/${deleteId}`);

      loadFooter();

      setShowDeleteModal(false);

      setDeleteId(null);
    } catch (err) {
      console.log(err);

      alert("Gagal menghapus footer");
    }
  };

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  return (
    <>
      {mode === "list" && (
        <div className="footer-column-page">
          {}

          <div className="page-title">
            <h2>Footer</h2>
          </div>

          {}

          <div className="users-card">
            <div className="users-header">
              <h3>Semua Footer</h3>

              <div className="users-top">
                <button className="btn-add" onClick={() => setMode("add")}>
                  Buat Pengaturan
                </button>
              </div>
            </div>

            {}

            <div className="table-wrapper">
              <table className="cms-table">
                <thead>
                  <tr>
                    <th className="col-no">No.</th>

                    <th>Nama Pengaturan</th>

                    <th>Isi Pengaturan</th>

                    <th className="col-action">Aksi</th>
                  </tr>
                </thead>

                <tbody>
                  {footerData.length > 0 ? (
                    footerData.map((item, index) => (
                      <tr key={item.id}>
                        <td>{index + 1}</td>

                        <td>{item.nama}</td>

                        <td>
                          <div className="text-limit">{item.isi}</div>
                        </td>

                        <td>
                          <div className="cms-actions">
                            <button
                              className="btn-edit"
                              onClick={() => {
                                setSelectedFooter(item);

                                setEditData({
                                  nama: item.nama,
                                  isi: item.isi,
                                  isi_en: item.isi_en || "",
                                  gambar: null,
                                });

                                setMode("edit");
                              }}
                            >
                              Edit
                            </button>

                            <button
                              className="btn-delete"
                              onClick={() => {
                                setDeleteId(item.id);

                                setShowDeleteModal(true);
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="4"
                        style={{
                          textAlign: "center",
                          padding: "20px",
                          color: "#777",
                        }}
                      >
                        Belum ada data footer.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {mode === "add" && (
        <div className="footer-create-page">
          <div className="page-title">
            <h2>Buat Footer</h2>
          </div>

          <div className="create-card">
            <div className="create-header">
              <h3>Buat</h3>
            </div>

            <div className="create-body">
              <div className="form-group">
                <label>Nama Pengaturan</label>

                <input
                  type="text"
                  placeholder="Masukkan Nama Pengaturan"
                  value={formData.nama}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      nama: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-group">
                <label>Isi Pengaturan</label>

                <textarea
                  rows="5"
                  placeholder="Masukkan Isi Pengaturan"
                  value={formData.isi}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      isi: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-group">
                <label>Isi Pengaturan (English)</label>

                <textarea
                  rows="5"
                  placeholder="Masukkan Isi Pengaturan dalam Bahasa Inggris"
                  value={formData.isi_en}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      isi_en: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-group">
                <label>
                  Upload Gambar
                  <span
                    style={{
                      color: "#E74C3C",
                      marginLeft: "8px",
                      fontSize: "12px",
                    }}
                  >
                    *Jika Ada
                  </span>
                </label>

                <input
                  type="file"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      gambar: e.target.files[0],
                    })
                  }
                />
              </div>

              <div className="form-button">
                <button className="btn-save" onClick={createFooter}>
                  Simpan
                </button>

                <button
                  className="btn-back-form"
                  onClick={() => {
                    setMode("list");

                    setFormData({
                      nama: "",
                      isi: "",
                      isi_en: "",
                      gambar: null,
                    });
                  }}
                >
                  Kembali
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "edit" && (
        <div className="footer-create-page">
          <div className="page-title">
            <h2>Edit Footer</h2>
          </div>

          <div className="create-card">
            <div className="create-header">
              <h3>Edit</h3>
            </div>

            <div className="create-body">
              <div className="form-group">
                <label>Nama Pengaturan</label>

                <input
                  type="text"
                  placeholder="Masukkan Nama Pengaturan"
                  value={editData.nama}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      nama: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-group">
                <label>Isi Pengaturan</label>

                <textarea
                  rows="5"
                  placeholder="Masukkan Isi Pengaturan"
                  value={editData.isi}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      isi: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-group">
                <label>Isi Pengaturan (English)</label>

                <textarea
                  rows="5"
                  placeholder="Masukkan Isi Pengaturan dalam Bahasa Inggris"
                  value={editData.isi_en}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      isi_en: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-group">
                <label>
                  Upload Gambar
                  <span
                    style={{
                      color: "#E74C3C",
                      marginLeft: "8px",
                      fontSize: "12px",
                    }}
                  >
                    *Jika Ada
                  </span>
                </label>

                <input
                  type="file"
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      gambar: e.target.files[0],
                    })
                  }
                />
              </div>

              <div className="form-button">
                <button className="btn-save" onClick={updateFooter}>
                  Simpan
                </button>

                <button
                  className="btn-back-form"
                  onClick={() => {
                    setMode("list");
                    setSelectedFooter(null);
                  }}
                >
                  Kembali
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showDeleteModal && (
        <div className="delete-overlay">
          <div className="delete-modal">
            <div className="delete-header">
              <h2>Hapus</h2>

              <button
                className="close-delete"
                onClick={() => setShowDeleteModal(false)}
              >
                ✕
              </button>
            </div>

            <div className="delete-body">
              <h3>Apakah anda yakin akan menghapus data?</h3>

              <p>Jika data dihapus, maka akan hilang secara permanen</p>
            </div>

            <div className="delete-footer">
              <button
                className="btn-cancel-delete"
                onClick={() => setShowDeleteModal(false)}
              >
                Kembali
              </button>

              <button className="btn-delete-confirm" onClick={deleteFooter}>
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default FooterSetting;

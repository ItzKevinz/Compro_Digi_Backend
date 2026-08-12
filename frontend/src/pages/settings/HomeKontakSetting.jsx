import { useState, useEffect } from "react";
import axios from "axios";

import "../../styles/FooterSetting.css";
import "../../styles/Table.css";
import "../../styles/Card.css";
import "../../styles/Form.css";

function HomeKontakSetting() {
  const [mode, setMode] = useState("list");

  const [kontakData, setKontakData] = useState([]);

  const [selectedKontak, setSelectedKontak] = useState(null);

  const [formData, setFormData] = useState({
    nama: "",
    isi: "",
    nama_en: "",
    isi_en: "",
  });

  const [editData, setEditData] = useState({
    nama: "",
    isi: "",
    nama_en: "",
    isi_en: "",
  });

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [deleteId, setDeleteId] = useState(null);

  const loadKontak = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/home-kontak");

      setKontakData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadKontak();
  }, []);

  const createKontak = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/home-kontak",

        formData,
      );

      await loadKontak();

      setFormData({
        nama: "",
        isi: "",
        nama_en: "",
        isi_en: "",
      });

      setMode("list");
    } catch (err) {
      console.log(err);

      alert("Gagal menambah kontak");
    }
  };

  const updateKontak = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/home-kontak/${selectedKontak.id}`,

        editData,
      );

      await loadKontak();

      setMode("list");
    } catch (err) {
      console.log(err);

      alert("Gagal mengupdate kontak");
    }
  };

  const deleteKontak = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/home-kontak/${deleteId}`);

      await loadKontak();

      setShowDeleteModal(false);

      setDeleteId(null);
    } catch (err) {
      console.log(err);

      alert("Gagal menghapus kontak");
    }
  };

  return (
    <>
      {mode === "list" && (
        <div className="footer-page">
          {}

          <div className="page-header">
            <h1>Kontak</h1>
          </div>

          {}

          <div className="footer-card">
            <div className="users-header">
              <h3>Semua Kontak</h3>

              <div className="users-top">
                <button className="btn-add" onClick={() => setMode("add")}>
                  Buat Pengaturan
                </button>
              </div>
            </div>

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
                  {kontakData.length > 0 ? (
                    kontakData.map((item, index) => (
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
                                setSelectedKontak(item);

                                setEditData({
                                  nama: item.nama || "",
                                  isi: item.isi || "",
                                  nama_en: item.nama_en || "",
                                  isi_en: item.isi_en || "",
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
                        Belum ada data kontak.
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
            <h2>Buat Kontak</h2>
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
                <label>Nama Pengaturan (English)</label>

                <input
                  type="text"
                  placeholder="Enter Setting Name"
                  value={formData.nama_en}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      nama_en: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-group">
                <label>Isi Pengaturan (English)</label>

                <textarea
                  rows="5"
                  placeholder="Enter Setting Content"
                  value={formData.isi_en}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      isi_en: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-button">
                <button className="btn-save" onClick={createKontak}>
                  Simpan
                </button>

                <button
                  className="btn-back-form"
                  onClick={() => {
                    setMode("list");

                    setFormData({
                      nama: "",
                      isi: "",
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
            <h2>Edit Kontak</h2>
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
                <label>Nama Pengaturan (English)</label>

                <input
                  type="text"
                  placeholder="Enter Setting Name"
                  value={editData.nama_en}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      nama_en: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-group">
                <label>Isi Pengaturan (English)</label>

                <textarea
                  rows="5"
                  placeholder="Enter Setting Content"
                  value={editData.isi_en}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      isi_en: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-button">
                <button className="btn-save" onClick={updateKontak}>
                  Simpan
                </button>

                <button
                  className="btn-back-form"
                  onClick={() => {
                    setMode("list");
                    setSelectedKontak(null);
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

              <button className="btn-delete-confirm" onClick={deleteKontak}>
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default HomeKontakSetting;

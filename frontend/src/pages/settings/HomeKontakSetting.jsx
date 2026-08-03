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
  });

  const [editData, setEditData] = useState({
    nama: "",
    isi: "",
  });

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [deleteId, setDeleteId] = useState(null);

  // ===========================
  // LOAD DATA
  // ===========================

  const loadKontak = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/home-kontak"
      );

      setKontakData(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  useEffect(() => {

    loadKontak();

  }, []);

  // ===========================
  // CREATE
  // ===========================

  const createKontak = async () => {

    try {

      await axios.post(

        "http://localhost:5000/api/home-kontak",

        formData

      );

      await loadKontak();

      setFormData({

        nama: "",

        isi: "",

      });

      setMode("list");

    } catch (err) {

      console.log(err);

      alert("Gagal menambah kontak");

    }

  };

  // ===========================
  // UPDATE
  // ===========================

  const updateKontak = async () => {

    try {

      await axios.put(

        `http://localhost:5000/api/home-kontak/${selectedKontak.id}`,

        editData

      );

      await loadKontak();

      setMode("list");

    } catch (err) {

      console.log(err);

      alert("Gagal mengupdate kontak");

    }

  };

  // ===========================
  // DELETE
  // ===========================

  const deleteKontak = async () => {

    try {

      await axios.delete(

        `http://localhost:5000/api/home-kontak/${deleteId}`

      );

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

          <div className="page-header">
            <h1>Kontak</h1>
          </div>

          <div className="footer-card">

            <button
              className="btn-add"
              onClick={() => setMode("add")}
            >
              Buat Pengaturan
            </button>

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

                        <div className="text-limit">

                          {item.isi}

                        </div>

                      </td>

                      <td>

                        <div className="cms-actions">

                          <button
                            className="btn-edit"
                            onClick={() => {

                              setSelectedKontak(item);

                              setEditData({

                                nama: item.nama,

                                isi: item.isi,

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
                      style={{ textAlign: "center" }}
                    >

                      Belum ada data kontak.

                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>

      )}

            {mode === "add" && (

        <div className="cms-page">

          <div className="cms-header">

            <h1>Buat Kontak</h1>

          </div>

          <div className="cms-card">

            <div className="cms-card-title">

              Buat

            </div>

            <div className="cms-form">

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

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  marginTop: "30px",
                }}
              >

                <button
                  className="btn-add"
                  onClick={createKontak}
                >
                  Simpan
                </button>

                <button
                  className="btn-back"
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

        <div className="cms-page">

          <div className="cms-header">

            <h1>Edit Kontak</h1>

          </div>

          <div className="cms-card">

            <div className="cms-card-title">

              Edit

            </div>

            <div className="cms-form">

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

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  marginTop: "30px",
                }}
              >

                <button
                  className="btn-add"
                  onClick={updateKontak}
                >
                  Simpan
                </button>

                <button
                  className="btn-back"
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

              <p>
                Jika data dihapus, maka akan hilang secara permanen
              </p>

            </div>

            <div className="delete-footer">

              <button
                className="btn-cancel-delete"
                onClick={() => setShowDeleteModal(false)}
              >
                Kembali
              </button>

              <button
                className="btn-delete-confirm"
                onClick={deleteKontak}
              >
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
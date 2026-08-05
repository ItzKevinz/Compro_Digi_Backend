import { useState } from "react";
import "../../styles/FaqSetting.css";
import axios from "axios";
import { useEffect } from "react";
import "../../styles/Table.css";

function FaqSetting() {
  const [mode, setMode] = useState("list");
  const [selectedFaq, setSelectedFaq] = useState(null);
  const [faq, setFaq] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [editData, setEditData] = useState({
    pertanyaan: "",

    jawaban: "",
  });

  const [addData, setAddData] = useState({
    pertanyaan: "",

    jawaban: "",
  });

  const loadFaq = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/faq");

      setFaq(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadFaq();
  }, []);

  const updateFaq = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/faq/${selectedFaq.id}`,

        editData,
      );

      await loadFaq();

      setMode("list");
    } catch (err) {
      console.log(err);
    }
  };

  const deleteFaq = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/faq/${selectedFaq.id}`);

      await loadFaq();

      setShowDeleteModal(false);

      setSelectedFaq(null);
    } catch (err) {
      console.log(err);
    }
  };

  const addFaq = async () => {
    try {
      if (!addData.pertanyaan.trim() || !addData.jawaban.trim()) {
        alert("Pertanyaan dan Jawaban wajib diisi!");

        return;
      }

      await axios.post(
        "http://localhost:5000/api/faq",

        addData,
      );

      await loadFaq();

      setAddData({
        pertanyaan: "",

        jawaban: "",
      });

      setMode("list");
    } catch (err) {
      console.log(err);

      alert("Gagal menambahkan FAQ");
    }
  };

  return (
    <>
      {mode === "list" && (
        <div className="faq-page">
          {/* HEADER */}

          <div className="page-header">
            <h1>FAQ</h1>
          </div>

          {/* CARD */}

          <div className="faq-card">
            <div className="users-header">
              <h3>Semua FAQ</h3>

              <div className="users-top">
                <button className="btn-add" onClick={() => setMode("add")}>
                  Tambah FAQ
                </button>
              </div>
            </div>

            <div className="table-wrapper">
              <table className="cms-table">
                <thead>
                  <tr>
                    <th className="col-no">No.</th>

                    <th className="col-question">Pertanyaan</th>

                    <th className="col-answer">Jawaban</th>

                    <th className="col-action">Aksi</th>
                  </tr>
                </thead>

                <tbody>
                  {faq.length > 0 ? (
                    faq.map((item, index) => (
                      <tr key={item.id}>
                        <td>{index + 1}</td>

                        <td>{item.pertanyaan}</td>

                        <td>
                          <div className="text-limit">
                            {item.jawaban.length > 60
                              ? item.jawaban.substring(0, 60) + "..."
                              : item.jawaban}
                          </div>
                        </td>

                        <td>
                          <div className="cms-actions">
                            <button
                              className="btn-detail"
                              onClick={() => {
                                setSelectedFaq(item);
                                setMode("detail");
                              }}
                            >
                              Detail
                            </button>

                            <button
                              className="btn-edit"
                              onClick={() => {
                                setSelectedFaq(item);

                                setEditData({
                                  pertanyaan: item.pertanyaan,
                                  jawaban: item.jawaban,
                                });

                                setMode("edit");
                              }}
                            >
                              Edit
                            </button>

                            <button
                              className="btn-delete"
                              onClick={() => {
                                setSelectedFaq(item);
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
                        Belum ada data FAQ.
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
        <div className="faq-page">
          <div className="page-header">
            <h1>Tambah FAQ</h1>
          </div>

          <div className="faq-card">
            <div className="card-title">Tambah</div>

            <div className="setting-form">
              <label>Pertanyaan</label>

              <textarea
                rows="5"
                placeholder="Masukkan Pertanyaan"
                value={addData.pertanyaan}
                onChange={(e) =>
                  setAddData({
                    ...addData,
                    pertanyaan: e.target.value,
                  })
                }
              />

              <label>Jawaban</label>

              <textarea
                rows="5"
                placeholder="Masukkan Jawaban"
                value={addData.jawaban}
                onChange={(e) =>
                  setAddData({
                    ...addData,
                    jawaban: e.target.value,
                  })
                }
              />

              <div className="form-button">
                <button className="btn-save" onClick={addFaq}>
                  Simpan
                </button>

                <button
                  className="btn-back-form"
                  onClick={() => setMode("list")}
                >
                  Kembali
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {mode === "detail" && (
        <div className="faq-page">
          <div className="page-header">
            <h1>Detail FAQ</h1>
          </div>

          <div className="faq-card">
            <div className="card-title">Detail</div>

            <div className="detail-content">
              <div className="detail-row">
                <div className="detail-label">Pertanyaan</div>

                <div className="detail-separator">:</div>

                <div className="detail-value">{selectedFaq?.pertanyaan}</div>
              </div>

              <div className="detail-row">
                <div className="detail-label">Jawaban</div>

                <div className="detail-separator">:</div>

                <div className="detail-value">{selectedFaq?.jawaban}</div>
              </div>

              <div className="detail-row">
                <div className="detail-label">Dibuat Oleh</div>

                <div className="detail-separator">:</div>

                <div className="detail-value">Admin Digi</div>
              </div>

              <div className="detail-row">
                <div className="detail-label">Tanggal Dibuat</div>

                <div className="detail-separator">:</div>

                <div className="detail-value">10-06-2025, 12:00 WIB</div>
              </div>

              <button className="btn-back" onClick={() => setMode("list")}>
                Kembali
              </button>
            </div>
          </div>
        </div>
      )}
      {mode === "edit" && (
        <div className="faq-page">
          <div className="page-header">
            <h1>Edit FAQ</h1>
          </div>

          <div className="faq-card">
            <div className="card-title">Edit</div>

            <div className="setting-form">
              <label>Pertanyaan</label>

              <textarea
                rows="5"
                value={editData.pertanyaan}
                onChange={(e) =>
                  setEditData({
                    ...editData,

                    pertanyaan: e.target.value,
                  })
                }
              />

              <label>Jawaban</label>

              <textarea
                rows="5"
                value={editData.jawaban}
                onChange={(e) =>
                  setEditData({
                    ...editData,

                    jawaban: e.target.value,
                  })
                }
              />

              <div className="form-button">
                <button className="btn-save" onClick={addFaq}>
                  Simpan
                </button>

                <button
                  className="btn-back-form"
                  onClick={() => setMode("list")}
                >
                  Kembali
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="delete-modal">
            <div className="delete-header">
              <h2>Hapus</h2>

              <button
                className="close-btn"
                onClick={() => setShowDeleteModal(false)}
              >
                ✕
              </button>
            </div>

            <div className="delete-body">
<h3>
  Apakah anda yakin akan menghapus data?
</h3>

<p>
  Jika data dihapus, maka akan hilang secara permanen.
</p>

              <div className="delete-buttons">
                <button
                  className="btn-cancel"
                  onClick={() => setShowDeleteModal(false)}
                >
                  Kembali
                </button>

                <button className="btn-remove" onClick={deleteFaq}>
                  Hapus
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default FaqSetting;

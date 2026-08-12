import { useState, useEffect } from "react";
import "../../styles/FaqSetting.css";
import "../../styles/Table.css";
import axios from "axios";

function FaqSetting() {
  const [mode, setMode] = useState("list");
  const [selectedFaq, setSelectedFaq] = useState(null);
  const [faq, setFaq] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);


  const [editData, setEditData] = useState({
    pertanyaan: "",
    jawaban: "",
    pertanyaan_en: "",
    jawaban_en: "",
  });


  const [addData, setAddData] = useState({
    pertanyaan: "",
    jawaban: "",
    pertanyaan_en: "",
    jawaban_en: "",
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
      const indoLengkap = editData.pertanyaan.trim() && editData.jawaban.trim();

      const englishLengkap =
        editData.pertanyaan_en.trim() && editData.jawaban_en.trim();

      // Minimal salah satu bahasa harus lengkap
      if (!indoLengkap && !englishLengkap) {
        alert("Isi minimal Pertanyaan dan Jawaban dalam salah satu bahasa.");
        return;
      }

      // Kalau salah satu field Indonesia diisi,
      // pasangannya wajib diisi
      if (editData.pertanyaan.trim() && !editData.jawaban.trim()) {
        alert("Jawaban Indonesia wajib diisi.");
        return;
      }

      if (editData.jawaban.trim() && !editData.pertanyaan.trim()) {
        alert("Pertanyaan Indonesia wajib diisi.");
        return;
      }

      // Kalau salah satu field English diisi,
      // pasangannya wajib diisi
      if (editData.pertanyaan_en.trim() && !editData.jawaban_en.trim()) {
        alert("English Answer wajib diisi.");
        return;
      }

      if (editData.jawaban_en.trim() && !editData.pertanyaan_en.trim()) {
        alert("English Question wajib diisi.");
        return;
      }

      await axios.put(
        `http://localhost:5000/api/faq/${selectedFaq.id}`,
        editData,
      );

      await loadFaq();

      setMode("list");
      setSelectedFaq(null);
    } catch (err) {
      console.log(err);
      alert("Gagal memperbarui FAQ.");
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
      alert("Gagal menghapus FAQ.");
    }
  };


  const addFaq = async () => {
    try {
      const indoLengkap = addData.pertanyaan.trim() && addData.jawaban.trim();

      const englishLengkap =
        addData.pertanyaan_en.trim() && addData.jawaban_en.trim();

      // Minimal salah satu bahasa harus lengkap
      if (!indoLengkap && !englishLengkap) {
        alert("Isi minimal Pertanyaan dan Jawaban dalam salah satu bahasa.");
        return;
      }

      // Validasi Indonesia
      if (addData.pertanyaan.trim() && !addData.jawaban.trim()) {
        alert("Jawaban Indonesia wajib diisi.");
        return;
      }

      if (addData.jawaban.trim() && !addData.pertanyaan.trim()) {
        alert("Pertanyaan Indonesia wajib diisi.");
        return;
      }

      // Validasi English
      if (addData.pertanyaan_en.trim() && !addData.jawaban_en.trim()) {
        alert("English Answer wajib diisi.");
        return;
      }

      if (addData.jawaban_en.trim() && !addData.pertanyaan_en.trim()) {
        alert("English Question wajib diisi.");
        return;
      }

      await axios.post("http://localhost:5000/api/faq", addData);

      alert("FAQ berhasil ditambahkan.");

      await loadFaq();

      setAddData({
        pertanyaan: "",
        jawaban: "",
        pertanyaan_en: "",
        jawaban_en: "",
      });

      setMode("list");
    } catch (err) {
      console.log(err);
      alert("Gagal menambahkan FAQ.");
    }
  };


  const handleEdit = (item) => {
    setSelectedFaq(item);

    setEditData({
      pertanyaan: item.pertanyaan || "",
      jawaban: item.jawaban || "",
      pertanyaan_en: item.pertanyaan_en || "",
      jawaban_en: item.jawaban_en || "",
    });

    setMode("edit");
  };


  const handleAdd = () => {
    setAddData({
      pertanyaan: "",
      jawaban: "",
      pertanyaan_en: "",
      jawaban_en: "",
    });

    setMode("add");
  };

  return (
    <>

      {mode === "list" && (
        <div className="faq-page">
          <div className="page-header">
            <h1>FAQ</h1>
          </div>

          <div className="faq-card">
            <div className="card-title">
              <span>Semua FAQ</span>
            </div>

            <button className="btn-add" onClick={handleAdd}>
              Tambah FAQ
            </button>

            <div className="table-wrapper">
              <table className="cms-table">
                <thead>
                  <tr>
                    <th>No.</th>
                    <th>Pertanyaan</th>
                    <th>Jawaban</th>
                    <th>Aksi</th>
                  </tr>
                </thead>

                <tbody>
                  {faq.length > 0 ? (
                    faq.map((item, index) => (
                      <tr key={item.id}>
                        <td>{index + 1}</td>
                        <td>{item.pertanyaan || "-"}</td>
                        <td>{item.jawaban || "-"}</td>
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
                              onClick={() => handleEdit(item)}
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
                      <td colSpan="6">Belum ada data FAQ.</td>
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

              <label>Pertanyaan (Indonesia)</label>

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

              <label>Jawaban (Indonesia)</label>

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


              <label>Pertanyaan (English)</label>

              <textarea
                rows="5"
                placeholder="Enter Question"
                value={addData.pertanyaan_en}
                onChange={(e) =>
                  setAddData({
                    ...addData,
                    pertanyaan_en: e.target.value,
                  })
                }
              />

              <label>Jawaban (English)</label>

              <textarea
                rows="5"
                placeholder="Enter Answer"
                value={addData.jawaban_en}
                onChange={(e) =>
                  setAddData({
                    ...addData,
                    jawaban_en: e.target.value,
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
                <div className="detail-label">Pertanyaan (Indonesia)</div>

                <div className="detail-separator">:</div>

                <div className="detail-value">
                  {selectedFaq?.pertanyaan || "-"}
                </div>
              </div>

              <div className="detail-row">
                <div className="detail-label">Jawaban (Indonesia)</div>

                <div className="detail-separator">:</div>

                <div className="detail-value">
                  {selectedFaq?.jawaban || "-"}
                </div>
              </div>

              <div className="detail-row">
                <div className="detail-label">Pertanyaan (English)</div>

                <div className="detail-separator">:</div>

                <div className="detail-value">
                  {selectedFaq?.pertanyaan_en || "-"}
                </div>
              </div>

              <div className="detail-row">
                <div className="detail-label">Jawaban (English)</div>

                <div className="detail-separator">:</div>

                <div className="detail-value">
                  {selectedFaq?.jawaban_en || "-"}
                </div>
              </div>

              <div className="detail-row">
                <div className="detail-label">Dibuat Oleh</div>

                <div className="detail-separator">:</div>

                <div className="detail-value">Admin Digi</div>
              </div>

              <div className="detail-row">
                <div className="detail-label">Tanggal Dibuat</div>

                <div className="detail-separator">:</div>

                <div className="detail-value">
                  {selectedFaq?.created_at
                    ? new Date(selectedFaq.created_at).toLocaleString("id-ID")
                    : "-"}
                </div>
              </div>

              <button
                className="btn-back"
                onClick={() => {
                  setSelectedFaq(null);
                  setMode("list");
                }}
              >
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

              <label>Pertanyaan (Indonesia)</label>

              <textarea
                rows="5"
                placeholder="Masukkan Pertanyaan"
                value={editData.pertanyaan}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    pertanyaan: e.target.value,
                  })
                }
              />

              <label>Jawaban (Indonesia)</label>

              <textarea
                rows="5"
                placeholder="Masukkan Jawaban"
                value={editData.jawaban}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    jawaban: e.target.value,
                  })
                }
              />


              <label>Pertanyaan (English)</label>

              <textarea
                rows="5"
                placeholder="Enter Question"
                value={editData.pertanyaan_en}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    pertanyaan_en: e.target.value,
                  })
                }
              />

              <label>Jawaban (English)</label>

              <textarea
                rows="5"
                placeholder="Enter Answer"
                value={editData.jawaban_en}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    jawaban_en: e.target.value,
                  })
                }
              />

              <div className="form-button">
                <button className="btn-save" onClick={updateFaq}>
                  Simpan
                </button>

                <button
                  className="btn-back-form"
                  onClick={() => {
                    setSelectedFaq(null);
                    setMode("list");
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
              <h3>Apakah anda yakin akan menghapus data?</h3>

              <p>Jika data dihapus, maka akan hilang secara permanen.</p>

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

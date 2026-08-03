import { useEffect, useState } from "react";
import axios from "axios";

import "../../styles/HomeMitra.css";

function HomeMitraSetting() {
  // ============================
  // PAGE MODE
  // ============================

  const [mode, setMode] = useState("list");

  // list | add | edit

  // ============================
  // DATA
  // ============================

  const [mitraData, setMitraData] = useState([]);

  const [selectedMitra, setSelectedMitra] = useState(null);

  // ============================
  // MODAL
  // ============================

  const [showDetail, setShowDetail] = useState(false);

  const [showDelete, setShowDelete] = useState(false);

  // ============================
  // PREVIEW
  // ============================

  const [previewLogo, setPreviewLogo] = useState("");

  // ============================
  // ADD
  // ============================

  const [formData, setFormData] = useState({
    nama_mitra: "",

    logo: null,
  });

  // ============================
  // EDIT
  // ============================

  const [editData, setEditData] = useState({
    id: "",

    nama_mitra: "",

    logo: null,
  });

  // ============================
  // LOAD DATA
  // ============================

  const loadMitra = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/home-mitra");

      setMitraData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadMitra();
  }, []);

  // ============================
  // HANDLE FILE
  // ============================

  const handleChooseLogo = (e, isEdit = false) => {
    const file = e.target.files[0];

    if (!file) return;

    setPreviewLogo(URL.createObjectURL(file));

    if (isEdit) {
      setEditData({
        ...editData,

        logo: file,
      });
    } else {
      setFormData({
        ...formData,

        logo: file,
      });
    }
  };

  // ============================
  // OPEN EDIT
  // ============================

  const openEdit = (item) => {
    setMode("edit");

    setEditData({
      id: item.id,

      nama_mitra: item.nama_mitra,

      logo: null,
    });

    setPreviewLogo(`http://localhost:5000/uploads/mitra/${item.logo}`);
  };

  // ============================
  // OPEN DETAIL
  // ============================
  const openDetail = (item) => {
    setSelectedMitra(item);

    setMode("detail");
  };

  // ============================
  // OPEN DELETE
  // ============================

  const openDelete = (item) => {
    setSelectedMitra(item);

    setShowDelete(true);
  };

  // ============================
  // CREATE
  // ============================

  const createMitra = async () => {
    if (!formData.nama_mitra.trim()) {
      alert("Nama perusahaan wajib diisi.");

      return;
    }

    if (!formData.logo) {
      alert("Logo wajib dipilih.");

      return;
    }

    try {
      const data = new FormData();

      data.append("nama_mitra", formData.nama_mitra);

      data.append("logo", formData.logo);

      await axios.post("http://localhost:5000/api/home-mitra", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      await loadMitra();

      setFormData({
        nama_mitra: "",
        logo: null,
      });

      setPreviewLogo("");

      setMode("list");
    } catch (err) {
      console.log(err);

      alert("Gagal menambah mitra.");
    }
  };

  // ============================
  // UPDATE
  // ============================

  const updateMitra = async () => {
    if (!editData.nama_mitra.trim()) {
      alert("Nama perusahaan wajib diisi.");

      return;
    }

    try {
      const data = new FormData();

      data.append("nama_mitra", editData.nama_mitra);

      if (editData.logo) {
        data.append("logo", editData.logo);
      }

      await axios.put(
        `http://localhost:5000/api/home-mitra/${editData.id}`,

        data,

        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      await loadMitra();

      setPreviewLogo("");

      setMode("list");
    } catch (err) {
      console.log(err);

      alert("Gagal mengubah data.");
    }
  };

  // ============================
  // DELETE
  // ============================

  const deleteMitra = async () => {
    try {
      await axios.delete(
        `http://localhost:5000/api/home-mitra/${selectedMitra.id}`,
      );

      setShowDelete(false);

      setSelectedMitra(null);

      await loadMitra();
    } catch (err) {
      console.log(err);

      alert("Gagal menghapus data.");
    }
  };

  // ============================
  // RETURN
  // ============================

  return (
    <>
      {mode === "list" && (
        <div className="mitra-page">
          <div className="mitra-header">
            <h1>Home - Mitra</h1>
          </div>

          <div className="mitra-card">
            <div className="mitra-card-header">
              <div>
                <h2>Daftar Mitra</h2>

                <p className="mitra-subtitle">
                  Kelola daftar perusahaan mitra yang tampil di halaman utama.
                </p>
              </div>

              <button
                className="btn-primary"
                onClick={() => {
                  setMode("add");

                  setPreviewLogo("");

                  setFormData({
                    nama_mitra: "",

                    logo: null,
                  });
                }}
              >
                + Tambah Mitra
              </button>
            </div>

            <div className="mitra-table-wrapper">
              <table className="mitra-table">
                <thead>
                  <tr>
                    <th width="80">No</th>

                    <th>Nama Perusahaan</th>

                    <th width="180">Logo</th>

                    <th width="240">Aksi</th>
                  </tr>
                </thead>

                <tbody>
                  {mitraData.length > 0 ? (
                    mitraData.map((item, index) => (
                      <tr key={item.id}>
                        <td>{index + 1}</td>

                        <td className="mitra-name">{item.nama_mitra}</td>

                        <td>
                          <img
                            className="logo-table"
                            src={`http://localhost:5000/uploads/mitra/${item.logo}`}
                            alt={item.nama_mitra}
                          />
                        </td>

                        <td>
                          <div className="table-action">
                            <button
                              className="btn-detail"
                              onClick={() => openDetail(item)}
                            >
                              Detail
                            </button>

                            <button
                              className="btn-edit"
                              onClick={() => openEdit(item)}
                            >
                              Edit
                            </button>

                            <button
                              className="btn-delete"
                              onClick={() => openDelete(item)}
                            >
                              Hapus
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td className="empty-table" colSpan="4">
                        <div className="empty-box">
                          <h3>Belum Ada Mitra</h3>

                          <p>
                            Silakan tambahkan perusahaan mitra terlebih dahulu.
                          </p>
                        </div>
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
        <div className="mitra-page">
          <div className="mitra-header">
            <h1>Tambah Mitra</h1>
          </div>

          <div className="mitra-card">
            <div className="mitra-card-title">Tambah</div>

            <div className="mitra-card-body">
              <div className="mitra-form-group">
                <label>Nama Perusahaan Mitra</label>

                <input
                  className="mitra-input"
                  type="text"
                  value={formData.nama_mitra}
                  onChange={(e) =>
                    setFormData({
                      ...formData,

                      nama_mitra: e.target.value,
                    })
                  }
                  placeholder="Masukkan nama perusahaan"
                />
              </div>

              <div className="mitra-form-group">
                <label>Logo Perusahaan Mitra</label>

                <div className="upload-wrapper">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleChooseLogo(e)}
                  />

                  <div className="upload-preview">
                    {previewLogo ? (
                      <img src={previewLogo} alt="Preview" />
                    ) : (
                      <span>Preview Logo</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="button-area">
                <button className="btn-primary" onClick={createMitra}>
                  Simpan
                </button>

                <button
                  className="btn-secondary"
                  onClick={() => {
                    setMode("list");

                    setPreviewLogo("");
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
        <div className="mitra-page">
          <div className="mitra-header">
            <h1>Edit Mitra</h1>
          </div>

          <div className="mitra-card">
            <div className="mitra-card-title">Edit</div>

            <div className="mitra-card-body">
              <div className="mitra-form-group">
                <label>Nama Perusahaan Mitra</label>

                <input
                  className="mitra-input"
                  type="text"
                  value={editData.nama_mitra}
                  onChange={(e) =>
                    setEditData({
                      ...editData,

                      nama_mitra: e.target.value,
                    })
                  }
                />
              </div>

              <div className="mitra-form-group">
                <label>Logo Perusahaan Mitra</label>

                <div className="upload-wrapper">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleChooseLogo(e, true)}
                  />

                  <div className="upload-preview">
                    {previewLogo ? (
                      <img src={previewLogo} alt="Preview" />
                    ) : (
                      <span>Preview Logo</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="button-area">
                <button className="btn-primary" onClick={updateMitra}>
                  Update
                </button>

                <button
                  className="btn-secondary"
                  onClick={() => {
                    setMode("list");

                    setPreviewLogo("");
                  }}
                >
                  Kembali
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================
    DETAIL MODAL
============================ */}

      {mode === "detail" && selectedMitra && (
        <div className="mitra-page">
          <div className="mitra-header">
            <h1>Detail Mitra</h1>
          </div>

          <div className="mitra-card">
            <div className="mitra-card-title">Detail</div>

            <div className="detail-body">
              <table className="detail-table">
                <tbody>
                  <tr>
                    <td className="detail-label">Nama Perusahaan Mitra</td>

                    <td className="detail-separator">:</td>

                    <td>{selectedMitra.nama_mitra}</td>
                  </tr>

                  <tr>
                    <td className="detail-label">Logo Perusahaan Mitra</td>

                    <td className="detail-separator">:</td>

                    <td>
                      <div className="detail-logo-box">
                        <img
                          src={`http://localhost:5000/uploads/mitra/${selectedMitra.logo}`}
                          alt={selectedMitra.nama_mitra}
                          className="detail-logo"
                        />
                      </div>
                    </td>
                  </tr>

                  <tr>
                    <td className="detail-label">Dibuat Oleh</td>

                    <td className="detail-separator">:</td>

                    <td>{selectedMitra.created_by}</td>
                  </tr>

                  <tr>
                    <td className="detail-label">Tanggal dibuat</td>

                    <td className="detail-separator">:</td>

                    <td>
                      {new Date(selectedMitra.created_at).toLocaleString(
                        "id-ID",
                      )}
                    </td>
                  </tr>
                </tbody>
              </table>

              <button className="btn-back" onClick={() => setMode("list")}>
                Kembali
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================
    DELETE MODAL
============================ */}

      {showDelete && selectedMitra && (
        <div className="delete-overlay">
          <div className="delete-modal">
            <div className="delete-header">
              <h2>Hapus</h2>

              <button
                className="close-btn"
                onClick={() => {
                  setShowDelete(false);

                  setSelectedMitra(null);
                }}
              >
                ✕
              </button>
            </div>

            <div className="delete-body">
              <h3>Apakah anda yakin akan menghapus data?</h3>

              <p>
                Data
                <strong> {selectedMitra.nama_mitra}</strong>
                akan dihapus secara permanen.
              </p>
            </div>

            <div className="delete-footer">
              <button
                className="btn-back"
                onClick={() => {
                  setShowDelete(false);

                  setSelectedMitra(null);
                }}
              >
                Kembali
              </button>

              <button className="btn-remove" onClick={deleteMitra}>
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default HomeMitraSetting;

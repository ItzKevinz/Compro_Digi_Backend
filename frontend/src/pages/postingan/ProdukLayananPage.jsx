import { useEffect, useState } from "react";
import axios from "axios";
import "../../styles/ProductList.css";
import {
  getProdukLayanan,
  deleteProdukLayanan,
} from "../../services/produkLayananService";

function ProdukLayananPage({ setCurrentPage, setSelectedProdukLayananId }) {
  const [search, setSearch] = useState("");

  const [produk, setProduk] = useState([]);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState(null);

  const filteredProduk = produk.filter((item) => {
    const keyword = search.toLowerCase();

    return (
      item.nama_produk?.toLowerCase().includes(keyword) ||
      item.deskripsi?.toLowerCase().includes(keyword) ||
      item.nama_layanan?.toLowerCase().includes(keyword)
    );
  });

  const loadProduk = async () => {
    try {
      const data = await getProdukLayanan();
      setProduk(data);
    } catch (err) {
      console.log(err);
    }
  };

  const savePageView = async () => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) return;

    await axios.post("http://localhost:5000/api/activity/view", {
      userId: user.id,
      namaUser: user.nama,
      module: "Produk Layanan",
    });
  } catch (err) {
    console.log(err);
  }
};

  const handleDelete = async () => {
    try {
      await deleteProdukLayanan(selectedDeleteId);

      setShowDeleteModal(false);
      setSelectedDeleteId(null);

      loadProduk();
    } catch (err) {
      console.log(err);
      alert("Gagal menghapus data.");
    }
  };

  useEffect(() => {
    savePageView();
    loadProduk();
  }, []);

  return (
    <div className="pl-page">
      <div className="pl-header">
        <h1>List Produk Layanan</h1>
      </div>

      <div className="pl-card">
        <div className="pl-card-header">
          <h2>Semua Produk Layanan</h2>

          <p className="pl-subtitle">
            Kelola seluruh produk layanan perusahaan.
          </p>

          <div className="users-top">
            <button
              className="btn-primary"
              onClick={() => setCurrentPage("produkLayananCreate")}
            >
              + Tambah Produk
            </button>

            <div className="search-wrapper">
              <input
                type="text"
                className="search-box"
                placeholder="Cari"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <span className="search-icon">🔍</span>
            </div>
          </div>
        </div>

        <div className="pl-table-wrapper">
          <table className="pl-table">
            <thead>
              <tr>
                <th>No.</th>
                <th>Nama Produk Layanan</th>
                <th>Deskripsi Produk</th>
                <th>Layanan</th>
                <th>Nama Tools/Kegiatan</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredProduk.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>

                  <td>{item.nama_produk}</td>

                  <td>{item.deskripsi}</td>

                  <td>{item.nama_layanan}</td>

                  <td>
                    <ul style={{ paddingLeft: "18px", margin: 0 }}>
                      {item.tools?.map((tool) => (
                        <li key={tool.id ?? tool.nama_tools}>
                          {tool.nama_tools}
                        </li>
                      ))}
                    </ul>
                  </td>

                  <td>
                    <div className="pl-action">
                      <button
                        className="btn-detail"
                        onClick={() => {
                          setSelectedProdukLayananId(item.id);
                          setCurrentPage("produkLayananDetail");
                        }}
                      >
                        Detail
                      </button>

                      <button
                        className="btn-edit"
                        onClick={() => {
                          setSelectedProdukLayananId(item.id);
                          setCurrentPage("produkLayananEdit");
                        }}
                      >
                        Edit
                      </button>

                      <button
                        className="btn-delete"
                        onClick={() => {
                          setSelectedDeleteId(item.id);
                          setShowDeleteModal(true);
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredProduk.length === 0 && (
                <tr>
                  <td colSpan="6" className="pl-empty">
                    Belum ada produk layanan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {showDeleteModal && (
        <div
          className="delete-modal-overlay"
          onClick={() => setShowDeleteModal(false)}
        >
          <div className="delete-modal" onClick={(e) => e.stopPropagation()}>
            <div className="delete-modal-header">
              <h3>Hapus</h3>

              <button
                className="delete-close"
                onClick={() => setShowDeleteModal(false)}
              >
                ✕
              </button>
            </div>

            <div className="delete-modal-body">
              <h4>Apakah anda yakin akan menghapus data?</h4>

              <p>Jika data dihapus, maka akan hilang secara permanen.</p>
            </div>

            <div className="delete-modal-footer">
              <button
                className="btn-back-form"
                onClick={() => setShowDeleteModal(false)}
              >
                Kembali
              </button>

              <button className="btn-delete" onClick={handleDelete}>
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProdukLayananPage;

import { useEffect, useState } from "react";
import axios from "axios";
import "../../styles/ProductList.css";
import { getLayanan } from "../../services/layananService";
import DeleteModal from "../../components/DeleteModal";

function LayananPage({ setCurrentPage, setSelectedLayananId }) {
  const [search, setSearch] = useState("");
  const [layanan, setLayanan] = useState([]);
  const [deleteId, setDeleteId] = useState(null);
  const [showDelete, setShowDelete] = useState(false);

  const loadLayanan = async () => {
    try {
      const data = await getLayanan();

      setLayanan(data);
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
      module: "Layanan",
    });
  } catch (err) {
    console.log(err);
  }
};

  const filteredLayanan = layanan.filter((item) => {
    const keyword = search.toLowerCase();

    return (
      (item.judul || "").toLowerCase().includes(keyword) ||
      (item.deskripsi || "").toLowerCase().includes(keyword) ||
      (item.tipe || "").toLowerCase().includes(keyword)
    );
  });

useEffect(() => {
  savePageView();
  loadLayanan();
}, []);

  return (
    <div className="pl-page">
      <div className="pl-header">
        <h1>List Layanan</h1>
      </div>

      <div className="pl-card">
        <div className="pl-card-header">
          <h2>Semua Layanan</h2>

          <p className="pl-subtitle">Kelola seluruh layanan perusahaan.</p>

          <div className="users-top">
            <button
              className="btn-primary"
              onClick={() => setCurrentPage("layananCreate")}
            >
              + Tambah Layanan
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
                <th>No</th>
                <th>Judul</th>
                <th>Deskripsi</th>
                <th>Gambar</th>
                <th>Tipe</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredLayanan.length > 0 ? (
                filteredLayanan.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>

                    <td>{item.judul}</td>

                    <td>{item.deskripsi}</td>

                    <td>
                      <img
                        src={
                          item.gambar
                            ? `http://localhost:5000/uploads/layanan/${item.gambar}`
                            : "https://placehold.co/70x70?text=No+Image"
                        }
                        alt={item.judul}
                        style={{
                          width: "70px",
                          height: "70px",
                          objectFit: "cover",
                          borderRadius: "8px",
                        }}
                      />
                    </td>

                    <td>{item.tipe}</td>

                    <td>
                      <div className="pl-action">
                        <button
                          className="btn-detail"
                          onClick={() => {
                            setSelectedLayananId(item.id);
                            setCurrentPage("layananDetail");
                          }}
                        >
                          Detail
                        </button>

                        <button
                          className="btn-edit"
                          onClick={() => {
                            setSelectedLayananId(item.id);
                            setCurrentPage("layananEdit");
                          }}
                        >
                          Edit
                        </button>

                        <button
                          className="btn-delete"
                          onClick={() => {
                            setDeleteId(item.id);
                            setShowDelete(true);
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
                  <td colSpan="6" className="pl-empty">
                    Belum ada layanan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <DeleteModal
  open={showDelete}
  endpoint="layanan"
  itemId={deleteId}
  title="Hapus Layanan"
  message="Apakah Anda yakin ingin menghapus layanan ini?"
  description="Data yang sudah dihapus tidak dapat dikembalikan."
  onClose={() => setShowDelete(false)}
  onSuccess={() => {
    loadLayanan();
    setShowDelete(false);
  }}
/>
    </div>
  );
}

export default LayananPage;

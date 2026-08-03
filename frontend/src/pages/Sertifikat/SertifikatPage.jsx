import "../../styles/MenuPage.css";
import "../../styles/Table.css";
import DeleteModal from "../../components/DeleteModal";
import { useEffect, useState } from "react";
import axios from "axios";

function SertifikatPage({ setCurrentPage, setSelectedSertifikat }) {
  const [search, setSearch] = useState("");

  const [showDelete, setShowDelete] = useState(false);

  const [selectedDeleteSertifikat, setSelectedDeleteSertifikat] =
    useState(null);

  const [sertifikat, setSertifikat] = useState([]);

  const filteredData = sertifikat.filter((item) =>
    item.nama.toLowerCase().includes(search.toLowerCase()),
  );

  const loadSertifikat = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/sertifikat");

      setSertifikat(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadSertifikat();
  }, []);

  return (
    <div className="menu-page">
      <div className="page-title">
        <h2>List Sertifikat</h2>
      </div>

      <div className="users-card">
        <div className="users-header">
          <h3>Semua Sertifikat</h3>

          <div className="users-top">
            <button
              className="btn-add"
              onClick={() => setCurrentPage("sertifikatCreate")}
            >
              Tambah Sertifikat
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

        <div className="table-wrapper">
          <table className="cms-table">
            <thead>
              <tr>
                <th className="col-no">No.</th>

                <th>Nama Sertifikasi</th>

                <th style={{ width: "250px" }}>Gambar</th>

                <th className="col-action">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>

                  <td>{item.nama}</td>

                  <td>
                    <img
                      src={`http://localhost:5000${item.gambar}`}
                      alt={item.nama}
                      className="certificate-image"
                    />
                  </td>

                  <td>
                    <div className="cms-actions">
                      <button
                        className="btn-edit"
                        onClick={() => {
                          setSelectedSertifikat(item);

                          setCurrentPage("sertifikatEdit");
                        }}
                      >
                        Edit
                      </button>

                      <button
                        className="btn-delete"
                        onClick={() => {
                          setSelectedDeleteSertifikat(item);

                          setShowDelete(true);
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

<DeleteModal
    open={showDelete}
    title="Hapus Sertifikat"
    message="Apakah Anda yakin ingin menghapus sertifikat ini?"
    description="Data yang dihapus tidak dapat dikembalikan."
    endpoint="sertifikat"
    itemId={selectedDeleteSertifikat?.id}
    onClose={() => setShowDelete(false)}
    onSuccess={() => {
        loadSertifikat();
    }}
/>
    </div>
  );
}

export default SertifikatPage;

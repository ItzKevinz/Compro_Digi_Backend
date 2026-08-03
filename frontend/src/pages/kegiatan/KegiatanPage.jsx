import "../../styles/MenuPage.css";
import "../../styles/Table.css";
import { useState, useEffect } from "react";
import axios from "axios";
import DeleteModal from "../../components/DeleteModal";

function KegiatanPage({ setCurrentPage, setSelectedKegiatan }) {
  const [search, setSearch] = useState("");

  const [kegiatan, setKegiatan] = useState([]);

  const [selectedDelete, setSelectedDelete] = useState(null);

  const filteredData = kegiatan;

  const refreshData = () => {
    loadKegiatan();
  };

  const loadKegiatan = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/kegiatan");

      setKegiatan(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadKegiatan();
  }, []);

  return (
    <div className="menu-page">
      <div className="page-title">
        <h2>Kegiatan</h2>
      </div>

      <div className="users-card">
        <div className="users-header">
          <h3>Semua Kegiatan</h3>

          <div className="users-top">
            <button
              className="btn-add"
              onClick={() => setCurrentPage("kegiatanCreate")}
            >
              Tambah Kegiatan
            </button>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="cms-table">
            <thead>
              <tr>
                <th className="col-no">No.</th>

                <th>Deskripsi Kegiatan</th>

                <th>Tipe</th>

                <th>Tanggal Kegiatan</th>

                <th>Foto Kegiatan</th>

                <th className="col-action">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>

                  <td>{item.deskripsi}</td>

                  <td>{item.tipe}</td>

                  <td>{new Date(item.tanggal).toLocaleDateString("id-ID")}</td>

                  <td>
                    <img
                      src={`http://localhost:5000/uploads/kegiatan/${item.foto}`}
                      alt={item.deskripsi}
                      className="activity-image"
                    />
                  </td>

                  <td>
                    <div className="cms-actions">
                      <button
                        className="btn-detail"
                        onClick={() => {
                          setSelectedKegiatan(item);
                          setCurrentPage("kegiatanDetail");
                        }}
                      >
                        Detail
                      </button>

                      <button
                        className="btn-edit"
                        onClick={() => {
                          setSelectedKegiatan(item);
                          setCurrentPage("kegiatanEdit");
                        }}
                      >
                        Edit
                      </button>

                      <button
                        className="btn-delete"
                        onClick={() => setSelectedDelete(item)}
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
        open={selectedDelete !== null}
        title="Hapus Kegiatan"
        message="Apakah anda yakin ingin menghapus kegiatan ini?"
        description="Data kegiatan akan dihapus secara permanen."
        endpoint="kegiatan"
        itemId={selectedDelete?.id}
        onClose={() => setSelectedDelete(null)}
        onSuccess={() => {
          setSelectedDelete(null);
          loadKegiatan();
        }}
      />
    </div>
  );
}

export default KegiatanPage;

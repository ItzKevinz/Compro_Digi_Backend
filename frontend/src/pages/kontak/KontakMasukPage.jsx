import "../../styles/MenuPage.css";
import "../../styles/Table.css";
import "../../styles/DeleteModal.css";
import DeleteModal from "../../components/DeleteModal";
import { useState, useEffect } from "react";
import axios from "axios";

function KontakMasukPage({ setCurrentPage, setSelectedKontak }) {
  const [search, setSearch] = useState("");

  const [showDelete, setShowDelete] = useState(false);

  const [selectedDeleteKontak, setSelectedDeleteKontak] = useState(null);

  const [kontak, setKontak] = useState([]);

  const filteredData = kontak.filter(
    (item) =>
      item.nama.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase()),
  );

  const loadKontak = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/kontak-masuk");

      setKontak(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadKontak();
  }, []);

  return (
    <div className="menu-page">
      <div className="page-title">
        <h2>Kontak Masuk</h2>
      </div>

      <div className="users-card">
        <div className="users-header">
          <h3>Semua Pesan Masuk</h3>

          <div className="users-top">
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

                <th>Nama Pengirim</th>

                <th>Email</th>

                <th>Pesan</th>

                <th>Tanggal Kirim</th>

                <th className="col-action">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>

                  <td>{item.nama}</td>

                  <td>{item.email}</td>

                  <td>{item.pesan}</td>

                  <td>{new Date(item.created_at).toLocaleString("id-ID")}</td>

                  <td>
                    <div className="cms-actions">
                      <button
                        className="btn-detail"
                        onClick={() => {
                          setSelectedKontak(item);

                          setCurrentPage("kontakMasukDetail");
                        }}
                      >
                        Lihat
                      </button>

                      <button
                        className="btn-delete"
                        onClick={() => {
                          setSelectedDeleteKontak(item);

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
        title="Hapus Pesan"
        message="Apakah Anda yakin ingin menghapus pesan ini?"
        description="Data yang dihapus tidak dapat dikembalikan."
        endpoint="kontak-masuk"
        itemId={selectedDeleteKontak?.id}
        onClose={() => setShowDelete(false)}
        onSuccess={() => {
          loadKontak();
        }}
      />
    </div>
  );
}

export default KontakMasukPage;

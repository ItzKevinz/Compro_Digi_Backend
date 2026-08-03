import "../../styles/MenuPage.css";
import "../../styles/Table.css";
import { useEffect, useState } from "react";
import { getTipePostingan } from "../../services/tipePostinganService";
import DeleteModal from "../../components/DeleteModal";

function TipePage({
  setCurrentPage,
  setSelectedTipeId,
}) {
  const [search, setSearch] = useState("");

  const [tipe, setTipe] = useState([]);

  const [showDelete, setShowDelete] = useState(false);

  const [selectedDeleteId, setSelectedDeleteId] = useState(null);

  const filteredData = tipe.filter((item) => {
    const keyword = search.toLowerCase();

    return (
      item.tipe.toLowerCase().includes(keyword) ||
      item.menu.toLowerCase().includes(keyword)
    );
  });

  useEffect(() => {
    loadTipePostingan();
  }, []);

  const loadTipePostingan = async () => {
    try {
      const data = await getTipePostingan();

      setTipe(data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="menu-page">
      <div className="page-title">
        <h2>Tipe Postingan</h2>
      </div>

      <div className="users-card">
        <div className="users-header">
          <h3>Semua Tipe</h3>

          <div className="users-top">
            <button
              className="btn-add"
              onClick={() => setCurrentPage("tipeCreate")}
            >
              Tambah Tipe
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

                <th>Tipe</th>

                <th>Menu</th>

                <th className="col-action">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ textAlign: "center" }}>
                    Tidak ada data.
                  </td>
                </tr>
              ) : (
                filteredData.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>

                    <td>{item.tipe}</td>

                    <td>{item.menu}</td>

                    <td>
                      <div className="cms-actions">
                        <button
                          className="btn-edit"
                          onClick={() => {
                            setSelectedTipeId(item.id);
                            setCurrentPage("tipeEdit");
                          }}
                        >
                          Edit
                        </button>

                        <button
                          className="btn-delete"
                          onClick={() => {
                            setSelectedDeleteId(item.id);
                            setShowDelete(true);
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      <DeleteModal
        open={showDelete}
        title="Hapus Tipe"
        message="Apakah anda yakin ingin menghapus tipe ini?"
        description="Data yang dihapus tidak dapat dikembalikan."
        endpoint="tipe-postingan"
        itemId={selectedDeleteId}
        onClose={() => setShowDelete(false)}
        onSuccess={loadTipePostingan}
      />
    </div>
  );
}

export default TipePage;

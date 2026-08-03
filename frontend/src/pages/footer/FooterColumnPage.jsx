import "../../styles/FooterColumnPage.css";
import "../../styles/Table.css";
import { useEffect, useState } from "react";
import axios from "axios";
import DeleteModal from "../../components/DeleteModal";

function FooterColumnPage({
  setCurrentPage,
  selectedFooterColumn,
  setSelectedFooterColumn,
  refreshKey,
}) {
  const [footerColumns, setFooterColumns] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    getFooterColumns();
  }, [refreshKey]);

  const filteredFooterColumns = footerColumns.filter((item) => {

    const keyword = search.toLowerCase();

    return (
        item.nama.toLowerCase().includes(keyword) ||
        item.footer_column.toLowerCase().includes(keyword)
    );

});

  const getFooterColumns = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/footer-columns");

      setFooterColumns(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="footer-column-page">
        <h3>Loading...</h3>
      </div>
    );
  }

  return (
    <div className="footer-column-page">
      {/* TITLE */}

      <div className="page-title">
        <h2>List Footer Column</h2>
      </div>

      {/* CARD */}

      <div className="users-card">
        <div className="users-header">
          <h3>Semua Footer Column</h3>

<div className="users-top">

    <button
        className="btn-add"
        onClick={() => setCurrentPage("footerColumnCreate")}
    >
        Tambah Footer Column
    </button>

    <div className="search-wrapper">

        <input
            type="text"
            className="search-box"
            placeholder="Cari"
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
        />

        <span className="search-icon">
            🔍
        </span>

    </div>

</div>
        </div>

        <div className="table-wrapper">
          <table className="cms-table">
            <thead>
              <tr>
                <th className="col-no">No.</th>

                <th>Nama Footer Column</th>

                <th>Column</th>

                <th className="col-action">Aksi</th>
              </tr>
            </thead>

            <tbody>
  {filteredFooterColumns.map((item, index) => (
    <tr key={item.id}>
      <td>{index + 1}</td>

      <td>{item.nama}</td>

      <td>{item.footer_column}</td>

      <td>
        <div className="cms-actions">
          <button
            className="btn-edit"
            onClick={() => {
              setSelectedFooterColumn(item);
              setCurrentPage("footerColumnEdit");
            }}
          >
            Edit
          </button>

          <button
            className="btn-delete"
            onClick={() => {
              setSelectedFooterColumn(item);
              setShowDeleteModal(true);
            }}
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  ))}

  {/* Jika tidak ada data */}
  {filteredFooterColumns.length === 0 && (
    <tr>
      <td
        colSpan="4"
        style={{
          textAlign: "center",
          padding: "20px",
          color: "#777",
        }}
      >
        Data tidak ditemukan.
      </td>
    </tr>
  )}
</tbody>
          </table>
        </div>
        {showDeleteModal && (
          <DeleteModal
            endpoint="http://localhost:5000/api/footer-columns"
            itemId={selectedFooterColumn?.id}
            onClose={() => setShowDeleteModal(false)}
            onSuccess={getFooterColumns}
          />
        )}
      </div>
    </div>
  );
}

export default FooterColumnPage;

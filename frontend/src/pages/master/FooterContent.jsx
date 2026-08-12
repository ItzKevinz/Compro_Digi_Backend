import "../../styles/FooterContent.css";
import "../../styles/Table.css";

import { useEffect, useState } from "react";
import axios from "axios";
import DeleteModal from "../../components/DeleteModal";

function FooterContent({
  footerColumnId,
  setCurrentPage,
  selectedFooter,
  setSelectedFooter,
}) {
  const [footerColumn, setFooterColumn] = useState(null);
  const [footerData, setFooterData] = useState([]);

  const [loading, setLoading] = useState(true);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  // ====================================
  // LOAD DATA
  // ====================================

  const loadData = async () => {
    try {
      // ====================================
      // GET FOOTER COLUMN
      // ====================================

      const columnRes = await axios.get(
        `http://localhost:5000/api/footer-columns/${footerColumnId}`,
      );

      const columnData = columnRes.data;

      setFooterColumn(columnData);

      // ====================================
      // GET FOOTER CONTENT
      // ====================================

      const footerRes = await axios.get("http://localhost:5000/api/footer");

      // Ambil footer yang sesuai dengan column
      const filteredData = footerRes.data.filter(
        (item) => item.footer_column === columnData.footer_column,
      );

      setFooterData(filteredData);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // ====================================
  // LOAD SAAT COLUMN BERUBAH
  // ====================================

  useEffect(() => {
    if (footerColumnId) {
      loadData();
    }
  }, [footerColumnId]);

  // ====================================
  // LOADING
  // ====================================

  if (loading) {
    return (
      <div className="footer-content-page">
        <h3>Loading...</h3>
      </div>
    );
  }

  // ====================================
  // COLUMN NOT FOUND
  // ====================================

  if (!footerColumn) {
    return (
      <div className="footer-content-page">
        <h3>Footer Column tidak ditemukan.</h3>
      </div>
    );
  }

  // ====================================
  // PAGE
  // ====================================

  return (
    <div className="footer-content-page">
      {/* ====================================
          PAGE TITLE
      ==================================== */}

      <div className="page-title">
        <h2>{footerColumn.nama}</h2>
      </div>

      {/* ====================================
          MAIN CARD
      ==================================== */}

      <div className="content-card">
        {/* ====================================
            HEADER
        ==================================== */}

        <div className="content-header">
          <h3>Semua Konten {footerColumn.nama}</h3>

          <div className="content-top">
            <button
              className="btn-add"
              onClick={() =>
                setCurrentPage(`footerContentCreate_${footerColumnId}`)
              }
            >
              Tambah Konten
            </button>
          </div>
        </div>

        {/* ====================================
            COLUMN INFO
        ==================================== */}

        <div className="column-info">
          <label>Column</label>

          <input
            type="text"
            value={footerColumn.footer_column || ""}
            readOnly
          />
        </div>

        {/* ====================================
            TABLE
        ==================================== */}

        <div className="table-wrapper">
          <table className="cms-table">
            <thead>
              <tr>
                <th className="col-no">No.</th>

                <th>Nama Konten</th>

                <th>Isi Konten</th>

                <th>Isi English</th>

                <th>Gambar</th>

                <th className="col-action">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {/* ====================================
                  DATA FOOTER
              ==================================== */}

              {footerData.map((item, index) => (
                <tr key={item.id}>
                  {/* NO */}

                  <td>{index + 1}</td>

                  {/* NAMA */}

                  <td>{item.nama || "-"}</td>

                  {/* ISI */}

                  <td>
                    <div className="content-text">{item.isi || "-"}</div>
                  </td>

                  {/* ENGLISH */}

                  <td>
                    <div className="content-text">{item.isi_en || "-"}</div>
                  </td>

                  {/* GAMBAR */}

                  <td>
                    {item.gambar ? (
                      <img
                        src={`http://localhost:5000/uploads/settings/${item.gambar}`}
                        alt={item.nama}
                        className="content-image"
                      />
                    ) : (
                      <span>-</span>
                    )}
                  </td>

                  {/* AKSI */}

                  <td>
                    <div className="cms-actions">
                      {/* EDIT */}

                      <button
                        className="btn-edit"
                        onClick={() => {
                          setSelectedFooter(item);
                          setCurrentPage(`footerContentEdit_${footerColumnId}`);
                        }}
                      >
                        Edit
                      </button>

                      {/* DELETE */}

                      <button
                        className="btn-delete"
                        onClick={() => {
                          setSelectedFooter(item);
                          setShowDeleteModal(true);
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {/* ====================================
                  DATA KOSONG
              ==================================== */}

              {footerData.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    style={{
                      textAlign: "center",
                      padding: "20px",
                      color: "#777",
                    }}
                  >
                    Belum ada konten pada column ini.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ====================================
            DELETE MODAL
        ==================================== */}

        {showDeleteModal && (
          <DeleteModal
            open={showDeleteModal}
            endpoint="footer"
            itemId={selectedFooter?.id}
            onClose={() => {
              setShowDeleteModal(false);
              setSelectedFooter(null);
            }}
            onSuccess={loadData}
          />
        )}
      </div>

      {/* ====================================
          BACK BUTTON
      ==================================== */}

      <div className="back-area">
        <button
          className="btn-back"
          onClick={() => setCurrentPage("footerColumnPage")}
        >
          Kembali
        </button>
      </div>
    </div>
  );
}

export default FooterContent;

import "../../styles/MenuCreate.css";

function KegiatanDetail({
  selectedKegiatan,
  setCurrentPage,
}) {
  if (!selectedKegiatan) {
    return (
      <div className="footer-create-page">
        <div className="page-title">
          <h2>Detail Kegiatan</h2>
        </div>

        <div className="create-card">
          <div className="create-header">
            <h3>Detail</h3>
          </div>

          <div className="create-body">
            <p>Data tidak ditemukan.</p>

            <div className="button-group">
              <button
                className="btn-cancel"
                onClick={() => setCurrentPage("kegiatanPage")}
              >
                Kembali
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Detail Kegiatan</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Detail</h3>
        </div>

        <div className="create-body">

          <table className="detail-table">

            <tbody>

              <tr>
                <td className="detail-label">Deskripsi Kegiatan</td>
                <td className="detail-separator">:</td>
                <td>{selectedKegiatan.deskripsi}</td>
              </tr>

              <tr>
                <td className="detail-label">Tipe</td>
                <td className="detail-separator">:</td>
                <td>{selectedKegiatan.tipe}</td>
              </tr>

              <tr>
                <td className="detail-label">Tanggal Kegiatan</td>
                <td className="detail-separator">:</td>
                <td>
                  {new Date(selectedKegiatan.tanggal).toLocaleDateString(
                    "id-ID"
                  )}
                </td>
              </tr>

              <tr>
                <td className="detail-label">Dibuat Oleh</td>
                <td className="detail-separator">:</td>
                <td>{selectedKegiatan.created_by}</td>
              </tr>

              <tr>
                <td className="detail-label">Tanggal Dibuat</td>
                <td className="detail-separator">:</td>
                <td>
                  {new Date(selectedKegiatan.created_at).toLocaleString(
                    "id-ID"
                  )}
                </td>
              </tr>

              <tr>
                <td className="detail-label">Foto Kegiatan</td>
                <td className="detail-separator">:</td>

                <td>
                  <img
                    src={`http://localhost:5000/uploads/kegiatan/${selectedKegiatan.foto}`}
                    alt={selectedKegiatan.deskripsi}
                    className="detail-image"
                  />
                </td>
              </tr>

            </tbody>

          </table>

          <div className="button-group">
            <button
              className="btn-cancel"
              onClick={() => setCurrentPage("kegiatanPage")}
            >
              Kembali
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default KegiatanDetail;
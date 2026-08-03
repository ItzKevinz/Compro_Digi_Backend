import "../../styles/MenuCreate.css";

function KontakMasukDetail({ selectedKontak, setCurrentPage }) {
  if (!selectedKontak) {
    return (
      <div className="menu-page">
        <div className="page-title">
          <h2>Detail Kontak</h2>
        </div>

        <div className="create-card">
          <div className="create-body">
            <h3>Data tidak ditemukan.</h3>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Detail Kontak Masuk</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Detail</h3>
        </div>

        <div className="detail-wrapper">
          <div className="detail-row">
            <div className="detail-label">Nama Pengirim</div>

            <div className="detail-separator">:</div>

            <div className="detail-value">{selectedKontak.nama}</div>
          </div>

          <div className="detail-row">
            <div className="detail-label">Email</div>

            <div className="detail-separator">:</div>

            <div className="detail-value">{selectedKontak.email}</div>
          </div>

          <div className="detail-row">
            <div className="detail-label">Pesan</div>

            <div className="detail-separator">:</div>

            <div className="detail-value">{selectedKontak.pesan}</div>
          </div>

          <div className="detail-row">
            <div className="detail-label">Tanggal Kirim</div>

            <div className="detail-separator">:</div>

            <div className="detail-value">{selectedKontak.tanggal}</div>
          </div>

          <div className="detail-button-group">
            <button
              className="btn-back-detail"
              onClick={() => setCurrentPage("kontakMasukPage")}
            >
              Kembali
            </button>

            <button
              className="btn-email-detail"
              onClick={() =>
                (window.location.href = `mailto:${selectedKontak.email}`)
              }
            >
              Kirim Email
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default KontakMasukDetail;

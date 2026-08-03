import "../../styles/DetailPengaturanLainnya.css";

function DetailPengaturanLainnya({
  setCurrentPage,
  selectedSetting,
}) {
  if (!selectedSetting) {
    return (
      <div className="detail-setting">
        <h3>Data tidak ditemukan.</h3>

        <button
          className="btn-back"
          onClick={() => setCurrentPage("pengaturanLainnya")}
        >
          Kembali
        </button>
      </div>
    );
  }

  return (
    <div className="detail-setting">
      <div className="page-title">
        <h2>Detail Pengaturan Lainnya</h2>
      </div>

      <div className="detail-card">
        <div className="detail-header">
          <h3>Detail</h3>
        </div>

        <div className="detail-body">
          <div className="detail-row">
            <div className="detail-label">
              Nama Pengaturan
            </div>

            <div className="detail-colon">:</div>

            <div className="detail-value">
              {selectedSetting.nama_setting}
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-label">
              Gambar Isi Pengaturan
            </div>

            <div className="detail-colon">:</div>

            <div className="detail-value">
              <img
                src={`http://localhost:5000/uploads/settings/${selectedSetting.isi_setting}`}
                alt=""
                className="detail-image"
              />
            </div>
          </div>

          <button
            className="btn-back"
            onClick={() => setCurrentPage("pengaturanLainnya")}
          >
            Kembali
          </button>
        </div>
      </div>
    </div>
  );
}

export default DetailPengaturanLainnya;
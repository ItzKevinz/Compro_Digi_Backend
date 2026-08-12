import { useEffect, useState } from "react";
import { getLayananById } from "../../services/layananService";
import "../../styles/MenuCreate.css";

function LayananDetail({ layananId, setCurrentPage }) {
  const [layanan, setLayanan] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await getLayananById(layananId);

      setLayanan(data);
    } catch (err) {
      console.log(err);
    }
  };

  if (!layanan) {
    return <h2>Loading...</h2>;
  }

  return (
  <div className="footer-create-page">
    <div className="page-title">
      <h2>Detail Layanan</h2>
    </div>

    <div className="create-card">
      <div className="create-header">
        <h3>Detail</h3>
      </div>

      <div className="create-body">

        <div className="detail-row">
          <div className="detail-label">Judul</div>
          <div className="detail-separator">:</div>
          <div className="detail-value">
            {layanan.judul}
          </div>
        </div>

        <div className="detail-row">
  <div className="detail-label">Judul (English)</div>
  <div className="detail-separator">:</div>
  <div className="detail-value">
    {layanan.judul_en || "-"}
  </div>
</div>

        <div className="detail-row">
          <div className="detail-label">Deskripsi</div>
          <div className="detail-separator">:</div>
          <div className="detail-value">
            {layanan.deskripsi}
          </div>
        </div>

        <div className="detail-row">
  <div className="detail-label">Deskripsi (English)</div>
  <div className="detail-separator">:</div>
  <div className="detail-value">
    {layanan.deskripsi_en || "-"}
  </div>
</div>

        <div className="detail-row">
          <div className="detail-label">Gambar</div>
          <div className="detail-separator">:</div>

          <div className="detail-value">
            <img
              className="detail-image"
              src={`http://localhost:5000/uploads/layanan/${layanan.gambar}`}
              alt={layanan.judul}
            />
          </div>
        </div>

        <div className="detail-row">
          <div className="detail-label">Tipe</div>
          <div className="detail-separator">:</div>
          <div className="detail-value">
            {layanan.tipe}
          </div>
        </div>

        <div className="detail-row">
  <div className="detail-label">
    Dibuat Oleh
  </div>

  <div className="detail-separator">
    :
  </div>

  <div className="detail-value">
    {layanan.dibuat_oleh}
  </div>
</div>

        <div className="detail-row">
          <div className="detail-label">
            Tanggal Dibuat
          </div>

          <div className="detail-separator">:</div>

          <div className="detail-value">
            {new Date(layanan.created_at).toLocaleString("id-ID")}
          </div>
        </div>

        <div className="detail-button-group">
          <button
            className="btn-back-detail"
            onClick={() => setCurrentPage("layananPage")}
          >
            Kembali
          </button>
        </div>

      </div>
    </div>
  </div>
);
}

export default LayananDetail;

import { useEffect, useState } from "react";
import { getProdukLayananById } from "../../services/produkLayananService";
import "../../styles/MenuCreate.css";

function ProdukLayananDetail({ id, setCurrentPage }) {
  const [detail, setDetail] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  const loadData = async () => {
    try {
      const data = await getProdukLayananById(id);
      setDetail(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (!detail) return <h3>Loading...</h3>;

  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Detail Produk Layanan</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Detail</h3>
        </div>

        <div className="create-body">

          <div className="detail-section">
            <div className="detail-row">
              <div className="detail-label">Nama Produk Layanan</div>

              <div className="detail-separator">:</div>

              <div className="detail-value">{detail.nama_produk}</div>
            </div>

            <div className="detail-row">
              <div className="detail-label">Nama Produk Layanan (English)</div>

              <div className="detail-separator">:</div>

              <div className="detail-value">{detail.nama_produk_en}</div>
            </div>

            <div className="detail-row">
              <div className="detail-label">Deskripsi Produk</div>

              <div className="detail-separator">:</div>

              <div className="detail-value">{detail.deskripsi}</div>
            </div>

            <div className="detail-row">
  <div className="detail-label">Nama Produk Layanan (English)</div>

  <div className="detail-separator">:</div>

  <div className="detail-value">
    {detail.nama_produk_en}
  </div>
</div>

            <div className="detail-row">
              <div className="detail-label">Layanan</div>

              <div className="detail-separator">:</div>

              <div className="detail-value">{detail.nama_layanan}</div>
            </div>
          </div>

          <hr className="detail-divider" />

          {detail.tools?.map((tool, index) => (
            <div className="tools-detail-card" key={tool.id}>
              <div className="detail-row">
                <div className="detail-label">Nama Tools / Kegiatan</div>

                <div className="detail-separator">:</div>

                <div className="detail-value">{tool.nama_tools}</div>
              </div>

              <div className="detail-row">
  <div className="detail-label">Nama Tools / Kegiatan (English)</div>

  <div className="detail-separator">:</div>

  <div className="detail-value">
    {tool.nama_tools_en}
  </div>
</div>

              <div className="detail-row">
                <div className="detail-label">Lokasi</div>

                <div className="detail-separator">:</div>

                <div className="detail-value">{tool.lokasi}</div>
              </div>

              <div className="detail-row align-start">
                <div className="detail-label">Gambar Produk</div>

                <div className="detail-separator">:</div>

                <div className="detail-value">
                  <div className="gallery-grid">
                    {tool.gambar?.map((img) => (
                      <img
                        key={img.id}
                        src={`http://localhost:5000/uploads/produk-layanan/${img.gambar}`}
                        className="gallery-image"
                        alt=""
                        onClick={() =>
                          setPreviewImage(
                            `http://localhost:5000/uploads/produk-layanan/${img.gambar}`,
                          )
                        }
                      />
                    ))}
                  </div>
                </div>
              </div>

              {index !== detail.tools.length - 1 && (
                <hr className="detail-divider" />
              )}
            </div>
          ))}

          <div className="form-button">
            <button
              className="btn-back-form"
              onClick={() => setCurrentPage("produkLayananPage")}
            >
              Kembali
            </button>
          </div>
        </div>
      </div>

      {previewImage && (
        <div className="image-modal" onClick={() => setPreviewImage(null)}>
          <div
            className="image-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-preview"
              onClick={() => setPreviewImage(null)}
            >
              ✕
            </button>

            <img src={previewImage} alt="" className="preview-image" />
          </div>
        </div>
      )}
    </div>
  );
}

export default ProdukLayananDetail;

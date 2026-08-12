import { useState, useEffect } from "react";
import axios from "axios";
import "../../styles/ProductDetail.css";

function ProductDetail({
  setCurrentPage,

  selectedProduct,
}) {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    if (selectedProduct) {
      loadProduct();
    }
  }, [selectedProduct]);

  const loadProduct = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/products/${selectedProduct}`,
      );

      setProduct(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  if (!product) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="product-detail">
      <h2>Detail Produk</h2>

      <div className="detail-card">
        <h3>Detail</h3>

        <div className="detail-content">
          <div className="detail-row">
            <div className="detail-label">Nama Produk</div>
            <div className="detail-separator">:</div>
            <div className="detail-value">{product.nama_produk}</div>
          </div>

          <div className="detail-row">
            <div className="detail-label">Nama Produk (English)</div>
            <div className="detail-separator">:</div>
            <div className="detail-value">{product.nama_produk_en || "-"}</div>
          </div>

          <div className="detail-row">
            <div className="detail-label">Deskripsi Produk</div>
            <div className="detail-separator">:</div>
            <div className="detail-value">{product.deskripsi}</div>
          </div>

          <div className="detail-row">
            <div className="detail-label">Deskripsi Produk (English)</div>
            <div className="detail-separator">:</div>
            <div className="detail-value">{product.deskripsi_en || "-"}</div>
          </div>

          <div className="detail-row">
            <div className="detail-label">Kelebihan Produk</div>
            <div className="detail-separator">:</div>
            <div className="detail-value">{product.kelebihan}</div>
          </div>

          <div className="detail-row">
            <div className="detail-label">Kelebihan Produk (English)</div>
            <div className="detail-separator">:</div>
            <div className="detail-value">{product.kelebihan_en || "-"}</div>
          </div>

          <div className="detail-row">
            <div className="detail-label">Kekurangan Produk</div>
            <div className="detail-separator">:</div>
            <div className="detail-value">{product.kekurangan}</div>
          </div>

          <div className="detail-row">
            <div className="detail-label">Kekurangan Produk (English)</div>
            <div className="detail-separator">:</div>
            <div className="detail-value">{product.kekurangan_en || "-"}</div>
          </div>

          <div className="detail-row">
            <div className="detail-label">Gambar Produk</div>
            <div className="detail-separator">:</div>

            <div className="detail-value">
              <div className="detail-image-box">
                <img
                  src={`http://localhost:5000/uploads/products/${product.gambar}`}
                  alt={product.nama_produk}
                  className="detail-image"
                />
              </div>
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-label">Dibuat Oleh</div>
            <div className="detail-separator">:</div>
            <div className="detail-value">{product.created_by}</div>
          </div>

          <div className="detail-row">
            <div className="detail-label">Tanggal Dibuat</div>
            <div className="detail-separator">:</div>
            <div className="detail-value">
              {new Date(product.created_at).toLocaleString("id-ID")}
            </div>
          </div>

          <button
            className="pd-back"
            onClick={() => setCurrentPage("productsSetting")}
          >
            Kembali
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;

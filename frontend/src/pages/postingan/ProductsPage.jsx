import { useEffect, useState } from "react";
import axios from "axios";
import "../../styles/ProductList.css";

function ProductsPage({
  setCurrentPage,

  setSelectedProduct,
}) {
  const [products, setProducts] = useState([]);
  const [showDelete, setShowDelete] = useState(false);

  const [deleteId, setDeleteId] = useState(null);

  const loadProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");

      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const savePageView = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      await axios.post("http://localhost:5000/api/activity/view", {
        userId: user.id,

        namaUser: user.nama,

        module: "Produk",
      });
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    savePageView();

    loadProducts();
  }, []);

  const handleDelete = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      await axios.delete(`http://localhost:5000/api/products/${deleteId}`, {
        data: {
          userId: user.id,
          namaUser: user.nama,
        },
      });

      setShowDelete(false);

      setDeleteId(null);

      loadProducts();

      alert("Produk berhasil dihapus!");
    } catch (err) {
      console.log(err);

      alert("Gagal menghapus produk!");
    }
  };

  return (
    <div className="pl-page">
      <div className="pl-header">
        <h1>List Produk</h1>
      </div>

      <div className="pl-card">
        <div className="pl-card-header">
          <h2>Semua Produk</h2>

          <p className="pl-subtitle">Kelola seluruh produk perusahaan.</p>
          <button
            className="btn-primary"
            onClick={() => setCurrentPage("productCreate")}
          >
            + Tambah Produk
          </button>
        </div>

        <div className="pl-table-wrapper">
          <table className="pl-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Nama Produk</th>
                <th>Deskripsi</th>
                <th>Kelebihan & Kekurangan</th>
                <th>Gambar</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan="6" className="pl-empty">
                    Belum ada produk.
                  </td>
                </tr>
              ) : (
                products.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>

                    <td>{item.nama_produk}</td>

                    <td>{item.deskripsi}</td>

                    <td>
                      <ul className="pl-list">
                        <li>{item.kelebihan}</li>

                        <li>{item.kekurangan || "-"}</li>
                      </ul>
                    </td>

                    <td>
                      {item.gambar ? (
                        <img
                          className="pl-thumb"
                          src={`http://localhost:5000/uploads/products/${item.gambar}`}
                          alt="produk"
                        />
                      ) : (
                        "-"
                      )}
                    </td>

                    <td>
                      <div className="pl-action">
                        <button
                          className="btn-detail"
                          onClick={() => {
                            setSelectedProduct(item.id);

                            setCurrentPage("productDetail");
                          }}
                        >
                          Detail
                        </button>

                        <button
                          className="btn-edit"
                          onClick={() => {
                            setSelectedProduct(item.id);

                            setCurrentPage("productEdit");
                          }}
                        >
                          Edit
                        </button>

                        <button
                          className="btn-delete"
                          onClick={() => {
                            setDeleteId(item.id);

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

              {showDelete && (
                <div className="delete-overlay">
                  <div className="delete-modal">
                    <div className="delete-header">
                      <h3>Hapus</h3>

                      <button
                        className="close-delete"
                        onClick={() => {
                          setShowDelete(false);

                          setDeleteId(null);
                        }}
                      >
                        ✕
                      </button>
                    </div>

                    <div className="delete-body">
                      <h4>Apakah anda yakin akan menghapus data?</h4>

                      <p>Jika data dihapus, maka akan hilang secara permanen</p>
                    </div>

                    <div className="delete-footer">
                      <button
                        className="btn-cancel"
                        onClick={() => {
                          setShowDelete(false);

                          setDeleteId(null);
                        }}
                      >
                        Kembali
                      </button>

                      <button className="btn-confirm" onClick={handleDelete}>
                        Hapus
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ProductsPage;

import { useEffect, useState } from "react";
import axios from "axios";
import { getPostingan } from "../../services/postinganService";
import "../../styles/ProductList.css";
import DeleteModal from "../../components/DeleteModal";

function BlogPage({ setCurrentPage, setSelectedPostinganId }) {
  const [blogs, setBlogs] = useState([]);
  const [showDelete, setShowDelete] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState("");

  const loadBlogs = async () => {
    try {
      const data = await getPostingan("Blog");

      setBlogs(data);
    } catch (err) {
      console.log(err);
    }
  };

  const savePageView = async () => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) return;

    await axios.post("http://localhost:5000/api/activity/view", {
      userId: user.id,
      namaUser: user.nama,
      module: "Blog",
    });
  } catch (err) {
    console.log(err);
  }
};

  useEffect(() => {
    savePageView();
    loadBlogs();
  }, []);

  const filteredBlogs = blogs.filter((item) => {
  const keyword = search.toLowerCase();

  return (
    item.judul.toLowerCase().includes(keyword) ||
    item.kategori.toLowerCase().includes(keyword) ||
    item.diposting_oleh.toLowerCase().includes(keyword)
  );
});

  return (
    <div className="pl-page">
      <div className="pl-header">
        <h1>List Postingan - Blog</h1>
      </div>

      <div className="pl-card">
<div className="pl-card-header">
  <h2>Semua Postingan - Blog</h2>

  <p className="pl-subtitle">
    Kelola seluruh postingan blog perusahaan.
  </p>

  <div className="users-top">
    <button
      className="btn-primary"
      onClick={() => setCurrentPage("blogCreate")}
    >
      + Tambah Postingan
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

        <div className="pl-table-wrapper">
          <table className="pl-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Judul</th>
                <th>Kategori</th>
                <th>Tipe</th>
                <th>Diposting Oleh</th>
                <th>Waktu Diperbarui</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredBlogs.length === 0 ? (
                <tr>
                  <td colSpan="7" className="pl-empty">
                    Belum ada postingan.
                  </td>
                </tr>
              ) : (
                filteredBlogs.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>

                    <td>{item.judul}</td>

                    <td>{item.kategori}</td>

                    <td>{item.tipe}</td>

                    <td>{item.diposting_oleh}</td>

                    <td>{new Date(item.updated_at).toLocaleString("id-ID")}</td>

                    <td>
                      <div className="pl-action">
                        <button
                          className="btn-edit"
                          onClick={() => {
                            setSelectedPostinganId(item.id);
                            setCurrentPage("blogEdit");
                          }}
                        >
                          Edit
                        </button>

                        <button
                          className="btn-delete"
                          onClick={() => {
                            setSelectedId(item.id);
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
        title="Hapus Postingan"
        message="Apakah anda yakin ingin menghapus postingan ini?"
        description="Postingan yang dihapus tidak dapat dikembalikan lagi."
        endpoint="postingan"
        itemId={selectedId}
        onClose={() => setShowDelete(false)}
        onSuccess={loadBlogs}
      />
    </div>
  );
}

export default BlogPage;

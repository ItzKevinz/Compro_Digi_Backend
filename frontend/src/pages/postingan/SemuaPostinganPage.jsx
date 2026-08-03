import "../../styles/ProductList.css";
import { useEffect, useState } from "react";
import { getPostinganMenu } from "../../services/postinganMenuService";
import DeleteModal from "../../components/DeleteModal";
import { getPostingan } from "../../services/postinganService";

function SemuaPostinganPage({ setCurrentPage, setSelectedPostingan }) {
  const [search, setSearch] = useState("");

  const [deleteOpen, setDeleteOpen] = useState(false);
const [selectedDeleteId, setSelectedDeleteId] = useState(null);

  const [postingan, setPostingan] = useState([]);

  const loadPostingan = async () => {
    try {
      const data = await getPostinganMenu();

      setPostingan(data);
    } catch (err) {
      console.log(err);
    }
  };

  const filteredPostingan = postingan.filter((item) => {
    const keyword = search.toLowerCase();

    return (
      item.nama.toLowerCase().includes(keyword) ||
      item.slug.toLowerCase().includes(keyword)
    );
  });

    const savePageView = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
  
      if (!user) return;
  
      await axios.post("http://localhost:5000/api/activity/view", {
        userId: user.id,
        namaUser: user.nama,
        module: "Semua Postingan",
      });
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    savePageView();
    loadPostingan();
  }, []);

  return (
    <div className="pl-page">
      <div className="pl-header">
        <h1>List Semua Postingan</h1>
      </div>

      <div className="pl-card">
        <div className="pl-card-header">
          <h2>Semua Postingan</h2>

          <p className="pl-subtitle">
            Kelola seluruh postingan dalam satu halaman.
          </p>

          <div className="users-top">
            <button
              className="btn-primary"
              onClick={() => setCurrentPage("semuaPostinganCreate")}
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

                <th>Nama</th>

                <th>Slug</th>

                <th>Status</th>

                <th>Terakhir Diubah</th>

                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredPostingan.length === 0 ? (
                <tr>
                  <td colSpan="6" className="pl-empty">
                    Belum ada postingan.
                  </td>
                </tr>
              ) : (
                filteredPostingan.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>

                    <td>{item.nama}</td>

                    <td>{item.slug}</td>

                    <td>{item.status}</td>

                    <td>{new Date(item.updated_at).toLocaleString("id-ID")}</td>

                    <td>
                      <div className="pl-action">
                        <button
                          className="btn-edit"
                          onClick={() => {
                            setSelectedPostingan(item.id);
                            setCurrentPage("semuaPostinganEdit");
                          }}
                        >
                          Edit
                        </button>

<button
    className="btn-delete"
onClick={() => {
    setSelectedDeleteId(item.id);
    setDeleteOpen(true);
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
    open={deleteOpen}
    title="Hapus Postingan"
    message="Apakah anda yakin akan menghapus postingan ini?"
    description="Jika postingan dihapus, maka akan hilang secara permanen."
    endpoint="postingan-menu"
    itemId={selectedDeleteId}
    onClose={() => {
        setDeleteOpen(false);
        setSelectedDeleteId(null);
    }}
    onSuccess={loadPostingan}
/>
    </div>
  );
}

export default SemuaPostinganPage;

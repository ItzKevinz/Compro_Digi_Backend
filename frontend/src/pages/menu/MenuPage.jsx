import "../../styles/MenuPage.css";
import "../../styles/Table.css";
import { useEffect, useState } from "react";
import axios from "axios";
import DeleteModal from "../../components/DeleteModal";

function MenuPage({ setCurrentPage, setSelectedMenu }) {
const getMenus = async () => {
  try {
    const res = await axios.get(
      "http://localhost:5000/api/menus"
    );

    console.log("🔥 MENU DARI API:", res.data);

    setMenus(res.data);
  } catch (err) {
    console.log("❌ ERROR MENU:", err);
  } finally {
    setLoading(false);
  }
};

  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showDelete, setShowDelete] = useState(false);
  const [selectedDeleteMenu, setSelectedDeleteMenu] = useState(null);

  useEffect(() => {
    getMenus();
  }, []);

  const filteredMenus = menus.filter((menu) => {
    const keyword = search.toLowerCase();

    return (
      menu.nama_menu.toLowerCase().includes(keyword) ||
      menu.url.toLowerCase().includes(keyword)
    );
  });

  if (loading) {
    return (
      <div className="menu-page">
        <h3>Loading...</h3>
      </div>
    );
  }

  const handleDelete = async () => {
    try {
      await axios.delete(
        `http://localhost:5000/api/menus/${selectedDeleteMenu.id}`,
      );

      setShowDelete(false);

      getMenus();
    } catch (err) {
      console.log(err);
      alert("Gagal menghapus menu.");
    }
  };

  return (
    <div className="menu-page">
      {}

      <div className="page-title">
        <h2>Pengaturan Menu</h2>
      </div>

      {}

      <div className="users-card">
        <div className="users-header">
          <h3>Semua Menu dan Sub Menu</h3>

          <div className="users-top">
            <button
              className="btn-add"
              onClick={() => setCurrentPage("menuCreate")}
            >
              Tambah Menu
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

        <div className="table-wrapper">
          <table className="cms-table">
            <thead>
              <tr>
                <th className="col-no">No.</th>

                <th>Nama Menu</th>

                <th>URL</th>

                <th>Status</th>

                <th>Sub Menu</th>

                <th className="col-action">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredMenus.map((menu, index) => (
                <tr key={menu.id}>
                  <td>{index + 1}</td>

                  <td>{menu.nama_menu}</td>

                  <td>{menu.url}</td>

                  <td>{menu.status}</td>

                  <td>
                    {Array.isArray(menu.submenu) && menu.submenu.length > 0
                      ? menu.submenu.map((sub) => (
                          <div key={sub.id}>• {sub.nama_submenu}</div>
                        ))
                      : "-"}
                  </td>

                  <td>
                    <div className="cms-actions">
                      <button
                        className="btn-detail"
                        onClick={() => {
                          setSelectedMenu(menu);

                          setCurrentPage("menuDetail");
                        }}
                      >
                        Detail
                      </button>

                      <button
                        className="btn-edit"
                        onClick={() => {
                          setSelectedMenu(menu);

                          setCurrentPage("menuEdit");
                        }}
                      >
                        Edit
                      </button>

                      <button
                        className="btn-delete"
                        onClick={() => {
                          setSelectedDeleteMenu(menu);

                          setShowDelete(true);
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <DeleteModal
        open={showDelete}
        title="Hapus"
        message="Apakah anda yakin akan menghapus data?"
        description="Jika data dihapus, maka akan hilang secara permanen."
        endpoint="menus"
        itemId={selectedDeleteMenu?.id}
        onClose={() => setShowDelete(false)}
        onSuccess={getMenus}
      />
    </div>
  );
}

export default MenuPage;

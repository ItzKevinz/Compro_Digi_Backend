import "../../styles/MenuCreate.css";
import { useEffect, useState } from "react";
import axios from "axios";

function MenuDetail({ selectedMenu, setCurrentPage }) {
  const [menu, setMenu] = useState(null);

  useEffect(() => {
    if (selectedMenu) {
      loadMenu();
    }
  }, []);

  const loadMenu = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/menus/${selectedMenu.id}`,
      );

      setMenu(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  if (!menu) {
    return <h3>Loading...</h3>;
  }

  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Detail Menu</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Detail</h3>
        </div>

        <div className="create-body">
          <table className="detail-table">
            <tbody>
              <tr>
                <td>Nama Menu</td>
                <td>:</td>
                <td>{menu.nama_menu}</td>
              </tr>

              <tr>
                <td>URL</td>
                <td>:</td>
                <td>{menu.url || "-"}</td>
              </tr>

              <tr>
                <td>Status</td>
                <td>:</td>
                <td>{menu.status}</td>
              </tr>

              <tr>
  <td>Dibuat Oleh</td>
  <td>:</td>
  <td>{menu.dibuat_oleh || "-"}</td>
</tr>

              <tr>
                <td>Sub Menu</td>
                <td>:</td>
                <td>
                  {menu.submenu.length > 0
                    ? menu.submenu.map((sub) => (
                        <div key={sub.id}>• {sub.nama_submenu}</div>
                      ))
                    : "-"}
                </td>
              </tr>

              <tr>
                <td>Dibuat</td>
                <td>:</td>
                <td>{menu.created_at}</td>
              </tr>
            </tbody>
          </table>

          <div className="form-button">
            <button
              className="btn-back-form"
              onClick={() => setCurrentPage("menuPage")}
            >
              Kembali
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MenuDetail;

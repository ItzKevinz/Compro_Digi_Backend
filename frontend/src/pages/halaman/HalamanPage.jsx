import "../../styles/MenuPage.css";
import "../../styles/Table.css";
import { useEffect, useState } from "react";
import { getHalaman } from "../../services/halamanService";
import DeleteModal from "../../components/DeleteModal";

const pageRoutes = {
  berandaSetting: "berandaPage",
  faqSetting: "faqPage",
  footerSetting: "footerPage",
  homeKontakSetting: "homeKontakPage",
  homeKegiatanSetting: "homeKegiatanPage",
  homeMitraSetting: "homeMitraPage",
  homeProdukSetting: "homeProdukPage",
  homeTentangDigiSetting: "homeTentangPage",
  homeVisiMisiSetting: "homeVisiMisiPage",
};

function HalamanPage({
  setCurrentPage,

  setSelectedHalaman,
}) {
  const [search, setSearch] = useState("");

  const [halaman, setHalaman] = useState([]);

  const [showDelete, setShowDelete] = useState(false);

  const [selectedDeleteId, setSelectedDeleteId] = useState(null);

  const filteredData = halaman.filter((item) => {
    const currentStatus = (item.status || "").trim();

    const matchSearch = (item.nama || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchSearch && currentStatus === "Publish";
  });

  useEffect(() => {
    loadHalaman();
  }, []);

  const loadHalaman = async () => {
    try {
      const data = await getHalaman();

      setHalaman(data);

      console.log(data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="menu-page">
      <div className="page-title">
        <h2>List Halaman</h2>
      </div>

      <div className="users-card">
        <div className="users-header">
          <h3>Semua Halaman</h3>

          <div className="users-top">
            <button
              className="btn-add"
              onClick={() => setCurrentPage("halamanCreate")}
            >
              Tambah Halaman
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

                <th>Judul</th>

                <th>Tipe</th>

                <th>Tampilkan</th>

                <th>Author</th>

                <th>Status</th>

                <th className="col-action">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>

                  <td>{item.nama}</td>

                  <td>{item.template_name}</td>

                  <td>{item.menu}</td>

                  <td>-</td>

                  <td>
                    <span
                      className={`status-badge ${(item.status || "")
                        .trim()
                        .toLowerCase()}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td>
                    <div className="cms-actions">
                      <button
                        className="btn-detail"
                        onClick={() => {
                          setSelectedHalaman(item.id);

                          setCurrentPage("halamanDetail");
                        }}
                      >
                        Detail
                      </button>

                      <button
                        className="btn-edit"
                        onClick={() => {
                          const targetPage = pageRoutes[item.page_key];

                          if (targetPage) {
                            setCurrentPage(targetPage);
                          } else {
                            setSelectedHalaman(item.id);
                            setCurrentPage("halamanEdit");
                          }
                        }}
                      >
                        Edit
                      </button>

                      <button
                        className="btn-delete"
                        onClick={() => {
                          setSelectedDeleteId(item.id);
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
        message="Apakah anda yakin akan menghapus halaman?"
        description="Jika halaman dihapus, maka akan hilang secara permanen."
        endpoint="halaman"
        itemId={selectedDeleteId}
        onClose={() => setShowDelete(false)}
        onSuccess={loadHalaman}
      />
    </div>
  );
}

export default HalamanPage;

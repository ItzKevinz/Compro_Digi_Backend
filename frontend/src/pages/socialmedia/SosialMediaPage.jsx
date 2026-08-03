import "../../styles/MenuPage.css";
import "../../styles/Table.css";
import DeleteModal from "../../components/DeleteModal";
import { useEffect, useState } from "react";
import axios from "axios";

function SosialMediaPage({ setCurrentPage, setSelectedSocialMedia }) {
  const [search, setSearch] = useState("");

  const [socialMedia, setSocialMedia] = useState([]);

  const [showDelete, setShowDelete] = useState(false);
  const [selectedDeleteSocialMedia, setSelectedDeleteSocialMedia] =
    useState(null);

  const loadSocialMedia = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/social-media"
      );

      console.log(response.data);

      setSocialMedia(response.data);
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
      module: "Sosial Media",
    });
  } catch (err) {
    console.log(err);
  }
};

  useEffect(() => {
    savePageView();
    loadSocialMedia();
  }, []);

  const filteredSocialMedia = socialMedia.filter((item) => {
    const keyword = search.toLowerCase();

    return (
      item.nama.toLowerCase().includes(keyword) ||
      item.url.toLowerCase().includes(keyword)
    );
  });

  return (
    <div className="menu-page">
      <div className="page-title">
        <h2>Sosial Media</h2>
      </div>

      <div className="users-card">
        <div className="users-header">
          <h3>Semua Sosial Media</h3>

          <div className="users-top">
            <button
              className="btn-add"
              onClick={() => setCurrentPage("socialMediaCreate")}
            >
              Tambah Sosial Media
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
                <th>Nama Sosial Media</th>
                <th>URL</th>
                <th style={{ width: "110px" }}>Icon</th>
                <th style={{ width: "90px" }}>Order</th>
                <th className="col-action">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredSocialMedia.length > 0 ? (
                filteredSocialMedia.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>

                    <td>{item.nama}</td>

                    <td>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {item.url}
                      </a>
                    </td>

                    <td>
                      <img
                        src={`http://localhost:5000/uploads/social-media/${item.icon}`}
                        alt={item.nama}
                        className="social-logo"
                      />
                    </td>

                    <td>{item.order_number}</td>

                    <td className="col-action">
                      <div className="cms-actions">
                        <button
                          className="btn-edit"
                          onClick={() => {
                            setSelectedSocialMedia(item);
                            setCurrentPage("socialMediaEdit");
                          }}
                        >
                          Edit
                        </button>

                        <button
                          className="btn-delete"
                          onClick={() => {
                            setSelectedDeleteSocialMedia(item);
                            setShowDelete(true);
                          }}
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center" }}>
                    Belum ada data.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <DeleteModal
        open={showDelete}
        endpoint="social-media"
        itemId={selectedDeleteSocialMedia?.id}
        title="Hapus Sosial Media"
        message="Apakah Anda yakin ingin menghapus sosial media ini?"
        description="Data yang dihapus tidak dapat dikembalikan."
        onClose={() => setShowDelete(false)}
        onSuccess={() => {
          loadSocialMedia();
          setShowDelete(false);
        }}
      />
    </div>
  );
}

export default SosialMediaPage;
import "../../styles/MenuCreate.css";
import "../../styles/Table.css";

import { useEffect, useState } from "react";
import { getHalaman, updateHalamanStatus } from "../../services/halamanService";

import {
  getPostingan,
  updatePostinganStatus,
} from "../../services/postinganService";

function KonfirmasiPostingan({ setCurrentPage, setSelectedHalaman }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua");

  const [halaman, setHalaman] = useState([]);
  const [postingan, setPostingan] = useState([]);
  const [activeTab, setActiveTab] = useState("halaman");

  useEffect(() => {
    if (activeTab === "halaman") {
      loadHalaman();
    } else {
      loadPostingan();
    }
  }, [activeTab]);

  const loadHalaman = async () => {
    try {
      const data = await getHalaman();
      setHalaman(data);
    } catch (err) {
      console.log(err);
    }
  };

  const loadPostingan = async () => {
    try {
      const data = await getPostingan("Blog");

      setPostingan(data);
    } catch (err) {
      console.log(err);
    }
  };

  const user = JSON.parse(localStorage.getItem("user"));

  const changeStatus = async (id, status) => {
    try {
      if (activeTab === "halaman") {
        await updateHalamanStatus(id, status, user.id, user.nama);

        await loadHalaman();
      } else {
        await updatePostinganStatus(id, status, user.id, user.nama);

        await loadPostingan();
      }
    } catch (err) {
      console.log(err);
    }
  };

  const filteredData = halaman.filter((item) => {
    const matchSearch = (item.nama || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchStatus =
      statusFilter === "Semua" || item.status === statusFilter;

    return matchSearch && matchStatus;
  });

  const filteredPostingan = postingan.filter((item) => {
    const matchSearch = (item.judul || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchStatus =
      statusFilter === "Semua" || item.status === statusFilter;

    return matchSearch && matchStatus;
  });

  return (
    <div className="menu-page">
      <div className="page-title">
        <h2>Konfirmasi Postingan Halaman</h2>
      </div>

      <div className="confirm-card">
        <div className="confirm-card-header">
          <h3>Halaman</h3>

          <p>
            Anda dapat mengelola semua postingan, seperti mengedit, menghapus,
            dan lainnya.
          </p>
        </div>

        <div className="confirm-tab-group">
          <button
            className={`confirm-tab ${
              activeTab === "postingan" ? "active" : ""
            }`}
            onClick={() => setActiveTab("postingan")}
          >
            Postingan
          </button>

          <button
            className={`confirm-tab ${activeTab === "halaman" ? "active" : ""}`}
            onClick={() => setActiveTab("halaman")}
          >
            Halaman
          </button>
        </div>
      </div>

      <div className="users-card">
        <div className="users-header">
          <h3>
            {activeTab === "halaman" ? "Semua Halaman" : "Semua Postingan"}
          </h3>
        </div>

        <div className="confirm-toolbar">
          <div className="confirm-filter">
            <select
              className="confirm-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="Semua">Pilih Status</option>
              <option value="Publish">Publish</option>
              <option value="Pending">Pending</option>
              <option value="Reject">Reject</option>
            </select>
          </div>

          <div className="search-wrapper">
            <input
              type="text"
              className="search-box"
              placeholder={
                activeTab === "halaman"
                  ? "Cari Halaman..."
                  : "Cari Postingan..."
              }
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <span className="search-icon">🔍</span>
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
              {activeTab === "postingan" ? (
                filteredPostingan.length > 0 ? (
                  filteredPostingan.map((item, index) => {
                    const currentStatus = (item.status || "").trim();

                    return (
                      <tr key={item.id}>
                        <td>{index + 1}</td>

                        <td>{item.judul}</td>

                        <td>{item.tipe}</td>

                        <td>Blog</td>

                        <td>{item.diposting_oleh}</td>

                        <td>
                          <span
                            className={`status-badge ${currentStatus.toLowerCase()}`}
                          >
                            {currentStatus}
                          </span>
                        </td>

                        <td>
                          <div className="confirm-actions">
                            <button
                              className={`btn-status ${
                                currentStatus === "Publish"
                                  ? "pending"
                                  : "publish"
                              }`}
                              onClick={() =>
                                changeStatus(
                                  item.id,
                                  currentStatus === "Publish"
                                    ? "Pending"
                                    : "Publish",
                                )
                              }
                            >
                              {currentStatus === "Publish"
                                ? "Pending"
                                : "Publish"}
                            </button>

                            <button className="btn-detail">Detail</button>

                            {currentStatus !== "Reject" ? (
                              <button
                                className="btn-status reject"
                                onClick={() => changeStatus(item.id, "Reject")}
                              >
                                Reject
                              </button>
                            ) : (
                              <button
                                className="btn-status publish"
                                onClick={() => changeStatus(item.id, "Publish")}
                              >
                                Publish
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan="7"
                      style={{
                        textAlign: "center",
                        padding: "40px",
                        color: "#888",
                      }}
                    >
                      Tidak ada data postingan.
                    </td>
                  </tr>
                )
              ) : filteredData.length > 0 ? (
                filteredData.map((item, index) => {
                  const currentStatus = (item.status || "").trim();

                  return (
                    <tr key={item.id}>
                      <td>{index + 1}</td>

                      <td>{item.nama}</td>

                      <td>{item.template_name}</td>

                      <td>{item.menu}</td>

                      <td>Administrator</td>

                      <td>
                        <span
                          className={`status-badge ${currentStatus.toLowerCase()}`}
                        >
                          {currentStatus}
                        </span>
                      </td>

                      <td>
                        <div className="confirm-actions">
                          <button
                            className={`btn-status ${
                              currentStatus === "Publish"
                                ? "pending"
                                : "publish"
                            }`}
                            onClick={() =>
                              changeStatus(
                                item.id,
                                currentStatus === "Publish"
                                  ? "Pending"
                                  : "Publish",
                              )
                            }
                          >
                            {currentStatus === "Publish"
                              ? "Pending"
                              : "Publish"}
                          </button>

                          <button
                            className="btn-detail"
                            onClick={() => {
                              setSelectedHalaman(item.id);
                              setCurrentPage("halamanDetail");
                            }}
                          >
                            Detail
                          </button>

                          {currentStatus !== "Reject" ? (
                            <button
                              className="btn-status reject"
                              onClick={() => changeStatus(item.id, "Reject")}
                            >
                              Reject
                            </button>
                          ) : (
                            <button
                              className="btn-status publish"
                              onClick={() => changeStatus(item.id, "Publish")}
                            >
                              Publish
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    style={{
                      textAlign: "center",
                      padding: "40px",
                      color: "#888",
                    }}
                  >
                    Tidak ada data halaman.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default KonfirmasiPostingan;

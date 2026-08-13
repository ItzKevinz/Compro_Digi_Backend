import {
  FaHome,
  FaCog,
  FaThLarge,
  FaUsers,
  FaFileAlt,
  FaEdit,
  FaNewspaper,
  FaCalendarAlt,
  FaCertificate,
  FaEnvelope,
  FaChevronDown,
} from "react-icons/fa";

import { useState, useEffect } from "react";

import "../styles/Sidebar.css";
import axios from "axios";
export default function Sidebar({
  currentPage,
  setCurrentPage,
  collapsed,
  sidebarVersion,
}) {
  const [openMenus, setOpenMenus] = useState({
    pengaturanUmum: false,
    master: false,
    settingPostingan: false,
    postingan: false,
  });

  const [sidebarPages, setSidebarPages] = useState([]);
  const [postinganMenu, setPostinganMenu] = useState([]);
  const [logoSidebar, setLogoSidebar] = useState("");
  const [footerColumns, setFooterColumns] = useState([]);

  const settingPages = sidebarPages.filter(
    (item) => item.menu_group === "Pengaturan_Umum",
  );

  const toggleMenu = (menu) => {
    setOpenMenus((prev) => ({
      ...prev,

      [menu]: !prev[menu],
    }));
  };

  useEffect(() => {
    loadSidebar();
    loadPostinganMenu();
    loadSidebarLogo();
    loadFooterColumns();
  }, [sidebarVersion]);

  const loadSidebarLogo = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/settings/sidebar-logo",
      );

      setLogoSidebar(res.data.isi_setting);
    } catch (err) {
      console.log(err);
    }
  };

  const loadSidebar = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/sidebar");

      setSidebarPages(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const loadPostinganMenu = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/postingan-menu/sidebar",
      );

      setPostinganMenu(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const loadFooterColumns = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/footer-columns");

      setFooterColumns(res.data);
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <aside className={collapsed ? "sidebar collapsed" : "sidebar"}>
      <div className="sidebar-logo">
        <img
          src={
            logoSidebar
              ? `http://localhost:5000/uploads/settings/${logoSidebar}`
              : "/logo_digi.png"
          }
          alt="Logo Sidebar"
        />
      </div>

      <hr />

      <div className="sidebar-section">
        <p className="section-title">DASHBOARD</p>

        <button
          className={`menu-item ${currentPage === "dashboard" ? "active" : ""}`}
          onClick={() => setCurrentPage("dashboard")}
        >
          <FaHome />
          <span>Dashboard</span>
        </button>
      </div>

      <hr />

      <div className="sidebar-section">
        <p className="section-title">SETTINGS</p>

        <>
          <button
            className="menu-item dropdown-btn"
            onClick={() => toggleMenu("pengaturanUmum")}
          >
            <div className="menu-left">
              <FaCog />

              <span>Pengaturan Umum</span>
            </div>

            <FaChevronDown
              className={openMenus.pengaturanUmum ? "rotate" : ""}
            />
          </button>

          {openMenus.pengaturanUmum && (
            <div className="submenu">
              {settingPages.map((item) => (
                <button
                  key={item.id}
                  className={`submenu-item ${
                    currentPage === item.page_key ? "active-submenu" : ""
                  }`}
                  onClick={() => {
                    console.log(item);

                    console.log(item.page_key);

                    if (item.page_key) {
                      setCurrentPage(item.page_key);
                    }
                  }}
                >
                  {item.nama}
                </button>
              ))}
            </div>
          )}
        </>

        <>
          <button
            className="menu-item dropdown-btn"
            onClick={() => toggleMenu("master")}
          >
            <div className="menu-left">
              <FaThLarge />

              <span>Master</span>
            </div>

            <FaChevronDown className={openMenus.master ? "rotate" : ""} />
          </button>

          {openMenus.master && (
            <div className="submenu">
              <button
                className={`submenu-item ${
                  [
                    "footerColumnPage",
                    "footerColumnCreate",
                    "footerColumnEdit",
                    "footerColumnDetail",
                  ].includes(currentPage)
                    ? "active-submenu"
                    : ""
                }`}
                onClick={() => setCurrentPage("footerColumnPage")}
              >
                Footer Column
              </button>

              {footerColumns.map((item) => (
                <button
                  key={item.id}
                  className={`submenu-item ${
                    currentPage === `footerContent_${item.id}`
                      ? "active-submenu"
                      : ""
                  }`}
                  onClick={() => {
                    setCurrentPage(`footerContent_${item.id}`);
                  }}
                >
                  {item.nama}
                </button>
              ))}

              <button
                className={`submenu-item ${
                  ["menuPage", "menuCreate", "menuEdit", "menuDetail"].includes(
                    currentPage,
                  )
                    ? "active-submenu"
                    : ""
                }`}
                onClick={() => setCurrentPage("menuPage")}
              >
                Pengaturan Menu
              </button>

              <button
                className={`submenu-item ${
                  [
                    "socialMediaPage",
                    "socialMediaCreate",
                    "socialMediaEdit",
                    "socialMediaDetail",
                  ].includes(currentPage)
                    ? "active-submenu"
                    : ""
                }`}
                onClick={() => setCurrentPage("socialMediaPage")}
              >
                Sosial Media
              </button>
            </div>
          )}
        </>

        <button
          className={`menu-item ${
            ["usersPage", "userCreate", "userDetail", "userEdit"].includes(
              currentPage,
            )
              ? "active"
              : ""
          }`}
          onClick={() => setCurrentPage("usersPage")}
        >
          <FaUsers />
          <span>Pengaturan Pengguna</span>
        </button>

        <button
          className={`menu-item ${
            [
              "halamanPage",
              "halamanCreate",
              "halamanEdit",
              "halamanDetail",
            ].includes(currentPage)
              ? "active"
              : ""
          }`}
          onClick={() => setCurrentPage("halamanPage")}
        >
          <FaFileAlt />
          <span>Halaman</span>
        </button>
      </div>

      <hr />

      <div className="sidebar-section">
        <p className="section-title">POSTINGAN</p>

        <>
          <button
            className="menu-item dropdown-btn"
            onClick={() => toggleMenu("settingPostingan")}
          >
            <div className="menu-left">
              <FaEdit />

              <span>Setting Postingan</span>
            </div>

            <FaChevronDown
              className={openMenus.settingPostingan ? "rotate" : ""}
            />
          </button>

          {openMenus.settingPostingan && (
            <div className="submenu">
              <button
                className={`submenu-item ${
                  currentPage === "konfirmasiPostingan" ? "active-submenu" : ""
                }`}
                onClick={() => setCurrentPage("konfirmasiPostingan")}
              >
                Konfirmasi Postingan
              </button>

              <button
                className={`submenu-item ${
                  currentPage === "tipePostingan" ? "active-submenu" : ""
                }`}
                onClick={() => setCurrentPage("tipePostingan")}
              >
                Tipe
              </button>
            </div>
          )}
        </>

        <>
          <button
            className="menu-item dropdown-btn"
            onClick={() => toggleMenu("postingan")}
          >
            <div className="menu-left">
              <FaNewspaper />

              <span>Postingan</span>
            </div>

            <FaChevronDown className={openMenus.postingan ? "rotate" : ""} />
          </button>

          {openMenus.postingan && (
            <div className="submenu">
              <button
                className={`submenu-item ${
                  currentPage === "semuaPostinganPage" ? "active-submenu" : ""
                }`}
                onClick={() => setCurrentPage("semuaPostinganPage")}
              >
                Semua Postingan
              </button>

              {postinganMenu.map((item) => (
                <button
                  key={item.id}
                  className={`submenu-item ${
                    currentPage === item.page_key ? "active-submenu" : ""
                  }`}
                  onClick={() => {
                    console.log(item);

                    setCurrentPage(item.page_key);
                  }}
                >
                  {item.nama}
                </button>
              ))}

              <button
                className={`submenu-item ${
                  currentPage === "produkLayananPage" ? "active-submenu" : ""
                }`}
                onClick={() => setCurrentPage("produkLayananPage")}
              >
                Produk Layanan
              </button>
            </div>
          )}
        </>

        <button
          className={`menu-item ${
            ["kegiatanPage"].includes(currentPage) ? "active" : ""
          }`}
          onClick={() => setCurrentPage("kegiatanPage")}
        >
          <FaCalendarAlt />
          <span>Kegiatan</span>
        </button>

        <button
          className={`menu-item ${
            ["sertifikatPage", "sertifikatCreate", "sertifikatEdit"].includes(
              currentPage,
            )
              ? "active"
              : ""
          }`}
          onClick={() => setCurrentPage("sertifikatPage")}
        >
          <FaCertificate />
          <span>Sertifikasi</span>
        </button>
      </div>

      <hr />

      <div className="sidebar-section">
        <p className="section-title">CONTACT</p>

        <button
          className={`menu-item ${
            ["kontakMasukPage", "kontakMasukDetail"].includes(currentPage)
              ? "active"
              : ""
          }`}
          onClick={() => setCurrentPage("kontakMasukPage")}
        >
          <FaEnvelope />
          <span>Kontak Masuk</span>
        </button>
      </div>
    </aside>
  );
}

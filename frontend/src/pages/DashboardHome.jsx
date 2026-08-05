import { useEffect, useState } from "react";
import axios from "axios";

import Statcard from "../components/Statcard";
import VisitorChart from "../components/VisitorChart";
import TopList from "../components/TopList";

import "../styles/Dashboard.css";

import { FaUser, FaBook, FaClipboard, FaSearch } from "react-icons/fa";

function DashboardHome({ setCurrentPage }) {
  console.log(setCurrentPage);
  const [dashboard, setDashboard] = useState({
    totalUsers: 0,
    visitorHariIni: 0,
    totalVisitor: 0,
    weeklyVisitor: [],
    popularBrowser: [],
    popularPages: [],
  });

  useEffect(() => {
    const init = async () => {
      await loadDashboard();
    };

    init();
  }, []);

  const loadDashboard = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/dashboard");

      setDashboard(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="dashboard-wrapper">
      <h2 className="page-title">Dashboard</h2>

      {/* CARD */}

      <div className="card-section">
        <div className="card-row">
<Statcard
  icon={<FaUser />}
  title="Total Produk"
  value={dashboard.totalProduk}
  color="#B6D8F5"
  onClick={() => setCurrentPage("productsSetting")}
/>

          <Statcard
  icon={<FaBook />}
  title="Total Layanan"
  value={dashboard.totalLayanan}
  color="#D9ECFA"
  onClick={() => setCurrentPage("layananPage")}
/>

          <Statcard
  icon={<FaClipboard />}
  title="Total Mitra"
  value={dashboard.totalMitra}
  color="#F58D8D"
  onClick={() => setCurrentPage("homeMitraSetting")}
/>

          <Statcard
            icon={<FaSearch />}
            title="Kunjungan Hari Ini"
            value={dashboard.visitorHariIni}
            color="#F8D9DD"
          />
        </div>
      </div>

      {/* CHART */}

      <div className="chart-box">
        <h3>Statistik Kunjungan per Minggu</h3>

        <VisitorChart data={dashboard.weeklyVisitor} />
      </div>

      {/* BOTTOM */}

      <div className="bottom-grid">
        <TopList
    title="Halaman yang Sering Dikunjungi"
    data={dashboard.popularPages}
/>

        <TopList
    title="Platform Populer"
    data={dashboard.popularBrowser}
/>
      </div>
    </div>
  );
}

export default DashboardHome;

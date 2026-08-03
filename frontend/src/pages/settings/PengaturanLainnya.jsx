import { useEffect, useState } from "react";
import axios from "axios";

import "../../styles/PengaturanLainnya.css";

function PengaturanLainnya({ setCurrentPage, setSelectedSetting }) {
  const [settings, setSettings] = useState([]);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/settings");
      setSettings(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="setting-page">
      <div className="setting-title">
        <h2>List Pengaturan Lainnya</h2>
      </div>

      <div className="setting-card">
        <div className="setting-body">
          <button
            className="btn-create"
            onClick={() => setCurrentPage("buatPengaturanLainnya")}
          >
            Buat Pengaturan
          </button>

          <table className="setting-table">
            <thead>
              <tr>
                <th>No.</th>

                <th>Nama Pengaturan</th>

                <th>Isi Pengaturan</th>

                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {settings.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>

                  <td>{item.nama_setting}</td>

                  <td>
                    <img
                      src={`http://localhost:5000/uploads/settings/${item.isi_setting}`}
                      className="setting-logo"
                      alt="logo"
                    />
                  </td>

                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn-detail"
                        onClick={() => {
                          setSelectedSetting(item);
                          setCurrentPage("detailPengaturanLainnya");
                        }}
                      >
                        Detail
                      </button>

                      <button
                        className="btn-edit"
                        onClick={() => {
                          setSelectedSetting(item);
                          setCurrentPage("editPengaturanLainnya");
                        }}
                      >
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default PengaturanLainnya;

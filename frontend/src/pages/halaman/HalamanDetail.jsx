import { useState, useEffect } from "react";
import axios from "axios";
import "../../styles/MenuCreate.css";

function HalamanDetail({
  setCurrentPage,

  selectedHalaman,
}) {
  const [halaman, setHalaman] = useState(null);

  useEffect(() => {
    if (selectedHalaman) {
      loadHalaman();
    }
  }, [selectedHalaman]);

  const loadHalaman = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/halaman/${selectedHalaman}`,
      );

      setHalaman(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  if (!halaman) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Detail Halaman</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Detail</h3>
        </div>

        <div className="create-body">
          <table className="detail-table">
            <tbody>
              <tr>
                <td>Judul Halaman</td>
                <td>:</td>
                <td>{halaman.nama}</td>
              </tr>

              <tr>
                <td>Slug</td>
                <td>:</td>
                <td>{halaman.slug}</td>
              </tr>

              <tr>
                <td>Menu</td>
                <td>:</td>
                <td>{halaman.menu || "-"}</td>
              </tr>

              <tr>
                <td>Template</td>
                <td>:</td>
                <td>{halaman.template_name}</td>
              </tr>

              <tr>
                <td>Urutan</td>
                <td>:</td>
                <td>{halaman.urutan}</td>
              </tr>

              <tr>
                <td>Status</td>
                <td>:</td>
                <td>{halaman.status}</td>
              </tr>

              <tr>
                <td>Dibuat Oleh</td>
                <td>:</td>
                <td>-</td>
              </tr>

              <tr>
                <td>Tanggal Dibuat</td>
                <td>:</td>
                <td>
                  {halaman.created_at
                    ? new Date(halaman.created_at).toLocaleString("id-ID")
                    : "-"}
                </td>
              </tr>
            </tbody>
          </table>

          <div className="form-button">
            <button
              className="btn-back-form"
              onClick={() => setCurrentPage("halamanPage")}
            >
              Kembali
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HalamanDetail;

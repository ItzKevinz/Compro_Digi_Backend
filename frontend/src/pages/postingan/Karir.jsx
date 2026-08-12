import "../../styles/MenuCreate.css";
import { useState } from "react";

function Karir() {
  const [jobs, setJobs] = useState([
    {
      posisi: "",
      posisi_en: "",
      deskripsi: "",
      deskripsi_en: "",
    },
  ]);

  const tambahPosisi = () => {
    setJobs([
      ...jobs,
      {
        posisi: "",
        posisi_en: "",
        deskripsi: "",
        deskripsi_en: "",
      },
    ]);
  };
  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Karir - Lowongan Kerja</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Tambah Lowongan Kerja</h3>
        </div>

        <div className="create-body">
          {jobs.map((job, index) => (
            <div key={index}>
              <div className="form-group">
                <label>Posisi</label>

                <input
                  type="text"
                  placeholder="Masukkan Posisi"
                  value={job.posisi}
                  onChange={(e) => {
                    const newJobs = [...jobs];

                    newJobs[index].posisi = e.target.value;

                    setJobs(newJobs);
                  }}
                />
              </div>

              <div className="form-group">
                <label>Posisi (English)</label>

                <input
                  type="text"
                  placeholder="Enter Position"
                  value={job.posisi_en}
                  onChange={(e) => {
                    const newJobs = [...jobs];

                    newJobs[index].posisi_en = e.target.value;

                    setJobs(newJobs);
                  }}
                />
              </div>

              <div className="form-group">
                <label>Deskripsi Posisi</label>

                <textarea
                  rows="6"
                  placeholder="Masukkan Deskripsi Posisi"
                  value={job.deskripsi}
                  onChange={(e) => {
                    const newJobs = [...jobs];

                    newJobs[index].deskripsi = e.target.value;

                    setJobs(newJobs);
                  }}
                />
              </div>
              <div className="form-group">
                <label>Deskripsi Posisi (English)</label>

                <textarea
                  rows="6"
                  placeholder="Enter Position Description"
                  value={job.deskripsi_en}
                  onChange={(e) => {
                    const newJobs = [...jobs];

                    newJobs[index].deskripsi_en = e.target.value;

                    setJobs(newJobs);
                  }}
                />
              </div>
            </div>
          ))}

          <div className="form-button">
            <button className="btn-primary" onClick={tambahPosisi}>
              Tambah Posisi & Deskripsi
            </button>
          </div>

          <div className="form-button">
            <button className="btn-save">Simpan</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Karir;

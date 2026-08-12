import { useState } from "react";

import "../../styles/BerandaSetting.css";

function BerandaSetting() {
  const [form, setForm] = useState({
    slogan: "",
    deskripsi: "",
    whatsNew: "",

    sloganEn: "",
    deskripsiEn: "",
    whatsNewEn: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,

      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("sementara");

    console.log(form);
  };

  return (
    <div className="beranda-page">
      <div className="page-header">
        <h1>Beranda Setting</h1>
      </div>

      <div className="setting-card">
        <div className="card-title">Beranda Setting</div>

        <form className="setting-form" onSubmit={handleSubmit}>
          <label>Slogan Perusahaan</label>

          <input
            type="text"
            name="slogan"
            placeholder="Masukkan Slogan Perusahaan"
            value={form.slogan}
            onChange={handleChange}
          />

          <label>Slogan Perusahaan (English)</label>

          <input
            type="text"
            name="sloganEn"
            placeholder="Enter Company Slogan"
            value={form.sloganEn}
            onChange={handleChange}
          />

          <label>Deskripsi Singkat Perusahaan</label>

          <textarea
            rows="6"
            name="deskripsi"
            placeholder="Masukkan Deskripsi Singkat Perusahaan"
            value={form.deskripsi}
            onChange={handleChange}
          />

          <label>Deskripsi Singkat Perusahaan (English)</label>

          <textarea
            rows="6"
            name="deskripsiEn"
            placeholder="Enter Short Company Description"
            value={form.deskripsiEn}
            onChange={handleChange}
          />

          <label>What's New in Digi?</label>

          <textarea
            rows="6"
            name="whatsNew"
            placeholder="Masukkan Berita Terbaru Perusahaan"
            value={form.whatsNew}
            onChange={handleChange}
          />

          <label>What's New in Digi? (English)</label>

          <textarea
            rows="6"
            name="whatsNewEn"
            placeholder="Enter Latest Company News"
            value={form.whatsNewEn}
            onChange={handleChange}
          />

          <button className="save-btn" type="submit">
            Simpan
          </button>
        </form>
      </div>
    </div>
  );
}

export default BerandaSetting;

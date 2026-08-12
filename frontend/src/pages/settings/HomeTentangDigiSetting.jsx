import "../../styles/HomeTentangDigiSetting.css";

function HomeTentangDigiSetting() {
  return (
    <div className="tentang-page">
      <div className="tentang-title">
        <h2>Home - Tentang Digi Setting</h2>
      </div>

      <div className="tentang-card">
        <div className="tentang-header">
          <h3>Home - Tentang Digi Setting</h3>
        </div>

        <div className="tentang-body">
          <div className="form-group">
            <label>Nama Perusahaan</label>

            <input type="text" placeholder="Masukkan Nama Perusahaan" />
          </div>

          <div className="form-group">
            <label>Nama Perusahaan (English)</label>

            <input type="text" placeholder="Enter Company Name" />
          </div>

          <div className="form-group">
            <label>Deskripsi Perusahaan</label>

            <textarea rows="6" placeholder="Masukkan Deskripsi Perusahaan" />
          </div>

          <div className="form-group">
            <label>Deskripsi Perusahaan (English)</label>

            <textarea rows="6" placeholder="Enter Company Description" />
          </div>

          <button className="btn-save">Simpan</button>
        </div>
      </div>
    </div>
  );
}

export default HomeTentangDigiSetting;

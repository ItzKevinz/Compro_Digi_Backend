import "../../styles/Products.css";

function HomeKegiatanSetting() {
  return (
    <div className="product-page">
      <div className="product-header">
        <h1>Home - Kegiatan Setting</h1>
      </div>

      <div className="product-card">
        <div className="product-card-title">
          Home - Kegiatan Setting
        </div>

        <div className="product-card-body">
          <div className="product-form-group">
  <label>Deskripsi Kegiatan Perusahaan</label>

  <textarea
    className="product-textarea"
    rows="6"
    placeholder="Masukkan Deskripsi Kegiatan Perusahaan"
  />
</div>

<div className="product-form-group">
  <label>Deskripsi Kegiatan Perusahaan (English)</label>

  <textarea
    className="product-textarea"
    rows="6"
    placeholder="Enter Company Activity Description"
  />
</div>

<div className="product-form-group">
  <label>Caption Foto Kegiatan</label>

  <textarea
    className="product-textarea"
    rows="5"
    placeholder="Masukkan Caption Foto Kegiatan"
  />
</div>

<div className="product-form-group">
  <label>Caption Foto Kegiatan (English)</label>

  <textarea
    className="product-textarea"
    rows="5"
    placeholder="Enter Activity Photo Caption"
  />
</div>

          <div className="product-form-group">
            <label>Upload Gambar Kegiatan</label>

            <input
              type="file"
              className="product-input"
            />
          </div>

          <button className="btn-primary">
            Simpan
          </button>
        </div>
      </div>
    </div>
  );
}

export default HomeKegiatanSetting;
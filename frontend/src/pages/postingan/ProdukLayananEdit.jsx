import { useEffect, useState } from "react";
import "../../styles/MenuCreate.css";
import { getLayananProduk } from "../../services/layananService";
import {
  getProdukLayananById,
  updateProdukLayanan,
} from "../../services/produkLayananService";

function ProdukLayananEdit({ id, setCurrentPage }) {
  const [namaProduk, setNamaProduk] = useState("");
  const [namaProdukEn, setNamaProdukEn] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [deskripsiEn, setDeskripsiEn] = useState("");
  const [layanan, setLayanan] = useState("");
  const [listLayanan, setListLayanan] = useState([]);
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleSubmit = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const formData = new FormData();

      formData.append("nama_produk", namaProduk);
      formData.append("nama_produk_en", namaProdukEn);
      formData.append("slug", namaProduk.toLowerCase().replace(/\s+/g, "-"));
      formData.append("deskripsi", deskripsi);
      formData.append("deskripsi_en", deskripsiEn);
      formData.append("layanan_id", layanan);
      formData.append("dibuat_oleh", user.nama);

      formData.append(
        "tools",
        JSON.stringify(
          tools.map((item) => ({
            nama: item.nama,
            nama_en: item.namaEn,
            lokasi: item.lokasi,
          })),
        ),
      );

      tools.forEach((tool, toolIndex) => {
        tool.gambar.forEach((file) => {
          formData.append(`gambar_${toolIndex}`, file);
        });
      });

      await updateProdukLayanan(id, formData);

      alert("Produk layanan berhasil ditambahkan.");

      setCurrentPage("produkLayananPage");
    } catch (err) {
      console.log(err);
      alert("Gagal menyimpan data.");
    }
  };

  const tambahTools = () => {
    setTools([
      ...tools,
      {
        nama: "",
        namaEn: "",
        lokasi: "",
        gambar: [],
        preview: [],
      },
    ]);
  };

  const ubahTools = (index, field, value) => {
    const data = [...tools];

    data[index][field] = value;

    if (field === "gambar") {
      data[index].preview = value.map((file) => URL.createObjectURL(file));
    }

    setTools(data);
  };

  const loadLayanan = async () => {
    try {
      const data = await getLayananProduk();

      setListLayanan(data);
    } catch (err) {
      console.log(err);
    }
  };

  const loadDetail = async () => {
    try {
      const data = await getProdukLayananById(id);

      setNamaProduk(data.nama_produk);
      setNamaProdukEn(data.nama_produk_en);
      setDeskripsi(data.deskripsi);
      setDeskripsiEn(data.deskripsi_en);
      setLayanan(data.layanan_id);

      setTools(
        data.tools.map((tool) => ({
          id: tool.id,
          nama: tool.nama_tools,
          namaEn: tool.nama_tools_en || "",
          lokasi: tool.lokasi,
          gambar: [],
          preview: [],
          gambarLama: tool.gambar || [],
        })),
      );

      setLoading(false);
    } catch (err) {
      console.log(err);
      alert("Gagal mengambil data.");
    }
  };

  useEffect(() => {
    loadLayanan();
    loadDetail();
  }, []);

  const hapusTools = (index) => {
    setTools(tools.filter((_, i) => i !== index));
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="footer-create-page">
      <div className="page-title">
        <h2>Tambah List Produk Layanan</h2>
      </div>

      <div className="create-card">
        <div className="create-header">
          <h3>Tambah</h3>
        </div>

        <div className="create-body">
          <div className="form-group">
            <label>Nama Produk Layanan</label>

            <input
              type="text"
              placeholder="Masukkan Nama Produk Layanan"
              value={namaProduk}
              onChange={(e) => setNamaProduk(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Nama Produk Layanan (English)</label>

            <input
              type="text"
              placeholder="Enter Product Service Name"
              value={namaProdukEn}
              onChange={(e) => setNamaProdukEn(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Deskripsi Produk</label>

            <textarea
              rows="6"
              placeholder="Masukkan Deskripsi Produk"
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Deskripsi Produk (English)</label>

            <textarea
              rows="6"
              placeholder="Enter Product Description"
              value={deskripsiEn}
              onChange={(e) => setDeskripsiEn(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Layanan</label>

            <select
              value={layanan}
              onChange={(e) => setLayanan(e.target.value)}
            >
              <option value="">Pilih Layanan</option>

              {listLayanan.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.judul}
                </option>
              ))}
            </select>
          </div>

          <button
            className="btn-primary"
            type="button"
            onClick={tambahTools}
            style={{ marginBottom: "20px" }}
          >
            Tambah Tools / Kegiatan
          </button>

          {tools.map((item, index) => (
            <div className="tools-card" key={item.id || index}>
              <div className="tools-header">
                <h4>Tools / Kegiatan {index + 1}</h4>

                <button
                  type="button"
                  className="btn-remove-tools"
                  onClick={() => hapusTools(index)}
                >
                  Hapus
                </button>
              </div>

              <div className="form-group">
                <label>Nama Tools / Kegiatan</label>

                <input
                  type="text"
                  placeholder="Masukkan Nama Tools / Kegiatan"
                  value={item.nama}
                  onChange={(e) => ubahTools(index, "nama", e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Nama Tools / Kegiatan (English)</label>

                <input
                  type="text"
                  placeholder="Enter Tool / Activity Name"
                  value={item.namaEn}
                  onChange={(e) => ubahTools(index, "namaEn", e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Lokasi</label>

                <input
                  type="text"
                  placeholder="Masukkan Lokasi"
                  value={item.lokasi}
                  onChange={(e) => ubahTools(index, "lokasi", e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Gambar Produk</label>

                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => {
                    const files = Array.from(e.target.files);

                    ubahTools(index, "gambar", files);
                  }}
                />

                {Array.isArray(item.preview) && item.preview.length > 0 && (
                  <div className="preview-gallery">
                    {item.preview.map((img, i) => (
                      <div key={i} className="preview-item">
                        <img src={img} alt="" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          <div className="form-button">
            <button className="btn-save" onClick={handleSubmit}>
              Simpan
            </button>

            <button
              className="btn-back-form"
              onClick={() => setCurrentPage("produkLayananPage")}
            >
              Kembali
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProdukLayananEdit;

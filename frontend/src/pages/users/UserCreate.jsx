import { useState } from "react";
import "../../styles/UserCreate.css";
import axios from "axios";

function UserCreate({ setCurrentPage }) {
  const [preview, setPreview] = useState("/profile.png");

  const [photo, setPhoto] = useState(null);

  const [username, setUsername] = useState("");
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setPhoto(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const simpanUser = async () => {
  try {
    if (
      !username ||
      !nama ||
      !email ||
      !phone ||
      !password
    ) {
      alert("Semua data wajib diisi!");
      return;
    }

    const formData = new FormData();

    formData.append("username", username);
    formData.append("nama", nama);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("password", password);
    formData.append("role", role);

    if (photo) {
      formData.append("photo", photo);
    }

    await axios.post(
      "http://localhost:5000/api/users",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    alert("Pengguna berhasil ditambahkan.");

    setCurrentPage("usersPage");
  } catch (err) {
    console.error(err);

    alert("Gagal menambahkan pengguna.");
  }
};

  return (
    <div className="product-edit">
      <div className="page-title">
        <h2>Tambah Pengguna</h2>
      </div>

      <div className="edit-card">
        <div className="edit-header">
          <h3>Tambah Pengguna</h3>
        </div>

        <div className="edit-body">

          <div className="form-group">
            <label>Foto Profil</label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
            />

            <img
              src={preview}
              alt="Preview"
              className="preview-image"
            />
          </div>

          <div className="form-group">
            <label>Username</label>

            <input
              type="text"
              placeholder="Masukkan Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Nama Lengkap</label>

            <input
              type="text"
              placeholder="Masukkan Nama Lengkap"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              placeholder="Masukkan Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>No. Telepon</label>

            <input
              type="text"
              placeholder="Masukkan Nomor Telepon"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Masukkan Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Role</label>

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </select>
          </div>

<button
  className="btn-save"
  onClick={simpanUser}
>
  Simpan
</button>

        </div>
      </div>
    </div>
  );
}

export default UserCreate;
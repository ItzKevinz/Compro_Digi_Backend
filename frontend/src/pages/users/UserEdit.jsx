import { useEffect, useState } from "react";
import "../../styles/UserCreate.css";
import axios from "axios";

function UserEdit({
    setCurrentPage,
    selectedUser,
    setRefreshUsers
}) {
  const [preview, setPreview] = useState("/profile.png");

  const [photo, setPhoto] = useState(null);

  const [username, setUsername] = useState("");
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");

  useEffect(() => {
    if (selectedUser) {
      setUsername(selectedUser.username || "");
      setNama(selectedUser.nama || "");
      setEmail(selectedUser.email || "");
      setPhone(selectedUser.phone || "");
      setRole(selectedUser.role || "user");

      if (selectedUser.photo) {
        setPreview(`http://localhost:5000/uploads/users/${selectedUser.photo}`);
      }
    }
  }, [selectedUser]);

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setPhoto(file);

      setPreview(URL.createObjectURL(file));
    }
  };

  const updateUser = async () => {

    try {

        const formData = new FormData();

        formData.append("username", username);
        formData.append("nama", nama);
        formData.append("email", email);
        formData.append("phone", phone);
        formData.append("password", password);
        formData.append("role", role);

        if(photo){

            formData.append("photo", photo);

        }

        await axios.put(

            `http://localhost:5000/api/users/${selectedUser.id}`,

            formData,

            {

                headers:{

                    "Content-Type":"multipart/form-data"

                }

            }

        );

alert("Pengguna berhasil diperbarui.");

setRefreshUsers(prev => prev + 1);

setCurrentPage("usersPage");

    }

    catch(err){

        console.log(err);

        alert("Gagal memperbarui pengguna.");

    }

};

  return (
    <div className="product-edit">
      <div className="page-title">
        <h2>Edit Pengguna</h2>
      </div>

      <div className="edit-card">
        <div className="edit-header">
          <h3>Edit</h3>
        </div>

        <div className="edit-body">
          <div className="form-group">
            <label>Foto Profil</label>

            <input type="file" accept="image/*" onChange={handleImage} />

            <img src={preview} alt="Preview" className="preview-image" />
          </div>

          <div className="form-group">
            <label>Username</label>

            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Nama Lengkap</label>

            <input
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Kosongkan jika tidak diubah"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>No. Telepon</label>

            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Role</label>

            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="admin">Admin</option>

              <option value="user">User</option>
            </select>
          </div>

          <button
    className="btn-save"
    onClick={updateUser}
>

    Simpan

</button>
        </div>
      </div>
    </div>
  );
}

export default UserEdit;

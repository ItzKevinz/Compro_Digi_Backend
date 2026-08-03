import "../../styles/UsersPage.css";
import { useEffect, useState } from "react";
import axios from "axios";

function UsersPage({ setCurrentPage, setSelectedUser, refreshKey }) {
  const [users, setUsers] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [selectedDeleteUser, setSelectedDeleteUser] = useState(null);

  useEffect(() => {
    loadUsers();
  }, [refreshKey]);

  const loadUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users");

      setUsers(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(
        `http://localhost:5000/api/users/${selectedDeleteUser.id}`,
      );

      setShowDeleteModal(false);
      setSelectedDeleteUser(null);

      loadUsers();
    } catch (err) {
      console.log(err);
      alert("Gagal menghapus user");
    }
  };

  return (
    <div className="users-page">
      {/* ========================= */}
      {/* PAGE TITLE */}
      {/* ========================= */}

      <div className="page-title">
        <h2>Pengaturan Pengguna</h2>
      </div>

      {/* ========================= */}
      {/* USERS CARD */}
      {/* ========================= */}

      <div className="users-card">
        <div className="users-header">
          <h3>Semua Pengguna</h3>

          <div className="users-top">
            <button
              className="btn-add"
              onClick={() => setCurrentPage("userCreate")}
            >
              Tambah Pengguna
            </button>

            <input type="text" placeholder="Cari" className="search-box" />
          </div>
        </div>

        <div className="table-wrapper">

    <table className="users-table">
          <thead>
            <tr>
              <th>No.</th>
              <th>Foto Profil</th>
              <th>Nama Pengguna</th>
              <th>Email</th>
              <th>No. Telepon</th>
              <th>Role</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user, index) => (
              <tr key={user.id}>
                <td>{index + 1}</td>

                <td>
                  <img
                    src={
                      user.photo
                        ? `http://localhost:5000/uploads/users/${user.photo}`
                        : "/profile.png"
                    }
                    alt={user.nama}
                    className="user-photo"
                  />
                </td>

                <td>{user.nama}</td>

                <td>{user.email}</td>

                <td>{user.phone}</td>

                <td>
                  <span
                    className={
                      user.role === "admin" ? "badge-admin" : "badge-user"
                    }
                  >
                    {user.role === "admin" ? "Admin" : "User"}
                  </span>
                </td>

                <td>
                  <div className="action-buttons">
                    <button
                      className="btn-detail"
                      onClick={() => {
                        setSelectedUser(user);
                        setCurrentPage("userDetail");
                      }}
                    >
                      Detail
                    </button>

                    <button
                      className="btn-edit"
                      onClick={() => {
                        setSelectedUser(user);
                        setCurrentPage("userEdit");
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="btn-delete"
                      onClick={() => {
                        setSelectedDeleteUser(user);
                        setShowDeleteModal(true);
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
    </table>

</div>
        </div>

      {/* ========================= */}
      {/* DELETE MODAL */}
      {/* ========================= */}

      {showDeleteModal && (
        <div className="delete-modal-overlay">
          <div className="delete-modal">
            <div className="delete-header">
              <h3>Hapus</h3>

              <button
                className="close-btn"
                onClick={() => setShowDeleteModal(false)}
              >
                &times;
              </button>
            </div>

            <div className="delete-body">
              <h4>Apakah anda yakin akan menghapus data?</h4>

              <p>Jika data dihapus, maka akan hilang secara permanen.</p>
            </div>

            <div className="delete-footer">
              <button
                className="btn-back"
                onClick={() => setShowDeleteModal(false)}
              >
                Kembali
              </button>

              <button className="btn-delete-confirm" onClick={handleDelete}>
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UsersPage;

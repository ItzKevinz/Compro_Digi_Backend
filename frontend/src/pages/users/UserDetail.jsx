import "../../styles/UserDetail.css";

function UserDetail({ selectedUser, setCurrentPage }) {
  if (!selectedUser) {
    return (
      <div className="user-detail-page">
        <div className="detail-title">
          <h2>Detail Pengguna</h2>
        </div>

        <div className="detail-card">
          <p>Data pengguna tidak ditemukan.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="user-detail-page">
      {/* TITLE */}

      <div className="detail-title">
        <h2>Detail Pengguna</h2>
      </div>

      {/* CARD */}

      <div className="detail-card">
        <div className="detail-header">
          <h3>Detail</h3>
        </div>

        <div className="detail-content">
          <img
            src={
              selectedUser.photo
                ? `http://localhost:5000/uploads/users/${selectedUser.photo}`
                : "/profile.png"
            }
            alt={selectedUser.nama}
            className="detail-photo"
          />

          <div className="detail-info">
            <div className="detail-row">
              <div className="detail-label">Nama</div>
              <div className="detail-colon">:</div>
              <div className="detail-value">{selectedUser.nama}</div>
            </div>

            <div className="detail-row">
              <div className="detail-label">Email</div>
              <div className="detail-colon">:</div>
              <div className="detail-value">{selectedUser.email}</div>
            </div>

            <div className="detail-row">
              <div className="detail-label">No. Telepon</div>
              <div className="detail-colon">:</div>
              <div className="detail-value">{selectedUser.phone}</div>
            </div>

            <div className="detail-row">
              <div className="detail-label">Role</div>
              <div className="detail-colon">:</div>
              <div className="detail-value">
                {selectedUser.role === "admin" ? "Admin" : "User"}
              </div>
            </div>
          </div>

          <button
            className="btn-back-detail"
            onClick={() => setCurrentPage("usersPage")}
          >
            Kembali
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserDetail;

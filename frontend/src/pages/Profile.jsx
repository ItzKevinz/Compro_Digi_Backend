import { useEffect, useState } from "react";
import axios from "axios";
import { FaUserCircle } from "react-icons/fa";

import "../styles/Profile.css";

function Profile({ setCurrentPage }) {
  const [profile, setProfile] = useState({
    nama: "",
    email: "",
    phone: "",
    photo: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const res = await axios.get(
        `http://localhost:5000/api/profile/${user.id}`,
      );

      setProfile(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="profile-page">
      <h2 className="page-title">Profil</h2>

      <div className="profile-card">
        <div className="profile-left">
          <h2>Hai, {profile.nama}!</h2>

          {
    profile.photo ? (
        <img
            src={`http://localhost:5000/uploads/users/${profile.photo}`}
            alt="Profile"
            className="profile-avatar"
        />
    ) : (
        <FaUserCircle
            className="profile-avatar"
        />
    )
}
        </div>

        <div className="profile-right">
          <table>
            <tbody>
              <tr>
                <td>Nama</td>
                <td>:</td>
                <td>{profile.nama}</td>
              </tr>

              <tr>
                <td>No. Telepon</td>
                <td>:</td>
                <td>{profile.phone}</td>
              </tr>

              <tr>
                <td>Email</td>
                <td>:</td>
                <td>{profile.email}</td>
              </tr>
            </tbody>
          </table>

          <div className="profile-button">
            <button
              className="edit-btn"
              onClick={() => setCurrentPage("profileEdit")}
            >
              Edit Profil
            </button>

            <button className="reset-btn">Reset Password</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;

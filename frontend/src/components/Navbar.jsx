import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
  FaUserCircle,
  FaChevronDown,
  FaBars,
  FaUser,
  FaHistory,
  FaSignOutAlt,
} from "react-icons/fa";

import "../styles/Navbar.css";

function Navbar({
  setCurrentPage,
  collapsed,
  setCollapsed,
}) {
  const [profile, setProfile] = useState({});
  const [open, setOpen] = useState(false);

  const menuRef = useRef(null);

  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
      setProfile(user);
    }
  }, []);

const handleLogout = async () => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
      await axios.post("http://localhost:5000/logout", {
        userId: user.id,
        namaUser: user.nama,
      });
    }

    localStorage.clear();

    navigate("/login");

  } catch (err) {
    console.error(err);

    localStorage.clear();

    navigate("/login");
  }
};

  return (
    <div className="navbar">
      <div className="navbar-left">
<button
  className="menu-btn"
  onClick={() => setCollapsed(!collapsed)}
>
  <FaBars />
</button>
      </div>

      <div className="navbar-right">
        <button className="website-btn">Website DIGI</button>

        <div className="profile" ref={menuRef}>
          <div className="profile-header" onClick={() => setOpen(!open)}>
            {profile.photo ? (
              <img
                src={`http://localhost:5000/uploads/users/${profile.photo}`}
                alt="Profile"
                className="profile-image"
              />
            ) : (
              <FaUserCircle className="profile-icon" />
            )}

            <span>Hi, {profile.nama ?? "Admin"}</span>

            <FaChevronDown className="arrow" />
          </div>

          {open && (
            <div className="dropdown-menu">
              <div
                className="dropdown-item"
                onClick={() => {
                  setCurrentPage("profile");
                  setOpen(false);
                }}
              >
                <FaUser />

                <span>Profil</span>
              </div>

              <div
                className="dropdown-item"
                onClick={() => {
                  setCurrentPage("activityPage");
                  setOpen(false);
                }}
              >
                <FaHistory />

                <span>Aktivitas</span>
              </div>

              <div className="dropdown-item logout" onClick={handleLogout}>
                <FaSignOutAlt />

                <span>Logout</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;

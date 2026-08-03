import { useState } from "react";
import { FaUser, FaLock } from "react-icons/fa";
import { FiEye, FiEyeOff } from "react-icons/fi";
import "../styles/Login.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      "http://localhost:5000/login",
      {
        username,
        password,
      }
    );

    localStorage.setItem(
      "user",
      JSON.stringify(res.data.user)
    );

    alert(res.data.message);

    navigate("/dashboard");

  } catch (err) {
    alert(
      err.response?.data?.message ||
      "Server Error"
    );
  }
};

  return (
    <div className="login-page">
      <div className="login-card">

<div className="logo-area">
    <img src="/logo_digi.png" alt="Logo" className="logo" />
</div>
        <form onSubmit={handleLogin}>

          <div className="input-box">
            <FaUser className="icon" />

            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="input-box">
            <FaLock className="icon" />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              className="eye-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>

          </div>

          <button className="login-btn">
            LOGIN
          </button>

        </form>

        <span className="copyright">
          © 2026 PT Digi Tekno Indonesia
        </span>

      </div>
    </div>
  );
}

export default Login;
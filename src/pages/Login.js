import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/premium-login.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem("rememberUser");
    if (saved) {
      setUsername(saved);
      setRemember(true);
    }
  }, []);

  const login = async () => {
    setError("");
    try {
      const res = await api.post("/auth/login", {
        username,
        password,
      });

      localStorage.setItem("token", res.data.token);
      remember
        ? localStorage.setItem("rememberUser", username)
        : localStorage.removeItem("rememberUser");

      navigate("/dashboard");
    } catch {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="login-shell">
      {/* Left brand section */}
      <div className="brand-panel">
        <div className="brand-content">
          <img src="/logo.png" alt="VP Chits" />
          <h1>VP CHITS</h1>
          <p>Trusted Chit Fund Management</p>
          <span>Secure • Reliable • Premium</span>
        </div>
      </div>

      {/* Right glass login */}
      <div className="form-panel">
        <div className="glass-card animate-in">
          <h2>Login</h2>

          {error && <div className="error">{error}</div>}

          <input
            placeholder="Username / Mobile"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <div className="password-wrap">
            <input
              type={showPwd ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <span onClick={() => setShowPwd(!showPwd)}>
              {showPwd ? "🙈" : "👁️"}
            </span>
          </div>

          <label className="remember">
            <input
              type="checkbox"
              checked={remember}
              onChange={() => setRemember(!remember)}
            />
            Remember Me
          </label>

          <button onClick={login}>LOGIN</button>

          <div className="links">Login with OTP</div>
        </div>
      </div>
    </div>
  );
}
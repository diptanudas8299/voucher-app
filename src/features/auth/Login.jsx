import { useState } from "react";
import { useAuthStore } from "./authStore";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Login() {
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    const success = login(username, password);

    if (success) {
      toast.success("Login successful");
      navigate("/dashboard");
    } else {
      toast.error("Invalid credentials");
    }
  };

  return (
    <div style={container}>
      <div style={card}>
        {/* HEADER */}
        <div style={{ marginBottom: 20 }}>
          <h2 style={{ margin: 0 }}>Welcome Back</h2>
          <p style={{ color: "#6b7280", fontSize: 14 }}>
            Login to continue
          </p>
        </div>

        {/* INPUTS */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={inputStyle}
            onFocus={inputFocus}
            onBlur={inputBlur}
          />

          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
            onFocus={inputFocus}
            onBlur={inputBlur}
          />
        </div>

        {/* LOGIN BUTTON */}
        <button
          style={loginBtn}
          onClick={handleSubmit}
          onMouseEnter={(e) =>
            (e.target.style.transform = "translateY(-2px)")
          }
          onMouseLeave={(e) =>
            (e.target.style.transform = "translateY(0)")
          }
        >
          Login
        </button>

        {/* HINT */}
        <div style={hint}>
          <p>Admin → admin / admin123</p>
          <p>Staff → staff / staff123</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- STYLES ---------- */

const container = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #e0e7ff, #f1f5f9)",
};

const card = {
  width: 320,
  padding: 25,
  background: "#fff",
  borderRadius: 12,
  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
};

const inputStyle = {
  padding: "10px 12px",
  borderRadius: "8px",
  border: "1px solid #d1d5db",
  outline: "none",
  transition: "all 0.2s ease",
};

const inputFocus = (e) => {
  e.target.style.border = "1px solid #2563eb";
  e.target.style.boxShadow = "0 0 0 2px rgba(37,99,235,0.2)";
};

const inputBlur = (e) => {
  e.target.style.border = "1px solid #d1d5db";
  e.target.style.boxShadow = "none";
};

const loginBtn = {
  marginTop: 18,
  width: "100%",
  padding: 10,
  background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
  color: "#fff",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: "600",
  transition: "all 0.2s ease",
};

const hint = {
  marginTop: 15,
  fontSize: 12,
  color: "#6b7280",
};
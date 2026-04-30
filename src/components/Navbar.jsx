import { useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../features/auth/authStore";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const logout = useAuthStore((s) => s.logout);

  const isActive = (path) => location.pathname === path;

  return (
    <div style={navContainer}>
      {/* LEFT: BRAND */}
      <div style={brand}>💼 VoucherApp</div>

      {/* CENTER: NAV LINKS */}
      <div style={navLinks}>
        <button
          style={{
            ...navButton,
            ...(isActive("/dashboard") ? activeBtn : {}),
          }}
          onClick={() => navigate("/dashboard")}
        >
          Dashboard
        </button>

        <button
          style={{
            ...navButton,
            ...(isActive("/vouchers") ? activeBtn : {}),
          }}
          onClick={() => navigate("/vouchers")}
        >
          Vouchers
        </button>
      </div>

      {/* RIGHT: LOGOUT */}
      <button
        style={logoutBtn}
        onClick={() => {
          logout();
          navigate("/");
        }}
        onMouseEnter={(e) => (e.target.style.opacity = "0.8")}
        onMouseLeave={(e) => (e.target.style.opacity = "1")}
      >
        Logout
      </button>
    </div>
  );
}

/* ---------- STYLES ---------- */

const navContainer = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "12px 24px",
  background: "#ffffff",
  borderBottom: "1px solid #e5e7eb",
  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
};

const brand = {
  fontSize: "18px",
  fontWeight: "700",
  color: "#111827",
};

const navLinks = {
  display: "flex",
  gap: "10px",
};

const navButton = {
  padding: "8px 14px",
  border: "none",
  borderRadius: "6px",
  background: "#f3f4f6",
  cursor: "pointer",
  transition: "all 0.2s ease",
  fontWeight: "500",
};

const activeBtn = {
  background: "#2563eb",
  color: "#fff",
};

const logoutBtn = {
  padding: "8px 14px",
  background: "#ef4444",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  transition: "all 0.2s ease",
  fontWeight: "500",
};
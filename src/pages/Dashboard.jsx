import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../features/auth/authStore";
import { useVoucherStore } from "../features/vouchers/voucherStore";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const vouchers = useVoucherStore((s) => s.vouchers);

  // 🔥 Derived stats
  const total = vouchers.length;
  const totalDebit = vouchers.reduce((sum, v) => sum + v.totalDebit, 0);
  const totalCredit = vouchers.reduce((sum, v) => sum + v.totalCredit, 0);

  return (
    <div style={page}>
      <div style={container}>
        {/* HEADER */}
        <div style={header}>
          <div>
            <h1 style={{ margin: 0 }}>Dashboard</h1>
            <p style={subText}>
              Welcome back, <b>{user?.username}</b>
            </p>
          </div>
        </div>

        {/* 🔥 STATS CARDS */}
        <div style={statsGrid}>
          <div style={statCard}>
            <p style={statTitle}>Total Vouchers</p>
            <h2>{total}</h2>
          </div>

          <div style={statCard}>
            <p style={statTitle}>Total Debit</p>
            <h2>₹ {totalDebit}</h2>
          </div>

          <div style={statCard}>
            <p style={statTitle}>Total Credit</p>
            <h2>₹ {totalCredit}</h2>
          </div>
        </div>

        {/* 🔥 ACTION CARDS */}
        <div style={cardContainer}>
          <div
            style={card}
            onClick={() => navigate("/create")}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-4px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            <h3>➕ Create Voucher</h3>
            <p>Add a new voucher entry</p>
          </div>

          <div
            style={card}
            onClick={() => navigate("/vouchers")}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-4px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            <h3>📄 View Vouchers</h3>
            <p>Manage all your vouchers</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- STYLES ---------- */

const page = {
  background: "#f1f5f9",
  minHeight: "100vh",
  padding: "30px 40px",
};

const container = {
  maxWidth: 1100,
  margin: "auto",
};

const header = {
  marginBottom: 30,
};

const subText = {
  color: "#6b7280",
  marginTop: 5,
};

/* 🔥 STATS */
const statsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: 20,
  marginBottom: 30,
};

const statCard = {
  background: "#fff",
  padding: 20,
  borderRadius: 12,
  boxShadow: "0 6px 20px rgba(0,0,0,0.05)",
};

const statTitle = {
  fontSize: 14,
  color: "#6b7280",
  marginBottom: 8,
};

/* 🔥 ACTION CARDS */
const cardContainer = {
  display: "flex",
  gap: 20,
  flexWrap: "wrap",
};

const card = {
  flex: 1,
  minWidth: 220,
  padding: 20,
  borderRadius: 12,
  cursor: "pointer",
  background: "#fff",
  boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
  transition: "all 0.2s ease",
};
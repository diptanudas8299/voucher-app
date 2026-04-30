export default function VoucherRow({ v, isAdmin, navigate, deleteVoucher }) {
  return (
    <tr
      style={row}
      onMouseEnter={(e) =>
        (e.currentTarget.style.background = "#f8fafc")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.background = "transparent")
      }
    >
      {/* DATE */}
      <td>{new Date(v.date).toLocaleDateString("en-GB")}</td>

      {/* TYPE BADGE */}
      <td>
        <span
          style={{
            ...badge,
            background:
              v.type === "Payment" ? "#fee2e2" : "#dcfce7",
            color:
              v.type === "Payment" ? "#b91c1c" : "#166534",
          }}
        >
          {v.type}
        </span>
      </td>

      {/* NARRATION */}
      <td>{v.narration}</td>

      {/* NUMBERS (RIGHT ALIGNED - IMPORTANT) */}
      <td style={{ textAlign: "right" }}>₹ {v.totalDebit}</td>
      <td style={{ textAlign: "right" }}>₹ {v.totalCredit}</td>

      {/* ACTION */}
      {isAdmin && (
        <td>
          <button
            style={editBtn}
            onClick={() => navigate(`/edit/${v.id}`)}
            onMouseEnter={(e) =>
              (e.target.style.opacity = "0.8")
            }
            onMouseLeave={(e) =>
              (e.target.style.opacity = "1")
            }
          >
            Edit
          </button>

          <button
            style={deleteBtn}
            onClick={() => {
              if (window.confirm("Delete voucher?")) {
                deleteVoucher(v.id);
              }
            }}
            onMouseEnter={(e) =>
              (e.target.style.opacity = "0.8")
            }
            onMouseLeave={(e) =>
              (e.target.style.opacity = "1")
            }
          >
            Delete
          </button>
        </td>
      )}
    </tr>
  );
}

/* ---------- STYLES ---------- */

const row = {
  height: "50px", // ✅ better spacing
  transition: "all 0.2s ease",
};

const badge = {
  padding: "4px 12px",
  borderRadius: 999, // ✅ pill style
  fontSize: 12,
  fontWeight: "600",
};

const editBtn = {
  marginRight: 8,
  padding: "6px 12px",
  borderRadius: 6,
  border: "none",
  background: "#3b82f6",
  color: "#fff",
  cursor: "pointer",
};

const deleteBtn = {
  padding: "6px 12px",
  borderRadius: 6,
  border: "none",
  background: "#ef4444",
  color: "#fff",
  cursor: "pointer",
};
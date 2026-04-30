import { useParams, useNavigate } from "react-router-dom";
import { useVoucherStore } from "../features/vouchers/voucherStore";
import VoucherForm from "../features/vouchers/VoucherForm";

export default function EditVoucher() {
  const { id } = useParams();
  const navigate = useNavigate();

  const vouchers = useVoucherStore((state) => state.vouchers);
  const numericId = Number(id);

  const voucher = vouchers.find((v) => v.id === numericId);

  // ❌ NOT FOUND STATE (Improved)
  if (!voucher) {
    return (
      <div style={page}>
        <div style={card}>
          <h2 style={{ marginBottom: 10 }}>Voucher not found</h2>
          <p style={{ color: "#6b7280", marginBottom: 20 }}>
            The voucher you are trying to edit does not exist.
          </p>

          <button
            style={secondaryBtn}
            onClick={() => navigate("/vouchers")}
            onMouseEnter={(e) =>
              (e.target.style.background = "#e5e7eb")
            }
            onMouseLeave={(e) =>
              (e.target.style.background = "#f9fafb")
            }
          >
            ← Back to Vouchers
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={page}>
      <div style={container}>
        {/* HEADER */}
        <div style={header}>
          <div>
            <h2 style={{ margin: 0 }}>✏️ Edit Voucher</h2>
            <p style={{ color: "#6b7280", marginTop: 5 }}>
              Update your voucher details
            </p>
          </div>

          <button
            style={secondaryBtn}
            onClick={() => navigate("/vouchers")}
            onMouseEnter={(e) =>
              (e.target.style.background = "#e5e7eb")
            }
            onMouseLeave={(e) =>
              (e.target.style.background = "#f9fafb")
            }
          >
            ← Back
          </button>
        </div>

        {/* FORM */}
        <VoucherForm
          existingData={voucher}
          isEdit={true}
          onSuccess={() => navigate("/vouchers")}
        />
      </div>
    </div>
  );
}

/* ---------- STYLES ---------- */

const page = {
  background: "#eef2f7",
  minHeight: "100vh",
  padding: 30,
};

const container = {
  maxWidth: 1000,
  margin: "auto",
};

const card = {
  maxWidth: 400,
  margin: "auto",
  background: "#fff",
  padding: 25,
  borderRadius: 12,
  textAlign: "center",
  boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 20,
};

const secondaryBtn = {
  padding: "8px 14px",
  border: "1px solid #d1d5db",
  borderRadius: 6,
  background: "#f9fafb",
  cursor: "pointer",
  transition: "all 0.2s ease",
};
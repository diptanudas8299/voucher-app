import { useState, useMemo } from "react";
import { useVoucherStore } from "./voucherStore";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const initialRow = {
  account: "",
  amount: "",
  tdsApplicable: "No",
  tdsType: "",
};

export default function VoucherForm({
  existingData,
  isEdit = false,
  onSuccess,
}) {
  const navigate = useNavigate();

  const addVoucher = useVoucherStore((s) => s.addVoucher);
  const updateVoucher = useVoucherStore((s) => s.updateVoucher);

  const [rows, setRows] = useState(
    existingData?.rows || [{ ...initialRow }]
  );
  const [type, setType] = useState(existingData?.type || "Payment");
  const [narration, setNarration] = useState(
    existingData?.narration || "On Account"
  );

  const [loading, setLoading] = useState(false);

  /* ------------------ TOTALS ------------------ */

  const totals = useMemo(() => {
    const total = rows.reduce(
      (sum, r) => sum + Number(r.amount || 0),
      0
    );

    return type === "Payment"
      ? { debit: total, credit: 0 }
      : { debit: 0, credit: total };
  }, [rows, type]);

  /* ------------------ ROW HANDLERS ------------------ */

  const updateRow = (index, field, value) => {
    setRows((prev) =>
      prev.map((row, i) =>
        i === index ? { ...row, [field]: value } : row
      )
    );
  };

  const addRow = () => {
    setRows((prev) => [...prev, { ...initialRow }]);
  };

  const removeRow = (index) => {
    if (rows.length === 1) return;
    setRows((prev) => prev.filter((_, i) => i !== index));
  };

  /* ------------------ SAVE ------------------ */

  const handleSave = () => {
    if (loading) return;

    // 🔥 VALIDATION
    const isValid = rows.every((r) => {
      if (!r.account.trim()) return false;
      if (!r.amount || Number(r.amount) <= 0) return false;
      if (r.tdsApplicable === "Yes" && !r.tdsType.trim())
        return false;
      return true;
    });

    if (!isValid) {
      toast.error("Fill all fields correctly");
      return;
    }

    if (!narration.trim()) {
      toast.error("Narration required");
      return;
    }

    if (totals.debit === 0 && totals.credit === 0) {
      toast.error("Total cannot be zero");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const voucher = {
        id: existingData?.id || Date.now(),
        date: existingData?.date || new Date().toISOString(),
        type,
        narration,
        rows,
        totalDebit: totals.debit,
        totalCredit: totals.credit,
      };

      if (isEdit) {
        updateVoucher(voucher);
        toast.success("Voucher Updated");
      } else {
        addVoucher(voucher);
        toast.success("Voucher Saved");
      }

      setLoading(false);

      onSuccess ? onSuccess() : navigate("/vouchers");
    }, 400);
  };

  /* ------------------ UI ------------------ */

  return (
    <div style={{ background: "#eef2f7", minHeight: "100vh", padding: 30 }}>
      <div
        style={{
          maxWidth: 950,
          margin: "auto",
          background: "#fff",
          borderRadius: 12,
          padding: 25,
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        }}
      >
        {/* HEADER */}
        <div style={{ marginBottom: 25 }}>
          <h2 style={{ margin: 0 }}>
            {isEdit ? "✏️ Edit Voucher" : "➕ Create Voucher"}
          </h2>
          <p style={{ color: "#666", marginTop: 5 }}>
            Fill the details below to record a transaction
          </p>
        </div>

        {/* TOP INPUT */}
        <div style={{ display: "flex", gap: 15, marginBottom: 25 }}>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            style={inputStyle}
            onFocus={inputFocus}
            onBlur={inputBlur}
          >
            <option>Payment</option>
            <option>Received</option>
          </select>

          <input
            value={narration}
            onFocus={(e) => {
              inputFocus(e);
              if (narration === "On Account") setNarration("");
            }}
            onBlur={inputBlur}
            onChange={(e) => setNarration(e.target.value)}
            placeholder="Narration"
            style={{ ...inputStyle, flex: 1 }}
          />
        </div>

        {/* HEADER */}
        <div style={headerStyle}>
          <div>Account</div>
          <div>Amount</div>
          <div>TDS</div>
          <div>TDS Type</div>
          <div></div>
        </div>

        {/* ROWS */}
        {rows.map((row, i) => (
          <div
            key={i}
            style={rowStyle}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "#f9fafb")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            <input
              style={inputStyle}
              value={row.account}
              placeholder="Account"
              onFocus={inputFocus}
              onBlur={inputBlur}
              onChange={(e) =>
                updateRow(i, "account", e.target.value)
              }
            />

            <input
              style={inputStyle}
              type="number"
              value={row.amount}
              onFocus={inputFocus}
              onBlur={inputBlur}
              onChange={(e) =>
                updateRow(i, "amount", e.target.value)
              }
            />

            <select
              style={inputStyle}
              value={row.tdsApplicable}
              onFocus={inputFocus}
              onBlur={inputBlur}
              onChange={(e) =>
                updateRow(i, "tdsApplicable", e.target.value)
              }
            >
              <option>No</option>
              <option>Yes</option>
            </select>

            {row.tdsApplicable === "Yes" ? (
              <input
                style={inputStyle}
                placeholder="TDS Type"
                value={row.tdsType}
                onFocus={inputFocus}
                onBlur={inputBlur}
                onChange={(e) =>
                  updateRow(i, "tdsType", e.target.value)
                }
              />
            ) : (
              <div />
            )}

            <button
              style={deleteBtn}
              onClick={() => removeRow(i)}
            >
              ✕
            </button>
          </div>
        ))}

        {/* ADD ROW */}
        <button style={secondaryBtn} onClick={addRow}>
          + Add Row
        </button>

        {/* TOTAL BOX */}
        <div style={totalBox}>
          <div>Debit: ₹ {totals.debit}</div>
          <div>Credit: ₹ {totals.credit}</div>
        </div>

        {/* SAVE */}
        <button
          style={{
            ...primaryBtn,
            opacity: loading ? 0.7 : 1,
            cursor: loading ? "not-allowed" : "pointer",
          }}
          onClick={handleSave}
          disabled={loading}
        >
          {loading
            ? "Saving..."
            : isEdit
            ? "Update Voucher"
            : "Save Voucher"}
        </button>
      </div>
    </div>
  );
}

/* ---------- STYLES ---------- */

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

const headerStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr 1fr 1fr auto",
  fontWeight: "600",
  marginBottom: 10,
};

const rowStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr 1fr 1fr auto",
  gap: 10,
  marginBottom: 10,
  padding: "8px",
  borderRadius: "8px",
  transition: "all 0.2s ease",
};

const primaryBtn = {
  marginTop: 20,
  width: "100%",
  padding: 12,
  background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
  color: "#fff",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: "600",
  transition: "all 0.2s ease",
};

const secondaryBtn = {
  marginTop: 10,
  padding: "8px 14px",
  border: "1px solid #d1d5db",
  borderRadius: 8,
  cursor: "pointer",
  background: "#f9fafb",
};

const deleteBtn = {
  background: "#ef4444",
  color: "#fff",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
  padding: "6px 10px",
};

const totalBox = {
  marginTop: 20,
  padding: 18,
  background: "linear-gradient(135deg, #f8fafc, #e2e8f0)",
  borderRadius: 10,
  display: "flex",
  justifyContent: "space-between",
  fontWeight: "600",
};
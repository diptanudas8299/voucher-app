import { useState, useMemo } from "react";
import { useVoucherStore } from "./voucherStore";
import { useAuthStore } from "../auth/authStore";
import { useNavigate } from "react-router-dom";
import VoucherRow from "./VoucherRow";

export default function VoucherList() {
  const vouchers = useVoucherStore((s) => s.vouchers);
  const deleteVoucher = useVoucherStore((s) => s.deleteVoucher);
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  const isAdmin = user?.role === "admin";

  // 🔥 FILTER STATES
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [sortOrder, setSortOrder] = useState("latest");

  // 🔥 FILTER + SORT LOGIC
  const filtered = useMemo(() => {
    let result = vouchers.filter((v) => {
      const narration = (v.narration || "").toLowerCase();

      const matchSearch = narration.includes(search.toLowerCase());
      const matchType =
        typeFilter === "All" || v.type === typeFilter;

      const voucherDate = new Date(v.date);

      const matchStart =
        !startDate || voucherDate >= new Date(startDate);

      const matchEnd =
        !endDate || voucherDate <= new Date(endDate);

      return matchSearch && matchType && matchStart && matchEnd;
    });

    // 🔥 SORTING
    result.sort((a, b) => {
      return sortOrder === "latest"
        ? new Date(b.date) - new Date(a.date)
        : new Date(a.date) - new Date(b.date);
    });

    return result;
  }, [vouchers, search, typeFilter, startDate, endDate, sortOrder]);

  return (
    <div style={page}>
      <div style={container}>
        {/* HEADER */}
        <div style={header}>
          <div>
            <h2 style={{ margin: 0 }}>📄 Voucher List</h2>
            <p style={subText}>
              View, filter and manage all vouchers
            </p>
          </div>

          <button
            style={primaryBtn}
            onClick={() => navigate("/create")}
          >
            + New Voucher
          </button>
        </div>

        {/* FILTER BAR */}
        <div style={filterBar}>
          <input
            placeholder="Search narration..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={inputStyle}
          />

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            style={inputStyle}
          >
            <option value="All">All</option>
            <option value="Payment">Payment</option>
            <option value="Received">Received</option>
          </select>

          {/* DATE FILTER */}
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            style={inputStyle}
          />

          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            style={inputStyle}
          />

          {/* SORT */}
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            style={inputStyle}
          >
            <option value="latest">Latest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        {/* TABLE */}
        <div style={tableCard}>
          {filtered.length === 0 ? (
            <div style={emptyState}>
              <h3>No vouchers found</h3>
              <p>Create your first voucher to get started</p>
              <button
                style={primaryBtn}
                onClick={() => navigate("/create")}
              >
                Create Voucher
              </button>
            </div>
          ) : (
            <table style={table}>
              <thead>
                <tr style={theadRow}>
                  <th style={{ width: "15%" }}>Date</th>
                  <th style={{ width: "15%" }}>Type</th>
                  <th style={{ width: "30%" }}>Narration</th>
                  <th style={{ width: "15%", textAlign: "right" }}>
                    Debit
                  </th>
                  <th style={{ width: "15%", textAlign: "right" }}>
                    Credit
                  </th>
                  {isAdmin && (
                    <th style={{ width: "10%", textAlign: "center" }}>
                      Action
                    </th>
                  )}
                </tr>
              </thead>

              <tbody>
                {filtered.map((v) => (
                  <VoucherRow
                    key={v.id}
                    v={v}
                    isAdmin={isAdmin}
                    navigate={navigate}
                    deleteVoucher={deleteVoucher}
                  />
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- STYLES ---------- */

const page = {
  background: "#eef2f7",
  minHeight: "100vh",
  padding: "20px 40px",
};

const container = {
  maxWidth: 1100,
  margin: "auto",
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 20,
};

const subText = {
  color: "#6b7280",
  fontSize: 14,
  marginTop: 4,
};

const filterBar = {
  display: "flex",
  gap: 10,
  marginBottom: 20,
  flexWrap: "wrap", // ✅ responsive
};

const inputStyle = {
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #d1d5db",
  outline: "none",
};

const tableCard = {
  background: "#fff",
  borderRadius: 12,
  boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
  overflow: "hidden",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
};

const theadRow = {
  background: "#f9fafb",
  borderBottom: "2px solid #e5e7eb",
  textAlign: "left",
  fontSize: "12px",
  textTransform: "uppercase",
};

const primaryBtn = {
  padding: "8px 14px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: 6,
  cursor: "pointer",
};

const emptyState = {
  padding: 40,
  textAlign: "center",
  color: "#6b7280",
};
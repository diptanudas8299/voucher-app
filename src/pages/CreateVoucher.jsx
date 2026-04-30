import { useNavigate } from "react-router-dom";
import VoucherForm from "../features/vouchers/VoucherForm";

export default function CreateVoucher() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Create Voucher</h2>

      <VoucherForm
        onSuccess={() => navigate("/vouchers")}
      />
    </div>
  );
}
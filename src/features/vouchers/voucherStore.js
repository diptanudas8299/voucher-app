import { create } from "zustand";

export const useVoucherStore = create((set, get) => ({
  vouchers: JSON.parse(localStorage.getItem("vouchers")) || [],

  save: (data) => {
    localStorage.setItem("vouchers", JSON.stringify(data));
    set({ vouchers: data });
  },

  addVoucher: (v) => {
    const updated = [v, ...get().vouchers];
    get().save(updated);
  },

  deleteVoucher: (id) => {
    const updated = get().vouchers.filter((v) => v.id !== id);
    get().save(updated);
  },

  updateVoucher: (updatedVoucher) => {
    const updated = get().vouchers.map((v) =>
      v.id === updatedVoucher.id ? updatedVoucher : v
    );
    get().save(updated);
  },
}));
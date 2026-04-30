import { create } from "zustand";

export const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem("user")) || null,

  login: (username, password) => {
    if (username === "admin" && password === "admin123") {
      const user = { role: "admin" };
      localStorage.setItem("user", JSON.stringify(user));
      set({ user });
      return true;
    } else if (username === "staff" && password === "staff123") {
      const user = { role: "staff" };
      localStorage.setItem("user", JSON.stringify(user));
      set({ user });
      return true;
    } else {
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem("user");
    set({ user: null });
  },
}));
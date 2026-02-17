import { create } from "zustand";

type AuthState = {
  isAuthenticated: boolean;
  login: (email: string, pass: string, remember: boolean) => boolean;
  logout: () => void;
};

const EMAIL = "intern@demo.com";
const PASS = "intern123";

export const useAuthStore = create<AuthState>((set) => ({

  isAuthenticated:
    typeof window !== "undefined" &&
    localStorage.getItem("auth") === "true",

  login: (email, pass, remember) => {
    if (email === EMAIL && pass === PASS) {
      if (remember) {
        localStorage.setItem("auth", "true");
      }
      set({ isAuthenticated: true });
      return true;
    }
    return false;
  },

  logout: () => {
    localStorage.removeItem("auth");
    set({ isAuthenticated: false });
  },
}));

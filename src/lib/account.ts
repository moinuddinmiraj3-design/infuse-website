// "Account" without passwords: details and orders are kept in this browser only.
// Checkout fills the details in for next time, and every order placed here is listed on /account.
export type Profile = { name: string; phone: string; district: string; address: string };
export type SavedOrder = {
  id: string;
  date: string; // ISO
  lines: { slug: string; name: string; size?: string; qty: number; price: number }[];
  subtotal: number;
  charge: number;
};

const PROFILE = "infuse-profile";
const ORDERS = "infuse-orders";

const read = <T,>(key: string, fallback: T): T => {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "") as T;
  } catch {
    return fallback;
  }
};
const write = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
};

export const emptyProfile: Profile = { name: "", phone: "", district: "", address: "" };
export const loadProfile = () => ({ ...emptyProfile, ...read<Partial<Profile>>(PROFILE, {}) });
export const saveProfile = (p: Profile) => write(PROFILE, p);
export const loadOrders = () => read<SavedOrder[]>(ORDERS, []);
export const saveOrder = (o: SavedOrder) => write(ORDERS, [o, ...loadOrders()].slice(0, 30));
export const forgetAll = () => {
  try {
    localStorage.removeItem(PROFILE);
    localStorage.removeItem(ORDERS);
  } catch {}
};

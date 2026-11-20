export type ProductCategory =
  | "Whole chicken"
  | "Skinless chicken"
  | "Curry cut"
  | "Boneless"
  | "Chicken breast"
  | "Chicken legs"
  | "Special cuts";

export interface Product {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  pricePerKg: number;
  unit: string;
  image: string;
  badge: string;
  available: boolean;
  stockKg: number;
  popular?: boolean;
}

export interface CartItem {
  productId: string;
  grams: number;
  quantity: number;
}

export interface AddressDetails {
  house: string;
  street: string;
  area: string;
  city: string;
  landmark: string;
  pincode: string;
  instructions: string;
}

export interface NewOrder {
  id: string;
  customerName: string;
  mobile: string;
  alternateMobile: string;
  address: AddressDetails;
  items: Array<{ productId: string; name: string; grams: number; quantity: number; price: number }>;
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentMethod: "Cash on Delivery" | "Online payment (coming soon)";
  status: string;
  placedAt: string;
  estimatedMinutes: number;
  deliveryPerson?: string;
}

export interface ApiConfig {
  baseUrl: string;
  useMockData: boolean;
}

export const apiConfig: ApiConfig = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || "",
  useMockData: !import.meta.env.VITE_API_BASE_URL,
};

export const categories: Array<{ name: ProductCategory; note: string; image: string }> = [
  { name: "Whole chicken", note: "Farm-fresh favourites", image: "/images/fresh-chicken-hero.png" },
  { name: "Skinless chicken", note: "Cleaned, ready to cook", image: "/images/fresh-chicken-cuts.png" },
  { name: "Curry cut", note: "Perfectly portioned", image: "/images/fresh-chicken-cuts.png" },
  { name: "Boneless", note: "Easy weekday dinners", image: "/images/chicken-breast.png" },
  { name: "Chicken breast", note: "Lean & full of goodness", image: "/images/chicken-breast.png" },
  { name: "Chicken legs", note: "Juicy, tender cuts", image: "/images/fresh-chicken-cuts.png" },
  { name: "Special cuts", note: "Find your favourite", image: "/images/fresh-chicken-hero.png" },
];

const imageCuts = "/images/fresh-chicken-cuts.png";
const imageBreast = "/images/chicken-breast.png";
const imageHero = "/images/fresh-chicken-hero.png";

export const mockProducts: Product[] = [
  { id: "classic-curry", name: "Classic Curry Cut", description: "Bone-in pieces, cut just right for your favourite curry.", category: "Curry cut", pricePerKg: 289, unit: "per kg", image: imageCuts, badge: "Bestseller", available: true, stockKg: 18.4, popular: true },
  { id: "boneless-cubes", name: "Boneless Chicken Cubes", description: "Tender, neatly cut boneless chicken for every recipe.", category: "Boneless", pricePerKg: 449, unit: "per kg", image: imageBreast, badge: "Popular", available: true, stockKg: 11.2, popular: true },
  { id: "skinless-whole", name: "Whole Chicken · Skinless", description: "Fresh whole chicken, cleaned and ready for the kitchen.", category: "Skinless chicken", pricePerKg: 259, unit: "per kg", image: imageHero, badge: "Fresh today", available: true, stockKg: 9.3 },
  { id: "breast-fillet", name: "Chicken Breast Fillet", description: "Lean, naturally tender fillets for quick, wholesome meals.", category: "Chicken breast", pricePerKg: 499, unit: "per kg", image: imageBreast, badge: "Lean cut", available: true, stockKg: 12.5, popular: true },
  { id: "drumsticks", name: "Juicy Chicken Drumsticks", description: "Six flavourful drumsticks, trimmed with care.", category: "Chicken legs", pricePerKg: 369, unit: "per kg", image: imageCuts, badge: "Crowd pleaser", available: true, stockKg: 6.8 },
  { id: "whole-classic", name: "Country Whole Chicken", description: "Freshly prepared, wholesome and ready for your recipe.", category: "Whole chicken", pricePerKg: 239, unit: "per kg", image: imageHero, badge: "Shop favourite", available: true, stockKg: 7.2 },
  { id: "boneless-strips", name: "Boneless Chicken Strips", description: "Quick-cooking strips for stir-fries, wraps and grills.", category: "Boneless", pricePerKg: 459, unit: "per kg", image: imageBreast, badge: "Quick cook", available: true, stockKg: 3.6 },
  { id: "wings", name: "Fresh Chicken Wings", description: "Well-trimmed wings ready for marinades and the grill.", category: "Special cuts", pricePerKg: 339, unit: "per kg", image: imageCuts, badge: "Weekend pick", available: true, stockKg: 0.8 },
];

export const formatRupees = (amount: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

export function itemPrice(product: Product, grams: number, quantity = 1): number {
  return Math.round((product.pricePerKg * grams * quantity) / 1000);
}

export function cartSubtotal(items: CartItem[], products: Product[] = mockProducts): number {
  return items.reduce((sum, item) => {
    const product = products.find((row) => row.id === item.productId);
    return sum + (product ? itemPrice(product, item.grams, item.quantity) : 0);
  }, 0);
}

export function deliveryCharge(subtotal: number): number {
  return subtotal === 0 || subtotal >= 499 ? 0 : 39;
}

export function updateCartItem(items: CartItem[], productId: string, grams: number, change: number): CartItem[] {
  const next = [...items];
  const index = next.findIndex((item) => item.productId === productId && item.grams === grams);
  if (index < 0) {
    if (change > 0) next.push({ productId, grams, quantity: change });
    return next;
  }
  const current = next[index];
  if (!current) return next;
  if (current.quantity + change <= 0) return next.filter((_, position) => position !== index);
  next[index] = { ...current, quantity: current.quantity + change };
  return next;
}

const CART_KEY = "freshkart-cart-v1";
const ORDERS_KEY = "freshkart-orders-v1";
const LAST_ORDER_KEY = "freshkart-last-order-v1";
const PORTAL_KEY = "freshkart-staff-session-v1";

function browserStorage(): Storage | null {
  return typeof window === "undefined" ? null : window.localStorage;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = browserStorage()?.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  browserStorage()?.setItem(key, JSON.stringify(value));
}

export function getCart(): CartItem[] { return readJson<CartItem[]>(CART_KEY, []); }
export function saveCart(items: CartItem[]): void { writeJson(CART_KEY, items); }
export function getOrders(): NewOrder[] { return readJson<NewOrder[]>(ORDERS_KEY, []); }
export function getLastOrderId(): string { return readJson<string>(LAST_ORDER_KEY, ""); }
export function clearCart(): void { saveCart([]); }

export function placeGuestOrder(input: Omit<NewOrder, "id" | "status" | "placedAt" | "estimatedMinutes">): NewOrder {
  const id = `FK-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
  const order: NewOrder = { ...input, id, status: "Order Placed", placedAt: new Date().toISOString(), estimatedMinutes: 30 };
  writeJson(ORDERS_KEY, [order, ...getOrders()]);
  writeJson(LAST_ORDER_KEY, order.id);
  clearCart();
  return order;
}

export function findGuestOrder(orderId: string, mobile: string): NewOrder | null {
  const normalized = mobile.replace(/\D/g, "");
  return getOrders().find((order) => order.id.toLowerCase() === orderId.trim().toLowerCase() && order.mobile.replace(/\D/g, "") === normalized) ?? null;
}

export function getStaffRole(): "admin" | "delivery" | null {
  return readJson<"admin" | "delivery" | null>(PORTAL_KEY, null);
}

export function signInDemoStaff(role: "admin" | "delivery", email: string, password: string): boolean {
  if (!/^\S+@\S+\.\S+$/.test(email) || password.length < 6) return false;
  writeJson(PORTAL_KEY, role);
  return true;
}

export function signOutDemoStaff(): void { browserStorage()?.removeItem(PORTAL_KEY); }

export interface ShopServices {
  products: { list(): Product[]; get(id: string): Product | undefined };
  orders: { list(): NewOrder[]; find(orderId: string, mobile: string): NewOrder | null; place(input: Omit<NewOrder, "id" | "status" | "placedAt" | "estimatedMinutes">): NewOrder };
  inventory: { lowStock(): Product[] };
  authentication: { activeRole(): "admin" | "delivery" | null; signIn(role: "admin" | "delivery", email: string, password: string): boolean; signOut(): void };
}

export const shopServices: ShopServices = {
  products: { list: () => mockProducts, get: (id) => mockProducts.find((product) => product.id === id) },
  orders: { list: getOrders, find: findGuestOrder, place: placeGuestOrder },
  inventory: { lowStock: () => mockProducts.filter((product) => product.stockKg < 2) },
  authentication: { activeRole: getStaffRole, signIn: signInDemoStaff, signOut: signOutDemoStaff },
};

export const demoOrders: NewOrder[] = [
  { id: "FK-2026-10524", customerName: "Aarav Menon", mobile: "9876543210", alternateMobile: "", address: { house: "18A", street: "Lake View Road", area: "Green Park", city: "Chennai", landmark: "Opposite Lotus School", pincode: "600028", instructions: "Call on arrival" }, items: [{ productId: "classic-curry", name: "Classic Curry Cut", grams: 1000, quantity: 1, price: 289 }, { productId: "drumsticks", name: "Juicy Chicken Drumsticks", grams: 500, quantity: 1, price: 185 }], subtotal: 474, deliveryFee: 39, total: 513, paymentMethod: "Cash on Delivery", status: "Preparing", placedAt: new Date().toISOString(), estimatedMinutes: 18, deliveryPerson: "Ravi Kumar" },
  { id: "FK-2026-10523", customerName: "Diya Shah", mobile: "9876543211", alternateMobile: "", address: { house: "202", street: "Anna Salai", area: "Alwarpet", city: "Chennai", landmark: "Near the park", pincode: "600018", instructions: "" }, items: [{ productId: "boneless-cubes", name: "Boneless Chicken Cubes", grams: 500, quantity: 2, price: 450 }], subtotal: 450, deliveryFee: 39, total: 489, paymentMethod: "Cash on Delivery", status: "Out for Delivery", placedAt: new Date().toISOString(), estimatedMinutes: 12, deliveryPerson: "Ravi Kumar" },
  { id: "FK-2026-10522", customerName: "Kabir Rao", mobile: "9876543212", alternateMobile: "", address: { house: "8", street: "Mahatma Gandhi Road", area: "Adyar", city: "Chennai", landmark: "Near the bakery", pincode: "600020", instructions: "" }, items: [{ productId: "breast-fillet", name: "Chicken Breast Fillet", grams: 500, quantity: 1, price: 250 }], subtotal: 250, deliveryFee: 39, total: 289, paymentMethod: "Cash on Delivery", status: "Delivered", placedAt: new Date().toISOString(), estimatedMinutes: 30, deliveryPerson: "Meena S" },
];
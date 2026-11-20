import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getCart, saveCart, updateCartItem, type CartItem } from "@/lib/shop";

interface StoreContextValue {
  items: CartItem[];
  addItem: (productId: string, grams: number, change?: number) => void;
  removeItem: (productId: string, grams: number) => void;
  clear: () => void;
  hydrated: boolean;
  count: number;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function FreshKartStore({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setItems(getCart());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveCart(items);
  }, [hydrated, items]);

  const addItem = useCallback((productId: string, grams: number, change = 1) => {
    setItems((current) => updateCartItem(current, productId, grams, change));
  }, []);
  const removeItem = useCallback((productId: string, grams: number) => {
    setItems((current) => current.filter((item) => item.productId !== productId || item.grams !== grams));
  }, []);
  const clear = useCallback(() => setItems([]), []);
  const value = useMemo(
    () => ({ items, addItem, removeItem, clear, hydrated, count: items.reduce((sum, item) => sum + item.quantity, 0) }),
    [items, addItem, removeItem, clear, hydrated],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useFreshKartStore(): StoreContextValue {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useFreshKartStore must be used inside FreshKartStore");
  return value;
}
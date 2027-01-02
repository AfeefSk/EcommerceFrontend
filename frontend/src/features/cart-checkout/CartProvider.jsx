import { useCallback, useEffect, useMemo, useState } from "react";
import { addCartItem, getCart, removeCartItem, setCartItem } from "../../api/cart-checkout";
import { storage } from "../../api/session";
import { useToast } from "../../shared/toast";
import { useAuth } from "../auth-users/auth";
import { CartContext } from "./useCart";

// Customers: the cart is on the server, so it follows them to other devices.
// Guests: the cart is kept in this browser and moves to the server when they log in.
const GUEST_KEY = "shopease-guest-cart";
const readGuest = () => storage.get(GUEST_KEY) ?? [];

const summarise = (items) => ({
  items,
  itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
  total: items.reduce((sum, item) => sum + item.quantity * item.product.price, 0),
});

function checkStock(product, quantity) {
  if (product.stock === 0) throw new Error(`${product.name} is out of stock.`);
  if (quantity > product.stock) throw new Error(`Only ${product.stock} of ${product.name} left.`);
}

// Clearing the guest cart first means a second run can't add the same items twice.
async function addGuestItems() {
  const guest = readGuest();
  storage.remove(GUEST_KEY);
  const problems = [];
  for (const { product, quantity } of guest) {
    try {
      await addCartItem(product.id, quantity);
    } catch (err) {
      problems.push(err.message);
    }
  }
  return problems;
}

// React runs effects twice in development. Both runs wait for the same move.
let moving = null;
function moveGuestCart() {
  moving ??= addGuestItems().finally(() => {
    moving = null;
  });
  return moving;
}

export default function CartProvider({ children }) {
  const { user } = useAuth();
  const toast = useToast();
  const isCustomer = user?.role === "CUSTOMER";
  const owner = isCustomer ? user.id : "guest";
  const [stored, setStored] = useState(() => ({ owner: "guest", cart: summarise(readGuest()) }));

  const refresh = useCallback(async () => {
    const cart = isCustomer ? await getCart() : summarise(readGuest());
    setStored({ owner, cart });
  }, [isCustomer, owner]);

  useEffect(() => {
    let current = true;
    const start = async () => {
      if (isCustomer) {
        const problems = await moveGuestCart();
        if (problems.length) toast(problems[0], "error");
      }
      if (current) await refresh();
    };
    start().catch((err) => current && toast(err.message, "error"));
    return () => {
      current = false;
    };
  }, [isCustomer, refresh, toast]);

  const value = useMemo(() => {
    const ready = stored.owner === owner;
    const cart = ready ? stored.cart : summarise([]);
    const keep = (next) => setStored({ owner, cart: next });
    const keepGuest = (items) => {
      storage.set(GUEST_KEY, items);
      keep(summarise(items));
    };

    return {
      ...cart,
      ready,
      refresh,
      add: async (product, quantity = 1) => {
        if (isCustomer) return keep(await addCartItem(product.id, quantity));
        const items = readGuest();
        const existing = items.find((item) => item.product.id === product.id);
        checkStock(product, (existing?.quantity ?? 0) + quantity);
        if (existing) existing.quantity += quantity;
        else items.push({ product, quantity });
        keepGuest(items);
      },
      setQuantity: async (product, quantity) => {
        if (isCustomer) return keep(await setCartItem(product.id, quantity));
        checkStock(product, quantity);
        keepGuest(readGuest().map((item) => (item.product.id === product.id ? { ...item, quantity } : item)));
      },
      remove: async (product) => {
        if (isCustomer) return keep(await removeCartItem(product.id));
        keepGuest(readGuest().filter((item) => item.product.id !== product.id));
      },
    };
  }, [stored, owner, isCustomer, refresh]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

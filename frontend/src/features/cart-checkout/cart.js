import { createContext, useContext } from "react";

export const CartContext = createContext(null);
// const { items, itemCount, total, add, setQuantity, remove, refresh } = useCart();
export const useCart = () => useContext(CartContext);

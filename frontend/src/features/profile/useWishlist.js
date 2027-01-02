import { createContext, useContext } from "react";

export const WishlistContext = createContext(null);
// const { products, has, toggle } = useWishlist();
export const useWishlist = () => useContext(WishlistContext);

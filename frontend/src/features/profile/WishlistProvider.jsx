import { useEffect, useMemo, useState } from "react";
import { addToWishlist, listWishlist, removeFromWishlist } from "../../api/profile";
import { useToast } from "../../shared/toast";
import { useAuth } from "../auth-users/auth";
import { WishlistContext } from "./useWishlist";

export default function WishlistProvider({ children }) {
  const { user } = useAuth();
  const toast = useToast();
  const owner = user?.role === "CUSTOMER" ? user.id : null;
  const [stored, setStored] = useState({ owner: null, products: [] });

  useEffect(() => {
    if (!owner) return undefined;
    let current = true;
    listWishlist().then(
      (products) => current && setStored({ owner, products }),
      (err) => current && toast(err.message, "error"),
    );
    return () => {
      current = false;
    };
  }, [owner, toast]);

  const value = useMemo(() => {
    const products = owner && stored.owner === owner ? stored.products : [];
    const has = (id) => products.some((p) => p.id === id);
    return {
      products,
      has,
      toggle: async (product) => {
        const next = await (has(product.id) ? removeFromWishlist : addToWishlist)(product.id);
        setStored({ owner, products: next });
      },
    };
  }, [stored, owner]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

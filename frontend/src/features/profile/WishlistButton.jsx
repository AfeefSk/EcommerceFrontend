import { Heart } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useToast } from "../../shared/toast";
import { useAuth } from "../auth-users/auth";
import { useWishlist } from "./useWishlist";

export default function WishlistButton({ product, withText }) {
  const { user } = useAuth();
  const { has, toggle } = useWishlist();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  if (user?.role === "ADMIN") return null;

  const saved = has(product.id);
  const label = saved ? "Remove from wishlist" : "Add to wishlist";
  const click = async () => {
    if (!user) {
      toast("Log in to keep a wishlist");
      navigate("/login", { state: { from: location.pathname + location.search } });
      return;
    }
    try {
      await toggle(product);
    } catch (err) {
      toast(err.message, "error");
    }
  };

  return (
    <button className={`heart ${withText ? "with-text" : ""}`} aria-pressed={saved} aria-label={`${label}: ${product.name}`} onClick={click}>
      <Heart size={20} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
      {withText && label}
    </button>
  );
}

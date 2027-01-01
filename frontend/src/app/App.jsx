import { Navigate, Route, Routes } from "react-router-dom";
import ToastProvider from "../shared/ToastProvider";
import AdminUsers from "../features/auth-users/AdminUsers";
import AuthProvider from "../features/auth-users/AuthProvider";
import Login from "../features/auth-users/Login";
import Register from "../features/auth-users/Register";
import RequireRole from "../features/auth-users/RequireRole";
import Cart from "../features/cart-checkout/Cart";
import CartProvider from "../features/cart-checkout/CartProvider";
import Checkout from "../features/cart-checkout/Checkout";
import Payment from "../features/cart-checkout/Payment";
import AdminOrders from "../features/orders/AdminOrders";
import OrderDetails from "../features/orders/OrderDetails";
import Orders from "../features/orders/Orders";
import AdminCategories from "../features/products/AdminCategories";
import AdminProducts from "../features/products/AdminProducts";
import Home from "../features/products/Home";
import ProductDetails from "../features/products/ProductDetails";
import Products from "../features/products/Products";
import AddressBook from "../features/profile/AddressBook";
import Profile from "../features/profile/Profile";
import Wishlist from "../features/profile/Wishlist";
import WishlistProvider from "../features/profile/WishlistProvider";
import AdminOverview from "./AdminOverview";
import { AccountLayout, AdminLayout, ShopLayout } from "./layouts";
import NotFound from "./NotFound";

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <Routes>
              <Route element={<ShopLayout />}>
                <Route index element={<Home />} />
                <Route path="products" element={<Products />} />
                <Route path="products/:id" element={<ProductDetails />} />
                <Route path="login" element={<Login />} />
                <Route path="register" element={<Register />} />
                <Route path="cart" element={<Cart />} />

                <Route element={<RequireRole role="CUSTOMER" />}>
                  <Route path="checkout" element={<Checkout />} />
                  <Route path="pay/:orderId" element={<Payment />} />
                  <Route path="account" element={<AccountLayout />}>
                    <Route index element={<Navigate to="orders" replace />} />
                    <Route path="orders" element={<Orders />} />
                    <Route path="orders/:id" element={<OrderDetails />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="addresses" element={<AddressBook />} />
                    <Route path="wishlist" element={<Wishlist />} />
                  </Route>
                </Route>

                <Route element={<RequireRole role="ADMIN" />}>
                  <Route path="admin" element={<AdminLayout />}>
                    <Route index element={<AdminOverview />} />
                    <Route path="products" element={<AdminProducts />} />
                    <Route path="categories" element={<AdminCategories />} />
                    <Route path="orders" element={<AdminOrders />} />
                    <Route path="users" element={<AdminUsers />} />
                  </Route>
                </Route>

                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

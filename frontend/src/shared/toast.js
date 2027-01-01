import { createContext, useContext } from "react";

export const ToastContext = createContext(() => {});
// const toast = useToast(); toast("Added to cart"); toast(error.message, "error");
export const useToast = () => useContext(ToastContext);

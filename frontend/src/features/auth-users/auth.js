import { createContext, useContext } from "react";

export const AuthContext = createContext(null);
// const { user, startSession, updateUser, logout } = useAuth();
export const useAuth = () => useContext(AuthContext);

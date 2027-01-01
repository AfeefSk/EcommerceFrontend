import { useEffect, useMemo, useState } from "react";
import { clearSession, getSession, saveSession } from "../../api/session";
import { AuthContext } from "./auth";

export default function AuthProvider({ children }) {
  const [session, setSession] = useState(getSession);

  useEffect(() => {
    const expire = () => setSession(null);
    window.addEventListener("session-expired", expire);
    return () => window.removeEventListener("session-expired", expire);
  }, []);

  const value = useMemo(() => {
    const change = (next) => {
      saveSession(next);
      setSession(next);
    };
    return {
      user: session?.user ?? null,
      startSession: change, // takes the { token, user } that login and register return
      updateUser: (user) => change({ ...session, user }),
      logout: () => {
        clearSession();
        setSession(null);
      },
    };
  }, [session]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

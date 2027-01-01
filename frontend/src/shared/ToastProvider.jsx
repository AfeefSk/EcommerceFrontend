import { useCallback, useRef, useState } from "react";
import { ToastContext } from "./toast";

export default function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timer = useRef();

  const show = useCallback((message, kind = "ok") => {
    clearTimeout(timer.current);
    setToast({ message, kind });
    timer.current = setTimeout(() => setToast(null), 3500);
  }, []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className="toast-area" role="status">
        {toast && <p className={`toast ${toast.kind}`}>{toast.message}</p>}
      </div>
    </ToastContext.Provider>
  );
}

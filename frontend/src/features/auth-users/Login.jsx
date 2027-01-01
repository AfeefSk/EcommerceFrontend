import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { login } from "../../api/auth-users";
import { Field } from "../../shared/ui";
import { useAuth } from "./auth";
import AuthLayout from "./AuthLayout";

const DEMO = [
  ["Fill customer login", "customer@gmail.com", "customer123"],
  ["Fill admin login", "admin@gmail.com", "admin123"],
];

export default function Login() {
  const { user, startSession } = useAuth();
  const from = useLocation().state?.from;
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Also runs right after a successful login, and returns people to the page they came from.
  if (user) return <Navigate to={from ?? (user.role === "ADMIN" ? "/admin" : "/")} replace />;

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      startSession(await login(form));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <AuthLayout title="Log in" intro="See your orders, addresses and wishlist.">
      <form onSubmit={submit}>
        {error && <p className="form-error" role="alert">{error}</p>}
        <Field label="Email" name="email" type="email" autoComplete="email" required value={form.email} onChange={change} />
        <Field label="Password" name="password" type="password" autoComplete="current-password" required value={form.password} onChange={change} />
        <button className="btn wide" disabled={busy}>Log in</button>
      </form>
      <p>New here? <Link to="/register" state={{ from }}>Create an account</Link></p>
      {/* Remove this block before the project goes live. */}
      <div className="demo">
        <p>Test accounts</p>
        {DEMO.map(([label, email, password]) => (
          <button key={email} type="button" className="btn quiet small" onClick={() => setForm({ email, password })}>{label}</button>
        ))}
      </div>
    </AuthLayout>
  );
}

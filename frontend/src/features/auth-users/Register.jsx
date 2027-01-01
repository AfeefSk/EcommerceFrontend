import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { register } from "../../api/auth-users";
import { Field } from "../../shared/ui";
import { useAuth } from "./auth";
import AuthLayout from "./AuthLayout";

export default function Register() {
  const { user, startSession } = useAuth();
  const from = useLocation().state?.from;
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={from ?? "/"} replace />;

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setError("The two passwords don't match.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const { fullName, email, phone, password } = form;
      startSession(await register({ fullName, email, phone, password }));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <AuthLayout title="Create an account" intro="Save your addresses and follow your orders.">
      <form onSubmit={submit}>
        {error && <p className="form-error" role="alert">{error}</p>}
        <Field label="Full name" name="fullName" autoComplete="name" required value={form.fullName} onChange={change} />
        <Field label="Email" name="email" type="email" autoComplete="email" required value={form.email} onChange={change} />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel-national" required pattern="[0-9]{10}" title="10 digits, no spaces" value={form.phone} onChange={change} />
        <Field label="Password" name="password" type="password" autoComplete="new-password" required minLength={8} hint="At least 8 characters." value={form.password} onChange={change} />
        <Field label="Password again" name="confirm" type="password" autoComplete="new-password" required value={form.confirm} onChange={change} />
        <button className="btn wide" disabled={busy}>Create account</button>
      </form>
      <p>Already have an account? <Link to="/login" state={{ from }}>Log in</Link></p>
    </AuthLayout>
  );
}

import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";

export function Field({ label, hint, as: Tag = "input", children, ...props }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Tag id={id} {...props}>{children}</Tag>
      {hint && <small>{hint}</small>}
    </div>
  );
}

// Shows loading and error states, and the children once data is there.
export function Loaded({ state, children }) {
  if (state.error) {
    return (
      <div className="empty" role="alert">
        <p>{state.error.message}</p>
        <button className="btn quiet" onClick={state.reload}>Try again</button>
      </div>
    );
  }
  if (state.data === undefined) return <p className="loading">Loading…</p>;
  return children(state.data);
}

export function Empty({ title, text, to, action }) {
  return (
    <div className="empty">
      <h2>{title}</h2>
      {text && <p>{text}</p>}
      {to && <Link className="btn" to={to}>{action}</Link>}
    </div>
  );
}

// Asks once more, in place, before doing something that can't be undone.
export function ConfirmButton({ label, question, yes, onConfirm }) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return <button type="button" className="link danger" onClick={() => setAsking(true)}>{label}</button>;
  }
  return (
    <span className="confirm">
      {question}
      <button type="button" className="link danger" onClick={() => { setAsking(false); onConfirm(); }}>{yes}</button>
      <button type="button" className="link" onClick={() => setAsking(false)}>Keep</button>
    </span>
  );
}

export function Rating({ value, count }) {
  if (!count) return <span className="rating none">No reviews yet</span>;
  return (
    <span className="rating">
      <Star size={15} fill="currentColor" aria-hidden="true" />
      {value.toFixed(1)} <span>({count})</span>
    </span>
  );
}

export function Quantity({ value, max, onChange, disabled, name }) {
  return (
    <div className="quantity" role="group" aria-label={`Quantity of ${name}`}>
      <button type="button" aria-label="One less" disabled={disabled || value <= 1} onClick={() => onChange(value - 1)}>−</button>
      <output>{value}</output>
      <button type="button" aria-label="One more" disabled={disabled || value >= max} onClick={() => onChange(value + 1)}>+</button>
    </div>
  );
}

export function Status({ value }) {
  const text = value.charAt(0) + value.slice(1).toLowerCase();
  return <span className={`status ${value.toLowerCase()}`}>{text}</span>;
}

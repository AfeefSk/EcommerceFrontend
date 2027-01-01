import { useState } from "react";
import { createAddress, updateAddress } from "../../api/profile";
import { Field } from "../../shared/ui";

const EMPTY = { fullName: "", phone: "", addressLine: "", city: "", state: "", pincode: "", addressType: "Home" };

// Used in the address book and in checkout.
export default function AddressForm({ address, onSaved, onCancel }) {
  const [form, setForm] = useState(address ?? EMPTY);
  const [error, setError] = useState("");
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      onSaved(await (address ? updateAddress(address.id, form) : createAddress(form)));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="panel form-grid" onSubmit={submit}>
      <h3>{address ? "Edit address" : "New address"}</h3>
      {error && <p className="form-error" role="alert">{error}</p>}
      <Field label="Full name" name="fullName" autoComplete="name" required value={form.fullName} onChange={change} />
      <Field label="Phone" name="phone" type="tel" autoComplete="tel-national" required pattern="[0-9]{10}" title="10 digits, no spaces" value={form.phone} onChange={change} />
      <Field label="House, street and area" name="addressLine" as="textarea" rows="2" autoComplete="street-address" required value={form.addressLine} onChange={change} />
      <Field label="City" name="city" autoComplete="address-level2" required value={form.city} onChange={change} />
      <Field label="State" name="state" autoComplete="address-level1" required value={form.state} onChange={change} />
      <Field label="PIN code" name="pincode" inputMode="numeric" autoComplete="postal-code" required pattern="[0-9]{6}" title="6 digits" value={form.pincode} onChange={change} />
      <Field label="Type" name="addressType" as="select" value={form.addressType} onChange={change}>
        <option>Home</option><option>Work</option><option>Other</option>
      </Field>
      <div className="form-actions">
        <button className="btn">Save address</button>
        {onCancel && <button type="button" className="btn quiet" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}

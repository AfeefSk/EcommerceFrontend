import { useState } from "react";
import { getProfile, updateProfile } from "../../api/profile";
import { useToast } from "../../shared/toast";
import { useLoad } from "../../shared/useLoad";
import { Field, Loaded } from "../../shared/ui";
import { useAuth } from "../auth-users/auth";

function ProfileForm({ profile }) {
  const { updateUser } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({ fullName: profile.fullName, email: profile.email, phone: profile.phone ?? "" });
  const [error, setError] = useState("");
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      updateUser(await updateProfile(form));
      toast("Changes saved");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="narrow-form" onSubmit={submit}>
      {error && <p className="form-error" role="alert">{error}</p>}
      <Field label="Full name" name="fullName" autoComplete="name" required value={form.fullName} onChange={change} />
      <Field label="Email" name="email" type="email" autoComplete="email" required value={form.email} onChange={change} />
      <Field label="Phone" name="phone" type="tel" autoComplete="tel-national" pattern="[0-9]{10}" title="10 digits, no spaces" value={form.phone} onChange={change} />
      <button className="btn">Save changes</button>
    </form>
  );
}

export default function Profile() {
  const profile = useLoad(getProfile, "profile");
  return (
    <>
      <h1>Your details</h1>
      <Loaded state={profile}>{(data) => <ProfileForm profile={data} />}</Loaded>
    </>
  );
}

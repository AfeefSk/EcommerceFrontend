import { useState } from "react";
import { deleteAddress, listAddresses } from "../../api/profile";
import { useToast } from "../../shared/toast";
import { useLoad } from "../../shared/useLoad";
import { ConfirmButton, Empty, Loaded } from "../../shared/ui";
import AddressForm from "./AddressForm";

export default function AddressBook() {
  const toast = useToast();
  const addresses = useLoad(listAddresses, "addresses");
  const [editing, setEditing] = useState(null); // null, "new" or an address

  const remove = async (id) => {
    try {
      await deleteAddress(id);
      toast("Address deleted");
      addresses.reload();
    } catch (err) {
      toast(err.message, "error");
    }
  };

  return (
    <>
      <div className="row-heading">
        <h1>Address book</h1>
        <button className="btn" onClick={() => setEditing("new")}>Add address</button>
      </div>
      {editing && (
        <AddressForm
          key={editing.id ?? "new"}
          address={editing === "new" ? undefined : editing}
          onCancel={() => setEditing(null)}
          onSaved={() => { setEditing(null); toast("Address saved"); addresses.reload(); }}
        />
      )}
      <Loaded state={addresses}>
        {(rows) => rows.length ? (
          <ul className="addresses">
            {rows.map((a) => (
              <li key={a.id}>
                <strong>{a.addressType}</strong>
                <p>{a.fullName}<br />{a.addressLine}<br />{a.city}, {a.state} {a.pincode}<br />{a.phone}</p>
                <span className="actions">
                  <button className="link" onClick={() => setEditing(a)}>Edit</button>
                  <ConfirmButton label="Delete" question="Delete it?" yes="Delete" onConfirm={() => remove(a.id)} />
                </span>
              </li>
            ))}
          </ul>
        ) : (
          !editing && <Empty title="No addresses yet" text="Add one now to make checkout faster." />
        )}
      </Loaded>
    </>
  );
}

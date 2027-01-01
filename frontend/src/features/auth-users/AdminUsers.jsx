import { changeActive, changeRole, listUsers } from "../../api/auth-users";
import { useToast } from "../../shared/toast";
import { useLoad } from "../../shared/useLoad";
import { Loaded, Status } from "../../shared/ui";
import { useAuth } from "./auth";

export default function AdminUsers() {
  const { user: me } = useAuth();
  const toast = useToast();
  const users = useLoad(listUsers, "users");

  const run = async (action, message) => {
    try {
      await action();
      toast(message);
      users.reload();
    } catch (err) {
      toast(err.message, "error");
    }
  };

  return (
    <>
      <h1>Users</h1>
      <Loaded state={users}>
        {(rows) => (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Account</th><th><span className="sr-only">Actions</span></th></tr></thead>
              <tbody>
                {rows.map((user) => (
                  <tr key={user.id}>
                    <td>{user.fullName}{user.id === me.id && " (you)"}</td>
                    <td>{user.email}</td>
                    <td>
                      <select
                        aria-label={`Role of ${user.fullName}`}
                        value={user.role}
                        disabled={user.id === me.id}
                        onChange={(e) => run(() => changeRole(user.id, e.target.value), `Changed the role of ${user.fullName}`)}
                      >
                        <option value="CUSTOMER">Customer</option>
                        <option value="ADMIN">Admin</option>
                      </select>
                    </td>
                    <td><Status value={user.active ? "ACTIVE" : "OFF"} /></td>
                    <td className="actions">
                      {user.id !== me.id && (
                        <button className="link" onClick={() => run(() => changeActive(user.id, !user.active), user.active ? `Turned off ${user.fullName}'s account` : `Turned on ${user.fullName}'s account`)}>
                          {user.active ? "Turn off" : "Turn on"}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Loaded>
    </>
  );
}

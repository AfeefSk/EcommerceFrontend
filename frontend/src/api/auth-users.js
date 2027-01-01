import { request } from "./client";

const call = (method, path, options) => request("auth-users", method, path, options);

export const register = (body) => call("POST", "/auth/register", { body });
export const login = (body) => call("POST", "/auth/login", { body });
export const listUsers = () => call("GET", "/admin/users");
export const changeRole = (id, role) => call("PATCH", `/admin/users/${id}/role`, { body: { role } });
export const changeActive = (id, active) =>
  call("PATCH", `/admin/users/${id}/active`, { body: { active } });

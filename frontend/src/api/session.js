// Keeps the signed-in user and token. Storage can be blocked in some browsers,
// so every read and write falls back to memory.
const memory = {};

export const storage = {
  get(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : (memory[key] ?? null);
    } catch {
      return memory[key] ?? null;
    }
  },
  set(key, value) {
    memory[key] = value;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Memory copy is enough for this visit.
    }
  },
  remove(key) {
    delete memory[key];
    try {
      localStorage.removeItem(key);
    } catch {
      // Nothing stored.
    }
  },
};

const KEY = "shopease-session";
export const getSession = () => storage.get(KEY); // { token, user } or null
export const saveSession = (session) => storage.set(KEY, session);
export const clearSession = () => storage.remove(KEY);

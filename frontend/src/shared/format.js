// 2499 becomes ₹2,499 and 10.5 becomes ₹10.50
export const rupees = (amount) => {
  const value = Number(amount);
  const digits = Number.isInteger(value) ? 0 : 2;
  return `₹${value.toLocaleString("en-IN", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
};

export const shortDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export const plural = (count, one, many = `${one}s`) => `${count} ${count === 1 ? one : many}`;

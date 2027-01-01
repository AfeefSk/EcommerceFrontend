// Pretend database, kept in this browser. It only exists so that the frontend works
// before the backend does. Passwords are plain text here; the real backend must hash them.
import { storage } from "../session";

const KEY = "shopease-mock-db-v1";

const product = (id, name, brand, categoryId, price, stock, image, description) => ({
  id, name, brand, categoryId, price, stock, description, imageUrl: `/products/${image}.svg`,
});

const seed = () => ({
  nextId: 1000,
  users: [
    { id: 1, fullName: "Test Customer", email: "customer@gmail.com", phone: "9876543210", password: "customer123", role: "CUSTOMER", active: true },
    { id: 2, fullName: "Test Admin", email: "admin@gmail.com", phone: "9876500000", password: "admin123", role: "ADMIN", active: true },
    { id: 3, fullName: "Sample Customer A", email: "sample.a@example.com", phone: "", password: "sample123", role: "CUSTOMER", active: true },
    { id: 4, fullName: "Sample Customer B", email: "sample.b@example.com", phone: "", password: "sample123", role: "CUSTOMER", active: true },
  ],
  categories: [
    { id: 1, name: "Mobiles" },
    { id: 2, name: "Electronics" },
    { id: 3, name: "Fashion" },
    { id: 4, name: "Home" },
    { id: 5, name: "Beauty" },
    { id: 6, name: "Sports" },
  ],
  products: [
    product(1, "Samsung Galaxy Smartphone", "Samsung", 1, 15999, 14, "smartphone", "Experience smooth performance, excellent display quality and powerful features with this smartphone."),
    product(2, "Wireless Bluetooth Headphones", "boAt", 2, 1499, 32, "headphones", "Enjoy clear sound, comfortable ear cushions and wireless connectivity."),
    product(3, "Smart Watch", "Noise", 2, 2499, 20, "smartwatch", "Track your daily activity and stay connected with this stylish smartwatch."),
    product(4, "Running Sports Shoes", "Puma", 3, 1999, 18, "running-shoes", "Lightweight and comfortable shoes designed for everyday activities."),
    product(5, "Women's Casual Dress", "DressBerry", 3, 1299, 4, "dress", "A light knee-length dress with a fitted waist, for everyday wear."),
    product(6, "Laptop Backpack", "American Tourister", 3, 999, 25, "backpack", "A padded laptop sleeve, a front pocket and two bottle holders."),
    product(7, "Kitchen Mixer Grinder", "Prestige", 4, 3499, 9, "mixer-grinder", "Grinds dry spices, wet batter and chutney with a three-speed control."),
    product(8, "Face Care Beauty Kit", "Lakme", 5, 799, 40, "beauty-kit", "Face wash, day cream and lipstick in one set."),
    product(9, "Cricket Sports Kit", "SG", 6, 2199, 3, "cricket-kit", "Bat, ball and stumps for practice and weekend matches."),
    product(10, "Bluetooth Speaker", "JBL", 2, 2999, 16, "speaker", "A portable speaker with deep bass for home and travel."),
    product(11, "Cotton Bedsheet Set", "Spaces", 4, 1199, 0, "bedsheet", "One double bedsheet with two matching pillow covers."),
    product(12, "Digital Camera", "Canon", 2, 25999, 6, "camera", "Sharp photos and video with a zoom lens and built-in flash."),
  ],
  // Sample ratings so that the rating filter has something to work with.
  reviews: [
    [1, 5, 4], [2, 4, 4], [3, 5, 4], [4, 4, 4], [5, 5, 4], [6, 4, 4],
    [7, 4, 3], [8, 5, 4], [9, 4, 4], [10, 5, 5], [11, 4, 3], [12, 5, 5],
  ].flatMap(([productId, a, b]) =>
    [[3, a], [4, b]].map(([userId, rating]) => ({
      id: productId * 10 + userId, productId, userId, rating,
      comment: "Sample review text.", createdAt: "2026-12-20T10:00:00.000Z",
    }))),
  carts: {}, // userId -> [{ productId, quantity }]
  wishlists: {}, // userId -> [productId]
  addresses: [
    { id: 1, userId: 1, fullName: "Test Customer", phone: "9876543210", addressLine: "12 Example Street, Sample Nagar", city: "Bengaluru", state: "Karnataka", pincode: "560001", addressType: "Home" },
  ],
  orders: [],
});

let db = storage.get(KEY) ?? seed();

export const getDb = () => db;
export const saveDb = () => storage.set(KEY, db);
export const newId = () => ++db.nextId;
export const resetDb = () => {
  db = seed();
  saveDb();
};

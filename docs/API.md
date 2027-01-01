# API contract

The frontend already calls these endpoints. If a backend endpoint matches this page, the matching screen works without any frontend change. To change something here, agree on it with whoever uses it, then update this file and `frontend/src/api` together.

To see exactly what an endpoint must do, read its mock version in `frontend/src/api/mock/`.

## Rules for every endpoint

- All paths start with `/api`, for example `http://localhost:8080/api/products`.
- Requests and responses are JSON, with `camelCase` names.
- Logged-in requests carry `Authorization: Bearer <token>`.
- "Access" says who may call it: **Public**, **Customer** or **Admin**. The backend must check this itself.
- Work out the user from the token. Never accept a user id from the request.
- An error returns the right status code and `{ "message": "Text the shopper can read." }`.

| Code | When |
|---|---|
| 400 | Something in the request is missing or wrong |
| 401 | Not logged in, or wrong email or password |
| 403 | Logged in, but not allowed |
| 404 | Not found, or it belongs to someone else |
| 409 | Not possible right now, such as not enough stock or a duplicate email |

## auth-users

| Method | Path | Access | Body | Returns |
|---|---|---|---|---|
| POST | `/auth/register` | Public | `{ fullName, email, phone, password }` | Session |
| POST | `/auth/login` | Public | `{ email, password }` | Session |
| GET | `/admin/users` | Admin | | User list |
| PATCH | `/admin/users/:id/role` | Admin | `{ role }` | User |
| PATCH | `/admin/users/:id/active` | Admin | `{ active }` | User |

```json
Session: { "token": "...", "user": User }
User:    { "id": 1, "fullName": "Test Customer", "email": "customer@gmail.com", "phone": "9876543210", "role": "CUSTOMER", "active": true }
```

`role` is `CUSTOMER` or `ADMIN`. New accounts are always `CUSTOMER`. Never return the password or its hash.

## products

| Method | Path | Access | Body | Returns |
|---|---|---|---|---|
| GET | `/products` | Public | | Product list |
| GET | `/products/:id` | Public | | Product |
| GET | `/categories` | Public | | Category list |
| POST | `/admin/products` | Admin | Product input | Product |
| PUT | `/admin/products/:id` | Admin | Product input | Product |
| DELETE | `/admin/products/:id` | Admin | | Nothing |
| PATCH | `/admin/products/:id/stock` | Admin | `{ stock }` | Product |
| POST | `/admin/categories` | Admin | `{ name }` | Category |
| PUT | `/admin/categories/:id` | Admin | `{ name }` | Category |
| DELETE | `/admin/categories/:id` | Admin | | Nothing |

`GET /products` takes these optional query parameters: `search` (words in the name, brand or category), `category` (id), `maxPrice`, `minRating`, and `sort` (`price-asc`, `price-desc` or `rating`).

```json
Category:      { "id": 2, "name": "Electronics" }
Product input: { "name": "Smart Watch", "brand": "Noise", "description": "...", "categoryId": 2, "price": 2499, "stock": 20, "imageUrl": "/products/smartwatch.svg" }
Product:       Product input + { "id": 3, "categoryName": "Electronics", "rating": 4.5, "reviewCount": 2 }
```

`rating` is the average of the product's reviews with one decimal, or `0` when there are none.

## cart-checkout

| Method | Path | Access | Body | Returns |
|---|---|---|---|---|
| GET | `/cart` | Customer | | Cart |
| POST | `/cart/items` | Customer | `{ productId, quantity }` | Cart |
| PUT | `/cart/items/:productId` | Customer | `{ quantity }` | Cart |
| DELETE | `/cart/items/:productId` | Customer | | Cart |
| POST | `/payments` | Customer | `{ orderId, approve }` | Order |

```json
Cart: { "items": [{ "product": Product, "quantity": 2 }], "itemCount": 2, "total": 4998 }
```

- `POST /cart/items` adds to the quantity already in the cart. `PUT` replaces it.
- Return 409 when the quantity is more than the stock.
- `POST /payments` is a test only: the browser says whether the payment worked. With a real provider such as Razorpay, the backend must verify the payment with the provider and never trust the browser.

## orders

| Method | Path | Access | Body | Returns |
|---|---|---|---|---|
| POST | `/orders` | Customer | `{ addressId, paymentMethod }` | Order |
| GET | `/orders` | Customer | | Order list, newest first |
| GET | `/orders/:id` | Customer | | Order |
| POST | `/orders/:id/cancel` | Customer | | Order |
| GET | `/admin/orders` | Admin | | Order list, newest first |
| PATCH | `/admin/orders/:id/status` | Admin | `{ status }` | Order |

```json
Order: {
  "id": 1002, "userId": 1, "customerName": "Test Customer",
  "status": "PLACED", "paymentMethod": "UPI", "paymentStatus": "PENDING",
  "items": [{ "productId": 3, "name": "Smart Watch", "imageUrl": "...", "price": 2499, "quantity": 1 }],
  "total": 2499,
  "address": { "fullName": "...", "phone": "...", "addressLine": "...", "city": "...", "state": "...", "pincode": "560001" },
  "createdAt": "2027-01-01T09:30:00Z",
  "history": [{ "status": "PLACED", "at": "2027-01-01T09:30:00Z" }]
}
```

- `paymentMethod`: `UPI`, `CARD` or `COD`. `paymentStatus`: `PENDING`, `PAID`, `FAILED` or `REFUNDED`.
- `POST /orders` reads the customer's cart. In one `@Transactional` method it checks the stock, saves the order with copies of the prices and address, lowers the stock, and empties the cart. If any part fails, nothing is saved.
- Status moves one step at a time: `PLACED`, `PACKED`, `SHIPPED`, `DELIVERED`.
- UPI and card orders must be `PAID` before they can be packed. COD orders become `PAID` when delivered.
- `CANCELLED` is possible only from `PLACED` or `PACKED`. It puts the stock back, and a `PAID` order becomes `REFUNDED`.

## profile

| Method | Path | Access | Body | Returns |
|---|---|---|---|---|
| GET | `/profile` | Customer | | User |
| PUT | `/profile` | Customer | `{ fullName, email, phone }` | User |
| GET | `/addresses` | Customer | | Address list |
| POST | `/addresses` | Customer | Address input | Address |
| PUT | `/addresses/:id` | Customer | Address input | Address |
| DELETE | `/addresses/:id` | Customer | | Nothing |
| GET | `/wishlist` | Customer | | Product list |
| POST | `/wishlist/:productId` | Customer | | Product list |
| DELETE | `/wishlist/:productId` | Customer | | Product list |
| GET | `/products/:productId/reviews` | Public | | Review list, newest first |
| POST | `/products/:productId/reviews` | Customer | `{ rating, comment }` | Review |

```json
Address input: { "fullName": "...", "phone": "9876543210", "addressLine": "...", "city": "...", "state": "...", "pincode": "560001", "addressType": "Home" }
Address:       Address input + { "id": 1 }
Review:        { "id": 1, "productId": 3, "userId": 1, "userName": "Test Customer", "rating": 5, "comment": "...", "createdAt": "2027-01-01T09:30:00Z" }
```

- `addressType` is `Home`, `Work` or `Other`. The phone has 10 digits and the PIN code 6.
- `rating` is 1 to 5, and a customer can review each product once (409 after that).
- If the token contains the email, changing the email must not log the user out. Put the user id in the token instead.

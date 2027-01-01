# ShopEase

Online store: React frontend, Spring Boot backend, MySQL database.

The frontend is complete and runs on mock data. The backend has only its shared base. Each member now builds one module on their own branch.

## Run the frontend

Needs Node 22.

```
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. Test logins: `customer@gmail.com` / `customer123` and `admin@gmail.com` / `admin123`.

Mock data stays in your browser. To start again, clear the site data for localhost.

## Run the backend

Needs Java 17 or newer, Maven and MySQL 8.

```
mysql -u root -p < db/schema.sql
mysql -u root -p < db/seed.sql
```

Set your MySQL password, then start the server.

```
# Windows PowerShell:  $env:DB_PASSWORD="your password"
# macOS or Linux:      export DB_PASSWORD="your password"
cd backend
mvn spring-boot:run
```

Open http://localhost:8080/api/health. It should show `"status":"ok"` and 12 products.

## Who builds what

| Branch | Task sheet | Member |
|---|---|---|
| `feature/auth-users` | [Login, accounts and roles](docs/tasks/auth-users.md) | |
| `feature/products` | [Catalogue, search and stock](docs/tasks/products.md) | |
| `feature/cart-checkout` | [Cart and payment](docs/tasks/cart-checkout.md) | |
| `feature/orders` | [Placing and tracking orders](docs/tasks/orders.md) | |
| `feature/profile` | [Profile, addresses, wishlist, reviews](docs/tasks/profile.md) | |

Merge `auth-users` and `products` first, then `profile`, `cart-checkout` and `orders`.

## Connect your module to the frontend

Every screen gets its data through `frontend/src/api`. Each module there is either mock or live, so you can test yours before the others are done.

1. Copy `frontend/.env.example` to `frontend/.env.local`.
2. List the modules that should use the real backend: `VITE_LIVE_MODULES=products`.
3. Restart `npm run dev`.

Mock and live modules don't share data. A cart in the mock, for example, doesn't know about a product you added to MySQL. Test the full flow once the modules it needs are all live.

## Daily work

```
git switch feature/products          # your own branch
git pull origin main                 # get what others have merged
# ...write code...
git add .
git commit -m "Add product search"
git push -u origin feature/products
```

When a part works, open a pull request into `main` and let one other member read it.

- Stay inside your module's folders, and conflicts will be rare.
- `db/`, `docs/API.md`, `backend/.../common` and `frontend/src/shared` belong to everyone. Tell the group before changing them.
- Never commit passwords or keys.

## Folders

```
frontend/src/app        header, page layouts, routes
frontend/src/features   screens, one folder per module
frontend/src/api        calls to the backend, and the mock
frontend/src/shared     buttons, fields, messages, helpers
backend/src/main/java/com/shopease/common    error format, current user
backend/src/main/java/com/shopease/<module>  your code
db                      tables and sample data
docs                    API contract and task sheets
```

## Before going live

The requirements also ask for these, and nobody owns them yet: HTTPS, database backups, failover, and security checks. Also remove the test logins from `Login.jsx` and `db/seed.sql`, and replace the test payment.

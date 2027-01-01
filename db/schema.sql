-- Run once:  mysql -u root -p < db/schema.sql
-- Changing a table affects everyone. Agree on it first, then change it on main.
CREATE DATABASE IF NOT EXISTS shopease CHARACTER SET utf8mb4;
USE shopease;

-- feature/auth-users
CREATE TABLE users (
  id            BIGINT AUTO_INCREMENT PRIMARY KEY,
  full_name     VARCHAR(100) NOT NULL,
  email         VARCHAR(190) NOT NULL UNIQUE,
  phone         VARCHAR(15),
  password_hash VARCHAR(100) NOT NULL,
  role          VARCHAR(20)  NOT NULL DEFAULT 'CUSTOMER',
  active        BOOLEAN      NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK (role IN ('CUSTOMER', 'ADMIN'))
);

-- feature/products
CREATE TABLE categories (
  id   BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE products (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  category_id BIGINT         NOT NULL,
  name        VARCHAR(150)   NOT NULL,
  brand       VARCHAR(80)    NOT NULL DEFAULT '',
  description TEXT,
  price       DECIMAL(10, 2) NOT NULL,
  stock       INT            NOT NULL DEFAULT 0,
  image_url   VARCHAR(500)   NOT NULL DEFAULT '/products/placeholder.svg',
  FOREIGN KEY (category_id) REFERENCES categories (id),
  CHECK (price > 0),
  CHECK (stock >= 0)
);

-- feature/cart-checkout
CREATE TABLE cart_items (
  id         BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id    BIGINT NOT NULL,
  product_id BIGINT NOT NULL,
  quantity   INT    NOT NULL,
  UNIQUE (user_id, product_id),
  FOREIGN KEY (user_id) REFERENCES users (id),
  FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE,
  CHECK (quantity > 0)
);

-- feature/orders
-- The address, product name and price are copied in, so later edits never change an old order.
CREATE TABLE orders (
  id             BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id        BIGINT         NOT NULL,
  status         VARCHAR(20)    NOT NULL DEFAULT 'PLACED',
  total          DECIMAL(10, 2) NOT NULL,
  payment_method VARCHAR(10)    NOT NULL,
  payment_status VARCHAR(10)    NOT NULL DEFAULT 'PENDING',
  ship_name      VARCHAR(100)   NOT NULL,
  ship_phone     VARCHAR(15)    NOT NULL,
  ship_address   VARCHAR(300)   NOT NULL,
  ship_city      VARCHAR(80)    NOT NULL,
  ship_state     VARCHAR(80)    NOT NULL,
  ship_pincode   VARCHAR(6)     NOT NULL,
  created_at     TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users (id),
  CHECK (status IN ('PLACED', 'PACKED', 'SHIPPED', 'DELIVERED', 'CANCELLED')),
  CHECK (payment_method IN ('UPI', 'CARD', 'COD')),
  CHECK (payment_status IN ('PENDING', 'PAID', 'FAILED', 'REFUNDED'))
);

CREATE TABLE order_items (
  id         BIGINT AUTO_INCREMENT PRIMARY KEY,
  order_id   BIGINT         NOT NULL,
  product_id BIGINT,
  name       VARCHAR(150)   NOT NULL,
  image_url  VARCHAR(500)   NOT NULL,
  price      DECIMAL(10, 2) NOT NULL,
  quantity   INT            NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders (id),
  FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE SET NULL
);

CREATE TABLE order_history (
  id         BIGINT AUTO_INCREMENT PRIMARY KEY,
  order_id   BIGINT      NOT NULL,
  status     VARCHAR(20) NOT NULL,
  changed_at TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders (id)
);

-- feature/profile
CREATE TABLE addresses (
  id           BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id      BIGINT       NOT NULL,
  full_name    VARCHAR(100) NOT NULL,
  phone        VARCHAR(15)  NOT NULL,
  address_line VARCHAR(300) NOT NULL,
  city         VARCHAR(80)  NOT NULL,
  state        VARCHAR(80)  NOT NULL,
  pincode      VARCHAR(6)   NOT NULL,
  address_type VARCHAR(10)  NOT NULL DEFAULT 'Home',
  FOREIGN KEY (user_id) REFERENCES users (id)
);

CREATE TABLE wishlist_items (
  id         BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id    BIGINT NOT NULL,
  product_id BIGINT NOT NULL,
  UNIQUE (user_id, product_id),
  FOREIGN KEY (user_id) REFERENCES users (id),
  FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE
);

CREATE TABLE reviews (
  id         BIGINT AUTO_INCREMENT PRIMARY KEY,
  product_id BIGINT        NOT NULL,
  user_id    BIGINT        NOT NULL,
  rating     INT           NOT NULL,
  comment    VARCHAR(1000) NOT NULL,
  created_at TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (product_id, user_id),
  FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users (id),
  CHECK (rating BETWEEN 1 AND 5)
);

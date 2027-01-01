-- Same sample data as the frontend's mock. Run once, after schema.sql:  mysql -u root -p < db/seed.sql
-- Test logins: customer@gmail.com / customer123 and admin@gmail.com / admin123
-- Passwords are BCrypt hashes, which Spring Security's BCryptPasswordEncoder can check.
USE shopease;

INSERT INTO users (id, full_name, email, phone, password_hash, role) VALUES
  (1, 'Test Customer', 'customer@gmail.com', '9876543210', '$2a$10$FyheKoVIfmaRY4A0dV45gemnA6xT9OUooMnDYm431oOveXFxz9i2K', 'CUSTOMER'),
  (2, 'Test Admin', 'admin@gmail.com', '9876500000', '$2a$10$Pcm/d53hC456xia2oTtbMeGZqLLg3vDUCXlsQaImlsMlRDAdHavpq', 'ADMIN'),
  (3, 'Sample Customer A', 'sample.a@example.com', '', '$2a$10$c6KVCOQVAmjjataNZ4Qf4ecGRsPWxWoD5Op2rUuCfTQJp6Xl4r1MS', 'CUSTOMER'),
  (4, 'Sample Customer B', 'sample.b@example.com', '', '$2a$10$FbWCB3KfmIN89fbxL6zOo.xu1MUf6PB2VdfnA5XaoNW8JTodugeMu', 'CUSTOMER');

INSERT INTO categories (id, name) VALUES
  (1, 'Mobiles'),
  (2, 'Electronics'),
  (3, 'Fashion'),
  (4, 'Home'),
  (5, 'Beauty'),
  (6, 'Sports');

INSERT INTO products (id, category_id, name, brand, price, stock, image_url, description) VALUES
  (1, 1, 'Samsung Galaxy Smartphone', 'Samsung', 15999, 14, '/products/smartphone.svg', 'Experience smooth performance, excellent display quality and powerful features with this smartphone.'),
  (2, 2, 'Wireless Bluetooth Headphones', 'boAt', 1499, 32, '/products/headphones.svg', 'Enjoy clear sound, comfortable ear cushions and wireless connectivity.'),
  (3, 2, 'Smart Watch', 'Noise', 2499, 20, '/products/smartwatch.svg', 'Track your daily activity and stay connected with this stylish smartwatch.'),
  (4, 3, 'Running Sports Shoes', 'Puma', 1999, 18, '/products/running-shoes.svg', 'Lightweight and comfortable shoes designed for everyday activities.'),
  (5, 3, 'Women''s Casual Dress', 'DressBerry', 1299, 4, '/products/dress.svg', 'A light knee-length dress with a fitted waist, for everyday wear.'),
  (6, 3, 'Laptop Backpack', 'American Tourister', 999, 25, '/products/backpack.svg', 'A padded laptop sleeve, a front pocket and two bottle holders.'),
  (7, 4, 'Kitchen Mixer Grinder', 'Prestige', 3499, 9, '/products/mixer-grinder.svg', 'Grinds dry spices, wet batter and chutney with a three-speed control.'),
  (8, 5, 'Face Care Beauty Kit', 'Lakme', 799, 40, '/products/beauty-kit.svg', 'Face wash, day cream and lipstick in one set.'),
  (9, 6, 'Cricket Sports Kit', 'SG', 2199, 3, '/products/cricket-kit.svg', 'Bat, ball and stumps for practice and weekend matches.'),
  (10, 2, 'Bluetooth Speaker', 'JBL', 2999, 16, '/products/speaker.svg', 'A portable speaker with deep bass for home and travel.'),
  (11, 4, 'Cotton Bedsheet Set', 'Spaces', 1199, 0, '/products/bedsheet.svg', 'One double bedsheet with two matching pillow covers.'),
  (12, 2, 'Digital Camera', 'Canon', 25999, 6, '/products/camera.svg', 'Sharp photos and video with a zoom lens and built-in flash.');

INSERT INTO reviews (product_id, user_id, rating, comment) VALUES
  (1, 3, 5, 'Sample review text.'),
  (1, 4, 4, 'Sample review text.'),
  (2, 3, 4, 'Sample review text.'),
  (2, 4, 4, 'Sample review text.'),
  (3, 3, 5, 'Sample review text.'),
  (3, 4, 4, 'Sample review text.'),
  (4, 3, 4, 'Sample review text.'),
  (4, 4, 4, 'Sample review text.'),
  (5, 3, 5, 'Sample review text.'),
  (5, 4, 4, 'Sample review text.'),
  (6, 3, 4, 'Sample review text.'),
  (6, 4, 4, 'Sample review text.'),
  (7, 3, 4, 'Sample review text.'),
  (7, 4, 3, 'Sample review text.'),
  (8, 3, 5, 'Sample review text.'),
  (8, 4, 4, 'Sample review text.'),
  (9, 3, 4, 'Sample review text.'),
  (9, 4, 4, 'Sample review text.'),
  (10, 3, 5, 'Sample review text.'),
  (10, 4, 5, 'Sample review text.'),
  (11, 3, 4, 'Sample review text.'),
  (11, 4, 3, 'Sample review text.'),
  (12, 3, 5, 'Sample review text.'),
  (12, 4, 5, 'Sample review text.');

INSERT INTO addresses (user_id, full_name, phone, address_line, city, state, pincode, address_type) VALUES
  (1, 'Test Customer', '9876543210', '12 Example Street, Sample Nagar', 'Bengaluru', 'Karnataka', '560001', 'Home');

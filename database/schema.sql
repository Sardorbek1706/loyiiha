CREATE TABLE IF NOT EXISTS brand (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS model (
  id SERIAL PRIMARY KEY,
  brand_id INT NOT NULL REFERENCES brand(id) ON DELETE CASCADE,
  name VARCHAR(150) NOT NULL
);

CREATE TABLE IF NOT EXISTS phone (
  id SERIAL PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  price NUMERIC(12,2) NOT NULL CHECK (price >= 0),
  brand_id INT NOT NULL REFERENCES brand(id) ON DELETE CASCADE,
  model_id INT NOT NULL REFERENCES model(id) ON DELETE CASCADE,
  color VARCHAR(50),
  display NUMERIC(4,2),
  ram VARCHAR(50),
  memory VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS customer (
  id SERIAL PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  phone_number VARCHAR(30) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TYPE order_status_enum AS ENUM ('pending', 'processing', 'shipped', 'completed', 'cancelled');

CREATE TABLE IF NOT EXISTS "order" (
  id SERIAL PRIMARY KEY,
  customer_id INT NOT NULL REFERENCES customer(id) ON DELETE CASCADE,
  order_date DATE NOT NULL,
  order_status order_status_enum DEFAULT 'pending',
  total_price NUMERIC(12,2) NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_detail (
  id SERIAL PRIMARY KEY,
  order_id INT NOT NULL REFERENCES "order"(id) ON DELETE CASCADE,
  phone_id INT NOT NULL REFERENCES phone(id),
  quantity INT NOT NULL CHECK (quantity > 0),
  price NUMERIC(12,2) NOT NULL,
  line_total NUMERIC(12,2) NOT NULL
);

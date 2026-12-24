CREATE DATABASE IF NOT EXISTS webbanmai
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE webbanmai;

-- 1. Bảng danh mục dòng mai
CREATE TABLE IF NOT EXISTS categories (
  id VARCHAR(100) PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  description TEXT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Bảng sản phẩm cây mai
CREATE TABLE IF NOT EXISTS products (
  id VARCHAR(100) PRIMARY KEY,
  code VARCHAR(50) NOT NULL,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL DEFAULT 'mai-giao',
  categories JSON NULL,
  category_name VARCHAR(150) NOT NULL DEFAULT 'Các loại Mai Giảo',
  price BIGINT NOT NULL DEFAULT 0,
  price_formatted VARCHAR(100) NOT NULL DEFAULT '',
  original_price VARCHAR(100) NULL,
  height VARCHAR(120) NULL,
  trunk_girth VARCHAR(150) NULL,
  age VARCHAR(120) NULL,
  style VARCHAR(200) NULL,
  flower_type VARCHAR(255) NULL,
  bloom_rate VARCHAR(255) NULL,
  pot_type VARCHAR(255) NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'in_stock',
  status_text VARCHAR(50) NOT NULL DEFAULT 'Còn hàng',
  deposit_time DATETIME NULL,
  deposit_until DATETIME NULL,
  featured TINYINT(1) NOT NULL DEFAULT 0,
  image TEXT NULL,
  gallery JSON NULL,
  short_desc TEXT NULL,
  description TEXT NULL,
  feng_shui TEXT NULL,
  care_notes TEXT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_products_category (category),
  INDEX idx_products_status (status),
  CONSTRAINT fk_products_category
    FOREIGN KEY (category) REFERENCES categories(id)
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Bảng hình ảnh sản phẩm / thư viện ảnh
CREATE TABLE IF NOT EXISTS product_images (
  id INT AUTO_INCREMENT PRIMARY KEY,
  product_id VARCHAR(100) NULL,
  url VARCHAR(500) NOT NULL,
  filename VARCHAR(255) NULL,
  is_primary TINYINT(1) NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_product_images_product (product_id),
  CONSTRAINT fk_product_images_product
    FOREIGN KEY (product_id) REFERENCES products(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Bảng tài khoản quản trị
CREATE TABLE IF NOT EXISTS admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  display_name VARCHAR(150) NOT NULL DEFAULT 'Chủ vườn',
  role VARCHAR(30) NOT NULL DEFAULT 'admin',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Bảng liên hệ / yêu cầu đặt mua của khách
CREATE TABLE IF NOT EXISTS contacts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(150) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  product_id VARCHAR(100) NULL,
  message TEXT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'new',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_contacts_status (status),
  CONSTRAINT fk_contacts_product
    FOREIGN KEY (product_id) REFERENCES products(id)
    ON DELETE SET NULL
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

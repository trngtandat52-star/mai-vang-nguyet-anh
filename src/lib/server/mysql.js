import mysql from "mysql2/promise";

export function isMySqlConfigured() {
  return Boolean(
    process.env.MYSQL_URL ||
      (process.env.MYSQL_HOST && process.env.MYSQL_DATABASE)
  );
}

function getPoolConfig() {
  if (process.env.MYSQL_URL) {
    return {
      uri: process.env.MYSQL_URL,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      charset: "utf8mb4",
    };
  }

  return {
    host: process.env.MYSQL_HOST || "127.0.0.1",
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER || "root",
    password: process.env.MYSQL_PASSWORD || "",
    database: process.env.MYSQL_DATABASE || "webbanmai",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    charset: "utf8mb4",
  };
}

export function getMySqlPool() {
  if (!globalThis.__mysqlPool) {
    const config = getPoolConfig();
    globalThis.__mysqlPool = config.uri
      ? mysql.createPool(config.uri)
      : mysql.createPool(config);
  }
  return globalThis.__mysqlPool;
}

const DEFAULT_CATEGORIES = [
  ["mai-giao", "Các loại Mai Giảo", "Giảo Thủ Đức, Siêu Bông Sài Gòn, Phú Tân, Đa Phúc...", 1],
  ["giong-moi", "Mai Giống Mới & Đột Biến", "Cúc Thọ Hương, Bạch Mai, Cẩm Thạch, giống mới tuyển chọn...", 2],
];

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS categories (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    description TEXT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

  `CREATE TABLE IF NOT EXISTS products (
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
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

  `CREATE TABLE IF NOT EXISTS product_images (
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
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

  `CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    display_name VARCHAR(150) NOT NULL DEFAULT 'Chủ vườn',
    role VARCHAR(30) NOT NULL DEFAULT 'admin',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

  `CREATE TABLE IF NOT EXISTS contacts (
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
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
];

function parseJsonColumn(value, fallback) {
  if (Array.isArray(value)) return value;
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch {
      return fallback;
    }
  }
  return fallback;
}

function formatDateTimeForInput(value) {
  if (!value) return "";
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function toMySqlDateTime(value) {
  if (!value) return null;
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function rowToProduct(row) {
  const category = row.category === "giong-moi" ? "giong-moi" : "mai-giao";
  return {
    id: row.id,
    code: row.code,
    name: row.name,
    category,
    categories: parseJsonColumn(row.categories, [category]),
    categoryName:
      row.category_name ||
      (category === "giong-moi"
        ? "Mai Giống Mới & Đột Biến"
        : "Các loại Mai Giảo"),
    price: Number(row.price) || 0,
    priceFormatted:
      row.price_formatted ||
      `${new Intl.NumberFormat("vi-VN").format(Number(row.price) || 0)} đ`,
    originalPrice: row.original_price || "",
    height: row.height || "",
    trunkGirth: row.trunk_girth || "",
    age: row.age || "",
    style: row.style || "",
    flowerType: row.flower_type || "",
    bloomRate: row.bloom_rate || "",
    potType: row.pot_type || "",
    status: row.status || "in_stock",
    statusText: row.status_text || "Còn hàng",
    depositTime: formatDateTimeForInput(row.deposit_time),
    depositUntil: formatDateTimeForInput(row.deposit_until),
    featured: Boolean(row.featured),
    image: row.image || "",
    gallery: parseJsonColumn(row.gallery, row.image ? [row.image] : []),
    shortDesc: row.short_desc || "",
    description: row.description || "",
    fengShui: row.feng_shui || "",
    careNotes: row.care_notes || "",
  };
}

export async function ensureProductsTable() {
  const pool = getMySqlPool();
  for (const sql of SCHEMA_STATEMENTS) {
    await pool.query(sql);
  }
  await pool.query("ALTER TABLE products ADD COLUMN IF NOT EXISTS deposit_time DATETIME NULL AFTER status_text");
  await pool.query("ALTER TABLE products ADD COLUMN IF NOT EXISTS deposit_until DATETIME NULL AFTER deposit_time");
  await pool.query(
    "INSERT IGNORE INTO categories (id, name, description, sort_order) VALUES ?",
    [DEFAULT_CATEGORIES]
  );
}

export async function getMySqlProducts() {
  await ensureProductsTable();
  const pool = getMySqlPool();
  const [rows] = await pool.query(
    "SELECT * FROM products ORDER BY sort_order ASC, updated_at DESC"
  );
  return rows.map(rowToProduct);
}

export async function saveMySqlProducts(products) {
  await ensureProductsTable();
  const pool = getMySqlPool();
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    if (products.length === 0) {
      await connection.query("DELETE FROM product_images WHERE product_id IS NOT NULL");
      await connection.query("DELETE FROM products");
    } else {
      const productSql = `
        INSERT INTO products (
          id, code, name, category, categories, category_name,
          price, price_formatted, original_price, height, trunk_girth,
          age, style, flower_type, bloom_rate, pot_type,
          status, status_text, deposit_time, deposit_until, featured, image, gallery,
          short_desc, description, feng_shui, care_notes, sort_order
        ) VALUES ?
        ON DUPLICATE KEY UPDATE
          code = VALUES(code),
          name = VALUES(name),
          category = VALUES(category),
          categories = VALUES(categories),
          category_name = VALUES(category_name),
          price = VALUES(price),
          price_formatted = VALUES(price_formatted),
          original_price = VALUES(original_price),
          height = VALUES(height),
          trunk_girth = VALUES(trunk_girth),
          age = VALUES(age),
          style = VALUES(style),
          flower_type = VALUES(flower_type),
          bloom_rate = VALUES(bloom_rate),
          pot_type = VALUES(pot_type),
          status = VALUES(status),
          status_text = VALUES(status_text),
          deposit_time = VALUES(deposit_time),
          deposit_until = VALUES(deposit_until),
          featured = VALUES(featured),
          image = VALUES(image),
          gallery = VALUES(gallery),
          short_desc = VALUES(short_desc),
          description = VALUES(description),
          feng_shui = VALUES(feng_shui),
          care_notes = VALUES(care_notes),
          sort_order = VALUES(sort_order)
      `;

      const keepIds = [];
      const imageRows = [];
      const values = products.map((p, index) => {
        const id = String(p.id || `mv-${Date.now()}-${index}`);
        keepIds.push(id);
        const category = p.category === "giong-moi" ? "giong-moi" : "mai-giao";
        const categories = Array.isArray(p.categories)
          ? p.categories
          : [category];
        const gallery = Array.isArray(p.gallery)
          ? p.gallery
          : p.image
            ? [p.image]
            : [];

        const uniqueUrls = [...new Set([p.image, ...gallery].filter(Boolean))];
        uniqueUrls.forEach((url, imgIdx) => {
          const filename = String(url).split("/").pop() || null;
          imageRows.push([id, String(url), filename, imgIdx === 0 ? 1 : 0, imgIdx]);
        });

        return [
          id,
          String(p.code || ""),
          String(p.name || ""),
          category,
          JSON.stringify(categories),
          String(
            p.categoryName ||
              (category === "giong-moi"
                ? "Mai Giống Mới & Đột Biến"
                : "Các loại Mai Giảo")
          ),
          Number(p.price) || 0,
          String(
            p.priceFormatted ||
              `${new Intl.NumberFormat("vi-VN").format(Number(p.price) || 0)} đ`
          ),
          p.originalPrice ? String(p.originalPrice) : null,
          p.height ? String(p.height) : null,
          p.trunkGirth ? String(p.trunkGirth) : null,
          p.age ? String(p.age) : null,
          p.style ? String(p.style) : null,
          p.flowerType ? String(p.flowerType) : null,
          p.bloomRate ? String(p.bloomRate) : null,
          p.potType ? String(p.potType) : null,
          String(p.status || "in_stock"),
          String(p.statusText || "Còn hàng"),
          p.status === "reserved" ? toMySqlDateTime(p.depositTime) : null,
          p.status === "reserved" ? toMySqlDateTime(p.depositUntil) : null,
          p.featured ? 1 : 0,
          p.image ? String(p.image) : null,
          JSON.stringify(gallery),
          p.shortDesc ? String(p.shortDesc) : null,
          p.description ? String(p.description) : null,
          p.fengShui ? String(p.fengShui) : null,
          p.careNotes ? String(p.careNotes) : null,
          index,
        ];
      });

      await connection.query(productSql, [values]);
      await connection.query("DELETE FROM products WHERE id NOT IN (?)", [keepIds]);

      await connection.query("DELETE FROM product_images WHERE product_id IS NOT NULL");
      if (imageRows.length > 0) {
        await connection.query(
          "INSERT INTO product_images (product_id, url, filename, is_primary, sort_order) VALUES ?",
          [imageRows]
        );
      }
    }

    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

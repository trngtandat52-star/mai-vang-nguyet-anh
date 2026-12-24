import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import mysql from "mysql2/promise";

const host = process.env.MYSQL_HOST || "127.0.0.1";
const port = Number(process.env.MYSQL_PORT || 3306);
const user = process.env.MYSQL_USER || "root";
const password = process.env.MYSQL_PASSWORD || "";
const database = process.env.MYSQL_DATABASE || "webbanmai";

const productsPath = path.join(process.cwd(), "src", "data", "products.json");
if (!fs.existsSync(productsPath)) {
  console.error("Không tìm thấy src/data/products.json");
  process.exit(1);
}

const products = JSON.parse(fs.readFileSync(productsPath, "utf8"));
if (!Array.isArray(products)) {
  console.error("products.json không phải là mảng sản phẩm.");
  process.exit(1);
}

function hashPassword(rawPassword) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(rawPassword, salt, 32).toString("hex");
  return `scrypt:${salt}:${hash}`;
}

async function run() {
  const connection = process.env.MYSQL_URL
    ? await mysql.createConnection(process.env.MYSQL_URL)
    : await mysql.createConnection({ host, port, user, password, charset: "utf8mb4" });

  try {
    if (!process.env.MYSQL_URL) {
      await connection.query(
        `CREATE DATABASE IF NOT EXISTS \`${database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
      );
      await connection.query(`USE \`${database}\``);
    }

    // 1. categories
    await connection.query(`
      CREATE TABLE IF NOT EXISTS categories (
        id VARCHAR(100) PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        description TEXT NULL,
        sort_order INT NOT NULL DEFAULT 0,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // 2. products
    await connection.query(`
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
        INDEX idx_products_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // 3. product_images
    await connection.query(`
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
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // 4. admins
    await connection.query(`
      CREATE TABLE IF NOT EXISTS admins (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        display_name VARCHAR(150) NOT NULL DEFAULT 'Chủ vườn',
        role VARCHAR(30) NOT NULL DEFAULT 'admin',
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // 5. contacts
    await connection.query(`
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
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await connection.beginTransaction();

    // Seed categories
    await connection.query(
      `INSERT INTO categories (id, name, description, sort_order)
       VALUES ?
       ON DUPLICATE KEY UPDATE name = VALUES(name), description = VALUES(description), sort_order = VALUES(sort_order)`,
      [[
        ["mai-giao", "Các loại Mai Giảo", "Giảo Thủ Đức, Siêu Bông Sài Gòn, Phú Tân, Đa Phúc...", 1],
        ["giong-moi", "Mai Giống Mới & Đột Biến", "Cúc Thọ Hương, Bạch Mai, Cẩm Thạch, giống mới tuyển chọn...", 2],
      ]]
    );

    // Seed products + product_images
    await connection.query("DELETE FROM product_images WHERE product_id IS NOT NULL");
    await connection.query("DELETE FROM products");

    let imageCount = 0;
    if (products.length > 0) {
      const sql = `
        INSERT INTO products (
          id, code, name, category, categories, category_name,
          price, price_formatted, original_price, height, trunk_girth,
          age, style, flower_type, bloom_rate, pot_type,
          status, status_text, featured, image, gallery,
          short_desc, description, feng_shui, care_notes, sort_order
        ) VALUES ?
      `;

      const imageRows = [];
      const values = products.map((p, index) => {
        const id = String(p.id || `mv-${Date.now()}-${index}`);
        const category = p.category === "giong-moi" ? "giong-moi" : "mai-giao";
        const gallery = Array.isArray(p.gallery) ? p.gallery : p.image ? [p.image] : [];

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
          JSON.stringify(Array.isArray(p.categories) ? p.categories : [category]),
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

      await connection.query(sql, [values]);

      if (imageRows.length > 0) {
        await connection.query(
          "INSERT INTO product_images (product_id, url, filename, is_primary, sort_order) VALUES ?",
          [imageRows]
        );
        imageCount = imageRows.length;
      }
    }

    // Seed default admin account (only if not exists)
    const adminPin = process.env.ADMIN_PIN || "nguyetanh1981";
    await connection.query(
      `INSERT IGNORE INTO admins (username, password_hash, display_name, role)
       VALUES (?, ?, ?, ?)`,
      ["admin", hashPassword(adminPin), "Nguyễn Thị Ánh Nguyệt", "admin"]
    );

    await connection.commit();
    console.log(
      `Thành công! Đã tạo đủ 5 bảng (categories, products, product_images, admins, contacts) trong "${database}" — nạp ${products.length} sản phẩm và ${imageCount} ảnh.`
    );
  } catch (err) {
    await connection.rollback().catch(() => {});
    console.error("Lỗi khi nạp dữ liệu vào MySQL:", err.message);
    process.exit(1);
  } finally {
    await connection.end();
  }
}

run();

import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import { initializeReviewsTable } from './reviews.js';

dotenv.config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
  user: process.env.DB_USER || 'appuser',
  password: process.env.DB_PASSWORD || 'apppassword',
  database: process.env.DB_NAME || 'minimal_app_db',
};

async function ensureDatabaseExists() {
  const adminConnection = await mysql.createConnection({
    host: dbConfig.host,
    port: dbConfig.port,
    user: dbConfig.user,
    password: dbConfig.password,
    multipleStatements: true,
  });

  try {
    await adminConnection.query(
      `CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
    );
    console.log(`✅ Database '${dbConfig.database}' is ready`);
  } finally {
    await adminConnection.end();
  }
}

async function dropOldImageConstraint(connection) {
  const dropStatements = [
    'ALTER TABLE products DROP CHECK chk_image_url_format',
    'ALTER TABLE products DROP CONSTRAINT chk_image_url_format',
  ];

  for (const sql of dropStatements) {
    try {
      await connection.query(sql);
      break;
    } catch (err) {
      // MySQL versions prior to 8.0 ignore CHECK constraints so these statements can fail.
      const unsupported = err.code === 'ER_FEATURE_DISABLED' || err.code === 'ER_NOT_SUPPORTED_YET';
      if (unsupported) {
        return;
      }
      const missing = err.code === 'ER_CHECK_CONSTRAINT_NOT_FOUND' || err.errno === 3947 || err.errno === 1091;
      if (missing) {
        break;
      }
      // Try alternate syntax if first attempt failed because of syntax error
      if (err.code === 'ER_PARSE_ERROR') {
        continue;
      }
      throw err;
    }
  }

}

async function ensureCoreTables() {
  const connection = await mysql.createConnection({
    ...dbConfig,
    multipleStatements: true,
  });

  try {
    const [[{ productsExists }]] = await connection.query(
      `SELECT COUNT(*) AS count 
       FROM information_schema.TABLES 
       WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'products'`,
      [dbConfig.database],
    );
    const productsTableExisted = productsExists > 0;

    const categoriesSQL = `
      CREATE TABLE IF NOT EXISTS categories (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `;

    const productsSQL = `
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
        image_url VARCHAR(1024),
        category_id INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT fk_products_category FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
        CONSTRAINT chk_name_not_empty CHECK (TRIM(name) != ''),
        CONSTRAINT chk_price_reasonable CHECK (price <= 999999.99)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `;

    await connection.query(categoriesSQL);
    await connection.query(productsSQL);

    if (productsTableExisted) {
      await dropOldImageConstraint(connection);
    }

    const indexStatements = [
      'CREATE INDEX idx_products_category ON products(category_id)',
      'CREATE INDEX idx_products_created ON products(created_at)',
      'CREATE INDEX idx_products_category_created ON products(category_id, created_at)',
    ];

    for (const statement of indexStatements) {
      try {
        await connection.query(statement);
      } catch (err) {
        const duplicateKey = err.code === 'ER_DUP_KEYNAME' || err.code === 'ER_DUP_KEY';
        const indexExists = err.errno === 1061;
        if (!duplicateKey && !indexExists) {
          throw err;
        }
      }
    }

    const [[{ categoryCount }]] = await connection.query('SELECT COUNT(*) AS categoryCount FROM categories');
    if (categoryCount === 0) {
      await connection.query(
        `INSERT INTO categories (name) VALUES (?), (?), (?)`,
        ['Electronics', 'Books', 'Home'],
      );
      console.log('📦 Seeded categories table with defaults');
    }

    const [[{ productCount }]] = await connection.query('SELECT COUNT(*) AS productCount FROM products');
    if (productCount === 0) {
      await connection.query(
        `INSERT INTO products (name, description, price, image_url, category_id) VALUES
        ('USB-C Charger', 'Fast 30W USB-C charger', 19.99, 'https://placehold.co/600x400?text=USB-C+Charger', 1),
        ('Wireless Mouse', 'Ergonomic wireless mouse', 24.99, 'https://placehold.co/600x400?text=Wireless+Mouse', 1),
        ('Bluetooth Speaker', 'Portable Bluetooth speaker', 49.99, 'https://placehold.co/600x400?text=Bluetooth+Speaker', 1),
        ('Noise Cancelling Headphones', 'Over-ear ANC headphones', 129.99, 'https://placehold.co/600x400?text=Noise+Cancelling+Headphones', 1),
        ('Portable SSD 1TB', 'Fast external SSD storage', 89.99, 'https://placehold.co/600x400?text=Portable+SSD+1TB', 1),
        ('Learning React', 'A practical guide to React', 29.99, 'https://placehold.co/600x400?text=Learning+React', 2),
        ('JavaScript: The Good Parts', 'Classic JS book', 19.99, 'https://placehold.co/600x400?text=JavaScript:+The+Good+Parts', 2),
        ('CSS Secrets', 'Modern CSS techniques', 24.99, 'https://placehold.co/600x400?text=CSS+Secrets', 2),
        ('Eloquent JavaScript', 'A modern introduction to programming', 34.99, 'https://placehold.co/600x400?text=Eloquent+JavaScript', 2),
        ('The Pragmatic Programmer', 'Software craftsmanship', 39.99, 'https://placehold.co/600x400?text=The+Pragmatic+Programmer', 2),
        ('Ceramic Mug', '12oz ceramic coffee mug', 9.99, 'https://placehold.co/600x400?text=Ceramic+Mug', 3),
        ('Floor Lamp', 'Modern LED floor lamp', 59.99, 'https://placehold.co/600x400?text=Floor+Lamp', 3),
        ('Throw Pillow', 'Decorative throw pillow', 14.99, 'https://placehold.co/600x400?text=Throw+Pillow', 3),
        ('Area Rug', 'Small area rug 3x5', 79.99, 'https://placehold.co/600x400?text=Area+Rug', 3),
        ('Wall Clock', 'Minimalist wall clock', 29.99, 'https://placehold.co/600x400?text=Wall+Clock', 3),
        ('Phone Stand', 'Adjustable phone stand', 12.99, 'https://placehold.co/600x400?text=Phone+Stand', NULL),
        ('Laptop Sleeve', '13-inch protective sleeve', 19.99, 'https://placehold.co/600x400?text=Laptop+Sleeve', NULL),
        ('Notebook', 'Hardcover ruled notebook', 7.99, 'https://placehold.co/600x400?text=Notebook', NULL),
        ('Desk Plant', 'Low-maintenance succulent', 11.99, 'https://placehold.co/600x400?text=Desk+Plant', NULL),
        ('Sticker Pack', 'Assorted laptop stickers', 4.99, 'https://placehold.co/600x400?text=Sticker+Pack', NULL)`,
      );
      console.log('📦 Seeded products table with sample data');
    }
  } finally {
    await connection.end();
  }
}

export async function bootstrapDatabase() {
  await ensureDatabaseExists();
  await ensureCoreTables();
  await initializeReviewsTable();
}

export default bootstrapDatabase;

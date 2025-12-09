import { pool } from "./index.js";

export async function initDb() {
  // 1) roles
  await pool.query(`
    CREATE TABLE IF NOT EXISTS roles (
      id SERIAL PRIMARY KEY,
      name VARCHAR(50) UNIQUE NOT NULL
    );
  `);

  // 2) users
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(150) NOT NULL,
      email VARCHAR(150) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      role_id INTEGER REFERENCES roles(id),
      is_active BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    );
  `);

  // 3) login_logs
  await pool.query(`
    CREATE TABLE IF NOT EXISTS login_logs (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
      ip_address VARCHAR(45),
      user_agent TEXT,
      created_at TIMESTAMP DEFAULT NOW(),
      success BOOLEAN NOT NULL
    );
  `);

  // 4) password_reset_tokens
  await pool.query(`
    CREATE TABLE IF NOT EXISTS password_reset_tokens (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      token VARCHAR(255) UNIQUE NOT NULL,
      expires_at TIMESTAMP NOT NULL,
      used BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);

  // 5) seed base roles in specific order
  await pool.query(`
    INSERT INTO roles (id, name)
    VALUES (1, 'ADMIN'), (2, 'MANAGER'), (3, 'SALES'), (4, 'SUPPORT')
    ON CONFLICT (id) DO NOTHING;
  `);

  // Update sequence to continue from 5
  await pool.query(`
    SELECT setval('roles_id_seq', (SELECT MAX(id) FROM roles));
  `);

  console.log("✅ Database schema ensured (roles, users, login_logs, password_reset_tokens)");
  console.log("   Role IDs: ADMIN=1, MANAGER=2, SALES=3, SUPPORT=4");
}

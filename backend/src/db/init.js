import { pool } from "./index.js";

export async function initDb() {
  // 1) companies
  await pool.query(`
    CREATE TABLE IF NOT EXISTS companies (
      id SERIAL PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      is_active BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    );
  `);

  // 2) roles
  await pool.query(`
    CREATE TABLE IF NOT EXISTS roles (
      id SERIAL PRIMARY KEY,
      name VARCHAR(50) UNIQUE NOT NULL
    );
  `);

  // 3) users
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(150) NOT NULL,
      email VARCHAR(150) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      role_id INTEGER REFERENCES roles(id),
      company_id INTEGER REFERENCES companies(id),
      is_active BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    );
  `);

  // 4) login_logs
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

  // 5.5) invitations
  await pool.query(`
    CREATE TABLE IF NOT EXISTS invitations (
      id SERIAL PRIMARY KEY,
      email VARCHAR(150) NOT NULL,
      company_id INTEGER REFERENCES companies(id) ON DELETE CASCADE,
      role_id INTEGER REFERENCES roles(id),
      token VARCHAR(255) UNIQUE NOT NULL,
      status VARCHAR(20) DEFAULT 'PENDING', -- PENDING, ACCEPTED, REJECTED
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    );
  `);

  // 5) password_reset_tokens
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

  // 6) seed base roles in specific order
  await pool.query(`
    INSERT INTO roles (id, name)
    VALUES 
      (1, 'ADMIN'), 
      (2, 'MANAGER'), 
      (3, 'SALES'), 
      (4, 'SUPPORT'),
      (5, 'SUPER_ADMIN')
    ON CONFLICT (id) DO NOTHING;
  `);

  // 7) seed default company
  await pool.query(`
    INSERT INTO companies (id, name)
    VALUES (1, 'Default Company')
    ON CONFLICT (id) DO NOTHING;
  `);

  // 7.5) Ensure company_id column exists on users (migration)
  await pool.query(`
    ALTER TABLE users 
    ADD COLUMN IF NOT EXISTS company_id INTEGER REFERENCES companies(id);
  `);

  // 8) data migration for existing users
  // If users exist with NULL company_id, update them to company 1
  await pool.query(`
    UPDATE users 
    SET company_id = 1 
    WHERE company_id IS NULL;
  `);

  // Update sequence to continue from 5 for roles, and max id for companies
  await pool.query(`
    SELECT setval('roles_id_seq', (SELECT MAX(id) FROM roles));
  `);

  await pool.query(`
    SELECT setval('companies_id_seq', (SELECT MAX(id) FROM companies));
  `);

  console.log("✅ Database schema ensured (companies, roles, users, login_logs, password_reset_tokens)");
  console.log("   Role IDs: ADMIN=1, MANAGER=2, SALES=3, SUPPORT=4, SUPER_ADMIN=5");
}

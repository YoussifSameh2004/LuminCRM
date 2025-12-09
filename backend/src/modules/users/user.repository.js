import { pool } from "../../db/index.js";

export async function findUserByEmail(email) {
  const result = await pool.query(
    `SELECT u.*, r.name as role_name
     FROM users u
     LEFT JOIN roles r ON u.role_id = r.id
     WHERE u.email = $1`,
    [email]
  );
  return result.rows[0] || null;
}

export async function createUser({ fullName, email, passwordHash, roleId }) {
  const result = await pool.query(
    `INSERT INTO users (full_name, email, password_hash, role_id)
     VALUES ($1, $2, $3, $4)
     RETURNING id, full_name, email, role_id, created_at`,
    [fullName, email, passwordHash, roleId]
  );
  return result.rows[0];
}

export async function findRoleByName(name) {
  const result = await pool.query(
    "SELECT * FROM roles WHERE name = $1",
    [name]
  );
  return result.rows[0] || null;
}

export async function logLogin({ userId, ip, userAgent, success }) {
  await pool.query(
    `INSERT INTO login_logs (user_id, ip_address, user_agent, success)
     VALUES ($1, $2, $3, $4)`,
    [userId, ip, userAgent, success]
  );
}

// new: get all users with role name
export async function findAllUsers() {
  const result = await pool.query(
    `SELECT u.id, u.full_name, u.email, u.is_active, u.created_at,
            r.name as role
     FROM users u
     LEFT JOIN roles r ON u.role_id = r.id
     ORDER BY u.id ASC`
  );
  return result.rows;
}

export async function findUserById(id) {
  const result = await pool.query(
    `SELECT u.*, r.name as role_name
     FROM users u
     LEFT JOIN roles r ON u.role_id = r.id
     WHERE u.id = $1`,
    [id]
  );
  return result.rows[0] || null;
}

export async function updateUserRole(userId, roleId) {
  const result = await pool.query(
    `UPDATE users 
     SET role_id = $1, updated_at = NOW()
     WHERE id = $2
     RETURNING id, full_name, email, role_id, is_active, created_at, updated_at`,
    [roleId, userId]
  );
  return result.rows[0] || null;
}

export async function updateUserStatus(userId, isActive) {
  const result = await pool.query(
    `UPDATE users 
     SET is_active = $1, updated_at = NOW()
     WHERE id = $2
     RETURNING id, full_name, email, role_id, is_active, created_at, updated_at`,
    [isActive, userId]
  );
  return result.rows[0] || null;
}

export async function updateUserProfile(userId, { fullName, email }) {
  const updates = [];
  const values = [];
  let paramCount = 1;

  if (fullName !== undefined) {
    updates.push(`full_name = $${paramCount++}`);
    values.push(fullName);
  }
  if (email !== undefined) {
    updates.push(`email = $${paramCount++}`);
    values.push(email);
  }

  updates.push(`updated_at = NOW()`);
  values.push(userId);

  const result = await pool.query(
    `UPDATE users 
     SET ${updates.join(', ')}
     WHERE id = $${paramCount}
     RETURNING id, full_name, email, role_id, is_active, created_at, updated_at`,
    values
  );
  return result.rows[0] || null;
}

export async function findRoleById(id) {
  const result = await pool.query(
    "SELECT * FROM roles WHERE id = $1",
    [id]
  );
  return result.rows[0] || null;
}

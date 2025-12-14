import { pool } from "../../db/index.js";

export async function findUserByEmail(email) {
  const result = await pool.query(
    `SELECT u.*, r.name as role_name, c.name as company_name, c.is_active as company_is_active
     FROM users u
     LEFT JOIN roles r ON u.role_id = r.id
     LEFT JOIN companies c ON u.company_id = c.id
     WHERE u.email = $1`,
    [email]
  );
  return result.rows[0] || null;
}

export async function createUser({ fullName, email, passwordHash, roleId = null, companyId = null }) {
  const result = await pool.query(
    `INSERT INTO users (full_name, email, password_hash, role_id, company_id)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, full_name, email, role_id, company_id, created_at`,
    [fullName, email, passwordHash, roleId, companyId]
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

// new: get all users with role name, scoped by company
export async function findAllUsers(companyId) {
  let query = `
    SELECT u.id, u.full_name, u.email, u.is_active, u.created_at, u.company_id,
           r.name as role,
           c.name as company_name,
           (SELECT created_at FROM login_logs WHERE user_id = u.id AND success = true ORDER BY created_at DESC LIMIT 1) as last_login
    FROM users u
    LEFT JOIN roles r ON u.role_id = r.id
    LEFT JOIN companies c ON u.company_id = c.id
  `;

  const params = [];

  if (companyId) {
    query += ` WHERE u.company_id = $1`;
    params.push(companyId);
  }

  query += ` ORDER BY u.id ASC`;

  const result = await pool.query(query, params);
  return result.rows;
}

export async function findUserById(id) {
  const result = await pool.query(
    `SELECT u.*, r.name as role_name,
            (SELECT created_at FROM login_logs WHERE user_id = u.id AND success = true ORDER BY created_at DESC LIMIT 1) as last_login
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

export async function updateUserCompany(userId, companyId, roleId) {
  const result = await pool.query(
    `UPDATE users 
     SET company_id = $1, role_id = $2, updated_at = NOW()
     WHERE id = $3
     RETURNING id, full_name, email, role_id, company_id, updated_at`,
    [companyId, roleId, userId]
  );
  return result.rows[0] || null;
}

export async function createInvitation({ email, companyId, roleId, token }) {
  const result = await pool.query(
    `INSERT INTO invitations (email, company_id, role_id, token)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [email, companyId, roleId, token]
  );
  return result.rows[0];
}

export async function findInvitationByToken(token) {
  const result = await pool.query(
    `SELECT i.*, c.name as company_name, r.name as role_name
     FROM invitations i
     LEFT JOIN companies c ON i.company_id = c.id
     LEFT JOIN roles r ON i.role_id = r.id
     WHERE i.token = $1`,
    [token]
  );
  return result.rows[0];
}

export async function updateInvitationStatus(id, status) {
  const result = await pool.query(
    `UPDATE invitations
     SET status = $1, updated_at = NOW()
     WHERE id = $2
     RETURNING *`,
    [status, id]
  );
  return result.rows[0];
}
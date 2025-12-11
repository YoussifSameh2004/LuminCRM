import { pool } from "../../db/index.js";

export async function createCompany({ name }) {
    const result = await pool.query(
        `INSERT INTO companies (name) VALUES ($1) RETURNING *`,
        [name]
    );
    return result.rows[0];
}

export async function findAllCompanies() {
    const result = await pool.query(
        `SELECT * FROM companies ORDER BY created_at DESC`
    );
    return result.rows;
}

export async function findCompanyById(id) {
    const result = await pool.query(
        `SELECT * FROM companies WHERE id = $1`,
        [id]
    );
    return result.rows[0] || null;
}

export async function findCompanyByName(name) {
    const result = await pool.query(
        `SELECT * FROM companies WHERE name = $1`,
        [name]
    );
    return result.rows[0] || null;
}

export async function updateCompany(id, { name, isActive }) {
    const updates = [];
    const values = [];
    let paramCount = 1;

    if (name !== undefined) {
        updates.push(`name = $${paramCount++}`);
        values.push(name);
    }
    if (isActive !== undefined) {
        updates.push(`is_active = $${paramCount++}`);
        values.push(isActive);
    }

    updates.push(`updated_at = NOW()`);
    values.push(id);

    const result = await pool.query(
        `UPDATE companies 
         SET ${updates.join(', ')}
         WHERE id = $${paramCount}
         RETURNING *`,
        values
    );
    return result.rows[0];
}

export async function deleteCompany(id) {
    await pool.query(
        `DELETE FROM companies WHERE id = $1`,
        [id]
    );
    return true;
}

export async function unlinkUsersFromCompany(companyId) {
    await pool.query(
        `UPDATE users SET company_id = NULL, role_id = NULL WHERE company_id = $1`,
        [companyId]
    );
}

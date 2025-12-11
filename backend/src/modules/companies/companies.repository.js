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

import { pool } from "../db/index.js";
import { hashPassword } from "../common/utils/crypto.js";

/**
 * Script to create a Super Admin user
 * Run with: node src/scripts/createSuperAdmin.js
 */

async function createSuperAdmin() {
    try {
        const email = "superadmin@zedny.com";
        const password = "SuperAdmin@123";
        const fullName = "Super Admin User";

        console.log("🚀 Creating Super Admin...");

        // Check if user already exists
        const existing = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );

        if (existing.rows.length > 0) {
            console.log(`❌ User with email ${email} already exists`);

            // Update to SUPER_ADMIN role (ID 5)
            await pool.query(
                "UPDATE users SET role_id = 5, company_id = 1 WHERE email = $1",
                [email]
            );
            console.log(`✅ Updated ${email} to SUPER_ADMIN role`);
            process.exit(0);
        }

        // Create new super admin
        const passwordHash = await hashPassword(password);

        // Ensure default company exists
        await pool.query(`
            INSERT INTO companies (id, name) VALUES (1, 'Zedny Corp') ON CONFLICT (id) DO NOTHING
        `);

        const result = await pool.query(
            `INSERT INTO users (full_name, email, password_hash, role_id, company_id)
       VALUES ($1, $2, $3, 5, 1)
       RETURNING id, full_name, email`,
            [fullName, email, passwordHash]
        );

        console.log("✅ Super Admin user created successfully!");
        console.log("   Email:", email);
        console.log("   Password:", password);
        console.log("   User ID:", result.rows[0].id);
        console.log("\n⚠️  Please change the password after first login!");

        process.exit(0);
    } catch (error) {
        console.error("❌ Error creating super admin:", error);
        process.exit(1);
    }
}

createSuperAdmin();

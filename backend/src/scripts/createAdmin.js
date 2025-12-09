import { pool } from "../db/index.js";
import { hashPassword } from "../common/utils/crypto.js";

/**
 * Script to create an admin user
 * Run with: node src/scripts/createAdmin.js
 */

async function createAdmin() {
    try {
        const email = process.env.ADMIN_EMAIL || "admin@zedny.com";
        const password = process.env.ADMIN_PASSWORD || "Admin@123";
        const fullName = process.env.ADMIN_NAME || "Admin User";

        // Check if admin already exists
        const existing = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );

        if (existing.rows.length > 0) {
            console.log(`❌ User with email ${email} already exists`);

            // Update to admin role
            await pool.query(
                "UPDATE users SET role_id = 1 WHERE email = $1",
                [email]
            );
            console.log(`✅ Updated ${email} to ADMIN role`);
            process.exit(0);
        }

        // Create new admin user
        const passwordHash = await hashPassword(password);

        const result = await pool.query(
            `INSERT INTO users (full_name, email, password_hash, role_id)
       VALUES ($1, $2, $3, 1)
       RETURNING id, full_name, email`,
            [fullName, email, passwordHash]
        );

        console.log("✅ Admin user created successfully!");
        console.log("   Email:", email);
        console.log("   Password:", password);
        console.log("   User ID:", result.rows[0].id);
        console.log("\n⚠️  Please change the password after first login!");

        process.exit(0);
    } catch (error) {
        console.error("❌ Error creating admin user:", error);
        process.exit(1);
    }
}

createAdmin();

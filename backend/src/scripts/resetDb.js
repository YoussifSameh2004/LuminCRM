import { pool } from "../db/index.js";
import { initDb } from "../db/init.js";

/**
 * Script to clear the entire database and re-initialize it.
 * WARNING: This deletes ALL data.
 * Run with: npm run db:reset
 */

async function resetDb() {
    try {
        console.log("⚠️  Starting Database Reset...");

        // Drop all tables
        // We use CASCADE to handle foreign key dependencies automatically
        console.log("🗑️  Dropping all tables...");
        await pool.query(`
            DROP TABLE IF EXISTS "login_logs" CASCADE;
            DROP TABLE IF EXISTS "password_reset_tokens" CASCADE;
            DROP TABLE IF EXISTS "invitations" CASCADE;
            DROP TABLE IF EXISTS "users" CASCADE;
            DROP TABLE IF EXISTS "roles" CASCADE;
            DROP TABLE IF EXISTS "companies" CASCADE;
        `);

        console.log("✅ Tables dropped.");

        // Re-initialize (Create tables + Seed default data)
        console.log("🛠️  Re-initializing database...");
        await initDb();

        console.log("✅ Database reset complete!");
        console.log("ℹ️  Default roles and 'Default Company' have been created.");
        console.log("ℹ️  You may want to run 'npm run create-super-admin' next.");

        process.exit(0);
    } catch (err) {
        console.error("❌ Database reset failed:", err);
        process.exit(1);
    }
}

resetDb();

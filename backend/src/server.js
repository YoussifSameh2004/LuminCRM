import http from "http";
import app from "./app.js";
import { env } from "./config/env.js";
import { pool } from "./db/index.js";
import { initDb } from "./db/init.js";

const server = http.createServer(app);

async function start() {
  try {
    // test DB connection
    await pool.query("SELECT 1");
    console.log("✅ PostgreSQL connected");

    // ensure tables exist
    await initDb();

    server.listen(env.port, () => {
      console.log(`🚀 Server running on http://localhost:${env.port}`);
    });
  } catch (err) {
    console.error("❌ Failed to start server", err);
    process.exit(1);
  }
}

start();

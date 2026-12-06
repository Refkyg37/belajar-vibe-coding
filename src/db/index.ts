import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

/**
 * Pool koneksi MySQL yang membaca konfigurasi dari environment variables.
 */
export const pool = mysql.createPool({
  host: process.env.DB_HOST ?? "localhost",
  port: Number(process.env.DB_PORT ?? 3306),
  user: process.env.DB_USER ?? "root",
  password: process.env.DB_PASSWORD ?? "",
  database: process.env.DB_NAME ?? "app_db",
});

/**
 * Instance Drizzle ORM yang terhubung ke pool MySQL.
 */
export const db = drizzle(pool, { schema, mode: "default" });

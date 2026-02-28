import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { config } from "dotenv";

//load env vars
config({ path: ".env" });

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not defined");
}

//neon client
const sql = neon(process.env.DATABASE_URL);

//drizzle
export const db = drizzle(sql);

import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

// Next.js loads .env.local itself; this only matters when this module
// is imported outside Next (e.g. lib/db/seed.ts run via tsx). Safe to
// call unconditionally since dotenv never overwrites an existing var.
config({ path: ".env.local" });

const sql = neon(process.env.DATABASE_URL!);

export const db = drizzle(sql, { schema });

import { drizzle } from "drizzle-orm/node-postgres"
import { Pool } from "pg"
import * as schema from "./schema"

const connectionString = process.env.DATABASE_URL ?? process.env.POSTGRES_URL

const globalForDb = globalThis as unknown as { ktPool?: Pool }

export const pool =
  globalForDb.ktPool ??
  new Pool({
    connectionString,
    max: 5,
    ssl: connectionString && !connectionString.includes("localhost") ? { rejectUnauthorized: false } : undefined,
  })

if (process.env.NODE_ENV !== "production") globalForDb.ktPool = pool

export const db = drizzle(pool, { schema })

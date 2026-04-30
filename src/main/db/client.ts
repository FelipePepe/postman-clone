import { drizzle } from 'drizzle-orm/better-sqlite3'
import Database from 'better-sqlite3'
import { app } from 'electron'
import { join } from 'path'
import { readFileSync } from 'fs'
import * as schema from './schema'

let db: ReturnType<typeof drizzle> | null = null
let sqlite: Database.Database | null = null

export function initDatabase() {
  if (db) return db

  const dbPath = join(app.getPath('userData'), 'postman-clone.db')
  sqlite = new Database(dbPath)

  sqlite.pragma('journal_mode = WAL')
  sqlite.pragma('foreign_keys = ON')

  // Run migrations
  try {
    const migrationSQL = readFileSync(
      join(__dirname, '../../resources/migrations/0000_lethal_mac_gargan.sql'),
      'utf-8'
    )
    const statements = migrationSQL
      .split('--> statement-breakpoint')
      .map((s) => s.trim())
      .filter(Boolean)

    for (const statement of statements) {
      try {
        sqlite.exec(statement)
      } catch (err: any) {
        // Ignore "table already exists" errors
        if (!err.message.includes('already exists')) {
          throw err
        }
      }
    }
  } catch (err) {
    console.error('Migration error:', err)
  }

  db = drizzle(sqlite, { schema })
  return db
}

export function getDb() {
  if (!db) {
    throw new Error('Database not initialized. Call initDatabase() first.')
  }
  return db
}

export function closeDatabase() {
  if (sqlite) {
    sqlite.close()
    sqlite = null
    db = null
  }
}

import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core'
import { relations } from 'drizzle-orm'

export const collections = sqliteTable('collections', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp' })
    .notNull()
    .$defaultFn(() => new Date())
})

export const requests = sqliteTable('requests', {
  id: text('id').primaryKey(),
  collectionId: text('collection_id').references(() => collections.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  method: text('method').notNull(),
  url: text('url').notNull().default(''),
  headersJson: text('headers_json').notNull().default('[]'),
  bodyType: text('body_type').notNull().default('none'),
  bodyJson: text('body_json'),
  bodyRaw: text('body_raw'),
  createdAt: integer('created_at', { mode: 'timestamp' })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp' })
    .notNull()
    .$defaultFn(() => new Date())
})

export const environments = sqliteTable('environments', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  variablesJson: text('variables_json').notNull().default('[]'),
  isActive: integer('is_active', { mode: 'boolean' }).notNull().default(false),
  createdAt: integer('created_at', { mode: 'timestamp' })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp' })
    .notNull()
    .$defaultFn(() => new Date())
})

export const history = sqliteTable('history', {
  id: text('id').primaryKey(),
  requestSnapshot: text('request_snapshot').notNull(),
  responseSnapshot: text('response_snapshot').notNull(),
  executedAt: integer('executed_at', { mode: 'timestamp' })
    .notNull()
    .$defaultFn(() => new Date())
})

export const collectionsRelations = relations(collections, ({ many }) => ({
  requests: many(requests)
}))

export const requestsRelations = relations(requests, ({ one }) => ({
  collection: one(collections, {
    fields: [requests.collectionId],
    references: [collections.id]
  })
}))

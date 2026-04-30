import { getDb } from '../db/client'
import { collections, requests } from '../db/schema'
import { eq } from 'drizzle-orm'
import type { HttpRequest, Collection } from '@/shared/types'
import { randomUUID } from 'crypto'

export class RequestRepository {
  async findAll(): Promise<HttpRequest[]> {
    const db = getDb()
    const rows = await db.select().from(requests)
    return rows.map(this.mapToHttpRequest)
  }

  async findById(id: string): Promise<HttpRequest | undefined> {
    const db = getDb()
    const [row] = await db.select().from(requests).where(eq(requests.id, id))
    return row ? this.mapToHttpRequest(row) : undefined
  }

  async findByCollectionId(collectionId: string): Promise<HttpRequest[]> {
    const db = getDb()
    const rows = await db.select().from(requests).where(eq(requests.collectionId, collectionId))
    return rows.map(this.mapToHttpRequest)
  }

  async create(data: Omit<HttpRequest, 'id' | 'createdAt' | 'updatedAt'>): Promise<HttpRequest> {
    const db = getDb()
    const id = randomUUID()
    const now = new Date()

    const [row] = await db
      .insert(requests)
      .values({
        id,
        collectionId: data.collectionId || null,
        name: data.name,
        method: data.method,
        url: data.url,
        headersJson: JSON.stringify(data.headers),
        bodyType: data.bodyType,
        bodyJson: data.bodyJson || null,
        bodyRaw: data.bodyRaw || null,
        createdAt: now,
        updatedAt: now
      })
      .returning()

    return this.mapToHttpRequest(row)
  }

  async update(
    id: string,
    data: Partial<Omit<HttpRequest, 'id' | 'createdAt' | 'updatedAt'>>
  ): Promise<HttpRequest | undefined> {
    const db = getDb()
    const [row] = await db
      .update(requests)
      .set({
        collectionId: data.collectionId,
        name: data.name,
        method: data.method,
        url: data.url,
        headersJson: data.headers ? JSON.stringify(data.headers) : undefined,
        bodyType: data.bodyType,
        bodyJson: data.bodyJson,
        bodyRaw: data.bodyRaw,
        updatedAt: new Date()
      })
      .where(eq(requests.id, id))
      .returning()

    return row ? this.mapToHttpRequest(row) : undefined
  }

  async delete(id: string): Promise<void> {
    const db = getDb()
    await db.delete(requests).where(eq(requests.id, id))
  }

  private mapToHttpRequest(row: typeof requests.$inferSelect): HttpRequest {
    return {
      id: row.id,
      collectionId: row.collectionId || undefined,
      name: row.name,
      method: row.method as HttpRequest['method'],
      url: row.url,
      headers: JSON.parse(row.headersJson),
      bodyType: row.bodyType as HttpRequest['bodyType'],
      bodyJson: row.bodyJson || undefined,
      bodyRaw: row.bodyRaw || undefined,
      createdAt: new Date(row.createdAt),
      updatedAt: new Date(row.updatedAt)
    }
  }
}

export class CollectionRepository {
  async findAll(): Promise<Collection[]> {
    const db = getDb()
    const rows = await db.select().from(collections)
    return rows.map(this.mapToCollection)
  }

  async findById(id: string): Promise<Collection | undefined> {
    const db = getDb()
    const [row] = await db.select().from(collections).where(eq(collections.id, id))
    return row ? this.mapToCollection(row) : undefined
  }

  async create(data: Omit<Collection, 'id' | 'createdAt' | 'updatedAt'>): Promise<Collection> {
    const db = getDb()
    const id = randomUUID()
    const now = new Date()

    const [row] = await db
      .insert(collections)
      .values({
        id,
        name: data.name,
        createdAt: now,
        updatedAt: now
      })
      .returning()

    return this.mapToCollection(row)
  }

  async update(
    id: string,
    data: Partial<Omit<Collection, 'id' | 'createdAt' | 'updatedAt'>>
  ): Promise<Collection | undefined> {
    const db = getDb()
    const [row] = await db
      .update(collections)
      .set({
        name: data.name,
        updatedAt: new Date()
      })
      .where(eq(collections.id, id))
      .returning()

    return row ? this.mapToCollection(row) : undefined
  }

  async delete(id: string): Promise<void> {
    const db = getDb()
    await db.delete(collections).where(eq(collections.id, id))
  }

  private mapToCollection(row: typeof collections.$inferSelect): Collection {
    return {
      id: row.id,
      name: row.name,
      createdAt: new Date(row.createdAt),
      updatedAt: new Date(row.updatedAt)
    }
  }
}

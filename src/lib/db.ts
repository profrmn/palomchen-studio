import { openDB, type DBSchema, type IDBPDatabase } from 'idb'

export type DrawingRecord = {
  dateKey: string
  promptText: string
  promptHint?: string
  note: string
  imageBlob: Blob
  createdAt: number
  updatedAt: number
}

interface PalomchenDB extends DBSchema {
  drawings: {
    key: string
    value: DrawingRecord
    indexes: { 'by-updated': number }
  }
}

const DB_NAME = 'palomchen-studio'
const DB_VERSION = 1

let dbPromise: Promise<IDBPDatabase<PalomchenDB>> | null = null

function getDb() {
  if (!dbPromise) {
    dbPromise = openDB<PalomchenDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        const store = db.createObjectStore('drawings', { keyPath: 'dateKey' })
        store.createIndex('by-updated', 'updatedAt')
      },
    })
  }
  return dbPromise
}

export async function saveDrawing(
  record: Omit<DrawingRecord, 'createdAt' | 'updatedAt'> & {
    createdAt?: number
  },
): Promise<DrawingRecord> {
  const db = await getDb()
  const existing = await db.get('drawings', record.dateKey)
  const now = Date.now()
  const full: DrawingRecord = {
    ...record,
    createdAt: existing?.createdAt ?? record.createdAt ?? now,
    updatedAt: now,
  }
  await db.put('drawings', full)
  return full
}

export async function getDrawing(dateKey: string): Promise<DrawingRecord | undefined> {
  const db = await getDb()
  return db.get('drawings', dateKey)
}

export async function getAllDrawings(): Promise<DrawingRecord[]> {
  const db = await getDb()
  const all = await db.getAllFromIndex('drawings', 'by-updated')
  return all.reverse()
}

export async function deleteDrawing(dateKey: string): Promise<void> {
  const db = await getDb()
  await db.delete('drawings', dateKey)
}

export async function getDrawingDateKeys(): Promise<string[]> {
  const db = await getDb()
  return db.getAllKeys('drawings')
}

import type { DayRecord, CollectedQuote } from '../types'

const RECORDS_KEY = 'riji_day_records'
const COLLECTION_KEY = 'riji_collected_quotes'
const SETTINGS_KEY = 'riji_settings'

export const storage = {
  getRecords(): DayRecord[] {
    try {
      const raw = localStorage.getItem(RECORDS_KEY)
      if (!raw) return []
      const parsed = JSON.parse(raw) as Partial<DayRecord>[]
      return parsed.map((r, index) => {
        const fallbackDate = r.date ?? new Date().toISOString().slice(0, 10)
        const createdAt =
          r.createdAt ??
          (r as any).createdAt ??
          new Date(fallbackDate + 'T00:00:00').toISOString()
        const id =
          r.id ??
          (r as any).id ??
          `${fallbackDate}-${index}-${(r.duration ?? 0).toString()}`

        return {
          id,
          date: fallbackDate,
          duration: r.duration ?? 0,
          content: r.content ?? '',
          completion: (r.completion ?? 100) as DayRecord['completion'],
          mood: (r.mood ?? 3) as DayRecord['mood'],
          note: r.note ?? '',
          createdAt,
        }
      })
    } catch {
      return []
    }
  },

  saveRecords(records: DayRecord[]) {
    localStorage.setItem(RECORDS_KEY, JSON.stringify(records))
  },

  saveRecord(record: DayRecord) {
    const records = storage.getRecords()
    records.push(record)
    records.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    storage.saveRecords(records)
  },

  getCollection(): CollectedQuote[] {
    try {
      const raw = localStorage.getItem(COLLECTION_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  },

  addToCollection(quote: CollectedQuote) {
    const list = storage.getCollection()
    if (!list.some((q) => q.id === quote.id)) {
      list.unshift(quote)
      localStorage.setItem(COLLECTION_KEY, JSON.stringify(list))
    }
  },

  removeFromCollection(id: string) {
    const list = storage.getCollection().filter((q) => q.id !== id)
    localStorage.setItem(COLLECTION_KEY, JSON.stringify(list))
  },

  getSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY)
      return raw ? JSON.parse(raw) : {}
    } catch {
      return {}
    }
  },

  saveSettings(settings: Record<string, unknown>) {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
  },
}

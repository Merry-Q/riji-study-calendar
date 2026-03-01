import { create } from 'zustand'
import type { DayRecord } from '../types'
import { storage } from '../services/storage'

interface AppState {
  records: DayRecord[]
  loadRecords: () => void
  saveRecord: (record: DayRecord) => void
  getRecord: (date: string) => DayRecord | undefined
}

export const useStore = create<AppState>((set, get) => ({
  records: [],
  loadRecords: () => set({ records: storage.getRecords() }),
  saveRecord: (record) => {
    storage.saveRecord(record)
    set({ records: storage.getRecords() })
  },
  getRecord: (date) =>
    get()
      .records.filter((r) => r.date === date)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )[0],
}))

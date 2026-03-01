export interface DayRecord {
  id: string
  date: string // YYYY-MM-DD
  duration: number // 分钟
  content: string
  completion: 0 | 25 | 50 | 75 | 100 | 150 // 0-100%, 150=超额
  mood: 1 | 2 | 3 | 4 | 5 // 😫😕😐🙂🤩
  note: string
  createdAt: string // ISO 时间，用于排序学习动态
}

export interface Quote {
  id: string
  text: string
  author: string
  source?: string
  category: '成长' | '坚持' | '思考' | '孤独' | '勇气' | '智慧' | '时间'
  interpretation?: string
}

export interface CollectedQuote extends Quote {
  collectedAt: string
  personalNote?: string
}

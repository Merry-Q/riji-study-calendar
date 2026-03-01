import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { useStore } from '../../stores/useStore'
import type { DayRecord } from '../../types'
import './Record.css'

const DURATIONS = [15, 30, 45, 60, 90, 120, 180, 240, 360, 480]
const COMPLETIONS = [0, 25, 50, 75, 100, 150] as const
const MOODS = [
  { v: 1 as const, e: '😫' },
  { v: 2 as const, e: '😕' },
  { v: 3 as const, e: '😐' },
  { v: 4 as const, e: '🙂' },
  { v: 5 as const, e: '🤩' },
]

export default function Record() {
  const [searchParams] = useSearchParams()
  const dateParam = searchParams.get('date')
  const targetDate = dateParam || format(new Date(), 'yyyy-MM-dd')

  const { getRecord, saveRecord } = useStore()
  const existing = getRecord(targetDate)

  const [duration, setDuration] = useState(existing?.duration ?? 60)
  const [content, setContent] = useState(existing?.content ?? '')
  const [completion, setCompletion] = useState<typeof COMPLETIONS[number]>(existing?.completion ?? 100)
  const [mood, setMood] = useState<1 | 2 | 3 | 4 | 5>(existing?.mood ?? 4)
  const [note, setNote] = useState(existing?.note ?? '')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (existing) {
      setDuration(existing.duration)
      setContent(existing.content)
      setCompletion(existing.completion)
      setMood(existing.mood)
      setNote(existing.note)
    }
  }, [existing, targetDate])

  const handleSubmit = () => {
    const nowIso = new Date().toISOString()
    const record: DayRecord = {
      id: `${targetDate}-${nowIso}`,
      date: targetDate,
      duration,
      content,
      completion,
      mood,
      note,
      createdAt: nowIso,
    }
    saveRecord(record)
    setSubmitted(true)
  }

  return (
    <div className="record-page">
      <h2 className="page-title">每日记录</h2>
      <p className="record-date">{format(new Date(targetDate), 'yyyy年M月d日 EEEE', { locale: zhCN })}</p>

      <section className="form-section">
        <label>学习时长（分钟）</label>
        <div className="duration-chips">
          {DURATIONS.map((d) => (
            <button
              key={d}
              type="button"
              className={`chip ${duration === d ? 'active' : ''}`}
              onClick={() => setDuration(d)}
            >
              {d < 60 ? `${d}分` : `${d / 60}小时`}
            </button>
          ))}
        </div>
      </section>

      <section className="form-section">
        <label>学习内容</label>
        <input
          type="text"
          placeholder="如：英语、编程、阅读..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="form-input"
        />
      </section>

      <section className="form-section">
        <label>完成度</label>
        <div className="completion-row">
          {COMPLETIONS.map((c) => (
            <button
              key={c}
              type="button"
              className={`chip ${completion === c ? 'active' : ''}`}
              onClick={() => setCompletion(c)}
            >
              {c === 150 ? '超额' : `${c}%`}
            </button>
          ))}
        </div>
      </section>

      <section className="form-section">
        <label>心情</label>
        <div className="mood-row">
          {MOODS.map(({ v, e }) => (
            <button
              key={v}
              type="button"
              className={`mood-btn ${mood === v ? 'active' : ''}`}
              onClick={() => setMood(v)}
            >
              {e}
            </button>
          ))}
        </div>
      </section>

      <section className="form-section">
        <label>学习笔记</label>
        <textarea
          placeholder="记录今日收获与反思..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="form-textarea"
          rows={3}
        />
      </section>

      <button
        type="button"
        className="submit-btn"
        onClick={handleSubmit}
      >
        {submitted ? '✓ 已保存' : '保存记录'}
      </button>
    </div>
  )
}

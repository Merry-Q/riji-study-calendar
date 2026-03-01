import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { format } from 'date-fns'
import HeatMapCalendar from '../../components/calendar/HeatMapCalendar'
import QuoteCard from '../../components/quotes/QuoteCard'
import { useStore } from '../../stores/useStore'
import { getQuoteOfDay } from '../../services/quotes'
import { storage } from '../../services/storage'
import './Home.css'

export default function Home() {
  const navigate = useNavigate()
  const { records, loadRecords } = useStore()
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [dateMap, setDateMap] = useState<Record<string, number>>({})

  useEffect(() => {
    loadRecords()
  }, [loadRecords])

  useEffect(() => {
    const map: Record<string, number> = {}
    records.forEach((r) => {
      map[r.date] = (map[r.date] ?? 0) + r.duration
    })
    setDateMap(map)
  }, [records])

  const handleDayClick = (date: string) => {
    setSelectedDate(date)
  }

  const todayStr = format(new Date(), 'yyyy-MM-dd')
  const activeDate = selectedDate ?? todayStr
  const dayQuote = getQuoteOfDay(activeDate)
  const dayRecords = records
    .filter((r) => r.date === activeDate)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )

  return (
    <div className="home">
      <header className="home-header">
        <h1>日积</h1>
        <p className="slogan">记录每一步成长，收藏每一句智慧</p>
      </header>

      <HeatMapCalendar
        dateMap={dateMap}
        currentMonth={currentMonth}
        onMonthChange={setCurrentMonth}
        onDayClick={handleDayClick}
      />

      <section className="today-section">
        <h3>
          {activeDate === todayStr
            ? '今日哲思'
            : format(new Date(activeDate), 'M月d日')}
        </h3>
        <QuoteCard
          quote={dayQuote}
          compact
          onCollect={() =>
            storage.addToCollection({
              ...dayQuote,
              collectedAt: new Date().toISOString(),
            })
          }
        />
      </section>

      <section className="feed-section">
        <h3>学习动态</h3>
        {dayRecords.length === 0 ? (
          <p className="empty-hint">暂无学习动态</p>
        ) : (
          <ul className="feed-list">
            {dayRecords.map((r) => (
              <li key={r.id} className="feed-item">
                <div className="feed-main">
                  <span className="feed-time">
                    {format(new Date(r.createdAt), 'HH:mm')}
                  </span>
                  <span className="feed-content">
                    {r.content || '未填写内容'}
                  </span>
                </div>
                <div className="feed-meta">
                  <span>
                    {r.duration} 分钟 ·{' '}
                    {r.completion === 150
                      ? '超额完成'
                      : `${r.completion}% 完成`}
                  </span>
                </div>
                {r.note && (
                  <div className="feed-note">{r.note}</div>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <button
        type="button"
        className="record-fab"
        onClick={() => navigate(selectedDate ? `/record?date=${selectedDate}` : '/record')}
        aria-label="去记录"
      >
        ✏️ 去记录
      </button>
    </div>
  )
}

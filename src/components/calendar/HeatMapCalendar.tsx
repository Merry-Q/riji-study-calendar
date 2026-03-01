import { format, startOfMonth, endOfMonth, eachDayOfInterval, addMonths, subMonths } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import './HeatMapCalendar.css'

const HEAT_COLORS = ['var(--heat-0)', 'var(--heat-1)', 'var(--heat-2)', 'var(--heat-3)', 'var(--heat-4)', 'var(--heat-5)']

function getHeatLevel(duration: number): number {
  if (!duration || duration <= 0) return 0
  if (duration < 30) return 1
  if (duration < 60) return 2
  if (duration < 120) return 3
  if (duration < 240) return 4
  return 5
}

interface HeatMapCalendarProps {
  dateMap: Record<string, number>
  currentMonth: Date
  onMonthChange: (d: Date) => void
  onDayClick: (date: string) => void
}

export default function HeatMapCalendar({ dateMap, currentMonth, onMonthChange, onDayClick }: HeatMapCalendarProps) {
  const start = startOfMonth(currentMonth)
  const end = endOfMonth(currentMonth)
  const days = eachDayOfInterval({ start, end })
  const firstDow = start.getDay()
  const padStart = firstDow === 0 ? 6 : firstDow - 1

  const todayStr = format(new Date(), 'yyyy-MM-dd')

  return (
    <div className="heatmap-calendar">
      <div className="calendar-header">
        <button type="button" className="nav-btn" onClick={() => onMonthChange(subMonths(currentMonth, 1))}>‹</button>
        <h2 className="month-title">{format(currentMonth, 'yyyy年M月', { locale: zhCN })}</h2>
        <button type="button" className="nav-btn" onClick={() => onMonthChange(addMonths(currentMonth, 1))}>›</button>
      </div>

      <div className="weekday-labels">
        {['一', '二', '三', '四', '五', '六', '日'].map((d) => (
          <span key={d} className="weekday">{d}</span>
        ))}
      </div>

      <div className="days-grid">
        {Array.from({ length: padStart }).map((_, i) => (
          <div key={`pad-${i}`} className="day-cell pad" />
        ))}
        {days.map((d) => {
          const dateStr = format(d, 'yyyy-MM-dd')
          const duration = dateMap[dateStr] ?? 0
          const level = getHeatLevel(duration)
          const isToday = dateStr === todayStr
          const hasRecord = duration > 0

          return (
            <button
              key={dateStr}
              type="button"
              className={`day-cell ${isToday ? 'today' : ''} ${hasRecord ? 'has-record' : ''}`}
              style={{ backgroundColor: HEAT_COLORS[level] }}
              onClick={() => onDayClick(dateStr)}
              title={hasRecord ? `${dateStr} ${duration}分钟` : '点击记录'}
            >
              <span className="day-num">{format(d, 'd')}</span>
            </button>
          )
        })}
      </div>

      <div className="heat-legend">
        <span>少</span>
        {HEAT_COLORS.map((c, i) => (
          <span key={i} className="legend-dot" style={{ backgroundColor: c }} />
        ))}
        <span>多</span>
      </div>
    </div>
  )
}

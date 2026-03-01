import { useEffect, useMemo, useState } from 'react'
import { useStore } from '../../stores/useStore'
import { format, subDays } from 'date-fns'
import './Stats.css'

export default function Stats() {
  const { records, loadRecords } = useStore()
  const [selectedField, setSelectedField] = useState<string | null>(null)

  useEffect(() => {
    loadRecords()
  }, [loadRecords])

  const stats = useMemo(() => {
    const total = records.reduce((s, r) => s + r.duration, 0)
    const last30 = records.filter((r) => {
      const d = new Date(r.date)
      return d >= subDays(new Date(), 30)
    })
    const last30Total = last30.reduce((s, r) => s + r.duration, 0)
    const streak = (() => {
      const sorted = [...new Set(records.map((r) => r.date))].sort().reverse()
      let cnt = 0
      const today = format(new Date(), 'yyyy-MM-dd')
      for (const d of sorted) {
        if (d !== format(subDays(new Date(today), cnt), 'yyyy-MM-dd')) break
        cnt++
      }
      return cnt
    })()
    const byContent: Record<string, number> = {}
    records.forEach((r) => {
      const key = r.content || '未分类'
      byContent[key] = (byContent[key] ?? 0) + r.duration
    })

    return { total, last30Total, streak, byContent }
  }, [records])

  const contentEntries = Object.entries(stats.byContent).sort((a, b) => b[1] - a[1])
  const totalContentMinutes = contentEntries.reduce((sum, [, mins]) => sum + mins, 0)
  const COLORS = ['#8BC34A', '#C5E1A5', '#558B2F', '#AED581', '#7CB342', '#9CCC65']

  let startAngle = 0
  const segments = contentEntries.map(([name, mins], index) => {
    const angle = totalContentMinutes ? (mins / totalContentMinutes) * 360 : 0
    const segment = {
      name,
      mins,
      color: COLORS[index % COLORS.length],
      start: startAngle,
      end: startAngle + angle,
      percent: totalContentMinutes ? Math.round((mins / totalContentMinutes) * 100) : 0,
    }
    startAngle += angle
    return segment
  })

  const gradient =
    segments.length > 0
      ? `conic-gradient(${segments
          .map((s) => `${s.color} ${s.start}deg ${s.end}deg`)
          .join(', ')})`
      : 'conic-gradient(#E0E0E0 0deg 360deg)'

  const fieldRecords = selectedField
    ? records
        .filter((r) => (r.content || '未分类') === selectedField)
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        )
    : []

  return (
    <div className="stats-page">
      <h2 className="page-title">学习统计</h2>

      <div className="stat-cards">
        <div className="stat-card">
          <span className="stat-value">{Math.round(stats.total / 60)}</span>
          <span className="stat-label">总学习时长（小时）</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{Math.round(stats.last30Total / 60)}</span>
          <span className="stat-label">近30天（小时）</span>
        </div>
        <div className="stat-card highlight">
          <span className="stat-value">{stats.streak}</span>
          <span className="stat-label">连续打卡（天）</span>
        </div>
      </div>

      <section className="content-breakdown">
        <h3>学习领域分布</h3>
        {segments.length === 0 ? (
          <p className="empty-hint">暂无记录，快去打卡吧</p>
        ) : (
          <div className="content-chart">
            <div className="pie-wrapper">
              <div className="pie-chart" style={{ backgroundImage: gradient }} />
              <div className="pie-center">
                <span className="pie-total">{Math.round(totalContentMinutes / 60) || 0}</span>
                <span className="pie-label">小时</span>
              </div>
            </div>
            <ul className="breakdown-list">
              {segments.map((s) => (
                <li
                  key={s.name}
                  role="button"
                  tabIndex={0}
                  className={`breakdown-item ${selectedField === s.name ? 'selected' : ''}`}
                  onClick={() => setSelectedField(selectedField === s.name ? null : s.name)}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedField(selectedField === s.name ? null : s.name)}
                >
                  <div className="legend-left">
                    <span className="legend-color" style={{ backgroundColor: s.color }} />
                    <span className="name">{s.name}</span>
                  </div>
                  <span className="mins">
                    {s.mins} 分钟（{s.percent}%）
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {segments.length > 0 && (
        <section className="field-feed-section">
          <h3>
            {selectedField ? `${selectedField} · 学习动态` : '按学习领域查看'}
          </h3>
          {!selectedField ? (
            <p className="empty-hint">点击上方领域名称查看该领域的学习动态</p>
          ) : fieldRecords.length === 0 ? (
            <p className="empty-hint">该领域暂无记录</p>
          ) : (
            <ul className="feed-list">
              {fieldRecords.map((r) => (
                <li key={r.id} className="feed-item">
                  <div className="feed-main">
                    <span className="feed-time">
                      {format(new Date(r.date), 'M/d')} {format(new Date(r.createdAt), 'HH:mm')}
                    </span>
                    <span className="feed-content">{r.content || '未填写内容'}</span>
                  </div>
                  <div className="feed-meta">
                    <span>
                      {r.duration} 分钟 ·
                      {r.completion === 150 ? '超额完成' : `${r.completion}% 完成`}
                    </span>
                  </div>
                  {r.note && <div className="feed-note">{r.note}</div>}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  )
}

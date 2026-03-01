import { useState, useEffect } from 'react'
import { storage } from '../../services/storage'
import { initReminders, requestPermission } from '../../services/notification'
import './Settings.css'

function csvEscape(value: unknown): string {
  const str = value == null ? '' : String(value)
  if (str.includes('"') || str.includes(',') || str.includes('\n') || str.includes('\r')) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

export default function Settings() {
  const [morningTime, setMorningTime] = useState('08:00')
  const [eveningTime, setEveningTime] = useState('21:00')
  const [reminderOn, setReminderOn] = useState(true)

  useEffect(() => {
    const s = storage.getSettings()
    setMorningTime(s.morningTime ?? '08:00')
    setEveningTime(s.eveningTime ?? '21:00')
    setReminderOn(s.reminderOn !== false)
  }, [])

  const save = () => {
    storage.saveSettings({
      morningTime,
      eveningTime,
      reminderOn,
    })
    initReminders({ morningTime, eveningTime, reminderOn })
  }

  const exportCsv = () => {
    const records = storage.getRecords()
    if (!records.length) {
      alert('暂无学习记录可导出')
      return
    }

    const header = [
      'id',
      'date',
      'createdAt',
      'duration',
      'content',
      'completion',
      'mood',
      'note',
    ]

    const lines = records.map((r) =>
      [
        csvEscape(r.id),
        csvEscape(r.date),
        csvEscape(r.createdAt),
        csvEscape(r.duration),
        csvEscape(r.content),
        csvEscape(r.completion),
        csvEscape(r.mood),
        csvEscape(r.note),
      ].join(','),
    )

    const csv = [header.join(','), ...lines].join('\r\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `riji-records-${new Date().toISOString().slice(0, 10)}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="settings-page">
      <h2 className="page-title">设置</h2>

      <section className="settings-section">
        <h3>数据</h3>
        <div className="setting-row full">
          <button type="button" className="export-btn" onClick={exportCsv}>
            导出学习记录为 CSV
          </button>
        </div>
      </section>

      <section className="settings-section">
        <h3>提醒</h3>
        <div className="setting-row">
          <span>开启提醒</span>
          <label className="switch">
            <input
              type="checkbox"
              checked={reminderOn}
              onChange={(e) => {
              const v = e.target.checked
              setReminderOn(v)
              const next = { morningTime, eveningTime, reminderOn: v }
              storage.saveSettings(next)
              initReminders(next)
            }}
            />
            <span className="slider" />
          </label>
        </div>
        {reminderOn && (
          <>
            <div className="setting-row full">
              <button type="button" className="permission-btn" onClick={() => requestPermission()}>
                请求通知权限
              </button>
            </div>
            <div className="setting-row">
              <span>晨间提醒</span>
              <input
                type="time"
                value={morningTime}
                onChange={(e) => setMorningTime(e.target.value)}
                onBlur={save}
              />
            </div>
            <div className="setting-row">
              <span>晚间复盘</span>
              <input
                type="time"
                value={eveningTime}
                onChange={(e) => setEveningTime(e.target.value)}
                onBlur={save}
              />
            </div>
          </>
        )}
      </section>

      <section className="settings-section">
        <h3>关于</h3>
        <p className="about-text">日积 v1.0</p>
        <p className="about-slogan">记录每一步成长，收藏每一句智慧</p>
      </section>
    </div>
  )
}

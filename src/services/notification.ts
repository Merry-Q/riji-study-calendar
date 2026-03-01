const DEFAULT_MORNING = '08:00'
const DEFAULT_EVENING = '21:00'

export function requestPermission(): Promise<NotificationPermission> {
  if (!('Notification' in window)) return Promise.resolve('denied')
  if (Notification.permission === 'granted') return Promise.resolve('granted')
  if (Notification.permission === 'denied') return Promise.resolve('denied')
  return Notification.requestPermission()
}

export function showNotification(title: string, body?: string) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return
  new Notification(title, { body })
}

export function scheduleReminder(type: 'morning' | 'evening', time: string) {
  const [h, m] = time.split(':').map(Number)
  const now = new Date()
  let target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0)
  if (target <= now) target.setDate(target.getDate() + 1)
  const delay = target.getTime() - now.getTime()

  const msg = type === 'morning'
    ? '新的一天，准备积累什么知识？'
    : '今天学到了什么？花1分钟记录下来吧'

  setTimeout(() => {
    showNotification('日积', msg)
  }, Math.min(delay, 2147483647))
}

export function initReminders(settings: { morningTime?: string; eveningTime?: string; reminderOn?: boolean }) {
  if (settings.reminderOn === false) return
  requestPermission().then((p) => {
    if (p !== 'granted') return
    const morning = settings.morningTime ?? DEFAULT_MORNING
    const evening = settings.eveningTime ?? DEFAULT_EVENING
    scheduleReminder('morning', morning)
    scheduleReminder('evening', evening)
  })
}

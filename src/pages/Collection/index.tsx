import { useState, useEffect } from 'react'
import { storage } from '../../services/storage'
import QuoteCard from '../../components/quotes/QuoteCard'
import { format } from 'date-fns'
import type { CollectedQuote } from '../../types'
import './Collection.css'

export default function Collection() {
  const [list, setList] = useState<CollectedQuote[]>([])

  useEffect(() => {
    setList(storage.getCollection())
  }, [])

  const handleRemove = (id: string) => {
    storage.removeFromCollection(id)
    setList(storage.getCollection())
  }

  return (
    <div className="collection-page">
      <h2 className="page-title">我的哲思录</h2>
      <p className="subtitle">收藏的智慧，随时回味</p>

      {list.length === 0 ? (
        <div className="empty-state">
          <p>还没有收藏任何哲思卡</p>
          <p className="hint">在记录页或日历页点击「收藏」即可保存</p>
        </div>
      ) : (
        <ul className="collection-list">
          {list.map((q) => (
            <li key={q.id}>
              <QuoteCard quote={q} compact />
              <div className="item-meta">
                <span className="collected-at">{format(new Date(q.collectedAt), 'yyyy-M-d')} 收藏</span>
                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => handleRemove(q.id)}
                >
                  移除
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

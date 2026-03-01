import type { Quote } from '../../types'
import './QuoteCard.css'

interface QuoteCardProps {
  quote: Quote
  onCollect?: () => void
  compact?: boolean
}

export default function QuoteCard({ quote, onCollect, compact }: QuoteCardProps) {
  return (
    <div className={`quote-card ${compact ? 'compact' : ''}`}>
      <blockquote className="quote-text">"{quote.text}"</blockquote>
      <footer className="quote-meta">
        <span className="quote-author">— {quote.author}</span>
        {quote.source && <span className="quote-source">《{quote.source}》</span>}
      </footer>
      {quote.category && (
        <span className="quote-tag">{quote.category}</span>
      )}
      {onCollect && (
        <button type="button" className="collect-btn" onClick={onCollect}>
          💾 收藏
        </button>
      )}
    </div>
  )
}

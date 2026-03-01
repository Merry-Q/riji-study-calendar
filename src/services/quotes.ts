import type { Quote } from '../types'

const QUOTES: Quote[] = [
  { id: '1', text: '学而时习之，不亦说乎？', author: '孔子', source: '论语', category: '成长' },
  { id: '2', text: '千里之行，始于足下。', author: '老子', source: '道德经', category: '坚持' },
  { id: '3', text: '吾生也有涯，而知也无涯。', author: '庄子', source: '养生主', category: '智慧' },
  { id: '4', text: '时间是最好的老师，可惜它杀死了所有学生。', author: '罗宾·夏尔马', category: '时间' },
  { id: '5', text: '你必须在孤独中做出选择。', author: '梭罗', source: '瓦尔登湖', category: '孤独' },
  { id: '6', text: '勇敢不是没有恐惧，而是面对恐惧后依然前行。', author: '纳尔逊·曼德拉', category: '勇气' },
  { id: '7', text: '我思故我在。', author: '笛卡尔', category: '思考' },
  { id: '8', text: '认识你自己。', author: '苏格拉底', category: '智慧' },
  { id: '9', text: '不积跬步，无以至千里。', author: '荀子', source: '劝学', category: '坚持' },
  { id: '10', text: '读书破万卷，下笔如有神。', author: '杜甫', category: '成长' },
  { id: '11', text: '愿中国青年都摆脱冷气，只是向上走。', author: '鲁迅', category: '勇气' },
  { id: '12', text: '思考是智慧的钥匙。', author: '柏拉图', category: '思考' },
  { id: '13', text: '真正的发现之旅不在于寻找新风景，而在于拥有新的眼睛。', author: '马塞尔·普鲁斯特', category: '思考' },
  { id: '14', text: '坚持就是胜利。', author: '佚名', category: '坚持' },
  { id: '15', text: '今日事，今日毕。', author: '民间谚语', category: '时间' },
]

export function getQuoteOfDay(dateStr: string): Quote {
  const day = parseInt(dateStr.replace(/-/g, ''), 10)
  const idx = day % QUOTES.length
  return { ...QUOTES[idx] }
}

export function getQuotesByCategory(category: Quote['category']): Quote[] {
  return QUOTES.filter((q) => q.category === category)
}

export function getAllQuotes(): Quote[] {
  return [...QUOTES]
}

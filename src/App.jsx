import { useState, useEffect, useMemo } from 'react'
import { getQuoteForDate } from './quotes'

const MONTHS_UA = [
  'січня','лютого','березня','квітня','травня','червня',
  'липня','серпня','вересня','жовтня','листопада','грудня'
]

const DAYS_UA = ['Неділя','Понеділок','Вівторок','Середа','Четвер','П'ятниця','Субота']

function Stars() {
  const stars = useMemo(() => (
    Array.from({ length: 80 }, (_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 2 + 0.5,
      duration: `${Math.random() * 4 + 2}s`,
      delay: `${Math.random() * 5}s`,
      opacity: Math.random() * 0.6 + 0.2,
    }))
  ), [])

  return (
    <div className="stars" aria-hidden="true">
      {stars.map(s => (
        <div
          key={s.id}
          className="star"
          style={{
            top: s.top,
            left: s.left,
            width: `${s.size}px`,
            height: `${s.size}px`,
            '--duration': s.duration,
            '--opacity': s.opacity,
            animationDelay: s.delay,
          }}
        />
      ))}
    </div>
  )
}

export default function App() {
  const [now, setNow] = useState(new Date())
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Оновлювати дату щохвилини (для автооновлення опівночі)
    const timer = setInterval(() => setNow(new Date()), 60_000)
    // Запустити анімацію появи
    const t = setTimeout(() => setVisible(true), 100)
    return () => { clearInterval(timer); clearTimeout(t) }
  }, [])

  const { quote, day, total } = getQuoteForDate(now)
  const progress = Math.round((day / total) * 100)

  const dayName = DAYS_UA[now.getDay()]
  const dateStr = `${now.getDate()} ${MONTHS_UA[now.getMonth()]} ${now.getFullYear()}`

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-12 overflow-hidden"
         style={{ background: 'radial-gradient(ellipse at 50% 0%, #1a1035 0%, #080b14 60%)' }}>

      <Stars />

      {/* Атмосферне світіння */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full pointer-events-none"
           style={{ background: 'radial-gradient(circle, rgba(107,79,138,0.15) 0%, transparent 70%)' }} />

      {/* Основний контент */}
      <div className={`relative z-10 w-full max-w-2xl transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>

        {/* День тижня */}
        <p className="text-center text-xs tracking-[0.3em] uppercase mb-2"
           style={{ color: '#6b4f8a', fontFamily: 'Montserrat, sans-serif' }}>
          {dayName}
        </p>

        {/* Дата */}
        <h1 className="text-center text-3xl md:text-4xl font-light mb-10"
            style={{ color: '#c49bda', fontFamily: 'Cormorant Garamond, serif', letterSpacing: '0.05em' }}>
          {dateStr}
        </h1>

        {/* Декоративна лінія */}
        <div className="flex items-center gap-4 mb-10">
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, transparent, #3d2a52)' }} />
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#6b4f8a' }} />
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, #3d2a52, transparent)' }} />
        </div>

        {/* Цитата */}
        <blockquote className="text-center px-4 mb-10 animate-fade-in"
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}>
          <span className="block text-4xl mb-4" style={{ color: '#4a3060', lineHeight: 1 }}>"</span>
          <p className="text-2xl md:text-3xl font-light leading-relaxed"
             style={{ color: '#e8e0d0', fontStyle: 'italic' }}>
            {quote}
          </p>
          <span className="block text-4xl mt-4" style={{ color: '#4a3060', lineHeight: 1 }}>"</span>
        </blockquote>

        {/* Декоративна лінія */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, transparent, #3d2a52)' }} />
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#6b4f8a' }} />
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, #3d2a52, transparent)' }} />
        </div>

        {/* Прогрес року */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs" style={{ color: '#4a3060', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.1em' }}>
            <span>ДЕНЬ {day}</span>
            <span>{progress}% РОКУ</span>
            <span>{total} ДНІВ</span>
          </div>
          <div className="w-full h-px rounded-full overflow-hidden" style={{ background: '#1e1530' }}>
            <div className="h-full progress-bar rounded-full transition-all duration-1000"
                 style={{ width: `${progress}%` }} />
          </div>
        </div>

      </div>
    </div>
  )
}

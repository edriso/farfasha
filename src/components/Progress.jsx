import { useEffect, useState } from 'react'
import { TARGET_MINUTES, elapsedMinutes } from '../game/engine.js'
import { toAr } from './ui.jsx'

const MOODS = [
  { until: 12, label: 'بنسخّن 🔥' },
  { until: 30, label: 'بنعرف بعض 👀' },
  { until: 45, label: 'القعدة حلوت 🤍' },
  { until: Infinity, label: 'قربنا على الختام 🌙' },
]

export function useNow(intervalMs = 15000) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])
  return now
}

export function Progress({ startedAt, round }) {
  const now = useNow()
  const minutes = elapsedMinutes(startedAt, now)
  const pct = Math.min(100, (minutes / TARGET_MINUTES) * 100)
  const mood = MOODS.find((m) => minutes < m.until).label

  return (
    <div className="flex-1" aria-label={`الجولة ${toAr(round)}، عدّى ${toAr(Math.floor(minutes))} دقيقة`}>
      <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-ink-soft">
        <span>
          الجولة {toAr(round)} · {mood}
        </span>
        <span>{toAr(Math.floor(minutes))} د</span>
      </div>
      <div className="relative h-2 overflow-hidden rounded-full bg-ink/5">
        {/* 45–60 min band: the session can gently close anywhere in here */}
        <div className="absolute inset-y-0 left-0 w-1/4 bg-rose-100" />
        <div
          className="absolute inset-y-0 right-0 rounded-full bg-linear-to-l from-amber-300 to-rose-400 transition-[width] duration-1000"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

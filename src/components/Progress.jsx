import { useEffect, useState } from 'react'
import { TARGET_MINUTES, elapsedMinutes, stageAt } from '../game/engine.js'
import { toAr } from './ui.jsx'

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

  return (
    <div className="flex-1">
      <p className="mb-1.5 text-xs font-medium text-ink-soft">
        الجولة {toAr(round)} · {stageAt(minutes).label}
      </p>
      <div className="h-1.5 overflow-hidden rounded-full bg-ink/5">
        <div
          className="h-full rounded-full bg-linear-to-l from-amber-300 to-rose-400 transition-[width] duration-1000"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

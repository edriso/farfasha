import { useEffect, useState } from 'react'
import { WRAP_UP_MINUTES, elapsedMinutes } from '../game/engine.js'
import { Progress, useNow } from './Progress.jsx'
import { Avatar, Button, Screen, toAr } from './ui.jsx'

const CHEERS = ['كله قال رأيه 👏', 'حلو أوي كده! ✨', 'جولة جميلة 🌟', 'برافو عليكم 🙌']

export function RoundStart({ state, paused, onReveal, onEnd }) {
  const { players, starter, round, startedAt } = state
  const landed = useSpin(players.length, starter, round)
  const now = useNow()
  const [nudgeHidden, setNudgeHidden] = useState(false)
  const showNudge = !nudgeHidden && elapsedMinutes(startedAt, now) >= WRAP_UP_MINUTES

  // Holds on the wrap-up prompt so the group answers it before the question appears.
  useEffect(() => {
    if (!landed.done || showNudge || paused) return
    const timer = setTimeout(onReveal, 1400)
    return () => clearTimeout(timer)
  }, [landed.done, showNudge, paused, onReveal])

  return (
    <Screen>
      <header className="flex items-center gap-3">
        <Progress startedAt={startedAt} round={round} />
        <Button variant="ghost" size="sm" onClick={onEnd}>
          إنهاء 🏁
        </Button>
      </header>

      <div className="flex flex-1 flex-col items-center justify-center text-center">
        {round > 1 && (
          <p className="mb-2 font-display text-2xl font-extrabold text-rose-500 animate-pop-in">
            {CHEERS[round % CHEERS.length]}
          </p>
        )}
        <p className="text-lg text-ink-soft animate-fade-up">
          {round === 1 ? 'مين هيبدأ أول سؤال؟' : `الجولة ${toAr(round)} — مين هيبدأ؟`}
        </p>

        <div className="mt-8 flex flex-col items-center gap-4" aria-live="polite">
          <div
            key={landed.done ? 'done' : landed.index}
            className={`grid size-28 place-items-center rounded-full bg-white shadow-xl ring-8 ring-white/60 ${
              landed.done ? 'animate-pop-in' : ''
            }`}
          >
            <Avatar name={players[landed.index]} index={landed.index} size="lg" className="size-24 text-4xl" />
          </div>
          <p
            className={`font-display text-4xl font-extrabold transition ${
              landed.done ? 'scale-110 text-ink' : 'text-ink-soft/60'
            }`}
          >
            {players[landed.index]}
          </p>
          <p className={`text-ink-soft transition-opacity ${landed.done ? 'opacity-100' : 'opacity-0'}`}>
            خد الموبايل، إنت اللي هتبدأ 🎉
          </p>
        </div>
      </div>

      {showNudge && (
        <div className="mb-4 rounded-3xl bg-white/80 p-4 text-center shadow-sm ring-1 ring-rose-100 animate-fade-up">
          <p className="font-medium">القعدة حلوت ✨ تحبوا نختم بحاجة حلوة؟</p>
          <div className="mt-3 flex gap-2">
            <Button size="sm" className="flex-1" onClick={onEnd}>
              يلا نختم
            </Button>
            <Button variant="soft" size="sm" className="flex-1" onClick={() => setNudgeHidden(true)}>
              نكمل شوية
            </Button>
          </div>
        </div>
      )}

    </Screen>
  )
}

// Cycles through names, slowing down, and lands on the starter the reducer already chose.
function useSpin(count, target, round) {
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const instant = reduced || count < 2
  const [state, setState] = useState({ index: instant ? target : 0, done: instant })

  useEffect(() => {
    if (instant) {
      setState({ index: target, done: true })
      return
    }
    const steps = (count > 5 ? count : count * 2) + target + 1
    let step = 0
    let timer
    const tick = () => {
      step += 1
      if (step >= steps) {
        setState({ index: target, done: true })
        return
      }
      setState({ index: (step - 1) % count, done: false })
      timer = setTimeout(tick, 45 + 260 * (step / steps) ** 3)
    }
    tick()
    return () => clearTimeout(timer)
  }, [count, target, round, instant])

  return state
}

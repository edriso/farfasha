import { useEffect, useState } from 'react'
import { WRAP_UP_MINUTES, elapsedMinutes } from '../game/engine.js'
import { useNow } from './Progress.jsx'
import { GameHeader } from './Turn.jsx'
import { Avatar, Button, Screen, toAr } from './ui.jsx'

const CHEERS = ['كله قال رأيه 👏', 'حلو أوي كده ✨', 'جولة جميلة 🌟']

export function RoundStart({ state, paused, onReveal, onEnd, onWrapUp, onKeepGoing, onSpecial }) {
  const { players, starter, round, startedAt, wrapUpOffered } = state
  const landed = useSpin(players.length, starter, round)
  const now = useNow()
  const showNudge = !wrapUpOffered && elapsedMinutes(startedAt, now) >= WRAP_UP_MINUTES

  // Holds on the wrap-up prompt so the group answers it before the question appears.
  useEffect(() => {
    if (!landed.done || showNudge || paused) return
    const timer = setTimeout(onReveal, round > 3 ? 900 : 1400)
    return () => clearTimeout(timer)
  }, [landed.done, showNudge, paused, onReveal, round])

  return (
    <Screen>
      <GameHeader state={state} onEnd={onEnd} onSpecial={onSpecial} />

      <div className="flex flex-1 flex-col items-center justify-center text-center">
        {round > 1 && (
          <p className="mb-2 font-display text-2xl font-extrabold text-rose-600 animate-pop-in">
            {CHEERS[round % CHEERS.length]}
          </p>
        )}
        <p className="text-lg text-ink-soft animate-fade-up">
          {round === 1 ? 'مين هيبدأ أول سؤال؟' : `الجولة ${toAr(round)} — مين هيبدأ؟`}
        </p>

        <button
          type="button"
          onClick={onReveal}
          disabled={showNudge}
          aria-label="اعرض السؤال على طول"
          className="mt-8 flex flex-col items-center gap-4 rounded-3xl p-2"
        >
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
          <p className="text-ink-soft" aria-live="polite">
            {landed.done ? 'خد الموبايل، إنت اللي هتبدأ 🎉' : 'دوس هنا عشان تعدّي على طول'}
          </p>
        </button>
      </div>

      {showNudge && (
        <div className="mb-4 rounded-3xl bg-white/80 p-4 text-center shadow-sm ring-1 ring-rose-100 animate-fade-up">
          <p className="font-medium">القعدة حلوت ✨ تحبوا نختم بحاجة حلوة؟</p>
          <div className="mt-3 flex gap-2">
            <Button size="sm" className="flex-1" onClick={onWrapUp}>
              يلا نختم
            </Button>
            <Button variant="soft" size="sm" className="flex-1" onClick={onKeepGoing}>
              نكمل شوية
            </Button>
          </div>
        </div>
      )}

      <div className="pb-[max(1rem,env(safe-area-inset-bottom))]" />
    </Screen>
  )
}

// Cycles through names, slowing down, and lands on the starter the reducer already chose.
// After the first few rounds it runs one quick lap so it doesn't drag.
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
    const quick = round > 3
    const steps = (quick || count > 5 ? count : count * 2) + target + 1
    let step = 0
    let timer
    const tick = () => {
      step += 1
      if (step >= steps) {
        setState({ index: target, done: true })
        return
      }
      setState({ index: (step - 1) % count, done: false })
      timer = setTimeout(tick, quick ? 30 + 140 * (step / steps) ** 3 : 45 + 260 * (step / steps) ** 3)
    }
    tick()
    return () => clearTimeout(timer)
  }, [count, target, round, instant])

  return state
}

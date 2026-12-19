import { useState } from 'react'
import { ACTIVITIES } from '../data/categories.js'
import { elapsedMinutes } from '../game/engine.js'
import { Avatar, Button, Screen, toAr } from './ui.jsx'

export function ClosingNice({ state, onNext }) {
  const { players, closingIndex } = state
  const isLast = closingIndex === players.length - 1

  return (
    <Screen className="text-center">
      <p className="font-display text-xl font-extrabold text-rose-500">قبل ما نقوم 🌟</p>

      <article className="mt-5 rounded-[2rem] bg-linear-to-br from-rose-50 to-amber-100 p-6 shadow-xl shadow-ink/5 ring-1 ring-white animate-card-in">
        <span className="text-5xl animate-beat inline-block" aria-hidden="true">
          💌
        </span>
        <h1 className="mt-3 font-display text-[1.6rem] font-extrabold leading-[1.6] text-balance">
          قول حاجة حلوة اكتشفتها النهارده عن حد هنا — أو عن كلنا
        </h1>
        <p className="mt-2 text-ink-soft">حتى لو حاجة صغيرة… الحاجات الصغيرة بتفرق 🤍</p>
      </article>

      <section className="mt-8 flex-1" aria-live="polite">
        <p className="text-sm text-ink-soft">الدور على</p>
        <div key={closingIndex} className="mt-2 flex flex-col items-center gap-2 animate-pop-in">
          <Avatar name={players[closingIndex]} index={closingIndex} size="lg" />
          <p className="font-display text-3xl font-extrabold">{players[closingIndex]}</p>
        </div>
        <div className="mt-5 flex justify-center gap-1.5" aria-hidden="true">
          {players.map((_, i) => (
            <span
              key={i}
              className={`h-2 rounded-full transition-all ${
                i === closingIndex ? 'w-6 bg-rose-400' : i < closingIndex ? 'w-2 bg-rose-200' : 'w-2 bg-ink/10'
              }`}
            />
          ))}
        </div>
      </section>

      <Button size="lg" className="w-full" onClick={onNext}>
        {isLast ? (
          'يلا نختار هنعمل إيه سوا 🎯'
        ) : (
          <>
            قلت 💛 — الموبايل لـ<bdi>{players[closingIndex + 1]}</bdi> 👉
          </>
        )}
      </Button>
    </Screen>
  )
}

export function ClosingActivity({ state, onChange, onFinish }) {
  const [custom, setCustom] = useState('')
  const chosen = state.activities
  const extras = chosen.filter((a) => !ACTIVITIES.some((x) => x.label === a))

  const toggle = (label) =>
    onChange(chosen.includes(label) ? chosen.filter((a) => a !== label) : [...chosen, label])
  const addCustom = () => {
    const label = custom.trim()
    if (label && !chosen.includes(label)) onChange([...chosen, label])
    setCustom('')
  }

  return (
    <Screen>
      <div className="text-center animate-fade-up">
        <span className="text-5xl" aria-hidden="true">
          🎯
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold">نعمل إيه سوا المرة الجاية؟</h1>
        <p className="mt-1 text-ink-soft">اختاروا حاجة أو أكتر تتفقوا عليها مع بعض</p>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {[...ACTIVITIES, ...extras.map((label) => ({ emoji: '✨', label }))].map((a, i) => {
          const on = chosen.includes(a.label)
          return (
            <button
              key={a.label}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(a.label)}
              style={{ animationDelay: `${i * 30}ms` }}
              className={`rounded-2xl px-3.5 py-2.5 text-sm font-semibold shadow-sm ring-1 transition active:scale-95 animate-fade-up ${
                on ? 'bg-rose-500 text-white ring-rose-500' : 'bg-white/80 text-ink ring-ink/5 hover:bg-white'
              }`}
            >
              <span aria-hidden="true">{a.emoji}</span> {a.label}
            </button>
          )
        })}
      </div>

      <form
        className="mt-4 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          addCustom()
        }}
      >
        <input
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
          maxLength={40}
          placeholder="عندنا فكرة تانية…"
          aria-label="فكرة نشاط تانية"
          className="min-w-0 flex-1 rounded-2xl bg-white/80 px-4 py-3 shadow-sm ring-1 ring-ink/5 outline-none focus:ring-rose-300"
        />
        <Button type="submit" variant="soft" disabled={!custom.trim()}>
          ضيف
        </Button>
      </form>

      <div className="mt-auto space-y-2 pt-8">
        <Button size="lg" className="w-full" onClick={onFinish} disabled={chosen.length === 0}>
          اتفقنا 🤝
        </Button>
        <Button variant="ghost" size="sm" className="w-full" onClick={onFinish}>
          هنتفق بعدين
        </Button>
      </div>
    </Screen>
  )
}

export function Farewell({ state, onPlayAgain, onNewGame }) {
  const { players, activities, played, startedAt, endedAt } = state
  const minutes = Math.max(1, Math.round(elapsedMinutes(startedAt, endedAt ?? Date.now())))

  return (
    <Screen className="text-center">
      <div className="flex flex-1 flex-col items-center justify-center">
        <span className="text-7xl animate-beat inline-block" aria-hidden="true">
          ❤️
        </span>
        <h1 className="mt-4 font-display text-4xl font-extrabold animate-fade-up">شكراً إنكم كنتم هنا</h1>
        <p className="mt-2 text-lg text-ink-soft animate-fade-up [animation-delay:120ms]">
          نضحك، نعرف بعض، ونقرب من بعض ❤️
        </p>

        <div className="mt-6 flex flex-wrap justify-center -space-x-2 space-x-reverse animate-fade-up [animation-delay:240ms]">
          {players.map((name, i) => (
            <Avatar key={i} name={name} index={i} className="ring-4 ring-cream" />
          ))}
        </div>
        <p className="mt-3 text-sm text-ink-soft animate-fade-up [animation-delay:300ms]">
          {played > 0 && `${roundsLabel(played)} · `}حوالي {toAr(minutes)} دقيقة مع بعض
        </p>

        {activities.length > 0 && (
          <div className="mt-6 w-full rounded-3xl bg-white/80 p-5 shadow-sm ring-1 ring-ink/5 animate-fade-up [animation-delay:400ms]">
            <p className="font-display text-xl font-extrabold">اتفقنا نعمل 🤝</p>
            <ul className="mt-2 space-y-1">
              {activities.map((a) => (
                <li key={a} className="font-medium">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="mt-6 text-sm text-ink-soft">مفيش أي حاجة من كلامكم اتسجلت — اللي اتقال هنا بيفضل هنا 🤍</p>
      </div>

      <div className="space-y-2 pt-6">
        <Button size="lg" className="w-full" onClick={onPlayAgain}>
          نلعب تاني بنفس الناس 🔁
        </Button>
        <Button variant="ghost" size="sm" className="w-full" onClick={onNewGame}>
          لعبة جديدة بأسامي تانية
        </Button>
      </div>
    </Screen>
  )
}

function roundsLabel(n) {
  if (n === 1) return 'جولة واحدة'
  if (n === 2) return 'جولتين'
  return `${toAr(n)} ${n <= 10 ? 'جولات' : 'جولة'}`
}

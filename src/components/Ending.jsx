import { useState } from 'react'
import { ACTIVITIES } from '../data/categories.js'
import { DoneButton, PlayerStrip } from './Turn.jsx'
import { Actions, Avatar, Button, Screen } from './ui.jsx'

export function ClosingNice({ state, onNext }) {
  const { players, closingIndex } = state
  const isLast = closingIndex === players.length - 1
  const statuses = players.map((_, i) => (i < closingIndex ? 'done' : 'pending'))

  return (
    <Screen>
      <p className="text-center font-display text-xl font-extrabold text-rose-600">قبل ما نقوم</p>
      <PlayerStrip players={players} statuses={statuses} current={closingIndex} />
      <p className="mt-4 text-center text-ink-soft" aria-live="polite">
        الدور على{' '}
        <bdi key={closingIndex} className="inline-block font-display text-xl font-extrabold text-ink animate-pop-in">
          {players[closingIndex]}
        </bdi>
      </p>

      <article className="mt-3 flex min-h-48 flex-1 flex-col items-center justify-center rounded-[2rem] bg-linear-to-br from-rose-50 to-amber-100 p-5 text-center shadow-xl shadow-ink/5 ring-1 ring-white animate-card-in min-[380px]:p-6">
        <span className="text-5xl" aria-hidden="true">
          💐
        </span>
        <h1 className="mt-3 font-display text-[1.4rem] font-extrabold leading-[1.6] text-balance min-[380px]:text-[1.6rem]">
          قول حاجة حلوة اكتشفتها النهارده عن حد هنا، أو عن كلنا
        </h1>
        <p className="mt-2 text-sm text-ink-soft">حتى لو حاجة صغيرة، الحاجات الصغيرة بتفرق 🤍</p>
      </article>

      <Actions>
        <DoneButton
          players={players}
          current={closingIndex}
          isLast={isLast}
          label="قلت"
          lastLabel="يلا نختار هنعمل إيه سوا ←"
          onClick={onNext}
        />
        <Button variant="soft" className="w-full" onClick={onNext}>
          هعدّي
        </Button>
      </Actions>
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
                on ? 'bg-rose-600 text-white ring-rose-600' : 'bg-white/80 text-ink ring-ink/5 hover:bg-white'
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

      <Actions>
        <Button size="lg" className="w-full" onClick={onFinish} disabled={chosen.length === 0}>
          اتفقنا 🤝
        </Button>
        <Button variant="ghost" size="sm" className="w-full" onClick={onFinish}>
          هنتفق بعدين
        </Button>
      </Actions>
    </Screen>
  )
}

export function Farewell({ state, onPlayAgain, onNewGame }) {
  const { players, activities } = state

  return (
    <Screen className="text-center">
      <div className="flex flex-1 flex-col items-center justify-center">
        <span className="text-6xl" aria-hidden="true">
          🤍
        </span>
        <h1 className="mt-4 font-display text-4xl font-extrabold animate-fade-up">حلوة القعدة بيكم</h1>
        <p className="mt-3 max-w-xs leading-relaxed text-ink-soft animate-fade-up [animation-delay:120ms]">
          كل واحد فينا عنده حكاية، وحاجات حلوة لسه منعرفهاش عنه. يمكن النهارده عرفنا بعض أكتر شوية.
        </p>

        <div className="mt-6 flex flex-wrap justify-center -space-x-2 space-x-reverse animate-fade-up [animation-delay:240ms]">
          {players.map((name, i) => (
            <Avatar key={i} name={name} index={i} className="ring-4 ring-cream" />
          ))}
        </div>

        {activities.length > 0 && (
          <div className="mt-6 w-full rounded-3xl bg-white/80 p-5 shadow-sm ring-1 ring-ink/5 animate-fade-up [animation-delay:360ms]">
            <p className="font-display text-xl font-extrabold">المرة الجاية هنعمل</p>
            <ul className="mt-2 space-y-1">
              {activities.map((a) => (
                <li key={a} className="font-medium">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="mt-6 font-display text-xl font-extrabold leading-relaxed text-balance text-rose-600">خلصت الأسئلة، بس الحكايات لسه مكملة 🤍</p>
        <p className="mt-2 text-sm text-ink-soft">مفيش أي حاجة من كلامكم اتسجلت، اللي اتقال هنا بيفضل هنا</p>
      </div>

      <Actions pinned={false}>
        <Button size="lg" className="w-full" onClick={onPlayAgain}>
          نلعب تاني بنفس الناس
        </Button>
        <Button variant="ghost" size="sm" className="w-full" onClick={onNewGame}>
          لعبة جديدة بأسامي تانية
        </Button>
      </Actions>
    </Screen>
  )
}

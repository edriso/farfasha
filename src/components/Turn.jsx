import { CATEGORIES } from '../data/categories.js'
import { currentPlayerIndex } from '../game/engine.js'
import { Progress } from './Progress.jsx'
import { Avatar, Button, Screen } from './ui.jsx'

export function Turn({ state, onAnswered, onPass, onSkip, onNext, onEnd }) {
  const { players, question, statuses, round, startedAt, offset } = state
  const cat = CATEGORIES[question.category]
  const current = currentPlayerIndex(state)
  const isLast = offset === players.length - 1
  const nextName = players[(current + 1) % players.length]

  return (
    <Screen>
      <header className="flex items-center gap-3">
        <Progress startedAt={startedAt} round={round} />
        <Button variant="ghost" size="sm" onClick={onEnd}>
          إنهاء 🏁
        </Button>
      </header>

      <article
        key={question.id}
        className={`mt-5 flex min-h-64 flex-col rounded-[2rem] bg-linear-to-br p-6 shadow-xl shadow-ink/5 ring-1 ring-white ${cat.card} animate-card-in`}
      >
        <span className={`self-start rounded-full px-3 py-1 text-sm font-semibold ${cat.chip}`}>
          {cat.emoji} {cat.title}
        </span>
        <h1 className="my-auto py-6 font-display text-[1.75rem] font-extrabold leading-[1.6] text-balance">
          {question.text}
        </h1>
        {cat.deep && (
          <p className="rounded-2xl bg-white/60 px-3 py-2 text-sm text-ink-soft">
            سؤال من القلب شوية 🤍 اللي حابب يتكلم يتكلم، واللي عايز يعدّي براحته خالص.
          </p>
        )}
      </article>

      <section className="mt-5 text-center" aria-live="polite">
        <p className="text-sm text-ink-soft">الدور على</p>
        <div key={current} className="mt-1 flex items-center justify-center gap-3 animate-pop-in">
          <Avatar name={players[current]} index={current} />
          <p className="font-display text-3xl font-extrabold">{players[current]}</p>
        </div>
      </section>

      <ul className="mt-4 flex flex-wrap justify-center gap-1.5" aria-label="مين جاوب">
        {players.map((name, i) => (
          <li
            key={i}
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition ${
              i === current
                ? 'bg-rose-500 text-white shadow'
                : statuses[i] === 'pending'
                  ? 'bg-white/70 text-ink-soft'
                  : 'bg-ink/5 text-ink-soft/70'
            }`}
          >
            {statuses[i] === 'answered' ? '✓' : statuses[i] === 'passed' ? '↩' : null}
            <bdi>{name}</bdi>
          </li>
        ))}
      </ul>

      <div className="mt-auto space-y-2.5 pt-6">
        <Button size="lg" className="w-full flex-col !gap-0" onClick={onAnswered}>
          <span>قلت اللي عندي 👍</span>
          <span className="text-sm font-normal opacity-90">
            {isLast ? (
              'كده كله اتكلم — على الجولة الجاية'
            ) : (
              <>
                عدّي الموبايل لـ<bdi>{nextName}</bdi> 👉
              </>
            )}
          </span>
        </Button>
        <div className="grid grid-cols-2 gap-2.5">
          <Button variant="soft" onClick={onPass}>
            أعدّي المرة دي ↩
          </Button>
          <Button variant="soft" onClick={onSkip}>
            سؤال تاني 🔄
          </Button>
        </div>
        <Button variant="ghost" size="sm" className="w-full" onClick={onNext}>
          السؤال اللي بعده ←
        </Button>
      </div>
    </Screen>
  )
}

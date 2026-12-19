import { CATEGORIES, DEEP_HINT, KINDS } from '../data/categories.js'
import { currentPlayerIndex } from '../game/engine.js'
import { Progress } from './Progress.jsx'
import { Actions, Button, Screen } from './ui.jsx'

export function GameHeader({ state, onEnd, onSpecial }) {
  return (
    <header className="flex items-center gap-2">
      <Progress startedAt={state.startedAt} round={state.round} />
      {onSpecial && !state.specialDone && state.offset === 0 && (
        <Button
          variant="soft"
          size="sm"
          className="!px-3 text-emerald-800"
          aria-label="الجولة الخاصة: أنا دلوقتي واللي نفسي أبقاه"
          onClick={onSpecial}
        >
          <span aria-hidden="true">🌱</span>
          <span className="max-[379px]:sr-only">جولة خاصة</span>
        </Button>
      )}
      <Button variant="ghost" size="sm" className="!px-3" onClick={onEnd}>
        إنهاء
      </Button>
    </header>
  )
}

// Answered and passed look the same on purpose, so nobody stands out for passing.
export function PlayerStrip({ players, statuses, current, everyone = false }) {
  return (
    <ul className="mt-4 flex flex-wrap justify-center gap-1.5" aria-label="ترتيب الأدوار">
      {players.map((name, i) => {
        const active = everyone || i === current
        return (
          <li
            key={i}
            aria-current={i === current ? 'true' : undefined}
            className={`rounded-full font-medium transition ${
              players.length > 6 ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm'
            } ${
              active
                ? 'bg-rose-600 text-white shadow-sm'
                : statuses[i] === 'done'
                  ? 'bg-ink/5 text-ink-soft'
                  : 'bg-white/80 text-ink ring-1 ring-ink/5'
            }`}
          >
            {statuses[i] === 'done' && !active && <span aria-hidden="true">✓ </span>}
            <bdi>{name}</bdi>
          </li>
        )
      })}
    </ul>
  )
}

export function DoneButton({ players, current, isLast, label, lastLabel, onClick }) {
  const nextName = players[(current + 1) % players.length]
  return (
    <Button size="lg" className="w-full" onClick={onClick}>
      {isLast ? (
        lastLabel
      ) : (
        <span>
          {label}، الدور على <bdi>{nextName}</bdi> ←
        </span>
      )}
    </Button>
  )
}

export function Turn({ state, onDone, onSwap, onEnd, onSpecial }) {
  const { players, question, statuses, offset } = state
  const cat = CATEGORIES[question.category]
  const kind = KINDS[question.kind]
  const everyone = question.kind === 'group'
  const current = currentPlayerIndex(state)
  const name = players[current]
  const hint = cat.deep && question.kind === 'answer' ? DEEP_HINT : kind.hint(name)
  const canSwap = offset === 0

  return (
    <Screen>
      <GameHeader state={state} onEnd={onEnd} onSpecial={onSpecial} />
      <PlayerStrip players={players} statuses={statuses} current={current} everyone={everyone} />

      <p className="mt-4 text-center text-ink-soft" aria-live="polite">
        {everyone ? (
          'كلنا مع بعض'
        ) : (
          <>
            الدور على{' '}
            <bdi key={current} className="inline-block font-display text-xl font-extrabold text-ink animate-pop-in">
              {name}
            </bdi>
          </>
        )}
      </p>

      <article
        key={question.id}
        className={`mt-3 flex min-h-48 flex-1 flex-col rounded-[2rem] bg-linear-to-br p-5 min-[380px]:p-6 shadow-xl shadow-ink/5 ring-1 ring-white ${cat.card} animate-card-in`}
      >
        <span className={`self-start rounded-full px-3 py-1 text-sm font-semibold ${cat.chip}`}>
          {kind.title ? `${kind.emoji} ${kind.title}` : `${cat.emoji} ${cat.title}`}
        </span>
        <h1 className="my-auto py-4 font-display text-[1.4rem] font-extrabold leading-[1.6] text-balance min-[380px]:text-[1.7rem]">
          {question.text}
        </h1>
        <p className="text-sm text-ink-soft">{hint}</p>
      </article>

      <Actions>
        {everyone ? (
          <Button size="lg" className="w-full" onClick={onDone}>
            خلصنا، الكارت اللي بعده ←
          </Button>
        ) : (
          <DoneButton
            players={players}
            current={current}
            isLast={offset === players.length - 1}
            label="خلصت"
            lastLabel="خلصنا، الكارت اللي بعده ←"
            onClick={onDone}
          />
        )}
        <div className={`grid gap-2.5 ${canSwap && !everyone ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {!everyone && (
            <Button variant="soft" onClick={onDone}>
              هعدّي السؤال
            </Button>
          )}
          {canSwap && (
            <Button variant="soft" onClick={onSwap}>
              كارت تاني
            </Button>
          )}
        </div>
      </Actions>
    </Screen>
  )
}

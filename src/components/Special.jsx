import { SPECIAL_ROUND } from '../data/categories.js'
import { currentPlayerIndex } from '../game/engine.js'
import { DoneButton, GameHeader, PlayerStrip } from './Turn.jsx'
import { Actions, Button, Screen, toAr } from './ui.jsx'

function SpecialCard({ children }) {
  return (
    <article className="mt-4 flex flex-col rounded-[2rem] bg-linear-to-br from-emerald-50 to-teal-100 p-5 shadow-xl shadow-ink/5 ring-1 ring-white animate-card-in min-[380px]:p-6">
      <h1 className="font-display text-[1.4rem] font-extrabold leading-snug min-[380px]:text-[1.6rem]">
        <span aria-hidden="true">{SPECIAL_ROUND.emoji} </span>
        {SPECIAL_ROUND.title}
      </h1>
      <p className="mt-1 text-ink-soft">{SPECIAL_ROUND.subtitle}</p>
      {children}
    </article>
  )
}

export function SpecialOffer({ state, onAccept, onDecline, onEnd }) {
  return (
    <Screen>
      <GameHeader state={state} onEnd={onEnd} />
      <div className="flex flex-1 flex-col justify-center">
        <p className="text-center font-medium text-emerald-800">جولة خاصة، لو حابين</p>
        <SpecialCard>
          <p className="mt-4 leading-relaxed">
            كل واحد يختار سؤال أو اتنين من دول ويتكلم عن نفسه شوية. مفيش تقييم ولا إجابات مكتوبة، مجرد كلام
            حلو بينا.
          </p>
        </SpecialCard>
      </div>
      <Actions>
        <Button size="lg" className="w-full" onClick={onAccept}>
          يلا نجربها
        </Button>
        <Button variant="soft" className="w-full" onClick={onDecline}>
          مش النهارده، نكمل عادي
        </Button>
      </Actions>
    </Screen>
  )
}

export function SpecialRound({ state, onDone, onEnd }) {
  const { players, statuses, offset } = state
  const current = currentPlayerIndex(state)

  return (
    <Screen>
      <GameHeader state={state} onEnd={onEnd} />
      <PlayerStrip players={players} statuses={statuses} current={current} />
      <p className="mt-4 text-center text-ink-soft" aria-live="polite">
        الدور على{' '}
        <bdi key={current} className="inline-block font-display text-xl font-extrabold text-ink animate-pop-in">
          {players[current]}
        </bdi>
      </p>

      <SpecialCard>
        <ol className="mt-3 space-y-1.5">
          {SPECIAL_ROUND.prompts.map((p, i) => (
            <li key={p} className="flex items-center gap-3 rounded-2xl bg-white/60 px-3 py-1.5 font-medium">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-200 text-sm font-bold text-emerald-900">
                {toAr(i + 1)}
              </span>
              {p}
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-ink-soft">{SPECIAL_ROUND.note}</p>
      </SpecialCard>

      <Actions>
        <DoneButton
          players={players}
          current={current}
          isLast={offset === players.length - 1}
          label="خلصت"
          lastLabel="خلصنا، نرجع للكروت ←"
          onClick={onDone}
        />
        <Button variant="soft" className="w-full" onClick={onDone}>
          هعدّي المرة دي
        </Button>
      </Actions>
    </Screen>
  )
}

import { CATEGORIES } from '../data/categories.js'
import { Button, Screen } from './ui.jsx'

const STEPS = [
  { emoji: '🪑', text: 'اكتبوا أساميكم بترتيب القعدة' },
  { emoji: '🎲', text: 'كل جولة سؤال، وحد بيبدأ بالصدفة' },
  { emoji: '👉', text: 'جاوب وعدّي الموبايل للي على يمينك' },
]

export function Welcome({ onStart }) {
  return (
    <Screen className="justify-between text-center">
      <div className="flex flex-1 flex-col items-center justify-center gap-6 pt-6">
        <Logo />
        <div className="animate-fade-up [animation-delay:150ms]">
          <h1 className="font-display text-6xl font-extrabold leading-tight text-rose-500">فرفشة</h1>
          <p className="mt-2 text-lg font-medium text-ink-soft">نضحك، نعرف بعض، ونقرب من بعض ❤️</p>
        </div>

        <ul className="w-full space-y-2.5 animate-fade-up [animation-delay:300ms]">
          {STEPS.map((s) => (
            <li
              key={s.text}
              className="flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-3 text-start shadow-sm ring-1 ring-ink/5"
            >
              <span className="text-2xl" aria-hidden="true">
                {s.emoji}
              </span>
              <span className="font-medium">{s.text}</span>
            </li>
          ))}
        </ul>

        <p className="text-sm text-ink-soft animate-fade-up [animation-delay:450ms]">
          حوالي ٤٥–٦٠ دقيقة · مفيش إجابات صح وغلط · واللي مش حابب يجاوب يعدّي عادي
        </p>
      </div>

      <div className="pt-6 animate-fade-up [animation-delay:600ms]">
        <Button size="lg" className="w-full" onClick={onStart}>
          يلا نلعب 🎉
        </Button>
      </div>
    </Screen>
  )
}

const EMOJI_SPOTS = [
  { top: '0%', right: '0%' },
  { top: '8%', left: '2%' },
  { bottom: '4%', right: '6%' },
  { bottom: '12%', left: '-2%' },
]

function Logo() {
  const emojis = Object.values(CATEGORIES).map((c) => c.emoji)
  return (
    <div className="relative h-40 w-56 animate-pop-in" aria-hidden="true">
      <div className="absolute inset-x-10 top-4 h-32 -rotate-12 rounded-3xl bg-amber-200 shadow-md" />
      <div className="absolute inset-x-10 top-4 h-32 rotate-12 rounded-3xl bg-sky-200 shadow-md" />
      <div className="absolute inset-x-10 top-2 grid h-32 place-items-center rounded-3xl bg-white shadow-xl ring-1 ring-ink/5 animate-float">
        <span className="text-5xl">😄</span>
      </div>
      {emojis.slice(0, 4).map((e, i) => (
        <span
          key={e}
          className="absolute text-2xl animate-float"
          style={{ ...EMOJI_SPOTS[i], animationDelay: `${i * 0.7}s` }}
        >
          {e}
        </span>
      ))}
    </div>
  )
}

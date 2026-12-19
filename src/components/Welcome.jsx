import { Actions, Button, Screen } from './ui.jsx'

const STEPS = [
  { emoji: '🪑', text: 'اكتبوا أساميكم بترتيب القعدة' },
  { emoji: '🔀', text: 'كل جولة سؤال، وحد بيبدأ عشوائي' },
  { emoji: '👉', text: 'جاوب وعدّي الموبايل للي على يمينك' },
]

export function Welcome({ onStart }) {
  return (
    <Screen className="justify-between text-center">
      <div className="flex flex-1 flex-col items-center justify-center gap-5 pt-4">
        <Logo />
        <div className="animate-fade-up [animation-delay:150ms]">
          <h1 className="font-display text-5xl font-extrabold leading-tight text-rose-600 min-[380px]:text-6xl">فرفشة</h1>
          <p className="mt-2 text-lg font-medium text-ink-soft">نضحك، نعرف بعض، ونقرب من بعض ❤️</p>
        </div>

        <ul className="w-full space-y-2 animate-fade-up [animation-delay:300ms]">
          {STEPS.map((s) => (
            <li
              key={s.text}
              className="flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-2.5 text-start shadow-sm ring-1 ring-ink/5"
            >
              <span className="text-2xl" aria-hidden="true">
                {s.emoji}
              </span>
              <span className="font-medium">{s.text}</span>
            </li>
          ))}
        </ul>

        <p className="text-sm text-ink-soft animate-fade-up [animation-delay:450ms]">
          مفيش إجابات صح وغلط · واللي مش حابب يجاوب يعدّي عادي
        </p>
      </div>

      <Actions className="animate-fade-up [animation-delay:600ms]">
        <Button size="lg" className="w-full" onClick={onStart}>
          يلا نلعب 🎉
        </Button>
      </Actions>
    </Screen>
  )
}

function Logo() {
  return (
    <div className="relative h-36 w-52 animate-pop-in [@media(max-height:620px)]:hidden" aria-hidden="true">
      <div className="absolute inset-x-10 top-4 h-28 -rotate-12 rounded-3xl bg-amber-200 shadow-md" />
      <div className="absolute inset-x-10 top-4 h-28 rotate-12 rounded-3xl bg-sky-200 shadow-md" />
      <div className="absolute inset-x-10 top-2 grid h-28 place-items-center rounded-3xl bg-white shadow-xl ring-1 ring-ink/5 animate-float">
        <span className="text-5xl">😄</span>
      </div>
    </div>
  )
}

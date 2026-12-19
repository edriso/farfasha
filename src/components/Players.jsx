import { useRef, useState } from 'react'
import { Avatar, Button, Screen, toAr } from './ui.jsx'

const MAX_PLAYERS = 12

export function Players({ initial, onBack, onStart }) {
  const [names, setNames] = useState(() => (initial.length ? initial : ['', '', '']))
  const inputs = useRef([])
  const filled = names.map((n) => n.trim()).filter(Boolean)

  const update = (i, value) => setNames((prev) => prev.map((n, j) => (j === i ? value : n)))
  const remove = (i) => setNames((prev) => (prev.length > 2 ? prev.filter((_, j) => j !== i) : prev))
  const move = (i, dir) =>
    setNames((prev) => {
      const j = i + dir
      if (j < 0 || j >= prev.length) return prev
      const next = [...prev]
      ;[next[i], next[j]] = [next[j], next[i]]
      return next
    })
  const add = () => {
    if (names.length >= MAX_PLAYERS) return
    setNames((prev) => [...prev, ''])
    requestAnimationFrame(() => inputs.current[names.length]?.focus())
  }
  const onEnter = (i) => {
    if (i < names.length - 1) inputs.current[i + 1]?.focus()
    else if (names[i].trim()) add()
  }

  return (
    <Screen>
      <header className="flex items-center justify-between">
        <Button variant="ghost" size="sm" onClick={onBack}>
          → رجوع
        </Button>
        <span className="font-display text-xl font-extrabold text-rose-500">فرفشة</span>
      </header>

      <div className="mt-4 animate-fade-up">
        <h1 className="font-display text-3xl font-extrabold">مين معانا النهارده؟</h1>
        <p className="mt-1 text-ink-soft">
          اكتبوا الأسامي بالترتيب اللي قاعدين بيه — كل واحد يكون على يمين اللي قبله 👉
        </p>
      </div>

      <form
        className="mt-6 flex flex-1 flex-col"
        onSubmit={(e) => {
          e.preventDefault()
          if (filled.length >= 2) onStart(filled)
        }}
      >
        <ol className="space-y-2.5">
          {names.map((name, i) => (
            <li
              key={i}
              className="flex items-center gap-2 rounded-2xl bg-white/80 p-2 pe-1 shadow-sm ring-1 ring-ink/5 animate-fade-up"
            >
              {name.trim() ? (
                <Avatar name={name} index={i} />
              ) : (
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink/5 font-display text-lg text-ink-soft">
                  {toAr(i + 1)}
                </span>
              )}
              <input
                ref={(el) => {
                  inputs.current[i] = el
                }}
                value={name}
                onChange={(e) => update(i, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    onEnter(i)
                  }
                }}
                maxLength={20}
                enterKeyHint={i === names.length - 1 ? 'done' : 'next'}
                placeholder={`اسم اللاعب ${toAr(i + 1)}`}
                aria-label={`اسم اللاعب رقم ${toAr(i + 1)}`}
                className="min-w-0 flex-1 bg-transparent px-1 py-2 text-lg font-medium outline-none placeholder:text-ink-soft/50"
              />
              <div className="flex items-center">
                <IconButton label="طلّعه لفوق" onClick={() => move(i, -1)} disabled={i === 0}>
                  ↑
                </IconButton>
                <IconButton
                  label="نزّله لتحت"
                  onClick={() => move(i, 1)}
                  disabled={i === names.length - 1}
                >
                  ↓
                </IconButton>
                <IconButton label="شيل الاسم" onClick={() => remove(i)} disabled={names.length <= 2}>
                  ✕
                </IconButton>
              </div>
            </li>
          ))}
        </ol>

        {names.length < MAX_PLAYERS && (
          <Button variant="soft" className="mt-3 w-full border-2 border-dashed border-ink/10" onClick={add}>
            + ضيف حد كمان
          </Button>
        )}

        <div className="mt-auto pt-8">
          <Button type="submit" size="lg" className="w-full" disabled={filled.length < 2}>
            {filled.length < 2 ? 'محتاجين اتنين على الأقل' : `يلا بينا — ${toAr(filled.length)} لاعبين 🎲`}
          </Button>
        </div>
      </form>
    </Screen>
  )
}

function IconButton({ label, children, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className="grid size-9 place-items-center rounded-xl text-ink-soft transition hover:bg-ink/5 disabled:opacity-25"
      {...props}
    >
      {children}
    </button>
  )
}

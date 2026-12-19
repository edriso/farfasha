export const toAr = (n) => Number(n).toLocaleString('ar-EG')

const AVATAR_COLORS = [
  'bg-rose-200 text-rose-900',
  'bg-amber-200 text-amber-900',
  'bg-sky-200 text-sky-900',
  'bg-emerald-200 text-emerald-900',
  'bg-violet-200 text-violet-900',
  'bg-orange-200 text-orange-900',
  'bg-teal-200 text-teal-900',
  'bg-fuchsia-200 text-fuchsia-900',
  'bg-lime-200 text-lime-900',
  'bg-indigo-200 text-indigo-900',
  'bg-pink-200 text-pink-900',
  'bg-cyan-200 text-cyan-900',
]

export function Avatar({ name, index, size = 'md', className = '' }) {
  const sizes = {
    sm: 'size-8 text-sm',
    md: 'size-11 text-lg',
    lg: 'size-16 text-2xl',
  }
  return (
    <span
      aria-hidden="true"
      className={`inline-grid shrink-0 place-items-center rounded-full font-display font-extrabold ${
        AVATAR_COLORS[index % AVATAR_COLORS.length]
      } ${sizes[size]} ${className}`}
    >
      {[...name.trim()][0] ?? '؟'}
    </span>
  )
}

const VARIANTS = {
  primary:
    'bg-rose-600 text-white shadow-lg shadow-rose-600/20 hover:bg-rose-700 disabled:bg-rose-300 disabled:shadow-none',
  soft: 'bg-white/80 text-ink shadow-sm ring-1 ring-ink/5 hover:bg-white',
  ghost: 'text-ink-soft hover:bg-ink/5',
}

export function Button({ variant = 'primary', size = 'md', className = '', ...props }) {
  const sizes = {
    sm: 'min-h-11 px-4 py-2 text-sm rounded-xl',
    md: 'px-5 py-3 text-base rounded-2xl',
    lg: 'px-6 py-4 text-lg rounded-2xl',
  }
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 font-semibold transition duration-150 active:scale-[0.97] disabled:cursor-not-allowed ${VARIANTS[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  )
}

// Pinned to the bottom so the main buttons never need scrolling, even on small phones.
export function Actions({ children, pinned = true, className = '' }) {
  return (
    <div
      className={`-mx-5 mt-auto space-y-2.5 px-5 pt-5 pb-[max(1rem,env(safe-area-inset-bottom))] ${
        pinned ? 'sticky bottom-0 z-10 bg-linear-to-t from-cream from-70% to-transparent' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}

export function Screen({ children, className = '' }) {
  return (
    <main
      className={`relative mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pb-0 pt-[max(1.25rem,env(safe-area-inset-top))] ${className}`}
    >
      {children}
    </main>
  )
}

export function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-24 -right-20 size-72 rounded-full bg-rose-200/50 blur-3xl" />
      <div className="absolute top-1/3 -left-24 size-72 rounded-full bg-amber-200/50 blur-3xl" />
      <div className="absolute -bottom-24 right-0 size-80 rounded-full bg-sky-200/40 blur-3xl" />
    </div>
  )
}

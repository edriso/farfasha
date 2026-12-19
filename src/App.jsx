import { useEffect, useReducer, useRef, useState } from 'react'
import { ClosingActivity, ClosingNice, Farewell } from './components/Ending.jsx'
import { Players } from './components/Players.jsx'
import { RoundStart } from './components/RoundStart.jsx'
import { Turn } from './components/Turn.jsx'
import { Backdrop, Button } from './components/ui.jsx'
import { Welcome } from './components/Welcome.jsx'
import { loadState, reducer, saveState } from './game/engine.js'

export default function App() {
  const [state, rawDispatch] = useReducer(reducer, undefined, loadState)
  const [confirmEnd, setConfirmEnd] = useState(false)

  // Randomness and time are taken here so the reducer stays pure under StrictMode's double calls.
  const dispatch = (type, extra = {}) =>
    rawDispatch({ type, now: Date.now(), rand: [Math.random(), Math.random(), Math.random()], ...extra })

  useEffect(() => {
    saveState(state)
  }, [state])
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [state.phase, state.round])

  const screens = {
    welcome: <Welcome onStart={() => dispatch('GO_PLAYERS')} />,
    players: (
      <Players
        initial={state.players}
        onBack={() => dispatch('GO_WELCOME')}
        onStart={(players) => dispatch('START_GAME', { players })}
      />
    ),
    roundStart: (
      <RoundStart
        state={state}
        paused={confirmEnd}
        onReveal={() => dispatch('SHOW_QUESTION')}
        onEnd={() => setConfirmEnd(true)}
      />
    ),
    turn: (
      <Turn
        state={state}
        onAnswered={() => dispatch('ANSWERED')}
        onPass={() => dispatch('PASS')}
        onSkip={() => dispatch('SKIP_QUESTION')}
        onNext={() => dispatch('NEXT_QUESTION')}
        onEnd={() => setConfirmEnd(true)}
      />
    ),
    closingNice: <ClosingNice state={state} onNext={() => dispatch('NICE_NEXT')} />,
    closingActivity: (
      <ClosingActivity
        state={state}
        onChange={(activities) => dispatch('SET_ACTIVITIES', { activities })}
        onFinish={() => dispatch('FINISH')}
      />
    ),
    farewell: (
      <Farewell
        state={state}
        onPlayAgain={() => dispatch('PLAY_AGAIN')}
        onNewGame={() => dispatch('NEW_GAME')}
      />
    ),
  }

  return (
    <>
      <Backdrop />
      {screens[state.phase] ?? screens.welcome}
      {confirmEnd && (
        <ConfirmEnd
          onCancel={() => setConfirmEnd(false)}
          onConfirm={() => {
            setConfirmEnd(false)
            dispatch('END_GAME')
          }}
        />
      )}
    </>
  )
}

function ConfirmEnd({ onConfirm, onCancel }) {
  const confirmRef = useRef(null)

  useEffect(() => {
    confirmRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onCancel()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onCancel])

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/30 p-4 backdrop-blur-sm sm:items-center"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="end-title"
        className="w-full max-w-sm rounded-[2rem] bg-cream p-6 text-center shadow-2xl animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-5xl" aria-hidden="true">
          🏁
        </span>
        <h2 id="end-title" className="mt-2 font-display text-2xl font-extrabold">
          نختم القعدة؟
        </h2>
        <p className="mt-2 text-ink-soft">
          كل واحد هيقول حاجة حلوة اكتشفها عن التانيين، وبعدين نختار حاجة نعملها سوا.
        </p>
        <div className="mt-5 space-y-2">
          <Button ref={confirmRef} size="lg" className="w-full" onClick={onConfirm}>
            أيوه، يلا نختم 💛
          </Button>
          <Button variant="soft" className="w-full" onClick={onCancel}>
            لأ، نكمل شوية
          </Button>
        </div>
      </div>
    </div>
  )
}

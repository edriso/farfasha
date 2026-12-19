import { useCallback, useEffect, useReducer, useRef, useState } from 'react'
import { ClosingActivity, ClosingNice, Farewell } from './components/Ending.jsx'
import { Players } from './components/Players.jsx'
import { RoundStart } from './components/RoundStart.jsx'
import { SpecialOffer, SpecialRound } from './components/Special.jsx'
import { Turn } from './components/Turn.jsx'
import { Backdrop, Button } from './components/ui.jsx'
import { Welcome } from './components/Welcome.jsx'
import { RAND_COUNT, loadState, reducer, saveState } from './game/engine.js'

const PLAYING = new Set(['roundStart', 'turn', 'specialOffer', 'special', 'closingNice', 'closingActivity'])

export default function App() {
  const [state, rawDispatch] = useReducer(reducer, undefined, loadState)
  const [confirmEnd, setConfirmEnd] = useState(false)

  // Randomness and time are taken here so the reducer stays pure under StrictMode's double calls.
  const dispatch = useCallback(
    (type, extra = {}) =>
      rawDispatch({
        type,
        now: Date.now(),
        rand: Array.from({ length: RAND_COUNT }, Math.random),
        ...extra,
      }),
    [],
  )
  const reveal = useCallback(() => dispatch('SHOW_QUESTION'), [dispatch])
  const askEnd = () => setConfirmEnd(true)

  useWakeLock(PLAYING.has(state.phase))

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
        onReveal={reveal}
        onEnd={askEnd}
        onWrapUp={() => dispatch('END_GAME')}
        onKeepGoing={() => dispatch('DISMISS_WRAP_UP')}
        onSpecial={() => dispatch('OPEN_SPECIAL')}
      />
    ),
    turn: (
      <Turn
        state={state}
        onDone={() => dispatch('DONE')}
        onSwap={() => dispatch('SWAP_CARD')}
        onEnd={askEnd}
        onSpecial={() => dispatch('OPEN_SPECIAL')}
      />
    ),
    specialOffer: (
      <SpecialOffer
        state={state}
        onAccept={() => dispatch('SPECIAL_ACCEPT')}
        onDecline={() => dispatch('SPECIAL_DECLINE')}
        onEnd={askEnd}
      />
    ),
    special: <SpecialRound state={state} onDone={() => dispatch('DONE')} onEnd={askEnd} />,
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
        <h2 id="end-title" className="mt-2 font-display text-2xl font-extrabold">
          نختم القعدة؟
        </h2>
        <p className="mt-2 text-ink-soft">
          كل واحد هيقول حاجة حلوة اكتشفها عن التانيين، وبعدين نختار حاجة نعملها سوا.
        </p>
        <div className="mt-5 space-y-2">
          <Button ref={confirmRef} size="lg" className="w-full" onClick={onConfirm}>
            أيوه، يلا نختم
          </Button>
          <Button variant="soft" className="w-full" onClick={onCancel}>
            لأ، نكمل شوية
          </Button>
        </div>
      </div>
    </div>
  )
}

// Keeps the phone awake while it is being passed around; silently skipped where unsupported.
function useWakeLock(active) {
  useEffect(() => {
    if (!active || !('wakeLock' in navigator)) return
    let lock = null
    let stopped = false
    const request = async () => {
      try {
        const next = await navigator.wakeLock.request('screen')
        if (stopped) next.release()
        else lock = next
      } catch {
        // denied, e.g. low battery mode
      }
    }
    const onVisible = () => {
      if (document.visibilityState === 'visible') request()
    }
    request()
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      stopped = true
      document.removeEventListener('visibilitychange', onVisible)
      lock?.release()
    }
  }, [active])
}

import { CATEGORIES, STAGE_WEIGHTS } from '../data/categories.js'
import { QUESTIONS } from '../data/questions.js'

export const TARGET_MINUTES = 60
export const WRAP_UP_MINUTES = 45

export const initialState = {
  phase: 'welcome',
  players: [],
  startedAt: null,
  endedAt: null,
  round: 0,
  played: 0,
  starter: 0,
  offset: 0,
  statuses: [],
  question: null,
  usedIds: [],
  lastCategory: null,
  closingIndex: 0,
  activities: [],
}

export function elapsedMinutes(startedAt, now = Date.now()) {
  return startedAt ? Math.max(0, (now - startedAt) / 60000) : 0
}

// Time drives depth, but many quick rounds in a small group also move things along.
export function sessionProgress(startedAt, round, now) {
  const byTime = elapsedMinutes(startedAt, now) / 50
  const byRounds = Math.max(0, round - 1) / 14
  return Math.min(1, Math.max(byTime, byRounds))
}

export function stageFor(progress) {
  if (progress < 0.25) return 'warmup'
  if (progress < 0.65) return 'middle'
  return 'deep'
}

function weightedPick(entries, r) {
  const total = entries.reduce((sum, [, w]) => sum + w, 0)
  let roll = r * total
  for (const [key, w] of entries) {
    roll -= w
    if (roll < 0) return key
  }
  return entries[entries.length - 1][0]
}

export function pickQuestion(state, now, [r1, r2]) {
  let used = new Set(state.usedIds)
  if (used.size >= QUESTIONS.length) used = new Set()

  const unusedBy = (cat) => QUESTIONS.filter((q) => q.category === cat && !used.has(q.id))
  const stage = state.round <= 1 ? 'warmup' : stageFor(sessionProgress(state.startedAt, state.round, now))
  let entries = Object.entries(STAGE_WEIGHTS[stage]).filter(
    ([cat]) => cat !== state.lastCategory && unusedBy(cat).length > 0,
  )
  if (entries.length === 0) {
    entries = Object.keys(CATEGORIES)
      .filter((cat) => unusedBy(cat).length > 0)
      .map((cat) => [cat, 1])
  }
  if (entries.length === 0) {
    used = new Set()
    entries = Object.keys(CATEGORIES).map((cat) => [cat, 1])
  }

  const category = weightedPick(entries, r1)
  const pool = unusedBy(category)
  const question = pool[Math.floor(r2 * pool.length)]
  return { question, usedIds: [...used, question.id], lastCategory: category }
}

function startRound(state, now, rand) {
  const n = state.players.length
  let starter = Math.floor(rand[0] * n)
  if (n > 1 && state.round > 0 && starter === state.starter) starter = (starter + 1) % n
  const next = { ...state, round: state.round + 1, starter }
  return {
    ...next,
    ...pickQuestion(next, now, [rand[1], rand[2]]),
    phase: 'roundStart',
    offset: 0,
    statuses: state.players.map(() => 'pending'),
  }
}

export function currentPlayerIndex(state) {
  return (state.starter + state.offset) % state.players.length
}

function finishTurn(state, status, now, rand) {
  const idx = currentPlayerIndex(state)
  const statuses = state.statuses.map((s, i) => (i === idx ? status : s))
  const offset = state.offset + 1
  if (offset >= state.players.length) return startRound({ ...state, statuses }, now, rand)
  return { ...state, statuses, offset }
}

export function reducer(state, action) {
  const { now, rand } = action
  switch (action.type) {
    case 'GO_PLAYERS':
      return { ...state, phase: 'players' }
    case 'GO_WELCOME':
      return { ...state, phase: 'welcome' }
    case 'START_GAME':
      return startRound(
        { ...initialState, players: action.players, startedAt: now },
        now,
        rand,
      )
    case 'SHOW_QUESTION':
      return { ...state, phase: 'turn', played: state.played + 1 }
    case 'ANSWERED':
      return finishTurn(state, 'answered', now, rand)
    case 'PASS':
      return finishTurn(state, 'passed', now, rand)
    case 'SKIP_QUESTION':
      return { ...state, ...pickQuestion(state, now, rand) }
    case 'NEXT_QUESTION':
      return startRound(state, now, rand)
    case 'END_GAME':
      return { ...state, phase: 'closingNice', closingIndex: 0 }
    case 'NICE_NEXT': {
      const closingIndex = state.closingIndex + 1
      if (closingIndex >= state.players.length) return { ...state, phase: 'closingActivity' }
      return { ...state, closingIndex }
    }
    case 'SET_ACTIVITIES':
      return { ...state, activities: action.activities }
    case 'FINISH':
      return { ...state, phase: 'farewell', endedAt: now }
    case 'PLAY_AGAIN':
      return startRound({ ...initialState, players: state.players, startedAt: now }, now, rand)
    case 'NEW_GAME':
      return { ...initialState, players: state.players, phase: 'players' }
    default:
      return state
  }
}

const STORAGE_KEY = 'farfasha-session'

// Session storage only, so a refresh mid-game survives but nothing outlives the tab.
export function loadState() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY))
    if (saved && Array.isArray(saved.players)) return { ...initialState, ...saved }
  } catch {
    // ignore unreadable storage
  }
  return initialState
}

export function saveState(state) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // storage can be full or blocked; the game still works in memory
  }
}

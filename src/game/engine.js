import { CATEGORIES, STAGES } from '../data/categories.js'
import { QUESTIONS } from '../data/questions.js'

export const TARGET_MINUTES = 60
export const SPECIAL_MINUTES = 30
export const WRAP_UP_MINUTES = 45
export const RAND_COUNT = 32

export const initialState = {
  phase: 'welcome',
  players: [],
  startedAt: null,
  round: 0,
  starter: 0,
  starterBag: [],
  offset: 0,
  statuses: [],
  question: null,
  usedIds: [],
  lastCategory: null,
  specialOffered: false,
  specialDone: false,
  returnPhase: null,
  wrapUpOffered: false,
  closingIndex: 0,
  activities: [],
}

export function elapsedMinutes(startedAt, now = Date.now()) {
  return startedAt == null ? 0 : Math.max(0, (now - startedAt) / 60000)
}

export function stageAt(minutes) {
  return STAGES.find((s) => minutes < s.until)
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

export function pickQuestion(state, now, r1, r2) {
  let used = new Set(state.usedIds)
  if (used.size >= QUESTIONS.length) used = new Set()

  const unusedBy = (cat) => QUESTIONS.filter((q) => q.category === cat && !used.has(q.id))
  const { weights } = stageAt(elapsedMinutes(state.startedAt, now))
  let entries = Object.entries(weights).filter(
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

// A shuffled bag gives everyone the same number of starts, never the same person twice in a row.
function nextStarter(state, rand) {
  const n = state.players.length
  let bag = state.starterBag.filter((i) => i < n)
  if (bag.length === 0) {
    bag = [...Array(n).keys()]
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(rand[i] * (i + 1))
      ;[bag[i], bag[j]] = [bag[j], bag[i]]
    }
    if (n > 1 && state.round > 0 && bag[0] === state.starter) [bag[0], bag[1]] = [bag[1], bag[0]]
  }
  return { starter: bag[0], starterBag: bag.slice(1) }
}

function startRound(state, now, rand) {
  const next = { ...state, ...nextStarter(state, rand), round: state.round + 1 }
  const offerSpecial =
    !state.specialOffered && elapsedMinutes(state.startedAt, now) >= SPECIAL_MINUTES
  return {
    ...next,
    ...pickQuestion(next, now, rand[RAND_COUNT - 2], rand[RAND_COUNT - 1]),
    phase: offerSpecial ? 'specialOffer' : 'roundStart',
    returnPhase: 'roundStart',
    specialOffered: state.specialOffered || offerSpecial,
    offset: 0,
    statuses: state.players.map(() => 'pending'),
  }
}

export function currentPlayerIndex(state) {
  return (state.starter + state.offset) % state.players.length
}

function finishTurn(state, now, rand) {
  const idx = currentPlayerIndex(state)
  const statuses = state.statuses.map((s, i) => (i === idx ? 'done' : s))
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
      return startRound({ ...initialState, players: action.players, startedAt: now }, now, rand)
    case 'SHOW_QUESTION':
      return { ...state, phase: 'turn' }
    case 'DONE':
      if (state.phase === 'turn' && state.question.kind === 'group') return startRound(state, now, rand)
      return finishTurn(state, now, rand)
    case 'SWAP_CARD':
      if (state.offset > 0) return state
      return { ...state, ...pickQuestion(state, now, rand[0], rand[1]) }
    case 'OPEN_SPECIAL':
      // Only between rounds or before anyone answers, so no answers get thrown away.
      if (state.specialDone || state.offset > 0) return state
      return { ...state, phase: 'specialOffer', specialOffered: true, returnPhase: state.phase }
    case 'SPECIAL_ACCEPT':
      return {
        ...state,
        phase: 'special',
        specialDone: true,
        offset: 0,
        statuses: state.players.map(() => 'pending'),
        // Nobody answered this round's card yet, so it can come up again later.
        usedIds: state.usedIds.filter((id) => id !== state.question.id),
      }
    case 'SPECIAL_DECLINE':
      return { ...state, phase: state.returnPhase ?? 'roundStart' }
    case 'DISMISS_WRAP_UP':
      return { ...state, wrapUpOffered: true }
    case 'END_GAME':
      return { ...state, phase: 'closingNice', closingIndex: 0, wrapUpOffered: true }
    case 'NICE_NEXT': {
      const closingIndex = state.closingIndex + 1
      if (closingIndex >= state.players.length) return { ...state, phase: 'closingActivity' }
      return { ...state, closingIndex }
    }
    case 'SET_ACTIVITIES':
      return { ...state, activities: action.activities }
    case 'FINISH':
      return { ...state, phase: 'farewell' }
    case 'PLAY_AGAIN':
      return startRound({ ...initialState, players: state.players, startedAt: now }, now, rand)
    case 'NEW_GAME':
      return { ...initialState, players: state.players, phase: 'players' }
    default:
      return state
  }
}

const STORAGE_KEY = 'farfasha-session-v2'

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

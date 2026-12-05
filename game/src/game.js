// LETTERLINK — game state machine (written fresh for this game).
// One game = 10 puzzles. Each puzzle: five words, one shared missing letter.
// A wrong letter reports how many of the five it fits. Three wrong guesses
// in one puzzle lose a life; three lives; the game ends after 10 puzzles or
// when the lives run out. Score: 100 base + speed bonus + streak bonus.

import { buildGamePuzzles, fitsCount } from './words.js';

export const TOTAL_ROUNDS = 10;
export const MAX_WRONG = 3;
export const BASE_POINTS = 100;

function loadBest() {
  try {
    const raw = localStorage.getItem('letterlink-best');
    const n = raw === null ? 0 : parseInt(raw, 10);
    return Number.isFinite(n) ? n : 0;
  } catch {
    return 0;
  }
}

function saveBest(n) {
  try { localStorage.setItem('letterlink-best', String(n)); } catch { /* private mode */ }
}

export function createGame(seed) {
  const puzzles = buildGamePuzzles(seed);
  const state = {
    seed,
    puzzles,
    screen: 'title', // title | play | linked | over
    round: 0,
    lives: 3,
    score: 0,
    streak: 0,
    bestStreak: 0,
    solved: 0,
    failed: 0,
    tried: new Set(),
    wrongCount: 0,
    fitsByLetter: {}, // letter -> how many of the five it fits (wrong guesses)
    lastGuess: null, // { letter, fits, correct }
    chain: [], // link letters of consecutive solves; a lost life breaks it
    bestChain: [], // the longest chain this game, kept after a break
    chainPuzzles: [], // puzzle index behind each link in `chain`
    bestChainPuzzles: [], // puzzle indices behind the longest chain
    roundStart: 0,
    roundSeconds: 0,
    hintUsed: false,
    revealed: new Set(),
    lastGain: 0,
    best: loadBest(),
    listeners: [],
  };

  function emit() { for (const fn of state.listeners) fn(state); }
  function on(fn) { state.listeners.push(fn); }

  function current() { return state.puzzles[state.round]; }

  function start() {
    state.screen = 'play';
    state.round = 0;
    state.lives = 3;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.solved = 0;
    state.failed = 0;
    state.chain = [];
    state.bestChain = [];
    state.chainPuzzles = [];
    state.bestChainPuzzles = [];
    beginRound();
    emit();
  }

  function beginRound() {
    state.tried = new Set();
    state.wrongCount = 0;
    state.fitsByLetter = {};
    state.lastGuess = null;
    state.hintUsed = false;
    state.revealed = new Set();
    state.lastGain = 0;
    state.roundStart = Date.now();
    state.roundSeconds = 0;
  }

  /** Points for solving this puzzle now: base + speed + streak. */
  function solvePoints() {
    const seconds = Math.max(0, (Date.now() - state.roundStart) / 1000);
    const speed = Math.max(0, 60 - Math.round(seconds * 2));
    return BASE_POINTS + speed + state.streak * 25;
  }

  function guess(letter) {
    if (state.screen !== 'play') return null;
    if (state.wrongCount >= MAX_WRONG) return null; // puzzle failed, waiting for Next
    const L = String(letter).toUpperCase();
    if (!/^[A-Z]$/.test(L) || state.tried.has(L)) return null;
    state.tried.add(L);
    const puzzle = current();
    if (L === puzzle.answer) {
      const gain = solvePoints();
      state.roundSeconds = (Date.now() - state.roundStart) / 1000;
      state.score += gain;
      state.lastGain = gain;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      state.chain.push(L);
      state.chainPuzzles.push(state.round);
      if (state.streak === state.bestStreak) {
        state.bestChain = [...state.chain];
        state.bestChainPuzzles = [...state.chainPuzzles];
      }
      state.solved += 1;
      state.lastGuess = { letter: L, fits: 5, correct: true };
      state.screen = 'linked';
      if (state.score > state.best) { state.best = state.score; saveBest(state.best); }
      emit();
      return { correct: true, fits: 5, gain };
    }
    const fits = fitsCount(L, puzzle.patterns);
    state.fitsByLetter[L] = fits;
    state.wrongCount += 1;
    state.lastGuess = { letter: L, fits, correct: false };
    if (state.wrongCount >= MAX_WRONG) {
      state.failed += 1;
      state.streak = 0;
      state.chain = []; // a lost life breaks the chain
      state.chainPuzzles = [];
      state.lives -= 1;
      state.lastGuess = { letter: L, fits, correct: false, lostLife: true };
    }
    emit();
    return { correct: false, fits, lostLife: state.wrongCount >= MAX_WRONG };
  }

  function hint() {
    if (state.screen !== 'play' || state.hintUsed) return null;
    const puzzle = current();
    const hidden = puzzle.patterns.map((_, i) => i).filter((i) => !state.revealed.has(i));
    if (!hidden.length) return null;
    const idx = hidden[Math.floor(Math.random() * hidden.length)];
    state.revealed.add(idx);
    state.hintUsed = true;
    emit();
    return idx;
  }

  function next() {
    if (state.screen !== 'linked' && state.screen !== 'play') return;
    if (state.lives <= 0 || state.round + 1 >= Math.min(TOTAL_ROUNDS, state.puzzles.length)) {
      state.screen = 'over';
      emit();
      return;
    }
    state.round += 1;
    state.screen = 'play';
    beginRound();
    emit();
  }

  function restart() {
    start();
  }

  return { state, on, emit, start, guess, hint, next, restart, current };
}

// LETTERLINK probe — logic tests, no browser needed.
// Run: node tools/probe.mjs
import { buildGamePuzzles, fitsCount } from '../game/src/words.js';
import { createGame, TOTAL_ROUNDS, MAX_WRONG } from '../game/src/game.js';

let pass = 0, fail = 0;
function check(name, cond, extra = '') {
  if (cond) { pass++; }
  else { fail++; console.log('FAIL:', name, extra); }
}

// 1. Generator fairness across many seeds.
let puzzles = 0;
for (let seed = 1; seed <= 30; seed++) {
  const ps = buildGamePuzzles(seed);
  check(`seed ${seed} builds 10 puzzles`, ps.length === 10, `got ${ps.length}`);
  for (const p of ps) {
    puzzles++;
    let perfect = 0;
    for (let c = 0; c < 26; c++) {
      if (fitsCount(String.fromCharCode(65 + c), p.patterns) === 5) perfect++;
    }
    check('exactly one perfect letter', perfect === 1, JSON.stringify(p));
    check('answer fits 5', fitsCount(p.answer, p.patterns) === 5);
    check('at least one decoy fits 4', p.decoys.length > 0 && p.decoys.every((d) => fitsCount(d.letter, p.patterns) === 4));
    check('patterns have one blank each', p.patterns.every((x) => (x.text.match(/_/g) || []).length === 1));
  }
}

// 2. Full game walk-through with a fixed seed.
const game = createGame(1);
const s = game.state;
check('starts on title', s.screen === 'title');
game.start();
check('start -> play, round 0', s.screen === 'play' && s.round === 0);
check('3 lives, 0 score', s.lives === 3 && s.score === 0);

// Wrong decoy guess: fits 4, no life lost, key marked.
const p0 = game.current();
const decoy = p0.decoys[0].letter;
const r1 = game.guess(decoy);
check('decoy guess returns fits 4', r1 && !r1.correct && r1.fits === 4, JSON.stringify(r1));
check('wrongCount 1, lives still 3', s.wrongCount === 1 && s.lives === 3);
check('fitsByLetter recorded', s.fitsByLetter[decoy] === 4);
check('repeat guess rejected', game.guess(decoy) === null);
check('lowercase accepted', game.guess(decoy.toLowerCase()) === null); // already tried
// A wrong letter that fits 0.
const zero = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').find((L) => L !== p0.answer && fitsCount(L, p0.patterns) === 0 && !s.tried.has(L));
if (zero) {
  const r0 = game.guess(zero);
  check('zero-fit guess reports 0', r0 && r0.fits === 0, `letter ${zero}`);
}
// Hint reveals a word.
const h = game.hint();
check('hint reveals one word index', typeof h === 'number' && s.revealed.has(h));
check('second hint refused', game.hint() === null);
// Third wrong guess loses a life.
const wrongs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').filter((L) => L !== p0.answer && !s.tried.has(L));
game.guess(wrongs[0]);
check('3rd wrong loses a life', s.lives === 2 && s.failed === 1 && s.streak === 0, `lives ${s.lives}`);
check('no more guesses after failure', game.guess(wrongs[1]) === null);
game.next();
check('next -> round 1, play', s.screen === 'play' && s.round === 1);

// Solve the rest: answer every remaining puzzle first try.
let solved = 0;
while (s.screen === 'play') {
  const p = game.current();
  const res = game.guess(p.answer);
  check('answer solves', res && res.correct && res.gain >= 100, JSON.stringify(res));
  solved++;
  if (s.screen === 'linked') game.next();
  if (solved > 12) break;
}
check('all 10 rounds reached the end screen', s.screen === 'over', `screen ${s.screen} round ${s.round}`);
check('solved 9 of 10 (first failed)', s.solved === 9, `solved ${s.solved}`);
check('score > 900', s.score > 900, `score ${s.score}`);
check('best streak recorded', s.bestStreak >= 1);

// 3. Restart resets everything.
game.restart();
check('restart -> play round 0, fresh', s.screen === 'play' && s.round === 0 && s.score === 0 && s.lives === 3 && s.streak === 0);

// 4. Determinism: same seed, same puzzles.
const a = buildGamePuzzles(42).map((p) => p.patterns.map((x) => x.text).join('|')).join(';');
const b = buildGamePuzzles(42).map((p) => p.patterns.map((x) => x.text).join('|')).join(';');
check('same seed -> same puzzles', a === b);
const c = buildGamePuzzles(43).map((p) => p.patterns.map((x) => x.text).join('|')).join(';');
check('different seed -> different puzzles', a !== c);

// 5. Key word: the row that rules the decoy out.
for (let seed = 1; seed <= 10; seed++) {
  for (const p of buildGamePuzzles(seed)) {
    check('keyIndex is a valid row', Number.isInteger(p.keyIndex) && p.keyIndex >= 0 && p.keyIndex < 5, JSON.stringify(p.keyIndex));
    const keyPat = [p.patterns[p.keyIndex]];
    check('key word admits the answer', fitsCount(p.answer, keyPat) === 1);
    check('key word rules out a decoy', p.decoys.some((d) => fitsCount(d.letter, keyPat) === 0));
  }
}

// 6. The chain: grows on solves, breaks on a lost life, best kept.
const g2 = createGame(7);
const s2 = g2.state;
g2.start();
g2.guess(g2.current().answer);
check('chain gains the link letter on a solve', s2.chain.length === 1 && s2.chain[0] === g2.state.puzzles[0].answer, JSON.stringify(s2.chain));
check('chainPuzzles records the solved puzzle index', s2.chainPuzzles.length === 1 && s2.chainPuzzles[0] === 0, JSON.stringify(s2.chainPuzzles));
g2.next();
g2.guess(g2.current().answer);
g2.next();
g2.guess(g2.current().answer);
check('chain grows to 3 after 3 solves', s2.chain.length === 3, JSON.stringify(s2.chain));
check('chainPuzzles grows with the chain', s2.chainPuzzles.join(',') === '0,1,2', JSON.stringify(s2.chainPuzzles));
check('bestChain snapshots the 3-link chain', s2.bestChain.length === 3 && s2.bestChain.join('') === s2.chain.join(''));
check('bestChainPuzzles snapshots the 3 puzzles', s2.bestChainPuzzles.join(',') === '0,1,2', JSON.stringify(s2.bestChainPuzzles));
check('streak bonus still counts chain links', s2.streak === 3);
// Lose a life on the next puzzle: three wrong guesses.
g2.next();
const p4 = g2.current();
const bads = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').filter((L) => L !== p4.answer);
g2.guess(bads[0]); g2.guess(bads[1]); g2.guess(bads[2]);
check('lost life breaks the chain', s2.chain.length === 0 && s2.lives === 2);
check('lost life clears chainPuzzles too', s2.chainPuzzles.length === 0);
check('bestChain survives the break', s2.bestChain.length === 3);
check('bestChainPuzzles survives the break', s2.bestChainPuzzles.join(',') === '0,1,2');
g2.restart();
check('restart clears chain and bestChain', s2.chain.length === 0 && s2.bestChain.length === 0 && s2.bestStreak === 0);
check('restart clears chainPuzzles and bestChainPuzzles', s2.chainPuzzles.length === 0 && s2.bestChainPuzzles.length === 0);

console.log(`probe: ${pass} passed, ${fail} failed, ${puzzles} puzzles verified`);
process.exit(fail ? 1 : 0);

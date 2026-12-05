// LETTERLINK — DOM rendering (written fresh for this game).
// One accent (amber) for the link, green only for solved, red only for a
// wrong guess. Words render as letter tiles; the blank tile carries the
// amber link. The vertical link line joins the five rows.

import { WORDS } from './words.js';

const WORD_SET = new Set(WORDS);
function wordInList(w) { return WORD_SET.has(w); }

const ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

function hearts(n) {
  return '♥'.repeat(Math.max(0, n)) + '<span class="lost">' + '♥'.repeat(Math.max(0, 3 - n)) + '</span>';
}

/** The chain ladder: link letters of consecutive solves as BIG medallions
 *  on a vertical gold rail down the left side of the board — the chain IS
 *  the board's frame, so it reads at thumbnail size in every shot.
 *  Title shows a sample chain; play shows the live chain; the end screen
 *  shows the best chain of the game. One dashed slot marks the next link. */
function chainLadder(s) {
  let letters, label;
  if (s.screen === 'title') { letters = ['A', 'E', 'T']; label = 'CHAIN'; }
  else if (s.screen === 'over') { letters = s.bestChain; label = 'BEST CHAIN'; }
  else { letters = s.chain; label = 'CHAIN'; }
  const parts = [`<div class="ladlabel">${label}</div>`];
  letters.forEach((L, i) => {
    if (i > 0) parts.push('<div class="clink"></div>');
    parts.push(`<span class="link">${esc(L)}</span>`);
  });
  if (s.screen !== 'over') {
    if (letters.length > 0) parts.push('<div class="clink"></div>');
    parts.push('<span class="link next">?</span>');
  }
  if (letters.length === 0 && s.screen !== 'title') {
    parts.push('<span class="chainnote">solve to start the chain</span>');
  }
  return `<div class="ladder">${parts.join('')}</div>`;
}

/** The KEY card: the word that rules the decoy out, shown BIG on the right
 *  of the board — the strategy layer the old 13px pill never showed. */
function keyCard(s) {
  if (s.screen !== 'play' && s.screen !== 'linked') return '';
  const puzzle = s.puzzles[s.round];
  const p = puzzle.patterns[puzzle.keyIndex];
  const solved = s.screen === 'linked';
  const tiles = [...p.text].map((ch) => {
    if (ch === '_') {
      const filled = solved ? puzzle.answer : '';
      const cls = solved ? ' ksolved' : ' kblank';
      return `<span class="ktile${cls}">${filled}</span>`;
    }
    return `<span class="ktile">${esc(ch)}</span>`;
  }).join('');
  return `<div class="keycard">
    <div class="klabel">KEY</div>
    <div class="kword">${tiles}</div>
    <div class="knote">this word rules out the decoy</div>
  </div>`;
}

function topbar(s) {
  const round = s.screen === 'title' ? '–' : `${Math.min(s.round + 1, 10)}/10`;
  return `<header class="topbar">
    <div class="title">LETTERLINK</div>
    <div class="meta">PUZZLE ${round} &nbsp;·&nbsp; SCORE ${s.score} &nbsp;·&nbsp; STREAK ${s.streak} &nbsp;·&nbsp; <span class="hearts">${hearts(s.lives)}</span></div>
  </header>`;
}

function wordRow(p, i, solved, isRevealed, answer, flashLetter, flashFits) {
  const tiles = [];
  for (let j = 0; j < p.text.length; j++) {
    const ch = p.text[j];
    if (ch === '_') {
      // A wrong guess ghosts its letter into the blanks it fits, so the
      // player SEES which four words the decoy fits.
      const ghost = flashLetter && flashFits && flashFits[i] && !solved && !isRevealed;
      const filled = (solved || isRevealed) ? answer : '';
      const cls = solved ? ' solved' : isRevealed ? ' revealed' : ghost ? ' ghost' : '';
      tiles.push(`<span class="tile blank${cls}">${filled ? esc(filled) : ghost ? esc(flashLetter) : ''}</span>`);
    } else {
      tiles.push(`<span class="tile${solved ? ' solved' : ''}">${esc(ch)}</span>`);
    }
  }
  const flash = flashLetter && flashFits && flashFits[i] ? ' flash' : '';
  return `<div class="word${flash}" data-word="${i}">${tiles.join('')}</div>`;
}

function keyboard(s) {
  const puzzle = s.puzzles[s.round];
  const rows = ROWS.map((row) => {
    const keys = [...row].map((L) => {
      let cls = 'key';
      let badge = '';
      if (s.tried.has(L)) {
        if (s.screen === 'linked' && L === puzzle.answer) cls += ' correct';
        else {
          cls += ' tried';
          const g = s.fitsByLetter ? s.fitsByLetter[L] : null;
          if (g !== null && g !== undefined) badge = `<span class="fits">${g}/5</span>`;
        }
      }
      return `<button class="${cls}" data-letter="${L}">${L}${badge}</button>`;
    }).join('');
    return `<div class="krow">${keys}</div>`;
  }).join('');
  const hint = `<button class="key wide${s.hintUsed ? ' tried' : ''}" data-action="hint" ${s.hintUsed ? 'disabled' : ''}>HINT</button>`;
  return `<div class="kbd">${rows}<div class="krow">${hint}<button class="key wide" data-action="mute">SOUND ${s.muted ? 'OFF' : 'ON'}</button></div></div>`;
}

function feedbackLine(s) {
  if (s.screen === 'linked') {
    const chain = s.chain.length;
    return `<div class="feedback good">LINKED! <b>+${s.lastGain}</b> — ${s.lastGuess.letter} joins the chain · ${chain} link${chain === 1 ? '' : 's'}.</div>`;
  }
  if (s.wrongCount >= 3) {
    const a = s.puzzles[s.round].answer;
    return `<div class="feedback bad">Out of guesses — the link was <b>${a}</b>.</div>
      <div class="nextrow"><button class="bigbtn" data-action="next">NEXT PUZZLE →</button></div>`;
  }
  if (s.lastGuess && !s.lastGuess.correct) {
    const g = s.lastGuess;
    return `<div class="feedback"><b>DECOY</b> — ${g.letter} fits <b>${g.fits} of 5</b>. The KEY word rules it out.</div>`;
  }
  return `<div class="feedback">One letter fits all five words. Find it.</div>`;
}

function playScreen(s) {
  const puzzle = s.puzzles[s.round];
  const solved = s.screen === 'linked';
  const flashFits = s.lastGuess && !s.lastGuess.correct
    ? puzzle.patterns.map((p) => {
        const w = p.text.slice(0, p.blank) + s.lastGuess.letter + p.text.slice(p.blank + 1);
        return s.puzzles[s.round] && wordInList(w);
      })
    : null;
  const rows = puzzle.patterns.map((p, i) => {
    return wordRow(p, i, solved, s.revealed.has(i), puzzle.answer, s.lastGuess && !s.lastGuess.correct ? s.lastGuess.letter : null, flashFits);
  }).join('');
  return `${topbar(s)}
  <div class="playgrid">
    ${chainLadder(s)}
    <div class="playmid">
      <div class="words"><div class="linkline"></div>${rows}</div>
      ${feedbackLine(s)}
      ${keyboard(s)}
    </div>
    ${keyCard(s)}
  </div>`;
}

/** The LINK WALL: the words behind every link in the best chain — the end
 *  screen's empty bottom half, filled with content the player earned. */
function linkWall(s) {
  if (!s.bestChainPuzzles || s.bestChainPuzzles.length === 0) return '';
  const rows = s.bestChainPuzzles.map((idx, i) => {
    const puzzle = s.puzzles[idx];
    const words = puzzle.patterns.map((p) => p.text.replace('_', puzzle.answer)).join(' · ');
    return `<div class="wallrow"><span class="link">${esc(s.bestChain[i])}</span><span class="wallwords">${esc(words)}</span></div>`;
  }).join('');
  return `<div class="wall"><div class="walllabel">THE CHAIN'S WORDS — every link earned its words</div>${rows}</div>`;
}

function titleScreen(s) {
  return `${topbar(s)}
  <div class="titlewrap">
  ${chainLadder(s)}
  <div class="hero">
    <div class="tagline">Five words. <span class="amber">One letter.</span> One chain.</div>
    <div class="howto">
      <div class="howrow"><span class="n">1</span> Five words, one letter missing from each.</div>
      <div class="howrow"><span class="n">2</span> The <b>same letter</b> completes all five — find it.</div>
      <div class="howrow"><span class="n">3</span> The <b>KEY</b> word rules out the decoy. Every solve adds its letter to your chain — lose a life and the chain breaks.</div>
    </div>
    <div class="example">
      <div class="word"><span class="tile">B</span><span class="tile blank demo">A</span><span class="tile">T</span></div>
      <div class="word"><span class="tile">C</span><span class="tile blank demo">A</span><span class="tile">T</span></div>
      <div class="word"><span class="tile">H</span><span class="tile blank demo">A</span><span class="tile">T</span></div>
      <div class="word"><span class="tile">M</span><span class="tile blank demo">A</span><span class="tile">T</span></div>
      <div class="word"><span class="tile">R</span><span class="tile blank demo">A</span><span class="tile">T</span></div>
      <div class="excap">A links BAT · CAT · HAT · MAT · RAT</div>
    </div>
    <button class="bigbtn start" data-action="start">START — 10 PUZZLES</button>
    <div class="bestline">${s.best > 0 ? `Best score: <b>${s.best}</b>` : 'First game — good luck.'} &nbsp;·&nbsp; 3 lives · streaks multiply points</div>
  </div>
  </div>`;
}

function overScreen(s) {
  const grade = s.solved >= 9 ? 'Wordsmith!' : s.solved >= 7 ? 'Sharp linker!' : s.solved >= 5 ? 'Getting warm.' : 'The link got away.';
  return `${topbar(s)}
  <div class="overwrap">
  ${chainLadder(s)}
  <div class="hero over">
    <div class="tagline">${grade}</div>
    <div class="bigscore">${s.score}</div>
    <div class="stats">Solved <b>${s.solved} / 10</b> puzzles &nbsp;·&nbsp; Best streak <b>${s.bestStreak}</b> &nbsp;·&nbsp; Best score <b>${s.best}</b></div>
    <button class="bigbtn start" data-action="start">PLAY AGAIN</button>
    <div class="bestline">Tap a letter or type — M mutes sound</div>
  </div>
  </div>
  ${linkWall(s)}`;
}

export function render(app, s) {
  if (s.screen === 'title') app.innerHTML = titleScreen(s);
  else if (s.screen === 'over') app.innerHTML = overScreen(s);
  else app.innerHTML = playScreen(s);
}

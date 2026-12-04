// LETTERLINK — boot (written fresh for this game).
// Wires the game state to the DOM, keyboard + clicks, sound, and the
// screenshot staging used by ?shot=. No network, no storage beyond a
// best-score number in localStorage.

import { createGame } from './game.js';
import { render } from './render.js';
import { stageShot } from './shots.js';
import { sfx } from './audio.js';

const params = new URLSearchParams(location.search);
const seed = parseInt(params.get('seed') || '1', 10) || 1;
const shot = params.get('shot') || null;

const game = createGame(seed);
const app = document.getElementById('app');
let advanceTimer = null;

// Fit narrow screens: scale the fixed 1280x720 layout down. CSS cannot
// turn vw into the unitless number scale() needs, so it is done here.
function fit() {
  const s = Math.min(1, window.innerWidth / 1280);
  app.style.transform = s === 1 ? '' : `scale(${s})`;
  // Origin top LEFT: the 1280px box overflows a narrow viewport to the
  // right (auto margins resolve to 0), so centering the origin would push
  // the scaled layout off-screen.
  app.style.transformOrigin = 'top left';
}
fit();
window.addEventListener('resize', fit);

function draw() { render(app, game.state); }
game.on(draw);
draw();

if (shot) {
  stageShot(game, shot);
  draw();
} else {
  // After a link, move on by itself (a tap or any key also works).
  game.on((s) => {
    if (s.screen === 'linked') {
      clearTimeout(advanceTimer);
      advanceTimer = setTimeout(() => game.next(), 1600);
    }
  });
}

function actGuess(letter) {
  const res = game.guess(letter);
  if (!res) return;
  if (res.correct) sfx.link();
  else if (res.lostLife) sfx.wrong();
  else sfx.click();
}

app.addEventListener('click', (ev) => {
  const letterBtn = ev.target.closest('[data-letter]');
  if (letterBtn) { actGuess(letterBtn.dataset.letter); return; }
  const actionBtn = ev.target.closest('[data-action]');
  if (!actionBtn) return;
  const action = actionBtn.dataset.action;
  if (action === 'start') { sfx.click(); game.start(); }
  else if (action === 'next') { sfx.click(); game.next(); }
  else if (action === 'hint') {
    if (game.hint() !== null) sfx.hint();
  } else if (action === 'mute') {
    const muted = sfx.toggleMute();
    game.state.muted = muted;
    draw();
  }
});

document.addEventListener('keydown', (ev) => {
  if (ev.key === 'm' || ev.key === 'M') {
    game.state.muted = sfx.toggleMute();
    draw();
    return;
  }
  if (game.state.screen === 'linked' || game.state.screen === 'over') {
    if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      if (game.state.screen === 'linked') { clearTimeout(advanceTimer); game.next(); }
      else game.start();
    }
    return;
  }
  if (game.state.screen === 'title') {
    if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); game.start(); }
    return;
  }
  if (/^[a-zA-Z]$/.test(ev.key)) actGuess(ev.key);
  if (ev.key === 'h' || ev.key === 'H') {
    if (game.hint() !== null) sfx.hint();
  }
});

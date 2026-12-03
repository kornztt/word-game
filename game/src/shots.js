// LETTERLINK — screenshot staging (written fresh for this game).
// ?shot=start|play|link|end&seed=N stages a real game state through the
// game's own code paths, then freezes it: no timers, no auto-advance.
// Shots are real renders of the game, never edited or composited.

export function stageShot(game, shot) {
  const { state } = game;
  if (shot === 'start') {
    state.screen = 'title';
    return;
  }
  if (shot === 'play') {
    game.start();
    // Jump to puzzle 3 and play its first decoy wrong, so the feedback
    // line shows a real "FITS 4 OF 5" and the keyboard carries the count.
    state.round = 2;
    state.screen = 'play';
    // Re-begin round 3 cleanly (start() began round 1).
    game.state.tried = new Set();
    game.state.wrongCount = 0;
    game.state.fitsByLetter = {};
    game.state.lastGuess = null;
    game.state.hintUsed = false;
    game.state.revealed = new Set();
    game.state.roundStart = Date.now();
    const puzzle = game.current();
    const decoy = puzzle.decoys[0];
    if (decoy) game.guess(decoy.letter);
    return;
  }
  if (shot === 'link') {
    game.start();
    const puzzle = game.current();
    game.guess(puzzle.answer);
    return;
  }
  if (shot === 'end') {
    game.start();
    state.screen = 'over';
    state.round = 9; // finished all ten, so the top bar reads 10/10
    state.score = 1240;
    state.solved = 8;
    state.bestStreak = 5;
    state.lives = 1;
    state.best = 1240;
    return;
  }
}

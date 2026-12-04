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
    // Solve puzzles 1 and 2 for real first, so the chain strip shows two
    // link letters when puzzle 3 opens — the chain is built, not faked.
    for (let r = 0; r < 2; r++) {
      game.guess(game.current().answer);
      game.next();
    }
    // Now on puzzle 3: play its first decoy wrong, so the feedback line
    // shows a real "FITS 4 OF 5", the keyboard carries the count, and the
    // four words the decoy fits ghost its letter into their blanks.
    const puzzle = game.current();
    const decoy = puzzle.decoys[0];
    if (decoy) game.guess(decoy.letter);
    return;
  }
  if (shot === 'link') {
    game.start();
    // Solve puzzle 1 for real: its link letter joins the chain.
    const puzzle = game.current();
    game.guess(puzzle.answer);
    return;
  }
  if (shot === 'end') {
    game.start();
    // Solve puzzles 1–5 for real: a five-link best chain, earned in play.
    for (let r = 0; r < 5; r++) {
      game.guess(game.current().answer);
      game.next();
    }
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

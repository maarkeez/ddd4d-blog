// Boards for sagas/tessavar-devlog/improved-game-feel.
// Run: node boards/improved-game-feel.mjs
import { N, G, BAR_H, box, note, write } from '../sketch.mjs';

const col = (i) => i * (N + G);
const row = (i) => i * (N + G);

// Each point of friction in combat, and what changed.
function frictionAndFixes() {
  const top = BAR_H + 16, w = col(1) + N;
  const group = (i, title, problem, fix, rot) => {
    const x = i * (w + G + 22);
    return [
      box('grey', x, 0, w, BAR_H, title),
      note('red', x, top, problem, rot),
      note('green', x + col(1), top, fix),
    ].join('');
  };
  return [
    group(0, 'Following the action', 'Movement and effects hard to follow', 'Animations, visual cues, camera follows', -2),
    group(1, 'Seeing the options', 'Move tiles and targets blend in', 'More contrast for tiles and targets', 2),
  ].join('') + (() => {
    const x = 0, y = top + row(1);
    return [
      box('grey', x, y, w, BAR_H, 'Counting actions'),
      note('red', x, y + top, 'Long labels show only what remains', -2),
      note('green', x + col(1), y + top, 'Circles: filled left, outlined used'),
    ].join('');
  })();
}

write('ddd4d-blog/content/sagas/tessavar-devlog/improved-game-feel', {
  'friction-and-fixes': {
    alt: 'Three groups of a red problem note and a green fix note: following the action (movement and effects hard to follow, fixed with animations, visual cues and a camera that follows), seeing the options (move tiles and targets blend in, fixed with more contrast), and counting actions (long labels show only what remains, replaced by circles, filled for remaining and outlined for used).',
    svg: frictionAndFixes(),
  },
});

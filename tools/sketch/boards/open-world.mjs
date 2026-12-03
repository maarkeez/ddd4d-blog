// Boards for sagas/tessavar-devlog/open-world.
// Run: node boards/open-world.mjs
import { N, G, BAR_H, box, note, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// When the wandering Brain runs, in each mode.
function wanderingRhythm() {
  const top = BAR_H + 16, x2 = col(1) + 22;
  return [
    box('orange', 0, 0, N, BAR_H, 'Exploration'),
    note('grey', 0, top, 'Brain runs on a time-based schedule'),
    box('orange', x2, 0, col(3) + N, BAR_H, 'Battle'),
    note('grey', x2, top, 'Brain runs after each round'),
    note('yellow', x2 + col(1), top, 'Enemy wandered into engagement range'),
    note('blue', x2 + col(2), top, 'Takes its turn when eligible'),
    note('purple', x2 + col(3), top, 'Summons stay engaged until they vanish', 2),
  ].join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/open-world', {
  'wandering-rhythm': {
    alt: 'Under Exploration, the Brain runs on a time-based schedule. Under Battle, the Brain runs after each round, an enemy wanders into engagement range and takes its turn when eligible, and a purple rule says summons stay engaged until they vanish.',
    svg: wanderingRhythm(),
  },
});

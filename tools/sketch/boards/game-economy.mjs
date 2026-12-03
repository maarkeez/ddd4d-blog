// Boards for sagas/tessavar-devlog/game-economy.
// Run: node boards/game-economy.mjs
import { N, G, BAR_H, box, note, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// Four plans built in one day, then the shop redesign after playing it.
function fourSlices() {
  const top = BAR_H + 16, x2 = col(4) + 22;
  return [
    box('orange', 0, 0, col(3) + N, BAR_H, '20 October: four plans'),
    note('blue', col(0), top, 'A price, and nowhere to spend it'),
    note('blue', col(1), top, 'A merchant who only shows'),
    note('blue', col(2), top, 'Buying and selling, gold per unit'),
    note('blue', col(3), top, 'Teleport essence, 100 G'),
    box('grey', x2, 0, N, BAR_H, 'Two days later'),
    note('red', x2, top, 'Shop asked too much', 2),
  ].join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/game-economy', {
  'four-slices': {
    alt: 'Under an orange bar reading 20 October: four plans, four blue notes: a price and nowhere to spend it, a merchant who only shows, buying and selling with gold per unit, and the teleport essence for 100 G. Then, two days later, a red note: the shop asked too much.',
    svg: fourSlices(),
  },
});

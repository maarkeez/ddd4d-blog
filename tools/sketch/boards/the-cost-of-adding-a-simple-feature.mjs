// Boards for sagas/tessavar-devlog/the-cost-of-adding-a-simple-feature.
// Run: node boards/the-cost-of-adding-a-simple-feature.mjs
import { N, G, BAR_H, box, note, write } from '../sketch.mjs';

const col = (i) => i * (N + G);
const row = (i) => i * (N + G);

// The order in which the feature reached each system.
function howTheFeatureSpread() {
  return [
    note('blue', col(0), row(0), 'Terrain becomes an effect source'),
    note('grey', col(1), row(0), 'Battlefield grows to 16x16 with grass'),
    note('red', col(2), row(0), 'Sand-to-grass transitions look wrong', 2),
    note('green', col(3), row(0), 'Test reproduces it, bug fixed'),
    note('yellow', col(0), row(1), 'Water heals, lava damages'),
    note('red', col(1), row(1), 'The CPU knows nothing about terrain effects', -2),
    note('green', col(2), row(1), 'HealingNeed feeds WhereShouldMove'),
  ].join('');
}

// The CPU reasons about what a terrain does, not what it is called.
function consequencesNotNames() {
  const top = BAR_H + 16, x2 = col(2) + 40;
  return [
    box('red', 0, 0, col(1) + N, BAR_H, 'Not terrain-specific rules'),
    note('red', col(0), top, 'Water is good', -2),
    note('red', col(1), top, 'Lava is bad', 2),
    box('green', x2, 0, col(1) + N, BAR_H, 'The consequence'),
    note('grey', x2, top, 'HealingNeed: 0.0 to 1.0, from current and max health'),
    note('purple', x2 + col(1), top, 'Utility = healingNeed x healthEffect'),
  ].join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/the-cost-of-adding-a-simple-feature', {
  'how-the-feature-spread': {
    alt: 'Seven notes in two rows show how the feature spread: terrain becomes an effect source, the battlefield grows to 16x16 with grass, the sand-to-grass transitions look wrong (red), a test reproduces it and the bug is fixed, water heals and lava damages, the CPU knows nothing about terrain effects (red), and HealingNeed feeds WhereShouldMove.',
    svg: howTheFeatureSpread(),
  },
  'consequences-not-names': {
    alt: 'On the left, under a red bar reading not terrain-specific rules, two red notes: water is good, lava is bad. On the right, under a green bar reading the consequence, HealingNeed from 0.0 to 1.0, calculated from current and maximum health, and a purple note: utility equals healing need times health effect.',
    svg: consequencesNotNames(),
  },
});

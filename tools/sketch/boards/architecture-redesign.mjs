// Boards for sagas/tessavar-devlog/architecture-redesign.
// Run: node boards/architecture-redesign.mjs
import { N, G, BAR_H, box, note, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// What the report showed, then the steps that untangled it and kept it clean.
function oneCycleAtATime() {
  const top = BAR_H + 16;
  return [
    box('orange', col(0), 0, N * 2 + G, BAR_H, 'Make it visible'),
    note('red', col(0), top, '9 subdomains in one cycle', -2),
    note('red', col(1), top, '7 pairs import each other', 2),
    box('orange', col(2), 0, N * 2 + G, BAR_H, 'One cycle at a time'),
    note('blue', col(2), top, 'battle and battleUnit: request events'),
    note('blue', col(3), top, 'Six more pairs, one commit each'),
    box('orange', col(4), 0, N, BAR_H, 'Loot, twice'),
    note('blue', col(4), top, 'Dropped items move to lootDrop'),
    box('orange', col(5), 0, N, BAR_H, 'Guard it'),
    note('green', col(5), top, 'Cycle test, allowlist that only shrinks'),
  ].join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/architecture-redesign', {
  'one-cycle-at-a-time': {
    alt: 'Four orange bars. Make it visible: two red notes, 9 subdomains in one cycle and 7 pairs importing each other. One cycle at a time: battle and battleUnit untangled with Request events, then six more pairs, one commit each. Loot, twice: dropped items move to lootDrop. Guard it: a green note, a cycle test and an allowlist that only shrinks.',
    svg: oneCycleAtATime(),
  },
});

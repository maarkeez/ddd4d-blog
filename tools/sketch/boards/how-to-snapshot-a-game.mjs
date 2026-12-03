// Boards for sagas/tessavar-devlog/how-to-snapshot-a-game.
// Run: node boards/how-to-snapshot-a-game.mjs
import { N, G, BAR_H, box, note, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// Three ideas for a save: two dropped, one kept.
function threeWaysToSave() {
  const top = BAR_H + 16;
  return [
    box('grey', col(0), 0, N, BAR_H, 'Replay events?'),
    note('red', col(0), top, 'Any balance tweak breaks every save', -2),
    box('grey', col(1), 0, N, BAR_H, 'One object?'),
    note('red', col(1), top, 'One class tied to every subdomain', 2),
    box('orange', col(2), 0, N * 2 + G, BAR_H, 'Each snapshots itself'),
    note('green', col(2), top, '7 subdomains, their own JSON'),
    note('blue', col(3), top, 'save puts them under their keys'),
    box('orange', col(4), 0, N, BAR_H, 'Pin it'),
    note('green', col(4), top, 'A version, pinned by a fixture'),
  ].join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/how-to-snapshot-a-game', {
  'three-ways-to-save': {
    alt: 'Two grey ideas with red notes: replaying events, where any balance tweak breaks every save, and one object, a GameState class tied to every subdomain. Then the orange approach, each subdomain snapshots itself: 7 subdomains write their own JSON, and save puts them under their keys. Last, pin it: a version, pinned by a golden fixture.',
    svg: threeWaysToSave(),
  },
});

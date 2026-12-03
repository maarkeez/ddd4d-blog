// Boards for sagas/tessavar-devlog/quests-rules-then-one-then-many.
// Run: node boards/quests-rules-then-one-then-many.mjs
import { N, G, BAR_H, box, note, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// Three slices, and what the third one changed in the second.
function threeSlices() {
  const top = BAR_H + 16;
  return [
    box('orange', col(0), 0, N, BAR_H, '1. Rules'),
    note('blue', col(0), top, 'A quest in TOML, no view'),
    box('orange', col(1), 0, N * 2 + G, BAR_H, '2. One quest'),
    note('blue', col(1), top, 'Tracker and detail view'),
    note('blue', col(2), top, 'A card until Continue'),
    box('orange', col(3), 0, N * 3 + G * 2, BAR_H, '3. Many quests'),
    note('blue', col(3), top, 'Journal and three side quests'),
    note('red', col(4), top, 'The card had to go: a toast instead', 2),
    note('green', col(5), top, 'The player pins the tracked quest'),
  ].join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/quests-rules-then-one-then-many', {
  'three-slices': {
    alt: 'Three orange slices. 1, rules: a quest in TOML with no view. 2, one quest: the tracker and detail view, and an announcement card until Continue. 3, many quests: a journal and three side quests, a red note where the card had to go and became a toast, and a green note where the player pins the tracked quest.',
    svg: threeSlices(),
  },
});

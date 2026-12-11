// Boards for sagas/tessavar-devlog/four-placeholders-redrawn.
// Run: node boards/four-placeholders-redrawn.mjs
import { N, G, BAR_H, arrow, box, note, text, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// Before and after, one column per character, the hero as the size to match.
function fourCharacters() {
  const cast = [
    ['farmer', '16x16 at 2x, shared with the elder', '16x24, straw hat, white beard'],
    ['elder', '16x16 at 2x, shared with the farmer', '16x22, black moustache, hands on hips'],
    ['goat wizard', '16x16 at 2x', '19x28, purple robes, drawn by hand'],
    ['princess', '20x26, 15 colours, hair to the waist', '16x22, blonde bob, white crown'],
  ];
  const top = BAR_H + 12, row2 = top + N + G;
  return cast.map(([name, before, after], i) =>
    box('grey', col(i), 0, N, BAR_H, name) +
    note('red', col(i), top, before, i % 2 ? 1 : -1) +
    note('green', col(i), row2, after, i % 2 ? -1 : 1)).join('') +
    box('orange', col(4), 0, N, BAR_H, 'the hero') +
    note('grey', col(4), row2, '16x24, the size to match', 1);
}

// The drawing loop, and the lesson folded back into the guide.
function drawingInRounds() {
  const y = N / 2;
  return `<path d="M0,-60 L${col(3) + N},${N + 60}" stroke="none"/>` +
    note('grey', col(0), 0, 'ALttP style guide: 37 sprites measured', -1) +
    note('blue', col(1), 0, 'Draw a draft', 1) +
    note('green', col(2), 0, 'Review sheet: 1x, 2x, 4x on grass, next to the hero', -1) +
    note('purple', col(3), 0, 'Fold what it taught into the guide', 2) +
    arrow(col(0) + N + 4, y, col(1) - 6, y) +
    arrow(col(1) + N + 4, y, col(2) - 6, y) +
    arrow(col(2) + N + 4, y, col(3) - 6, y) +
    arrow(col(2) + N / 2, N + 6, col(1) + N / 2, N + 6, -40) +
    text(col(1) + N + G / 2, N + 52, "what's off? next round", { size: 17 }) +
    arrow(col(3) + N / 2, -6, col(0) + N / 2, -6, 50) +
    text(col(1) + N + G / 2, -38, 'next character', { size: 17 });
}

write('ddd4d-blog/content/sagas/tessavar-devlog/four-placeholders-redrawn', {
  'four-characters': {
    alt: 'Four characters before and after. Farmer and elder: one shared 16x16 sprite at 2x, now a 16x24 farmer in a straw hat with a white beard and a 16x22 elder with a black moustache. Goat wizard: 16x16 at 2x, now 19x28 in purple robes. Princess: 20x26 with 15 colours, now 16x22 with a blonde bob and a white crown. The 16x24 hero is the size to match.',
    svg: fourCharacters(),
  },
  'drawing-in-rounds': {
    alt: 'The drawing loop. The ALttP style guide leads to a draft, the draft to a review sheet at 1x, 2x and 4x on grass next to the hero, and the sheet back to the next round. When a character is done, what it taught is folded back into the guide for the next character.',
    svg: drawingInRounds(),
  },
});

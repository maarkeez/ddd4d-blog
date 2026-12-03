// Boards for sagas/tessavar-devlog/speaking-the-same-language.
// Run: node boards/speaking-the-same-language.mjs
import { N, G, BAR_H, box, write } from '../sketch.mjs';

// Four words, one meaning each, after the later sections moved them.
function earlierWordsMoved() {
  const row = (i) => i * (BAR_H + 14), wordW = 150, meanW = 2 * (N + G) + N + 40;
  const words = [
    ['Restore', 'a battle unit getting mana back'],
    ['Load', 'taking a save back into play'],
    ['Pause', 'the pause screen'],
    ['Interrupt', 'a battle stopping the party exploring'],
  ];
  return words.map(([w, m], i) =>
    box('blue', 0, row(i), wordW, BAR_H, w, i % 2 ? 0.6 : -0.6) +
    box('grey', wordW + G, row(i), meanW, BAR_H, m)).join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/speaking-the-same-language', {
  'earlier-words-moved': {
    alt: 'Four words, each in a blue box with its one meaning beside it. Restore: a battle unit getting mana back. Load: taking a save back into play. Pause: the pause screen. Interrupt: a battle stopping the party exploring.',
    svg: earlierWordsMoved(),
  },
});

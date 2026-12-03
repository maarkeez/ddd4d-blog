// Boards for sagas/tessavar-devlog/one-place-for-the-thumb.
// Run: node boards/one-place-for-the-thumb.mjs
import { N, G, BAR_H, box, note, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// Four answers to the hole left by the buttons. Spread won.
function theHoleLeftBehind() {
  const top = BAR_H + 16;
  return [
    box('orange', 0, 0, col(3) + N, BAR_H, 'What goes in the hole?'),
    note('red', col(0), top, 'Longer text: a blank band', -2),
    note('red', col(1), top, 'Shrink: a gap above the row', 1),
    note('red', col(2), top, 'Grow: almost nothing added', -1),
    note('green', col(3), top, 'Spread: same height, even gaps', 2),
  ].join('');
}

// The action row: buttons share the whole width, the first one on the left.
function sharingTheWidth() {
  const W = 3 * N + 2 * G, H = BAR_H, gap = 12, row = (i) => i * (H + 16);
  const split = (n) => (W - gap * (n - 1)) / n;
  const two = split(2), three = split(3);
  return [
    box('grey', 0, row(0), W, H, 'Back'),
    box('grey', 0, row(1), two, H, 'Back'),
    box('red', two + gap, row(1), two, H, 'Abandon'),
    box('grey', 0, row(2), three, H, 'Leave'),
    box('grey', three + gap, row(2), three, H, 'Sell'),
    box('blue', 2 * (three + gap), row(2), three, H, 'Buy'),
  ].join('');
}

// What each colour of the row means, with the buttons that wear it.
function sameMeaning() {
  const lw = 200, g = 10, h = BAR_H, row = (i) => i * (h + 14);
  const bw = (b) => Math.max(80, b.length * 9.5 + 24);
  const rows = [
    ['grey', 'Grey: the default', ['Back', 'Leave', 'Sell']],
    ['blue', 'Blue: the main action', ['Finish turn', 'Give', 'Buy', 'Consume', 'Equip']],
    ['red', "Red: can't be undone", ['Abandon', 'Quit to the menu', 'Discard']],
  ];
  return rows.map(([c, label, buttons], i) =>
    box(c, 0, row(i), lw, h, label, i % 2 ? 0.8 : -0.8) +
    buttons.map((b, j) => box(c, lw + 18 + buttons.slice(0, j).reduce((a, x) => a + bw(x) + g, 0), row(i), bw(b), h, b)).join('')).join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/one-place-for-the-thumb', {
  'sharing-the-width': {
    alt: 'Three action rows of the same width. A lone Back fills the whole row. Back and Abandon, in red, share it in halves. Leave, Sell and Buy, in blue, share it in thirds. The first button always starts on the left.',
    svg: sharingTheWidth(),
  },
  'the-hole-left-behind': {
    alt: 'Under an orange bar asking what goes in the hole, three red notes: a longer description leaves a blank band, shrinking leaves a gap above the row, growing adds almost nothing. A green note: spread, the panel keeps its height and evens out its gaps.',
    svg: theHoleLeftBehind(),
  },
  'same-place-same-meaning': {
    alt: 'Three colours of the action row. Grey, the default: Back, Leave, Sell. Blue, the main action: Finish turn, Give, Buy, Consume, Equip. Red, can not be undone: Abandon, Quit to the menu, Discard.',
    svg: sameMeaning(),
  },
});

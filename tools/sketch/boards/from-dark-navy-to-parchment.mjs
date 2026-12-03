// Boards for sagas/tessavar-devlog/from-dark-navy-to-parchment.
// Run: node boards/from-dark-navy-to-parchment.mjs
import rough from 'roughjs';
import { BAR_H, box, text, write } from '../sketch.mjs';

const gen = rough.generator();
let seed = 41;

// A hand-drawn swatch in an exact colour, with a sample label drawn in it.
function swatch(x, y, w, h, fill, stroke, label, ink, size) {
  const d = gen.rectangle(x, y, w, h, { seed: seed++, roughness: 0.9, strokeWidth: 2.2, stroke, fill, fillStyle: 'solid' });
  const p = gen.toPaths(d).map((q) => `<path d="${q.d.replace(/-?\d+\.\d+/g, (n) => (+n).toFixed(1))}" fill="${q.fill || 'none'}" stroke="${q.stroke || 'none'}" stroke-width="${q.strokeWidth || 0}" stroke-linecap="round"/>`).join('');
  return p + `<text x="${x + w / 2}" y="${y + h / 2 + size * 0.35}" font-size="${size}" fill="${ink}" text-anchor="middle" font-family="sans-serif">${label}</text>`;
}

// The HUD as it came, before anyone designed it.
function theOldLook() {
  const lw = 130, sw = 170, dw = 270, g = 14, row = (i) => i * (BAR_H + 12);
  const rows = [
    ['Panel', '#171725', '#363650', '', '#ffffff', 10, '#171725, stroke #363650'],
    ['Name', '#171725', '#363650', 'Knight', '#ffffff', 18, 'white, default font, 18 px'],
    ['HP and MP', '#171725', '#363650', 'HP 40/100', '#6C6C88', 10, '#6C6C88, default font, 10 px'],
    ['Finish turn', '#0088FF', '#0066cc', 'Finish turn', '#ffffff', 15, '#0088FF, white label'],
    ['Background', '#2b2b2b', '#555555', '', '#ffffff', 10, '#2b2b2b'],
  ];
  return rows.map(([l, fill, stroke, sample, ink, size, desc], i) =>
    box('grey', 0, row(i), lw, BAR_H, l) +
    swatch(lw + g, row(i), sw, BAR_H, fill, stroke, sample, ink, size) +
    box('grey', lw + sw + 2 * g, row(i), dw, BAR_H, desc)).join('');
}

// Five sizes replace every view's own.
function theTypeScale() {
  const steps = [['CAPTION', 12], ['BODY', 15], ['NAME', 18], ['TITLE', 22], ['DISPLAY', 40]];
  let y = 0;
  const lines = steps.map(([n, s]) => {
    y += s * 1.1 + 14;
    return text(0, y, `${n} ${s}`, { size: s, anchor: 'start' });
  }).join('');
  // An invisible path, so the viewBox includes the text.
  return `<path d="M0,0 L250,${y + 6}" stroke="none"/>` + lines + box('orange', 270, (y - 124) / 2, 124, 124, 'Nothing goes under 12 px', 2);
}

write('ddd4d-blog/content/sagas/tessavar-devlog/from-dark-navy-to-parchment', {
  'the-old-look': {
    alt: 'The old HUD, row by row with swatches. Panel: #171725 with a #363650 stroke. Name: white, default font, 18 px. HP and MP: #6C6C88, default font, 10 px. Finish turn: #0088FF with a white label. Background: #2b2b2b.',
    svg: theOldLook(),
  },
  'the-type-scale': {
    alt: 'The type scale drawn at its own sizes: CAPTION 12, BODY 15, NAME 18, TITLE 22 and DISPLAY 40, beside an orange note: nothing goes under 12 px.',
    svg: theTypeScale(),
  },
});

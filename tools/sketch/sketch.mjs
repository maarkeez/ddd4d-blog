// sketch: hand-drawn SVG diagrams for the DDD4D blog (Excalidraw look, Excalifont).
// A board file in ./boards/ imports these helpers, draws, and calls write().
// Embed the result in a post with {{< sketch src="<name>.svg" >}}.
import rough from 'roughjs';
import fs from 'node:fs';
import path from 'node:path';

const W = JSON.parse(fs.readFileSync(new URL('./widths.json', import.meta.url)));
const gen = rough.generator();

// Excalidraw palette: fill, stroke, and a darker ink for readable text.
export const COLORS = {
  yellow: { fill: '#ffec99', stroke: '#f08c00', ink: '#9c4f00' },
  blue:   { fill: '#a5d8ff', stroke: '#1971c2', ink: '#0f4c8a' },
  purple: { fill: '#eebefa', stroke: '#9c36b5', ink: '#6a1f7d' },
  green:  { fill: '#b2f2bb', stroke: '#2f9e44', ink: '#1d6b2e' },
  orange: { fill: '#ffd8a8', stroke: '#fd7e14', ink: '#a8460a' },
  red:    { fill: '#ffc9c9', stroke: '#e03131', ink: '#a51d1d' },
  grey:   { fill: '#e9ecef', stroke: '#868e96', ink: '#495057' },
  white:  { fill: '#fffdf8', stroke: '#a68a64', ink: '#5c4630' }, // warm paper white, for story map personas
};
// Event Storming names for the colours.
const ALIAS = { event: 'yellow', command: 'blue', policy: 'purple', view: 'green', entity: 'orange', actor: 'yellow', hotspot: 'red' };

export const N = 124;       // sticky note size
export const G = 18;        // gap between notes
export const BAR_H = 46;    // height of a bar (entity, activity, ...)
export const ACTOR_W = 132; // width of an actor (figure + name)

let seed = 7;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const textWidth = (s, size) => [...s].reduce((a, c) => a + (W[c] ?? 0.5), 0) * size;

function wrap(text, maxW, size) {
  const lines = [];
  let cur = '';
  for (const w of text.split(' ')) {
    const t = cur ? cur + ' ' + w : w;
    if (textWidth(t, size) <= maxW || !cur) cur = t;
    else { lines.push(cur); cur = w; }
  }
  return cur ? [...lines, cur] : lines;
}

function fit(text, maxW, maxH, size = 19) {
  for (let s = size; s >= 13; s--) {
    const lines = wrap(text, maxW, s);
    if (lines.every((l) => textWidth(l, s) <= maxW) && lines.length * s * 1.22 <= maxH) return { lines, size: s };
  }
  return { lines: wrap(text, maxW, 13), size: 13 };
}

function paths(drawable) {
  return gen.toPaths(drawable).map((p) => {
    const d = p.d.replace(/-?\d+\.\d+/g, (n) => (+n).toFixed(1));
    const sw = p.stroke && p.stroke !== 'none' ? ` stroke-width="${p.strokeWidth}"` : '';
    return `<path d="${d}" fill="${p.fill || 'none'}" stroke="${p.stroke || 'none'}"${sw} stroke-linecap="round" stroke-linejoin="round"/>`;
  }).join('');
}

const roundedRect = (x, y, w, h, r) =>
  `M${x + r},${y} L${x + w - r},${y} Q${x + w},${y} ${x + w},${y + r} L${x + w},${y + h - r} ` +
  `Q${x + w},${y + h} ${x + w - r},${y + h} L${x + r},${y + h} Q${x},${y + h} ${x},${y + h - r} ` +
  `L${x},${y + r} Q${x},${y} ${x + r},${y} Z`;

/** Free text in the page's text colour. */
export function text(x, y, str, { size = 19, anchor = 'middle' } = {}) {
  return `<text x="${x}" y="${y}" font-size="${size}" fill="currentColor" text-anchor="${anchor}">${esc(str)}</text>`;
}

/** A sticky note or bar. color: a COLORS name or an Event Storming alias. rot: degrees. */
export function box(color, x, y, w, h, label = '', rot = 0) {
  const c = COLORS[ALIAS[color] ?? color];
  const d = gen.path(roundedRect(x, y, w, h, Math.min(18, h / 4)), {
    seed: seed++, roughness: 0.9, bowing: 1, strokeWidth: 2.2, stroke: c.stroke, fill: c.fill, fillStyle: 'solid',
  });
  const { lines, size } = fit(label, w - 14, h - 14);
  const lh = size * 1.22, top = y + h / 2 - (lines.length * lh) / 2 + size * 0.86;
  const t = lines.map((l, i) => `<text x="${x + w / 2}" y="${(top + i * lh).toFixed(1)}" font-size="${size}" fill="${c.ink}" text-anchor="middle">${esc(l)}</text>`).join('');
  const tr = rot ? ` transform="rotate(${rot} ${x + w / 2} ${y + h / 2})"` : '';
  return `<g${tr}>${paths(d)}${t}</g>`;
}

/** A square sticky note. */
export const note = (color, x, y, label, rot = 0) => box(color, x, y, N, N, label, rot);

/** A person: stick figure on top of a name bar (yellow unless color is given), N tall in total. */
export function actor(x, y, name, color = 'actor') {
  const o = { seed: seed++, roughness: 0.8, strokeWidth: 2.4, stroke: 'currentColor' };
  const cx = x + ACTOR_W / 2, t = y + 2;
  const head = gen.ellipse(cx, t + 18, 36, 40, o);
  const body = gen.path(`M${cx - 5},${t + 37} C${cx - 26},${t + 46} ${cx - 38},${t + 72} ${cx - 38},${t + 82} ` +
    `L${cx + 36},${t + 81} C${cx + 34},${t + 68} ${cx + 24},${t + 46} ${cx + 5},${t + 37}`, o);
  return `<g>${paths(head)}${paths(body)}</g>` + box(color, x, y + N - 40, ACTOR_W, 40, name);
}

/** A light grey dotted arrow. Use only where a path diverges. bend curves it (px, either sign). */
export function arrow(x1, y1, x2, y2, bend = 0) {
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
  const cx = (x1 + x2) / 2 - (dy / len) * bend, cy = (y1 + y2) / 2 + (dx / len) * bend;
  const tl = Math.hypot(x2 - cx, y2 - cy), ux = (x2 - cx) / tl, uy = (y2 - cy) / tl;
  const h = (s) => `${(x2 - ux * 10 - uy * s).toFixed(1)},${(y2 - uy * 10 + ux * s).toFixed(1)}`;
  return `<g fill="none" stroke="#868e96" stroke-width="2" stroke-linecap="round">` +
    `<path d="M${x1},${y1} Q${cx.toFixed(1)},${cy.toFixed(1)} ${x2},${y2}" stroke-dasharray="1 6"/>` +
    `<path d="M${h(6)} L${x2},${y2} L${h(-6)}"/></g>`;
}

/** Write each board as <dir>/<name>.svg. boards: { name: { alt, svg } }. dir is relative to the repo root. */
export function write(dir, boards) {
  const out = path.resolve(new URL('../..', import.meta.url).pathname, dir);
  fs.mkdirSync(out, { recursive: true });
  for (const [name, b] of Object.entries(boards)) {
    const xy = [...b.svg.matchAll(/[MLQC ,](-?\d+(?:\.\d+)?)[ ,](-?\d+(?:\.\d+)?)/g)].map((m) => [+m[1], +m[2]]);
    const xs = xy.map((p) => p[0]), ys = xy.map((p) => p[1]), pad = 14;
    const vb = [Math.min(...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) - Math.min(...xs) + 2 * pad, Math.max(...ys) - Math.min(...ys) + 2 * pad].map(Math.round);
    fs.writeFileSync(path.join(out, `${name}.svg`),
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" width="${vb[2]}" height="${vb[3]}" role="img" ` +
      `aria-labelledby="${name}-title" font-family="Excalifont, 'Segoe Print', 'Comic Sans MS', cursive">` +
      `<title id="${name}-title">${esc(b.alt)}</title>${b.svg}</svg>\n`);
    console.log(`${path.relative(process.cwd(), path.join(out, name))}.svg  ${vb[2]}x${vb[3]}`);
  }
}

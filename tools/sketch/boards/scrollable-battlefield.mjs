// Boards for sagas/tessavar-devlog/scrollable-battlefield.
// Run: node boards/scrollable-battlefield.mjs
import { box, text, write } from '../sketch.mjs';

// The grid (480x480) is bigger than the fixed viewport (384x384) and moves inside it.
// Drawn at half scale: 240 for the grid, 192 for the viewport.
function windowOntoTheMap() {
  const gx = 0, gy = 0, g = 240, v = 180, vx = 30, vy = 18;
  return [
    box('grey', gx, gy, g, g),
    box('blue', vx, vy, v, v, 'viewport: clipContainer, 8x8 tiles visible, 384x384'),
    text(gx + g / 2, gy + g - 10, 'battlefieldGrid: 10x10, 480x480', { size: 15 }),
    box('green', g + 40, 40, 210, 70, 'Drag moves the grid inside'),
    box('green', g + 40, 130, 210, 70, 'Clamped: no empty gap at the edges'),
  ].join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/scrollable-battlefield', {
  'window-onto-the-map': {
    alt: 'A blue viewport of 384 by 384 pixels showing 8x8 tiles sits inside a larger grey battlefield grid of 10x10 tiles, 480 by 480 pixels. Green notes say that dragging moves the grid inside the viewport, clamped so there is no empty gap at the edges.',
    svg: windowOntoTheMap(),
  },
});

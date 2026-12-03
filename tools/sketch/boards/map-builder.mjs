// Boards for sagas/tessavar-devlog/map-builder.
// Run: node boards/map-builder.mjs
import { N, G, BAR_H, box, note, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// Measurements for a 128 x 128 map on the JVM.
function largeMapTimings() {
  const top = BAR_H + 16;
  return [
    box('red', col(0), 0, col(1) + N, BAR_H, 'A button for every tile'),
    note('red', col(0), top, '1.8 s to display', -2),
    note('red', col(1), top, '135 to 600 ms per frame', 2),
    box('grey', col(2), 0, N, BAR_H, 'Hide off-screen'),
    note('grey', col(2), top, 'About 25 ms per frame'),
    box('green', col(3), 0, col(1) + N, BAR_H, 'Viewport + 1-tile margin'),
    note('green', col(3), top, '6 ms to display'),
    note('green', col(4), top, '1.3 ms per frame'),
  ].join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/map-builder', {
  'large-map-timings': {
    alt: 'Timings for a 128 by 128 map: with a button for every tile, display took 1.8 seconds and a frame 135 to 600 milliseconds; hiding off-screen tiles brought a frame to about 25 milliseconds; creating only the viewport plus a one-tile margin brought display to 6 milliseconds and a frame to 1.3 milliseconds.',
    svg: largeMapTimings(),
  },
});

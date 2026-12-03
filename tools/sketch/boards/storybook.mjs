// Boards for sagas/tessavar-devlog/storybook.
// Run: node boards/storybook.mjs
import { N, G, BAR_H, box, note, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// Three phases: a skeleton, 38 views to zero, then using it.
function threePhases() {
  const top = BAR_H + 16;
  return [
    box('orange', col(0), 0, N * 2 + G, BAR_H, 'Skeleton and a link'),
    note('blue', col(0), top, 'One health bar: full, half, empty'),
    note('blue', col(1), top, 'A URL per story, Controls, Actions'),
    box('orange', col(2), 0, N * 2 + G, BAR_H, '38 views to zero'),
    note('red', col(2), top, 'Five views took domain objects', -2),
    note('blue', col(3), top, 'A view may not import the domain'),
    box('orange', col(4), 0, N * 2 + G, BAR_H, 'Using it'),
    note('blue', col(4), top, 'Zoom, pinch, search ~178 stories'),
    note('green', col(5), top, 'Faded beats see-through'),
  ].join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/storybook', {
  'three-phases': {
    alt: 'Three orange bars. Skeleton and a link: one health bar, full, half and empty, then a URL per story with Controls and Actions. 38 views to zero: a red note, five views took domain objects, then the rule that a view may not import the domain. Using it: zoom, pinch and search across about 178 stories, and a green note, faded beats see-through for disabled buttons.',
    svg: threePhases(),
  },
});

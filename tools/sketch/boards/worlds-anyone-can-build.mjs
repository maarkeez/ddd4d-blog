// Boards for sagas/tessavar-devlog/worlds-anyone-can-build.
// Run: node boards/worlds-anyone-can-build.mjs
import { BAR_H, box, write } from '../sketch.mjs';

// From Export to the Community worlds list, through a pull request.
function thePathOfOneWorld() {
  const w = 108, h = 150, g = 12, x = (i) => i * (w + g), top = BAR_H + 16;
  const span = (i, n) => [x(i), n * w + (n - 1) * g];
  const [b0, bw0] = span(0, 2), [b1, bw1] = span(2, 3), [b2, bw2] = span(5, 1);
  return [
    box('orange', b0, 0, bw0, BAR_H, 'World builder'),
    box('orange', b1, 0, bw1, BAR_H, 'GitHub'),
    box('orange', b2, 0, bw2, BAR_H, 'The game'),
    box('blue', x(0), top, w, h, 'Export: the-sunken- keep.toml is saved', -1),
    box('blue', x(1), top, w, h, 'How to share: opens the contributing guide', 1),
    box('blue', x(2), top, w, h, 'Web upload into resources/ world/, no git needed', -1),
    box('purple', x(3), top, w, h, 'CI: world version, playable, named after its world, a real game set up in it', 1),
    box('purple', x(4), top, w, h, 'Review: I read it, and merge it', -1),
    box('green', x(5), top, w, h, 'Next deploy: Community worlds lists "The Sunken Keep, by <author>"', 2),
  ].join('');
}

// The pill at the bottom of the world builder.
function theFloatingToolbar() {
  const h = 58, pad = 10, bw = 104, g = 10, inner = h - 2 * pad;
  const W = pad + bw + g * 2 + 3 * bw + 2 * g + pad;
  const x = (i) => pad + bw + 2 * g + i * (bw + g);
  return [
    box('grey', 0, 0, W, h, ''),
    box('orange', pad, pad, bw, inner, 'Brush'),
    box('blue', x(0), pad, bw, inner, 'Paint'),
    box('blue', x(1), pad, bw, inner, 'Fill'),
    box('blue', x(2), pad, bw, inner, 'Erase'),
  ].join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/worlds-anyone-can-build', {
  'the-path-of-one-world': {
    alt: 'Six steps under three orange bars. World builder: Export saves the-sunken-keep.toml, and How to share opens the contributing guide. GitHub: a web upload into resources/world/ with no git needed, CI checks the world version, that it is playable, named after its world and that a real game sets up in it, and I review and merge it. The game: on the next deploy, Community worlds lists The Sunken Keep by its author.',
    svg: thePathOfOneWorld(),
  },
  'the-floating-toolbar': {
    alt: 'A floating pill toolbar: a Brush button on the left, then Paint, Fill and Erase.',
    svg: theFloatingToolbar(),
  },
});

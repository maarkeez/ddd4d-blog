// Boards for sagas/tessavar-devlog/effect-combos.
// Run: node boards/effect-combos.mjs
import { N, G, BAR_H, box, note, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// Thunder carries two effects; the second only applies to a soaked target.
function thunderIsTwoEffects() {
  const top = BAR_H + 16;
  return [
    box('blue', 0, 0, col(1) + N, BAR_H, 'Thunder'),
    note('orange', col(0), top, 'stun', -1),
    note('purple', col(1), top, 'stun-long- if-soaked', 1),
    box('purple', col(2), 0, col(1) + N, BAR_H, 'stun-long-if-soaked'),
    note('grey', col(2), top, 'if soak is ongoing', -2),
    note('orange', col(3), top, 'apply stun-long', 1),
  ].join('');
}

// The effect info that replaces the ability buttons.
function theEffectInfo() {
  const W = 2 * N + G + 120, h = 42, g = 10, half = (W - g) / 2;
  return [
    box('green', 0, 0, W, BAR_H, 'Venom ×2'),
    box('grey', 0, BAR_H + g, W, h, '3 damage at the start of each turn.'),
    box('grey', 0, BAR_H + h + 2 * g, half, h, '4 turns left'),
    box('grey', half + g, BAR_H + h + 2 * g, half, h, '2 turns left'),
  ].join('');
}

// What the icons showed before the fix.
function theVanishingStun() {
  const lw = 230, w = 150, h = BAR_H, g = 14, row = (i) => i * (h + g);
  return [
    box('blue', 0, row(0), lw, h, "Hero's 1st turn, stuck"),
    box('grey', lw + G, row(0), w, h, 'soak (1)'),
    box('orange', lw + G + w + g, row(0), w, h, 'stun-long (1)'),
    box('blue', 0, row(1), lw, h, "Hero's 2nd turn, stuck"),
    box('red', lw + G, row(1), 2 * w + g, h, '(no icons)', -1),
  ].join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/effect-combos', {
  'thunder-is-two-effects': {
    alt: 'Under a blue Thunder bar, two effects: stun, and stun-long-if-soaked. Under a purple stun-long-if-soaked bar: if soak is ongoing, apply stun-long.',
    svg: thunderIsTwoEffects(),
  },
  'the-effect-info': {
    alt: 'The effect info for Venom ×2: 3 damage at the start of each turn, with one stack at 4 turns left and one at 2 turns left.',
    svg: theEffectInfo(),
  },
  'the-vanishing-stun': {
    alt: "On the hero's first turn, stuck, the icons show soak (1) and stun-long (1). On the hero's second turn, still stuck, there are no icons at all.",
    svg: theVanishingStun(),
  },
});

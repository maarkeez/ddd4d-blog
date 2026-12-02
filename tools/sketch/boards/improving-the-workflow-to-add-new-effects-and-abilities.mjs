// Boards for sagas/tessavar-devlog/improving-the-workflow-to-add-new-effects-and-abilities.
// Run: node boards/improving-the-workflow-to-add-new-effects-and-abilities.mjs
import { N, G, BAR_H, box, note, write } from '../sketch.mjs';

const col = (i) => i * (N + G);
const row = (i) => i * (N + G);

// The old model hid the target inside the effect; the new one names effect application.
function beforeAfter() {
  const top = BAR_H + 16;
  const after = top + N + 40;
  const top2 = after + BAR_H + 16;
  return [
    box('grey', 0, 0, col(4) + N, BAR_H, 'Before'),
    note('grey', col(0), top, 'Ability: targeting and timing'),
    note('grey', col(1), top, 'Effect: "apply X to a nearby ally"'),
    note('red', col(2), top, 'Target hidden inside the effect name', -2),
    note('red', col(3), top, 'Every effect hits the selected target', 2),
    note('red', col(4), top, 'Special rules during resolution', -1),
    box('grey', 0, after, col(4) + N, BAR_H, 'After'),
    note('orange', col(0), top2, 'Ability: targeting and effect specs'),
    note('orange', col(1), top2, 'EffectSpec: which effect and how its target is resolved'),
    note('orange', col(2), top2, 'Effect application: source, target and effect'),
    note('green', col(3) + 20, top2, 'Selected target is input, not every effect\'s target', 1),
  ].join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/improving-the-workflow-to-add-new-effects-and-abilities', {
  'before-after-model': {
    alt: 'Two rows. Before: an ability holding targeting and timing and an effect named "apply X to a nearby ally", with red notes for the target hidden inside the effect name, every effect hitting the selected target, and special rules during resolution. After: orange notes for Ability (targeting and effect specs), EffectSpec (which effect and how its target is resolved) and EffectApplication (source, target and effect), plus a green note saying the selected target is input, not every effect\'s target.',
    svg: beforeAfter(),
  },
});

// Boards for sagas/tessavar-devlog/building-the-cpu-brain-early. Run: node boards/building-the-cpu-brain-early.mjs
import { N, G, BAR_H, box, note, arrow, write } from '../sketch.mjs';

const col = (i) => i * (N + G);
const row = (i) => i * (N + G);

// The four approaches I looked at, and what put me off three of them.
function fourApproaches() {
  const top = BAR_H + 16;
  return [
    box('orange', col(3), 0, N, BAR_H, 'Chosen'),
    note('grey', col(0), top, 'State machines'),
    note('grey', col(1), top, 'Decision trees'),
    note('grey', col(2), top, 'Reinforcement learning'),
    note('grey', col(3), top, 'Utility AI'),
    note('red', col(0), top + row(1) + 6, 'Harder to maintain and balance as decisions grow', -2),
    note('red', col(1), top + row(1) + 6, 'Predictable when kept simple', 2),
    note('red', col(2), top + row(1) + 6, 'Less mature tooling in Kotlin', -2),
    note('red', col(2), top + row(2) + 6, 'Harder for contributors to follow', 2),
    note('green', col(3), top + row(1) + 6, 'Small building blocks, tuned on their own', -1),
  ].join('');
}

// The questions the CPU command use case asks, one utility each.
function cpuDecisionChain() {
  const top = BAR_H + 16, x2 = col(2) + 30;
  return [
    box('orange', 0, 0, x2 + N, BAR_H, 'CPU command use case'),
    note('blue', col(0), top, 'Move, cast, or do nothing?'),
    note('blue', col(1), top, 'Attack or heal?'),
    note('blue', x2, top, 'Which attack is the best option?'),
    note('blue', x2, top + row(1), 'Which healing ability is the best option?'),
    arrow(col(1) + N + 4, top + N / 2 - 12, x2 - 6, top + N / 2 - 12),
    arrow(col(1) + N + 4, top + N / 2 + 12, x2 - 6, top + row(1) + N / 2, 8),
    note('grey', col(0), top + row(1), 'Move: high health toward an enemy, low health toward an ally'),
  ].join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/building-the-cpu-brain-early', {
  'four-approaches': {
    alt: 'Four grey sticky notes: State machines, Decision trees, Reinforcement learning and Utility AI, which has an orange Chosen bar above it. Red notes under the first three show their problems: harder to maintain and balance as decisions grow, predictable when kept simple, less mature tooling in Kotlin and harder for contributors to follow. A green note under Utility AI reads small building blocks, tuned on their own.',
    svg: fourApproaches(),
  },
  'cpu-decision-chain': {
    alt: 'An orange bar reads CPU command use case. Under it, blue notes ask in order: Move, cast, or do nothing? Then Attack or heal? Which branches into Which attack is the best option? and Which healing ability is the best option? A grey note explains that moving depends on health: toward an enemy when high, toward an ally when low.',
    svg: cpuDecisionChain(),
  },
});

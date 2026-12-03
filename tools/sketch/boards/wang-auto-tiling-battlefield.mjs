// Boards for sagas/tessavar-devlog/wang-auto-tiling-battlefield.
// Run: node boards/wang-auto-tiling-battlefield.mjs
import { N, G, BAR_H, box, note, write } from '../sketch.mjs';

const col = (i) => i * (N + G);
const row = (i) => i * (N + G);

// The same sand/void corner, seen from both sides, before and after giving the transition an owner.
function whoOwnsTheTransition() {
  const top = BAR_H + 16, x2 = col(2) + 40;
  return [
    box('red', 0, 0, col(1) + N, BAR_H, 'Bidirectional: drawn twice'),
    note('yellow', col(0), top, 'Sand corner: E + S = 6'),
    note('grey', col(1), top, 'Void corner: N + W = 9'),
    box('green', x2, 0, col(1) + N, BAR_H, 'sand_to_void: sand owns it'),
    note('yellow', x2, top, 'Sand: TerrainTransition sand to void, 6'),
    note('grey', x2 + col(1), top, 'Void: renders as void'),
  ].join('');
}

// Who does what, from the resources on disk to the pixels on screen.
function transitionFlow() {
  const top = BAR_H + 16;
  const r2 = top + N + 40;
  return [
    box('orange', col(0), 0, col(1) + N, BAR_H, 'Adapter: what exists'),
    box('orange', col(2), 0, col(1) + N, BAR_H, 'Domain: where it applies'),
    note('grey', col(0), top, 'Transition resources'),
    note('grey', col(1), top, 'Transition definitions'),
    note('grey', col(2), top, 'Battlefield domain'),
    note('yellow', col(3), top, 'TerrainTransition'),
    box('orange', col(0), r2, N, BAR_H, 'DTO: exposes'),
    box('orange', col(1), r2, col(1) + N, BAR_H, 'View: renders'),
    note('green', col(0), r2 + BAR_H + 16, 'Battlefield DTO'),
    note('grey', col(1), r2 + BAR_H + 16, 'BattlefieldView'),
    note('grey', col(2), r2 + BAR_H + 16, 'Render'),
  ].join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/wang-auto-tiling-battlefield', {
  'who-owns-the-transition': {
    alt: 'On the left, under a red bar that says bidirectional transitions are drawn twice, a sand corner computes east plus south, 6, and the void corner next to it computes north plus west, 9. On the right, under a green bar that says sand owns sand_to_void, the sand tile has a TerrainTransition from sand to void with index 6 and the void tile simply renders as void.',
    svg: whoOwnsTheTransition(),
  },
  'transition-flow': {
    alt: 'Transition resources and transition definitions sit under an adapter bar, what exists. The battlefield domain and the TerrainTransition sit under a domain bar, where it applies. On a second row the battlefield DTO exposes the state, and BattlefieldView renders it.',
    svg: transitionFlow(),
  },
});

// Boards for sagas/tessavar-devlog/how-to-build-a-type-safe-eventbus-for-korge.
// Run: node boards/how-to-build-a-type-safe-eventbus-for-korge.mjs
import { N, G, BAR_H, box, note, arrow, write } from '../sketch.mjs';

const col = (i) => i * (N + G);
const row = (i) => i * (N + G);

// publish() only queues. dispatch() runs once per frame and delivers the queue.
function publishThenDispatch() {
  const top = BAR_H + 16;
  const fan = col(4) + 16;
  return [
    box('grey', col(0), 0, col(2) + N, BAR_H, 'This frame'),
    box('grey', col(3), 0, fan + N - col(3), BAR_H, 'Next frame'),
    note('blue', col(0), top, 'User action'),
    note('grey', col(1), top, 'Gameplay publishes the event'),
    note('yellow', col(2), top, 'Event queue'),
    note('grey', col(3), top, 'Updater calls dispatch()'),
    note('green', fan, top, 'Quest', -1),
    note('green', fan, top + row(1), 'Battle', 1),
    note('green', fan, top + row(2), 'UI', -1),
    arrow(col(3) + N + 4, top + N / 2, fan - 6, top + N / 2),
    arrow(col(3) + N + 4, top + N / 2, fan - 6, top + row(1) + N / 2),
    arrow(col(3) + N + 4, top + N / 2 + 10, fan - 6, top + row(2) + N / 2, 6),
  ].join('');
}

// A defeated unit makes the battle re-evaluate, and that can reveal several facts.
function oneActionManyEvents() {
  const x2 = col(2) + 30;
  return [
    note('yellow', col(0), row(1), 'BattleUnitDefeated'),
    note('purple', col(1), row(1), 'Evaluate battle state'),
    note('yellow', x2, row(0), 'PlayerTurnStarted', -1),
    note('yellow', x2, row(1), 'PlayerDefeated', 1),
    note('yellow', x2, row(2), 'BattleFinished', -1),
    arrow(col(1) + N + 4, row(1) + N / 2 - 12, x2 - 6, row(0) + N / 2, -6),
    arrow(col(1) + N + 4, row(1) + N / 2, x2 - 6, row(1) + N / 2),
    arrow(col(1) + N + 4, row(1) + N / 2 + 12, x2 - 6, row(2) + N / 2, 6),
  ].join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/how-to-build-a-type-safe-eventbus-for-korge', {
  'publish-then-dispatch': {
    alt: 'Under a bar labelled This frame, a blue user action note, a grey note where gameplay publishes the event, and a yellow event queue. Under a bar labelled Next frame, the updater calls dispatch(), and dotted arrows fan out to green Quest, Battle and UI notes.',
    svg: publishThenDispatch(),
  },
  'one-action-many-events': {
    alt: 'A yellow BattleUnitDefeated event leads to a purple note, evaluate battle state, which fans out to three possible yellow events: PlayerTurnStarted, PlayerDefeated and BattleFinished.',
    svg: oneActionManyEvents(),
  },
});

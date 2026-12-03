// Boards for sagas/tessavar-devlog/is-anyone-actually-playing.
// Run: node boards/is-anyone-actually-playing.mjs
import { N, G, BAR_H, box, note, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// One domain event, from the bus to the collector.
function thePathOfOneEvent() {
  const top = BAR_H + 16, row2 = top + N + 30, top2 = row2 + BAR_H + 16;
  return [
    box('orange', 0, 0, col(3) + N, BAR_H, 'On the device'),
    note('yellow', col(0), top, 'QuestCompleted', -1),
    note('purple', col(1), top, 'Telemetry listener', 1),
    note('blue', col(2), top, 'Only with consent: stamps install id, session id, game id, referral', -1),
    note('grey', col(3), top, 'Queued, at most 1,000, oldest dropped first', 2),
    box('orange', 0, row2, col(1) + N, BAR_H, 'Over the network'),
    note('grey', col(0), top2, 'Sent in batches of at most 100', 1),
    note('green', col(1), top2, 'Telemetry collector: D1, deleted after 90 days', -2),
  ].join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/is-anyone-actually-playing', {
  'the-path-of-one-event': {
    alt: 'On the device: the QuestCompleted domain event reaches the telemetry listener, Telemetry stamps it with install id, session id, game id and referral only with consent, and it is queued, at most 1,000, oldest dropped first. Over the network: it is sent in batches of at most 100 to the telemetry collector, which keeps it in D1 and deletes it after 90 days.',
    svg: thePathOfOneEvent(),
  },
});

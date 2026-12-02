// Boards for notes/history-of-event-storming.
// Run: node boards/history-of-event-storming.mjs
import { N, G, BAR_H, ACTOR_W, box, note, actor, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// The same piece of the book tracking flow at the three levels of Event Storming.
function levels() {
  const ROW = BAR_H + 10 + N + 44;     // height of one level
  const bigY = 0, procY = ROW, designY = ROW * 2;
  const top = (y) => y + BAR_H + 10;
  const ax = col(0) - 4;
  return [
    // Big Picture: only events, on a timeline.
    box('grey', 0, bigY, col(4) + N, BAR_H, 'Big Picture: the whole business, events only'),
    note('event', col(0), top(bigY), 'Book registered'),
    note('event', col(1), top(bigY), 'Book started'),
    note('event', col(2), top(bigY), 'Book progress updated'),
    note('event', col(3), top(bigY), 'Book read'),
    note('hotspot', col(4) + 10, top(bigY) + 6, 'Who decides that a book is read?', 4),

    // Process Modelling: who does what, and why.
    box('grey', 0, procY, col(4) + N, BAR_H, 'Process Modelling: one flow, people and rules'),
    actor(ax, top(procY), 'Reader'),
    note('view', col(1), top(procY), 'Reading progress page'),
    note('command', col(2), top(procY), 'Mark book as read'),
    note('policy', col(3), top(procY), 'Prevent updates after the book is read'),
    note('event', col(4), top(procY), 'Book read'),

    // Software Design: who owns the change.
    box('grey', 0, designY, col(4) + N, BAR_H, 'Software Design: the model behind the flow'),
    box('entity', col(2), top(designY), col(4) + N - col(2), BAR_H, 'Book'),
    note('command', col(2), top(designY) + BAR_H + 10, 'Mark book as read'),
    note('policy', col(3), top(designY) + BAR_H + 10, 'Prevent updates after the book is read'),
    note('event', col(4), top(designY) + BAR_H + 10, 'Book read'),
  ].join('');
}

write('ddd4d-blog/content/notes/history-of-event-storming', {
  levels: {
    alt: 'The same part of the book tracking flow at three levels: Big Picture shows only events and a hotspot, Process Modelling adds the reader, a view, a command and a policy, and Software Design puts the Book entity on top of the command, policy and event it owns.',
    svg: levels(),
  },
});

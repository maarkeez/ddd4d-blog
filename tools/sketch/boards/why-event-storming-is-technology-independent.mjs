// Boards for notes/why-event-storming-is-technology-independent.
// Run: node boards/why-event-storming-is-technology-independent.mjs
import { N, G, BAR_H, box, note, actor, arrow, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// One piece of the book tracking board, and four ways to build it.
function outcomes() {
  const flowY = BAR_H + 10;
  const implY = flowY + N + 110;
  const from = flowY + N + 8;
  const fromX = col(2) - G / 2;
  return [
    box('entity', col(2), 0, col(3) + N - col(2), BAR_H, 'Book'),
    actor(col(0) - 4, flowY, 'Reader'),
    note('view', col(1), flowY, 'Reading progress page'),
    note('command', col(2), flowY, 'Mark book as read'),
    note('event', col(3), flowY, 'Book read'),

    ...[0, 1, 2, 3].map((i) => arrow(fromX, from, col(i) + N / 2, implY - 8, i < 2 ? -8 : 8)),

    note('grey', col(0), implY, 'A module in a monolith'),
    note('grey', col(1), implY, 'A Reading microservice'),
    note('grey', col(2), implY, 'A message on an event bus'),
    note('grey', col(3), implY, 'A tick in a paper reading log'),
  ].join('');
}

write('ddd4d-blog/content/notes/why-event-storming-is-technology-independent', {
  outcomes: {
    alt: 'A reader marks a book as read on the reading progress page, and the Book entity records that the book was read. Dotted arrows lead from this one flow to four possible implementations: a module in a monolith, a Reading microservice, a message on an event bus, and a tick in a paper reading log.',
    svg: outcomes(),
  },
});

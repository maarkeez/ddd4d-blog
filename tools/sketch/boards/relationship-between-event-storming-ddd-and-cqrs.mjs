// Boards for notes/relationship-between-event-storming-ddd-and-cqrs.
// Run: node boards/relationship-between-event-storming-ddd-and-cqrs.mjs
import { N, G, BAR_H, box, note, actor, arrow, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// One slice of the book tracking board, split into the two sides of CQRS.
function sides() {
  const bar2 = BAR_H + 10;          // entity bar under the side bars
  const top = bar2 * 2;             // row of notes
  return [
    box('grey', col(1), 0, N, BAR_H, 'Query side'),
    box('grey', col(2), 0, col(4) + N - col(2), BAR_H, 'Command side: writes and decisions'),
    box('entity', col(2), bar2, col(4) + N - col(2), BAR_H, 'Book'),
    actor(col(0) - 4, top, 'Reader'),
    note('view', col(1), top, 'Reading progress page'),
    note('command', col(2), top, 'Update reading progress'),
    note('policy', col(3), top, 'When the page is before the last page'),
    note('event', col(4), top, 'Book progress updated'),
    // The event feeds the view the reader looks at next.
    arrow(col(4) + N / 2, top + N + 8, col(1) + N / 2, top + N + 8, -40),
  ].join('');
}

write('ddd4d-blog/content/notes/relationship-between-event-storming-ddd-and-cqrs', {
  sides: {
    alt: 'A slice of the book tracking board split in two: the Reading progress page view sits on the query side, while the Update reading progress command, its policy and the Book progress updated event sit on the command side under the Book entity, with a dotted arrow from the event back to the view it updates.',
    svg: sides(),
  },
});

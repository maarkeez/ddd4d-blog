// Boards for notes/why-event-storming-uses-past-tense. Run: node boards/why-event-storming-uses-past-tense.mjs
import { N, G, BAR_H, ACTOR_W, box, note, actor, arrow, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// A command is an intention that can still go two ways; only one of them becomes a fact.
function intentAndFact() {
  const top = N / 2 + 10;
  const cx = ACTOR_W + G;
  const ox = cx + N + 70;
  return [
    actor(0, top, 'Reader'),
    note('command', cx, top, 'Mark book as read'),
    arrow(cx + N + 6, top + N / 2 - 12, ox - 6, N / 2, -8),
    arrow(cx + N + 6, top + N / 2 + 12, ox - 6, top + N + 10 + N / 2, 8),
    note('event', ox, 0, 'Book read'),
    note('hotspot', ox, top + N + 10, 'Rejected: book not started yet'),
  ].join('');
}

// The current state of a book is whatever its past events add up to.
function stateFromEvents() {
  const top = BAR_H + 16;
  const sx = col(4) + 20;
  return [
    box('entity', 0, 0, col(3) + N, BAR_H, 'Book'),
    ...['Book registered', 'Book started', 'Book progress updated', 'Book read'].map((l, i) => note('event', col(i), top, l)),
    arrow(col(3) + N + 6, top + N / 2, sx - 6, top + N / 2),
    box('grey', sx, top, N, N, 'Now: read, 100%'),
  ].join('');
}

write('ddd4d-blog/content/notes/why-event-storming-uses-past-tense', {
  'intent-and-fact': {
    alt: 'The Reader issues the blue command Mark book as read. Two grey dotted arrows leave it: one to the yellow event Book read, and one to a red note saying it was rejected because the book was not started yet.',
    svg: intentAndFact(),
  },
  'state-from-events': {
    alt: 'Under an orange Book bar, four yellow events read left to right: Book registered, Book started, Book progress updated and Book read. A grey dotted arrow leads from them to a grey note with the current state: read, 100%.',
    svg: stateFromEvents(),
  },
});

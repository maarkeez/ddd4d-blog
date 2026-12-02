// Boards for notes/event-syntax. Run: node boards/event-syntax.mjs
import { N, G, BAR_H, box, note, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// The book's life as a timeline of events, under the entity each event is about.
function timeline() {
  const top = BAR_H + 16;
  const row2 = top + N + 52;
  const top2 = row2 + BAR_H + 16;
  return [
    box('entity', col(0), 0, N, BAR_H, 'Reader'),
    box('entity', col(1), 0, N, BAR_H, 'Author'),
    box('entity', col(2), 0, col(3) + N - col(2), BAR_H, 'Book'),
    ...['Reader registered', 'Author registered', 'Book registered', 'Book authored'].map((l, i) => note('event', col(i), top, l)),
    box('entity', col(0), row2, col(3) + N, BAR_H, 'Book'),
    ...['Book wishlisted', 'Book started', 'Book progress updated', 'Book read'].map((l, i) => note('event', col(i), top2, l)),
  ].join('');
}

// Good names next to names to avoid, each with a red note saying what is wrong.
function recommendedAndAvoid() {
  const row2 = N + 40;
  const flagged = [['Wishlist', 'A noun'], ['Book action', 'Vague'], ['Update progress', 'A command'], ['Reading', 'Not a fact']];
  return [
    ...['Book wishlisted', 'Book read', 'Book progress updated'].map((l, i) => note('event', col(i), 0, l)),
    ...flagged.flatMap(([l, why], i) => [
      note('event', col(i), row2, l),
      box('hotspot', col(i) + N - 78, row2 + N - 22, 92, 40, why, -5),
    ]),
  ].join('');
}

write('ddd4d-blog/content/notes/event-syntax', {
  'event-timeline': {
    alt: 'Eight yellow event notes in two rows read left to right: Reader registered under the orange Reader bar, Author registered under Author, then Book registered, Book authored, Book wishlisted, Book started, Book progress updated and Book read under orange Book bars.',
    svg: timeline(),
  },
  'recommended-and-avoid': {
    alt: 'A top row of well-named event notes, Book wishlisted, Book read and Book progress updated, above a row of names to avoid, each with a small red note: Wishlist is a noun, Book action is vague, Update progress is a command, and Reading is not a fact.',
    svg: recommendedAndAvoid(),
  },
});

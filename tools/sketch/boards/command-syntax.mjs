// Boards for notes/command-syntax. Run: node boards/command-syntax.mjs
import { N, G, BAR_H, ACTOR_W, box, note, actor, write } from '../sketch.mjs';

const col = (i) => ACTOR_W + G * 2 + i * (N + G);

// A command in its place: the actor issues it, the event records the result.
function inContext() {
  const top = BAR_H + 16;
  return [
    box('entity', col(0), 0, col(3) + N - col(0), BAR_H, 'Book'),
    actor(0, top, 'Reader'),
    note('command', col(0), top, 'Start reading book'),
    note('event', col(1), top, 'Book started'),
    note('command', col(2), top, 'Mark book as read'),
    note('event', col(3), top, 'Book read'),
  ].join('');
}

// Good names next to names to avoid, each with a red note saying what is wrong.
function recommendedAndAvoid() {
  const c = (i) => i * (N + G);
  const row2 = N + 40;
  const flagged = [['Book registration', 'A noun'], ['Reading started', 'An event'], ['Progress', 'No verb'], ['Book stuff', 'Vague']];
  return [
    ...['Register book', 'Start reading book', 'Update reading progress'].map((l, i) => note('command', c(i), 0, l)),
    ...flagged.flatMap(([l, why], i) => [
      note('command', c(i), row2, l),
      box('hotspot', c(i) + N - 78, row2 + N - 22, 92, 40, why, -5),
    ]),
  ].join('');
}

write('ddd4d-blog/content/notes/command-syntax', {
  'command-in-context': {
    alt: 'The Reader actor issues the blue command Start reading book, which leads to the yellow event Book started, and then Mark book as read, which leads to Book read, all under the orange Book entity bar.',
    svg: inContext(),
  },
  'recommended-and-avoid': {
    alt: 'A top row of well-named command notes, Register book, Start reading book and Update reading progress, above a row of names to avoid, each with a small red note: Book registration is a noun, Reading started is an event, Progress has no verb, and Book stuff is vague.',
    svg: recommendedAndAvoid(),
  },
});

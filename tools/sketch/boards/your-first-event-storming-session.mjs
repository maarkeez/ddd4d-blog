// Boards for notes/your-first-event-storming-session. Run: node boards/your-first-event-storming-session.mjs
import { N, G, BAR_H, ACTOR_W, box, note, actor, arrow, write } from '../sketch.mjs';

const col = (i, withActor) => (withActor ? ACTOR_W + G * 2 : 0) + i * (N + G);

// One row: optional actor, [command, event] pairs, entity bars on top, views underneath.
function lane(pairs, { y, withActor, entities = [], views = {} }) {
  const parts = [];
  const top = y + (entities.length ? BAR_H + 16 : 0);
  if (withActor) parts.push(actor(0, top, 'Reader'));
  pairs.flat().forEach((label, c) => parts.push(note(c % 2 ? 'event' : 'command', col(c, withActor), top, label)));
  for (const e of entities) parts.push(box('entity', col(e.from, withActor), y, col(e.to, withActor) + N - col(e.from, withActor), BAR_H, e.name));
  for (const [c, name] of Object.entries(views)) parts.push(note('view', col(+c, withActor), top + N + G, name));
  return { svg: parts.join(''), bottom: top + N + (Object.keys(views).length ? G + N : 0) };
}

const LANES = [
  { pairs: [['Register reader', 'Reader registered'], ['Register author', 'Author registered']],
    entities: [{ name: 'Reader', from: 0, to: 1 }, { name: 'Author', from: 2, to: 3 }], views: { 0: 'Registration form', 2: 'Registration form' } },
  { pairs: [['Register book', 'Book registered'], ['Associate author with book', 'Book authored']],
    entities: [{ name: 'Book', from: 0, to: 3 }], views: { 0: 'Registration form', 2: 'Book catalogue' } },
  { pairs: [['Wishlist book', 'Book wishlisted'], ['Start reading book', 'Book started']],
    entities: [{ name: 'Book', from: 0, to: 3 }], views: { 0: 'Book catalogue', 2: 'Wishlist' } },
  { pairs: [['Update reading progress', 'Book progress updated'], ['Mark book as read', 'Book read']],
    entities: [{ name: 'Book', from: 0, to: 3 }], views: { 0: 'Reading progress page', 2: 'Reading progress page' } },
];

function lanes(lanesToDraw, { withActor, entities, views }, y = 0) {
  const out = [];
  for (const l of lanesToDraw) {
    const r = lane(l.pairs, { y, withActor, entities: entities ? l.entities : [], views: views ? l.views : {} });
    out.push(r.svg);
    y = r.bottom + 52;
  }
  return { svg: out.join(''), bottom: y };
}

// Update reading progress in detail: the path diverges after the command.
function progressWorkflow(y0) {
  const top = y0 + BAR_H + 16, top2 = top + N + G;
  const x = (i) => col(i, true) + (i > 0 ? 34 : 0);
  return [
    box('entity', x(0), y0, x(2) + N - x(0), BAR_H, 'Book'),
    actor(0, top, 'Reader'),
    note('command', x(0), top, 'Update reading progress'),
    note('policy', x(1), top, 'When the page is before the last page'),
    note('event', x(2), top, 'Book progress updated'),
    note('view', x(0), top2, 'Reading progress page'),
    note('policy', x(1), top2, 'When the page is the last page'),
    note('event', x(2), top2, 'Book read'),
    arrow(x(0) + N + 6, top + N / 2, x(1) - 6, top + N / 2),
    arrow(x(0) + N + 6, top + N / 2 + 14, x(1) - 6, top2 + N / 2, -8),
  ].join('');
}

const EVENTS = ['Reader registered', 'Author registered', 'Book registered', 'Book authored',
  'Book wishlisted', 'Book started', 'Book progress updated', 'Book read'];

const scattered = [[180, 10, -4, 6], [470, 40, 3, 4], [20, 70, 2, 0], [330, 150, -2, 7],
  [610, 170, 5, 1], [150, 230, -6, 2], [460, 270, 2, 3], [10, 330, 4, 5]];

const row2 = N + 104;
const complete = lanes(LANES.slice(0, 3), { withActor: true, entities: true, views: true });
const lastY = complete.bottom + 2 * (N + G) + BAR_H + 16 + 52 - G;

write('ddd4d-blog/content/notes/your-first-event-storming-session', {
  'board-1-events': {
    alt: 'Eight yellow event notes scattered on the board in no particular order.',
    svg: scattered.map(([x, y, r, i]) => note('event', x, y, EVENTS[i], r)).join(''),
  },
  'board-2-timeline': {
    alt: 'The eight events in two rows from left to right. Two grey dotted arrows leave "Book authored": one to "Book wishlisted" and one straight to "Book started".',
    svg: EVENTS.map((e, i) => note('event', col(i % 4), i < 4 ? 0 : row2, e)).join('') +
      arrow(col(3) + N / 2 - 20, N + 4, col(0) + N / 2 + 10, row2 - 6, -30) +
      arrow(col(3) + N / 2 + 4, N + 6, col(1) + N / 2 + 16, row2 - 6, -14),
  },
  'board-3-commands': {
    alt: 'Four rows, each a blue command followed by the yellow event it produces.',
    svg: lanes(LANES, { withActor: false }).svg,
  },
  'board-4-actors-entities': {
    alt: 'The same rows with the Reader actor at the start of each row, orange Reader and Author bars over their registration notes and an orange Book bar over every book row.',
    svg: lanes(LANES, { withActor: true, entities: true }).svg,
  },
  'board-5-views': {
    alt: 'The board with green views under the commands that need them: Registration form, Book catalogue, Wishlist and Reading progress page.',
    svg: lanes(LANES, { withActor: true, entities: true, views: true }).svg,
  },
  'board-6-policies': {
    alt: 'The Reader updates reading progress. Two purple policies split the path: before the last page the book progress is updated, on the last page the book is read.',
    svg: progressWorkflow(0),
  },
  'board-7-complete': {
    alt: 'The complete board: registration, catalogue, wishlist, the detailed reading progress workflow with its policies, and marking a book as read.',
    svg: complete.svg + progressWorkflow(complete.bottom) +
      lane([['Mark book as read', 'Book read']], { y: lastY, withActor: true, entities: [{ name: 'Book', from: 0, to: 1 }], views: { 0: 'Reading progress page' } }).svg,
  },
});

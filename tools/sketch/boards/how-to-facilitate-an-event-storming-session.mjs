// Boards for notes/how-to-facilitate-an-event-storming-session. Run: node boards/how-to-facilitate-an-event-storming-session.mjs
import { N, G, BAR_H, ACTOR_W, box, note, actor, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// Legend for the corner of the wall: one note per colour.
function legend() {
  const row2 = N + G + 10;
  return [
    note('event', col(0), 0, 'Domain event'),
    note('command', col(1), 0, 'Command'),
    note('policy', col(2), 0, 'Policy'),
    note('view', col(3), 0, 'View'),
    note('entity', col(0), row2, 'Entity or aggregate'),
    note('hotspot', col(1), row2, 'Hotspot', -4),
    note('grey', col(2), row2, 'External system or boundary'),
    actor(col(3) - 4, row2, 'Actor'),
  ].join('');
}

// Timeline with hotspots stuck next to the events they question.
function hotspots() {
  const ROW = N + G;
  const r1 = 0, h1 = r1 + ROW - 4, r2 = h1 + ROW + 34, h2 = r2 + ROW - 4;
  const hot = (x, y, label, rot) => note('hotspot', x, y, label, rot);
  return [
    note('event', col(0), r1, 'Reader registered'),
    note('event', col(1), r1, 'Book registered'),
    note('event', col(2), r1, 'Book authored'),
    note('event', col(3), r1, 'Book wishlisted'),
    hot(col(1) + 22, h1, 'Can any reader register a book?', 5),
    hot(col(2) + 40, h1 + 6, 'What if the author is not registered yet?', -4),
    note('event', col(0), r2, 'Book started'),
    note('event', col(1), r2, 'Book progress updated'),
    note('event', col(2), r2, 'Book read'),
    hot(col(0) + 24, h2, 'Can a reader start a book twice?', -5),
    hot(col(2) + 26, h2, 'Read means last page, or a button?', 4),
  ].join('');
}

// Candidate boundaries: a grey bar over the entity bars over the events they contain.
function group(y, name, entities, events, extra = '') {
  const ent = y + BAR_H + 10, top = ent + BAR_H + 16;
  const parts = [box('grey', col(0), y, col(events.length - 1) + N, BAR_H, name)];
  for (const e of entities) parts.push(box('entity', col(e.from), ent, col(e.to) + N - col(e.from), BAR_H, e.name));
  events.forEach((e, i) => parts.push(note('event', col(i), top, e)));
  return { svg: parts.join('') + extra, bottom: top + N };
}

function boundaries() {
  const catalogue = group(0, 'Catalogue', [{ name: 'Author', from: 0, to: 0 }, { name: 'Book', from: 1, to: 2 }],
    ['Author registered', 'Book registered', 'Book authored'],
    note('hotspot', col(3) + 34, BAR_H * 2 + 26, 'Book: a title here, a reader\'s copy in Reading', 4));
  const reading = group(catalogue.bottom + 52, 'Reading', [{ name: 'Book', from: 0, to: 3 }],
    ['Book wishlisted', 'Book started', 'Book progress updated', 'Book read']);
  return catalogue.svg + reading.svg;
}

write('ddd4d-blog/content/notes/how-to-facilitate-an-event-storming-session', {
  legend: {
    alt: 'A legend of the notes: yellow domain event, blue command, purple policy, green view, orange entity or aggregate, red hotspot, grey external system or boundary, and a stick figure for an actor.',
    svg: legend(),
  },
  hotspots: {
    alt: 'A timeline of book tracking events in two rows, with red hotspot notes stuck under the events they question, such as "Can a reader start a book twice?".',
    svg: hotspots(),
  },
  boundaries: {
    alt: 'Two candidate boundaries as grey bars: Catalogue over the Author and Book registration events, and Reading over wishlisting, starting, progress and reading. A red hotspot notes that "Book" means a title in Catalogue and a reader\'s copy in Reading.',
    svg: boundaries(),
  },
});

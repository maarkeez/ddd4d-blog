// Boards for notes/how-to-resolve-common-problems-in-an-event-storming-session.
// Run: node boards/how-to-resolve-common-problems-in-an-event-storming-session.mjs
import { N, G, BAR_H, ACTOR_W, box, note, actor, arrow, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// Two versions of the same process: a shared start, then the timeline splits into one row per version.
function scenarios() {
  const vx = col(3) + 24;              // versions start a little further right, to leave room for the arrows
  const vx2 = vx + N + G;
  const barA = 0, rowA = barA + BAR_H + 10;
  const barB = rowA + N + 36, rowB = barB + BAR_H + 10;
  const main = (rowA + rowB) / 2;
  const mid = main + N / 2;
  return [
    box('entity', col(1), main - BAR_H - 10, col(2) + N - col(1), BAR_H, 'Book'),
    actor(col(0) - 4, main, 'Reader'),
    note('event', col(1), main, 'Book started'),
    note('event', col(2), main, 'Book progress updated'),

    box('grey', vx, barA, vx2 + N - vx, BAR_H, 'Version A: the app decides'),
    note('event', vx, rowA, 'Last page reached'),
    note('event', vx2, rowA, 'Book read'),

    box('grey', vx, barB, vx2 + N - vx, BAR_H, 'Version B: the reader decides'),
    note('command', vx, rowB, 'Mark book as read'),
    note('event', vx2, rowB, 'Book read'),

    arrow(col(2) + N + 4, mid - 16, vx - 6, rowA + N / 2, -6),
    arrow(col(2) + N + 4, mid + 16, vx - 6, rowB + N / 2, 6),

    note('hotspot', col(2) + 14, main + N + 6, 'Who decides that a book is read?', -4),
  ].join('');
}

// A board split into areas: each area is explored on its own, and a hotspot marks a relationship to review at the end.
function area(x, y, name, events) {
  const top = y + BAR_H + 10;
  return [
    box('grey', x, y, col(events.length - 1) + N, BAR_H, name),
    ...events.map((e, i) => note('event', x + col(i), top, e)),
  ].join('');
}

function areas() {
  const GAP = 24;                       // extra space between areas
  const row2 = BAR_H + 10 + N + 56;
  const reading = col(2) + GAP;
  return [
    area(0, 0, 'Catalogue', ['Author registered', 'Book registered']),
    area(reading, 0, 'Reading', ['Book started', 'Book progress updated', 'Book read']),
    area(0, row2, 'Reviews', ['Review written', 'Review published']),
    note('hotspot', col(2) - 6, row2 + BAR_H + 22, 'Can a reader review a book they have not finished?', 4),
  ].join('');
}

write('ddd4d-blog/content/notes/how-to-resolve-common-problems-in-an-event-storming-session', {
  scenarios: {
    alt: 'A reader starts a book and updates their progress, then the timeline splits into two versions: in version A the last page is reached and the book is read, in version B the reader marks the book as read. A red hotspot asks who decides that a book is read.',
    svg: scenarios(),
  },
  areas: {
    alt: 'A board split into three areas under grey bars: Catalogue with the author and book registration events, Reading with starting, progress and reading a book, and Reviews with writing and publishing a review. A red hotspot asks if a reader can review a book they have not finished.',
    svg: areas(),
  },
});

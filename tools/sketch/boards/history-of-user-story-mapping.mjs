// Boards for notes/history-of-user-story-mapping. Run: node boards/history-of-user-story-mapping.mjs
// Story map colours: activity blue (a bar over its tasks), task green, story yellow, release line grey.
import { N, G, BAR_H, box, note, text, write } from '../sketch.mjs';

const col = (i) => i * (N + G);
const LINE_GAP = 56;
// write() sizes the SVG from path points only, so an invisible point keeps the headings inside it.
const extend = (x, y) => `<path d="M${x},${y} L${x},${y}" stroke="none"/>`;

// The same four stories as a flat backlog, and as a slice of a story map.
function flatVsMap() {
  const headY = -22, parts = [extend(0, headY - 24)];
  const stories = ['Search by title', 'Add a book to my wishlist', 'Remove a book', 'Search by author'];

  // Flat backlog: one column, in the order the stories arrived.
  parts.push(text(N / 2, headY, 'Flat backlog'));
  stories.forEach((s, i) => parts.push(note('yellow', 0, i * (N + G), s)));

  // Story map: activity, tasks, stories by priority, release line.
  const x0 = N + 90, width = col(2) + N, X = (i) => x0 + col(i);
  parts.push(text(x0 + width / 2, headY, 'Story map'));
  parts.push(box('blue', x0, 0, width, BAR_H, 'Manage wishlist'));
  const taskY = BAR_H + 16, storyY = taskY + N + G, row2 = storyY + N + LINE_GAP;
  parts.push(note('green', X(0), taskY, 'Search books'));
  parts.push(note('green', X(1), taskY, 'Add book to wishlist'));
  parts.push(note('green', X(2), taskY, 'Remove book from wishlist'));
  parts.push(note('yellow', X(0), storyY, 'Search by title'));
  parts.push(note('yellow', X(1), storyY, 'Add a book to my wishlist'));
  parts.push(note('yellow', X(0), row2, 'Search by author'));
  parts.push(note('yellow', X(2), row2, 'Remove a book'));
  const ly = storyY + N + (LINE_GAP - 10) / 2;
  parts.push(box('grey', x0 - 10, ly, width + 20, 10));
  parts.push(text(x0 + width - 2, ly - 7, 'Release 1', { size: 17, anchor: 'end' }));
  return parts.join('');
}

write('ddd4d-blog/content/notes/history-of-user-story-mapping', {
  'flat-vs-map': {
    alt: 'The same four stories twice. On the left, a flat backlog: one column of yellow notes in the order they arrived. On the right, a story map: the blue Manage wishlist activity over three green tasks, with Search by title and Add a book to my wishlist above a grey Release 1 line, and Search by author and Remove a book below it.',
    svg: flatVsMap(),
  },
});

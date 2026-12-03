// Boards for notes/your-first-user-story-mapping-session. Run: node boards/your-first-user-story-mapping-session.mjs
// Story map colours (from the draft): persona orange (under a stick figure), activity blue (a bar over its tasks), task green, story yellow, release line grey.
const PERSONA = 'orange';
import { N, G, BAR_H, box, note, actor, text, write } from '../sketch.mjs';

const col = (i) => i * (N + G);
const span = (n) => col(n - 1) + N; // width of n columns
const LINE_GAP = 56;                // room for the release line between story rows

// Each activity: its personas (one per column, from the left), its tasks, and the stories under each task.
// A story's row is its priority: 0 for the first release, 1 for later.
// `drafted` is the order the stories went up in Step 6, before anyone sorted them.
const MAP = [
  {
    name: 'Register', personas: ['Reader', 'Author'],
    tasks: [
      { name: 'Create reader account', stories: [{ s: 'Sign up with email', row: 0 }] },
      { name: 'Create author account', stories: [{ s: 'Sign up as an author', row: 1 }] },
    ],
  },
  {
    name: 'Manage wishlist', personas: ['Reader'],
    tasks: [
      { name: 'Search books', stories: [{ s: 'Search by author', row: 1 }, { s: 'Search by title', row: 0 }] },
      { name: 'View book details', stories: [{ s: 'See title, author and pages', row: 0 }] },
      { name: 'Add book to wishlist', stories: [{ s: 'Add a book to my wishlist', row: 0 }] },
      { name: 'Remove book from wishlist', stories: [{ s: 'Remove a book from my wishlist', row: 1 }] },
    ],
  },
  {
    name: 'Read books', personas: ['Reader'],
    tasks: [
      { name: 'Start reading', stories: [{ s: 'Start a book', row: 0 }] },
      { name: 'Update reading progress', stories: [{ s: 'See progress as a percentage', row: 1 }, { s: 'Update the page I am on', row: 0 }] },
      { name: 'Mark book as read', stories: [{ s: 'Mark a book as read', row: 0 }, { s: 'See the books I have read', row: 1 }] },
    ],
  },
];

// One activity block: personas on top, the blue bar, green tasks, yellow stories underneath.
// stories: false | 'drafted' (stacked in the order written) | 'sorted' (by priority row). line: draw the release line.
function block(a, { y = 0, x = 0, stories = false, line = false } = {}) {
  const parts = [];
  const width = span(a.tasks.length);
  a.personas.forEach((p, i) => parts.push(actor(x + col(i) - 4, y, p, PERSONA)));
  const barY = y + N + 10, taskY = barY + BAR_H + 16, storyY = taskY + N + G;
  parts.push(box('blue', x, barY, width, BAR_H, a.name));
  let bottom = taskY + N;
  a.tasks.forEach((t, i) => {
    parts.push(note('green', x + col(i), taskY, t.name));
    if (!stories) return;
    t.stories.forEach((st, k) => {
      const r = stories === 'sorted' ? st.row : k;
      const sy = storyY + r * (N + G) + (line && r > 0 ? LINE_GAP - G : 0);
      parts.push(note('yellow', x + col(i), sy, st.s));
      bottom = Math.max(bottom, sy + N);
    });
  });
  if (line) {
    const ly = storyY + N + (LINE_GAP - 10) / 2;
    parts.push(box('grey', x - 10, ly, width + 20, 10));
    parts.push(text(x + width - 2, ly - 7, 'Release 1', { size: 17, anchor: 'end' }));
  }
  return { svg: parts.join(''), bottom };
}

// The whole map, one activity per row so it stays narrow enough to read.
function map(opts) {
  let y = 0;
  return MAP.map((a) => {
    const b = block(a, { ...opts, y });
    y = b.bottom + 70;
    return b.svg;
  }).join('');
}

const scattered = [[200, 10, -5, 1], [10, 70, 3, 2], [300, 130, -2, 0]];
const BAR_W = N + 30;
const backbone = (i) => i * (BAR_W + G * 2);

// Activities alone, with their personas, before any task is on the board.
function personas() {
  let x = 0;
  return MAP.map((a) => {
    const w = span(a.personas.length);
    const svg = a.personas.map((p, i) => actor(x + col(i) - 4, 0, p, PERSONA)).join('') + box('blue', x, N + 10, w, BAR_H, a.name);
    x += w + G * 2;
    return svg;
  }).join('');
}

const wishlist = MAP[1];

write('ddd4d-blog/content/notes/your-first-user-story-mapping-session', {
  'map-1-activities': {
    alt: 'Three blue activity notes scattered on the board: Register, Manage wishlist and Read books.',
    svg: scattered.map(([x, y, r, i]) => box('blue', x, y, BAR_W, BAR_H, MAP[i].name, r)).join(''),
  },
  'map-2-backbone': {
    alt: 'The three activities in a row from left to right: Register, Manage wishlist, Read books. This is the backbone of the map.',
    svg: MAP.map((a, i) => box('blue', backbone(i), 0, BAR_W, BAR_H, a.name)).join(''),
  },
  'map-3-personas': {
    alt: 'The backbone with its personas on top: a Reader and an Author over Register, and a Reader over Manage wishlist and over Read books.',
    svg: personas(),
  },
  'map-4-tasks': {
    alt: 'Each activity now stretches over its green tasks. Register: create reader account, create author account. Manage wishlist: search books, view book details, add book to wishlist, remove book from wishlist. Read books: start reading, update reading progress, mark book as read.',
    svg: map({}),
  },
  'map-5-stories': {
    alt: 'The same map with yellow user stories stacked under each task in the order they were written, such as Search by author above Search by title.',
    svg: map({ stories: 'drafted' }),
  },
  'map-6-priorities': {
    alt: 'The Manage wishlist activity with its stories sorted: Search by title, See title, author and pages, and Add a book to my wishlist in the top row. Search by author and Remove a book from my wishlist in the row below.',
    svg: block(wishlist, { stories: 'sorted' }).svg,
  },
  'map-7-release': {
    alt: 'The sorted Manage wishlist activity with a grey release line under the top row of stories. Everything above the line is release 1.',
    svg: block(wishlist, { stories: 'sorted', line: true }).svg,
  },
  'map-8-complete': {
    alt: 'The complete story map, one activity per row, with a release line across each one. Release 1 holds: sign up with email, search by title, see title, author and pages, add a book to my wishlist, start a book, update the page I am on, and mark a book as read.',
    svg: map({ stories: 'sorted', line: true }),
  },
});

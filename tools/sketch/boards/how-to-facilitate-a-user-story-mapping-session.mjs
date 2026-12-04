// Boards for notes/how-to-facilitate-a-user-story-mapping-session. Run: node boards/how-to-facilitate-a-user-story-mapping-session.mjs
// Story map colours: persona white (under a stick figure), activity blue (a bar over its tasks), task green,
// story yellow, release line grey. Not the Event Storming palette.
import { N, G, BAR_H, ACTOR_W, box, note, actor, arrow, text, write } from '../sketch.mjs';

const PERSONA = 'white';
const col = (i) => i * (N + G);
const span = (n) => col(n - 1) + N;

// Legend for the corner of the wall: one note per element, and a strip for the release line.
function legend() {
  const lineY = N + 40;
  return [
    actor(col(0) - 4, 0, 'Persona', PERSONA),
    box('blue', col(1), (N - BAR_H) / 2, N, BAR_H, 'Activity'),
    note('green', col(2), 0, 'Task'),
    note('yellow', col(3), 0, 'Story'),
    box('grey', col(0), lineY, span(4), 10),
    text(span(4) - 2, lineY - 8, 'Release line', { size: 17, anchor: 'end' }),
  ].join('');
}

// A story too big for one release, split into smaller stories that each still give the reader something.
function split() {
  const taskY = 0, storyY = N + G;
  const parts = [
    note('green', col(0), taskY, 'Search books'),
    note('yellow', col(0), storyY, 'Find any book I want'),
    note('green', col(2), taskY, 'Search books'),
  ];
  ['Search by title', 'Search by author', 'Filter by genre'].forEach((s, i) =>
    parts.push(note('yellow', col(2), storyY + i * (N + G), s)));
  parts.push(arrow(col(0) + N + 8, storyY + N / 2, col(2) - 10, storyY + N / 2));
  parts.push(arrow(col(0) + N + 8, storyY + N / 2 + 20, col(2) - 10, storyY + (N + G) + N / 2, -10));
  parts.push(arrow(col(0) + N + 8, storyY + N / 2 + 40, col(2) - 10, storyY + 2 * (N + G) + N / 2, -20));
  return parts.join('');
}

// One activity sliced by two milestones, each named after the outcome it gives the reader.
function milestones() {
  const LINE_GAP = 56;
  const width = span(3);
  const barY = N + 10, taskY = barY + BAR_H + 16, storyY = taskY + N + G;
  const rows = [
    ['Start a book', 'Update the page I am on', 'Mark a book as read'],
    [null, 'See progress as a percentage', 'Rate a book'],
    ['Pause a book', 'Set a reading goal', 'Share that I finished'],
  ];
  const rowY = (r) => storyY + r * (N + G) + r * (LINE_GAP - G);
  const parts = [
    actor(-4, 0, 'Reader', PERSONA),
    box('blue', 0, barY, width, BAR_H, 'Read books'),
    note('green', col(0), taskY, 'Start reading'),
    note('green', col(1), taskY, 'Update reading progress'),
    note('green', col(2), taskY, 'Mark book as read'),
  ];
  rows.forEach((row, r) => row.forEach((s, i) => { if (s) parts.push(note('yellow', col(i), rowY(r), s)); }));
  ['Release 1: track a book', 'Release 2: keep reading'].forEach((label, r) => {
    const ly = rowY(r) + N + (LINE_GAP - 10) / 2;
    parts.push(box('grey', -10, ly, width + 20, 10));
    parts.push(text(width - 2, ly - 7, label, { size: 17, anchor: 'end' }));
  });
  return parts.join('');
}

write('ddd4d-blog/content/notes/how-to-facilitate-a-user-story-mapping-session', {
  legend: {
    alt: 'A legend of the story map notes: a stick figure over a white name for a persona, a blue bar for an activity, a green note for a task, a yellow note for a story, and a grey strip for a release line.',
    svg: legend(),
  },
  split: {
    alt: 'A story too big for one release, "Find any book I want" under the task Search books, split into three smaller stories under the same task: Search by title, Search by author and Filter by genre.',
    svg: split(),
  },
  milestones: {
    alt: 'The Read books activity with three tasks and three rows of stories, cut by two grey release lines. Release 1, "track a book", holds start a book, update the page I am on and mark a book as read. Release 2, "keep reading", adds progress as a percentage and rating a book. Pausing a book, a reading goal and sharing wait below.',
    svg: milestones(),
  },
});

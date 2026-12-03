// Boards for notes/user-story-mapping-color-legend. Run: node boards/user-story-mapping-color-legend.mjs
// Story map colours: persona orange (under a stick figure), activity blue (a bar over its tasks), task green,
// story yellow, release line grey. Not the Event Storming palette.
import { N, G, BAR_H, box, note, actor, text, write } from '../sketch.mjs';

const PERSONA = 'orange';
const col = (i) => i * (N + G);
const LINE_GAP = 56; // room for the release line between story rows

// One activity: personas on top, the blue bar over its green tasks, yellow stories under each task by priority row,
// and the grey release line under the top row.
function slice({ personas, activity, tasks }) {
  const width = col(tasks.length - 1) + N;
  const parts = personas.map((p, i) => actor(col(i) - 4, 0, p, PERSONA));
  const barY = N + 10, taskY = barY + BAR_H + 16, storyY = taskY + N + G;
  parts.push(box('blue', 0, barY, width, BAR_H, activity));
  tasks.forEach((t, i) => {
    parts.push(note('green', col(i), taskY, t.name));
    t.stories.forEach((s, r) => {
      if (s) parts.push(note('yellow', col(i), storyY + r * (N + G) + (r > 0 ? LINE_GAP - G : 0), s));
    });
  });
  const ly = storyY + N + (LINE_GAP - 10) / 2;
  parts.push(box('grey', -10, ly, width + 20, 10));
  parts.push(text(width - 2, ly - 7, 'Release 1', { size: 17, anchor: 'end' }));
  return parts.join('');
}

write('ddd4d-blog/content/notes/user-story-mapping-color-legend', {
  template: {
    alt: 'The template: a stick figure Persona over an orange name sits on top of a blue Activity bar. The bar stretches over two green Task notes, each with yellow Story notes in a column underneath. A grey release line runs under the top row of stories.',
    svg: slice({
      personas: ['Persona'],
      activity: 'Activity',
      tasks: [
        { name: 'Task', stories: ['Story', 'Story'] },
        { name: 'Task', stories: ['Story', 'Story'] },
      ],
    }),
  },
  example: {
    alt: 'The template filled in for the book tracking application: the Reader persona over the Manage wishlist activity. Its tasks Search books and Add book to wishlist have the stories Search by title and Add a book to my wishlist above the release line, and Search by author below it.',
    svg: slice({
      personas: ['Reader'],
      activity: 'Manage wishlist',
      tasks: [
        { name: 'Search books', stories: ['Search by title', 'Search by author'] },
        { name: 'Add book to wishlist', stories: ['Add a book to my wishlist'] },
      ],
    }),
  },
});

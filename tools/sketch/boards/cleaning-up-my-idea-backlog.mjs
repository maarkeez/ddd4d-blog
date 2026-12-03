// Boards for sagas/tessavar-devlog/cleaning-up-my-idea-backlog.
// Run: node boards/cleaning-up-my-idea-backlog.mjs
import { N, G, BAR_H, box, note, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// The current milestone filters ideas: interesting is not the same as relevant now.
function milestoneFilter() {
  const top = BAR_H + 16;
  return [
    box('orange', 0, 0, col(3) + N, BAR_H, 'Is the core tactical battle working and fun?'),
    note('red', col(0), top, 'Looting system: a future version', -2),
    note('red', col(1), top, 'Quest campaign: a future version', 1),
    note('red', col(2), top, 'Ability-balance testing: too expensive now', -1),
    note('red', col(3), top, 'Event Storming from YAML: a rabbit hole', 2),
  ].join('');
}

// A todo item is not the final destination: it can grow into durable knowledge.
function howAnIdeaEvolves() {
  const steps = [
    'Todo item: add an architecture test',
    'A broader principle found while implementing',
    'Diátaxis document',
    'Event Storming model changes',
    'Specification changes',
  ];
  return steps.map((s, i) => note('blue', col(i), 0, s)).join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/cleaning-up-my-idea-backlog', {
  'milestone-filter': {
    alt: 'An orange bar asks: is the core tactical battle working and fun? Under it, four red notes for ideas that do not belong in the current milestone: a looting system and a quest campaign for a future version, automated ability-balance testing that is too expensive now, and Event Storming from YAML, which was a rabbit hole.',
    svg: milestoneFilter(),
  },
  'how-an-idea-evolves': {
    alt: 'Five blue notes read left to right: a todo item to add an architecture test, a broader principle found while implementing it, a Diátaxis document, a change to the Event Storming model, and a change to the specification.',
    svg: howAnIdeaEvolves(),
  },
});

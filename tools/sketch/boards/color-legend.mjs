// Boards for notes/color-legend. Run: node boards/color-legend.mjs
import { N, G, BAR_H, ACTOR_W, box, note, actor, write } from '../sketch.mjs';

const col = (i) => ACTOR_W + G * 2 + i * (N + G);

// Where each note goes: actor first, entity bar on top, policy between command and event, view under the command.
function flow({ entity, actorName, command, policy, event, view }) {
  const top = BAR_H + 16;
  return [
    box('entity', col(0), 0, col(2) + N - col(0), BAR_H, entity),
    actor(0, top, actorName),
    note('command', col(0), top, command),
    note('policy', col(1), top, policy),
    note('event', col(2), top, event),
    note('view', col(0), top + N + G, view),
  ].join('');
}

// The notes that sit next to the flow rather than in it.
function extras() {
  const c = (i) => i * (N + G);
  return [
    note('hotspot', c(0), 0, 'Hotspot', -4),
    note('grey', c(1), 0, 'External system or boundary'),
  ].join('');
}

write('ddd4d-blog/content/notes/color-legend', {
  template: {
    alt: 'The template: a stick figure Actor over a yellow name starts the flow. It issues a blue Command, a purple Policy follows it, and a yellow Event closes it. An orange Entity bar sits on top of the command, policy and event, and a green View sits under the command.',
    svg: flow({ entity: 'Entity', actorName: 'Actor', command: 'Command', policy: 'Policy', event: 'Event', view: 'View' }),
  },
  example: {
    alt: 'The template filled in for the book tracking domain: the Reader actor uses the Reading progress page view to issue Mark book as read. The policy Prevent updates after the book is marked as read follows, and the event Book read closes the flow, all under the orange Book entity bar.',
    svg: flow({ entity: 'Book', actorName: 'Reader', command: 'Mark book as read', policy: 'Prevent updates after the book is marked as read', event: 'Book read', view: 'Reading progress page' }),
  },
  extras: {
    alt: 'Two notes that sit next to the flow: a red Hotspot, turned slightly, and a grey note for an external system or a boundary.',
    svg: extras(),
  },
});

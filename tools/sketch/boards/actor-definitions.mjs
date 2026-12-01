// Boards for notes/actor-definitions. Run: node boards/actor-definitions.mjs
import { N, G, BAR_H, ACTOR_W, box, note, actor, write } from '../sketch.mjs';

const col = (i) => ACTOR_W + G * 2 + i * (N + G);

// The Reader as an actor (the person) and as an entity (what the system keeps track of).
function actorAndEntity() {
  const top = BAR_H + 16;
  return [
    box('entity', col(0), 0, col(1) + N - col(0), BAR_H, 'Reader'),
    actor(0, top, 'Reader'),
    note('command', col(0), top, 'Register reader'),
    note('event', col(1), top, 'Reader registered'),
    note('view', col(0), top + N + G, 'Registration form'),
  ].join('');
}

write('ddd4d-blog/content/notes/actor-definitions', {
  'actor-and-entity': {
    alt: 'The Reader actor, a stick figure over a yellow name, starts the flow: it uses the green Registration form view to issue the blue Register reader command, which produces the yellow Reader registered event. An orange Reader entity bar sits on top of the command and the event.',
    svg: actorAndEntity(),
  },
});

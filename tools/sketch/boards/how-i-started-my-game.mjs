// Boards for sagas/tessavar-devlog/how-i-started-my-game. Run: node boards/how-i-started-my-game.mjs
import { N, G, BAR_H, box, note, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// The user story map for the first prototype: one activity, four milestones.
function firstPrototypeMap() {
  const top = BAR_H + 16;
  const milestones = ['Play a complete battle', 'Units with different abilities', 'Terrain with gameplay effects', 'A simple but functional UI'];
  return [
    box('orange', 0, 0, col(3) + N, BAR_H, 'First prototype: is the combat fun?'),
    ...milestones.map((m, i) => note('yellow', col(i), top, m)),
  ].join('');
}

// From idea to KorGE, and what the AI prototype revealed that the design had missed.
function fromIdeaToKorge() {
  const steps = ['Validate the core loop', 'Story map with sticky notes', 'Event Storming, language, UI sketches', 'AI prototype in React', 'Real game in KorGE'];
  return [
    ...steps.map((s, i) => note('blue', col(i), 0, s)),
    note('red', col(3) - (N + G) / 2, N + G + 6, 'Forgot: Battle Victory', -3),
    note('red', col(3) + (N + G) / 2, N + G + 6, 'Forgot: Game Over', 3),
  ].join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/how-i-started-my-game', {
  'first-prototype-map': {
    alt: 'An orange bar reads First prototype: is the combat fun? Under it, four yellow sticky notes: Play a complete battle, Units with different abilities, Terrain with gameplay effects, and A simple but functional UI.',
    svg: firstPrototypeMap(),
  },
  'from-idea-to-korge': {
    alt: 'Five blue sticky notes read left to right: Validate the core loop, Story map with sticky notes, Event Storming, language and UI sketches, AI prototype in React, and Real game in KorGE. Under the AI prototype, two red notes show what it revealed was missing: Battle Victory and Game Over.',
    svg: fromIdeaToKorge(),
  },
});

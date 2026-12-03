// Boards for sagas/tessavar-devlog/cooking-bat-wings-at-a-campfire.
// Run: node boards/cooking-bat-wings-at-a-campfire.mjs
import { N, G, arrow, note, write } from '../sketch.mjs';

const col = (i) => i * (N + G);

// Two ingredients in, one dish out.
function twoRecipes() {
  const dish = col(2) + 50, row = (i) => i * (N + 24);
  const recipe = (i, ing, out) => [
    note('yellow', col(0), row(i), ing, -1),
    note('yellow', col(1), row(i), ing, 1),
    arrow(col(2) - 8, row(i) + N / 2, dish - 8, row(i) + N / 2),
    note('green', dish, row(i), out, i ? 1 : -2),
  ].join('');
  return recipe(0, 'bat wing', 'Bat Wing Skewer: heals 20') + recipe(1, 'rat meat', 'Rat Stew: heals 50');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/cooking-bat-wings-at-a-campfire', {
  'two-recipes': {
    alt: 'Two recipes. Two yellow bat wing notes become a green Bat Wing Skewer that heals 20. Two yellow rat meat notes become a green Rat Stew that heals 50.',
    svg: twoRecipes(),
  },
});

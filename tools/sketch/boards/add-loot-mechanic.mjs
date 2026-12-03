// Boards for sagas/tessavar-devlog/add-loot-mechanic.
// Run: node boards/add-loot-mechanic.mjs
import { N, G, box, note, write } from '../sketch.mjs';

const col = (i) => i * (N + G);
const row = (i) => i * (N + G);

// The gameplay loop, from a defeated enemy to a used or equipped item.
function lootLoop() {
  return [
    note('yellow', col(0), row(0), 'Enemy defeated'),
    note('yellow', col(1), row(0), 'Loot drop resolved'),
    note('yellow', col(2), row(0), 'Item lies on the tile'),
    note('blue', col(3), row(0), 'Unit steps onto the tile'),
    note('yellow', col(4), row(0), 'Item collected'),
    note('blue', col(0), row(1), 'Use a consumable'),
    note('blue', col(1), row(1), 'Equip an item'),
    note('red', col(2), row(1), 'Bag full: discard one or leave it', 2),
  ].join('');
}

// Four separate pieces that can be recombined.
function composableLoot() {
  return [
    box('orange', col(0), 0, N, 46, 'Effect'),
    box('orange', col(1), 0, N, 46, 'LootableItem'),
    box('orange', col(2), 0, N, 46, 'LootTable'),
    box('orange', col(3), 0, N, 46, 'LootDrop'),
    note('grey', col(0), 62, 'heal'),
    note('grey', col(1), 62, 'heal potion'),
    note('grey', col(2), 62, 'tier I: weighted entries, nothing included'),
    note('grey', col(3), 62, 'Which enemies drop tier I'),
  ].join('');
}

write('ddd4d-blog/content/sagas/tessavar-devlog/add-loot-mechanic', {
  'loot-loop': {
    alt: 'The loot loop as notes: enemy defeated, loot drop resolved, item lies on the tile, unit steps onto the tile, item collected; then use a consumable, equip an item, or, in red, a full bag where the player discards one or leaves the new item.',
    svg: lootLoop(),
  },
  'composable-loot': {
    alt: 'Four orange bars, Effect, LootableItem, LootTable and LootDrop, each over a grey example: the heal effect, the heal potion, the tier I table with weighted entries including nothing, and which enemies drop tier I.',
    svg: composableLoot(),
  },
});

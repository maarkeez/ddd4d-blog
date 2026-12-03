+++
title = 'Effect combos'
date = '2026-03-05'
draft = false
description = 'Effects you can chain and read: two small outcomes that make effects interact, and the icons, counts and turns left that let the player see why.'

weight = 23
tags = ['tessavar', 'domain-model', 'game-ai', 'ui-design']
+++

A water bat splashes the hero. A storm bat follows with Thunder.

The hero's turn starts, and the hero can't move. Can't cast. Nothing. The effect icons show soak and one stun. The next turn the hero is stuck again, and this time there is no icon at all.

> Why can't I move?

The combo worked exactly as designed. The player just couldn't see it.

**A chain the player can't read is not a mechanic. It's a bug report waiting to happen.**

## Nothing chained yet

Chaining effects on your enemies is the core of the game. I said so on day one, and I said it again when I [reworked how effects and abilities are added]({{% relref "sagas/tessavar-devlog/improving-the-workflow-to-add-new-effects-and-abilities" %}}).

But nothing chained yet. An effect did its own outcome and knew about no other. Venom-strike dealt 3 damage on each of the target's next 5 turns, whatever else the target had. Water healed 5 and lava dealt 5 at each round start. Nothing rewarded casting one ability to set up another.

And what was there, the player could barely read. The battle unit info showed each ongoing effect as a bare 20×20 icon. No name, no description, no turns left. Tapping one did nothing. A hero poisoned twice showed two identical green icons, which looked like a mistake.

So this part is two plans that turned out to be one story:

- **Make effects interact**: soak, burn, stun and venom.
- **Make every effect readable**: what it is, what it does, and how long it has left.

The scope was deliberate. Three new bats carry the new abilities, but they stay out of the campaign for now, waiting for a community world to playtest them in. No balancing yet either.

## Building blocks, not conditions

I wanted three interactions:

- Soak takes half the damage of burn.
- Thunder stuns a soaked enemy for 2 turns instead of 1.
- Fireball spreads venom to the adjacent allies of an enemy who is already poisoned.

The obvious way is **conditions**: a "soaked" or "poisoned" state that rules are written against. I dropped it, because it was a new concept for a handful of rules.

The second way is **reactions**: soak carrying "when I'm about to receive burn, halve it". That gives one effect two parts, and venom couldn't hold a reaction next to its own timing. I even found an unused `BEFORE_APPLYING_EFFECT` timing, an early try at exactly this, and deleted it.

Instead, every effect keeps one outcome and one timing. An interaction is just one more effect that an ability carries, built from two new outcomes:

- **Apply if ongoing**: apply effect X only if the recipient already has effect Y.
- **Resist**: take a share less damage from a given effect, while ongoing.

So Thunder is simply two effects:

{{< sketch src="thunder-is-two-effects.svg" >}}

The win is that effects stay small, reusable pieces, and an ability just lists the ones it needs. The cost is that the rules name exact effect ids, not a "poisoned" state. A second kind of venom will have to be added by hand to every rule that names the first.

Terrain joined in too. Water now soaks, and lava deals its damage and burns. Water no longer heals.

The CPU had to learn the combos as well. A storm bat now stuns a soaked enemy over a dry one, and a water bat soaks an enemy when it knows Thunder is coming. A stun is worth the damage it prevents.

Later, the punch essences let the hero learn them too. Fire, Thunder and Water Punch hit for 5 and then apply the same effects as the bats. That took no code at all, only resources.

## Then the player has to see it

First pass: icons grouped by effect, with a ×2 count and the longest duration left. Tap an icon and an effect info replaces the ability buttons:

{{< sketch src="the-effect-info.svg" >}}

That's not a popup, because phones have no hover. And it's not a line that's always shown, because the HUD has no room. While exploring, the icons now refresh every second too.

Then I played the storm bat combo, and the opening of this part happened.

A stack ended the moment its duration counted down to 0, at the start of the turn it was shaping. So the stun vanished during the very turn it stunned, and on the second turn stun-long was gone too:

{{< sketch src="the-vanishing-stun.svg" >}}

The fix: **a stack that reaches 0 stays until its recipient's turn finishes**, reading 0 and "Ends this turn". I also considered counting down at the end of the turn, but then the icon reads 1 through the last turn. 0 now has one meaning: spent, but still shaping this turn.

While I was there, equipped effects got icons as well. The rune hammer's +30 maximum health had been invisible.

What's still rough: a unit on water shows soak ×2 on its own turn, one stack at 0 and one at 1. It's true, so it stays. The effect info also doesn't tell you which abilities react to an effect. You still discover the Thunder combo by trying it.

## What I took from it

- **Compose, don't special-case.** Two small outcomes made three interactions, and the punches came out of resources alone.
- **A combo is only as good as its feedback.** If the player can't see why it happened, it reads as a bug.
- **Play the feature, not just the tests.** Every test passed while the stun icon vanished on the turn it mattered.
- **Give every number one meaning.** 0 means spent but still active this turn, not gone.
- **Write down what you gave up.** Naming effect ids is simpler than conditions, until the second venom arrives.

## Next

The water, fire and storm bats are waiting for a community world to playtest them in, and the numbers are untouched until then. Meanwhile the bats have started dropping something else: wings to cook at a campfire.

The bigger lesson stays with me. **Depth the player can't read is just noise. Every new mechanic needs its own way of explaining itself.**

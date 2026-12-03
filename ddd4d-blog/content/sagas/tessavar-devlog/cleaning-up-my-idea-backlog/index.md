+++
title = 'Cleaning up my idea backlog'
date = '2026-09-17'
draft = false
description = 'How a todo list of 30 to 40 mixed ideas started pulling me off course, and how separate queues, the current milestone and temporal notes keep me focused.'

weight = 4
tags = ['tessavar', 'prototype', 'user-story-map', 'documentation']
+++

One of the easiest ways to lose focus as a solo developer is to have too many ideas.

Ideas are useful, but during development they can also become distractions. A new mechanic, an architectural improvement, a quality-of-life feature or an interesting technical experiment can all feel worth exploring when they appear. The problem is that not all of them are relevant to what I need to build right now.

At one point, my todo list had around 30 to 40 items, covering everything from bugs and maintenance work to speculative mechanics. I was using it to avoid forgetting ideas, but I was also using it as an unofficial backlog. That made it surprisingly easy to spend time on things that were not actually priorities. I needed to clean up not just the list, but the way I thought about it.

## Where the todo list came from

Before writing code, I started the project with a [user story map]({{% relref "sagas/tessavar-devlog/how-i-started-my-game" %}}) around the main journey I wanted for the core loop. For the first milestone, the goal is relatively simple: build a working and interesting tactical battle. The player should be able to deploy units, move them around a 2D grid, think about positioning and paths, choose abilities to use against enemies or their own units, finish the turn, and ultimately win or lose the battle. The story map helped me establish that as the immediate goal.

I then created an [Event Storming]({{% relref "notes/your-first-event-storming-session" %}}) diagram to understand the domain and the size of the prototype. This was particularly useful because the game is more backend-heavy than it might first appear. I needed to think about battlefield tiles, turns, abilities, units and the CPU's decision-making, as well as how the boundaries between these concepts should work in an event-driven architecture.

From there, I started writing specifications for the individual use cases and implementing them. The todo list appeared during this implementation work.

## When the todo list became a distraction

While coding, I kept a temporary todo list in the same way I might keep notes while pair programming: write something down so I don't forget it, but don't stop what I'm doing to investigate it. The problem was that I wasn't always following the second part.

I would write down things like:

- A unit can walk through a void instead of going around it.
- Keep the selected unit after confirming an ability.
- Add architecture tests.
- Write more how-to guides.
- Build cross-platform tests.
- Investigate automated ability-balance testing.
- Maybe build tooling to automate Event Storming from YAML.

These are very different kinds of things. Some are bugs. Some are quality-of-life improvements. Some are maintenance, some are documentation, and others are potentially large future projects.

Previously, I would sometimes start evaluating these ideas before finishing the task I was working on. That was the real problem. The todo list was supposed to protect my focus, but it was becoming a source of distraction.

## Separating the queues

I now organize the items into different topics, and each queue can have its own priorities:

- Top prototype priorities
- Player quality-of-life improvements
- Bugs
- Maintenance
- Community work
- Other areas

This creates a useful decision point when I finish something. If there is no higher-priority prototype work, I can ask what the project needs next: more prototyping, code consolidation, user-experience improvements, or something else.

It also makes it easier to recognize when an idea doesn't belong in the current milestone. A looting system or a quest campaign might be interesting mechanics for a future version of the game, but they don't help me answer the more immediate question:

> Is the core tactical battle actually working and fun?

The user story map gives me a reference for that decision, while Event Storming gives me a better understanding of what the current prototype actually contains.

{{< sketch src="milestone-filter.svg" >}}

## Not every idea belongs in the backlog

Another important distinction I've made is between temporary thoughts and durable knowledge. I use a Zettelkasten approach in Obsidian. A quick idea that isn't thought through yet stays a **temporal note**. If I research it, understand it and can explain it properly, I turn it into a more permanent note. For project knowledge, those notes sometimes follow the Diátaxis framework: a tutorial, a how-to guide, an explanation or a reference.

This means a todo item can evolve as I work. Discovering that I need an architecture test might start as a todo item. While implementing it, I might discover a broader principle worth documenting, which becomes a Diátaxis document. That might lead to a change in the Event Storming model, and eventually a change in the specification.

{{< sketch src="how-an-idea-evolves.svg" >}}

The todo list is therefore not the final destination for every idea.

## Cleaning up continuously

My current process is simple. When I finish an item, I mark it as completed, and at the end of the week I remove the completed items. More importantly, I now also look at what remains whenever I finish a task, and remove things that are no longer relevant. I judge relevance mainly on the current milestone, the vision of the game, and the amount of time I expect to be able to invest as a solo developer.

This has also helped me recognize a particular kind of dangerous idea: **good ideas that are too expensive right now**.

For example, I considered building a system to automatically measure how balanced a new unit ability is against the existing ones. That's an interesting problem, but building the infrastructure to support it could take more time than simply building the game.

I had a similar experience trying to automate Event Storming with YAML. While researching the idea, I started thinking about the much larger problem of building an application that could replace a tool like Miro. Eventually I recognized that I had entered a rabbit hole, and I discarded the idea for this project.

The idea wasn't necessarily bad. It simply wasn't the project I was trying to build.

## What I took from it

- A todo list should protect focus, not compete for it.
- The current milestone is a filter for ideas. Interesting doesn't necessarily mean relevant now.
- User story mapping defines what needs to exist for the next milestone.
- Event Storming helps me understand the size, boundaries and complexity of what I'm actually building.
- Temporal notes let me capture ideas without investigating them straight away. Zettelkasten and Diátaxis give the useful ones a path to becoming durable knowledge.

## Next

The goal now is to keep the prototype moving without letting the growing complexity of the project pull me in every possible direction. As the core battle becomes more complete, the interesting question will be what comes next: more prototyping, consolidating the code, improving the player experience, or addressing technical debt and bugs. The important part is that I don't have to decide that every time an idea occurs to me. I can write it down, keep working, and decide later.

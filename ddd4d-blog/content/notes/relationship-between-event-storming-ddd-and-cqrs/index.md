+++
title = 'Relationship between Event Storming, DDD and CQRS'
date = '2026-06-14'
draft = false
description = 'Why Event Storming fits so well with Domain-Driven Design and CQRS, and why it depends on neither.'

diataxis = ['explanation']
topics = ['event-storming', 'domain-driven-design']
tags = ['bounded-context', 'aggregate', 'ubiquitous-language', 'read-model', 'cqrs']
+++

Event Storming is closely connected to both **Domain-Driven Design (DDD)** and **CQRS**, but it is not dependent on either. You will often hear the three names in the same sentence, and it is easy to assume they come as a package. They don't. Each one answers a different question, and that is exactly why they work well together.

## Three answers to three questions

| | Question it answers | What it gives you |
| --- | --- | --- |
| **Domain-Driven Design** | How should we model the business in software? | Modeling principles: ubiquitous language, bounded contexts, aggregates |
| **CQRS** | How should we split the work of the system? | An architectural pattern: one model to change state, another to read it |
| **Event Storming** | How do we find out what the business actually does? | A collaborative discovery process: people, a wall and sticky notes |

They reinforce each other, but they operate at different levels of abstraction. DDD tells you what a good model looks like. CQRS tells you one way to shape the system around it. Event Storming is how you get the knowledge into the room in the first place.

## Relationship with DDD

Event Storming is most often used as a **discovery technique** in DDD. It was born inside the DDD community, as the [History of Event Storming]({{% relref "notes/history-of-event-storming" %}}) explains, and it set out to make Eric Evans' "knowledge crunching" fast and visible.

DDD asks developers and domain experts to share one model of the business. It doesn't say much about how to build that model together on a Tuesday morning. Event Storming fills that gap: everyone who knows a piece of the business stands at the same wall, and the model grows where everyone can see it.

On the board, the main DDD ideas show up on their own:

- **Domain events.** They are the yellow notes, and the whole board is built around them. "Book started" and "Book progress updated" are domain events before anyone writes a line of code.
- **Ubiquitous language.** Every note is a word the team has to agree on. When the room argues whether a book is "finished", "completed" or "read", that argument is the ubiquitous language being made. In [Your first Event Storming session]({{% relref "notes/your-first-event-storming-session" %}}) it ends up as a table next to the board.
- **Aggregates.** When you group commands and events under the thing that owns each change, you are finding aggregates. On this blog I draw them as orange entities, such as the Book, and call them entities in a first session. The [Color legend]({{% relref "notes/color-legend" %}}) explains why.
- **Bounded contexts.** When the same word means two things in two parts of the board, or a group of events clearly belongs together, you are looking at a candidate boundary. [How to facilitate an Event Storming session]({{% relref "notes/how-to-facilitate-an-event-storming-session" %}}) shows how to mark them.

The board doesn't decide any of this for you. It makes the domain knowledge visible and shared, so the decisions DDD asks you to take are taken with the right people looking at the same picture.

## Relationship with CQRS

CQRS stands for *Command Query Responsibility Segregation*. The idea is simple: the part of the system that changes state and the part that answers questions don't have to use the same model. The command side receives requests, checks the rules and decides what happens. The query side builds whatever views are convenient for reading.

Event Storming naturally exposes the same pieces:

- **Commands** are intent: a blue note that asks for a change, such as "Update reading progress". See [Command syntax]({{% relref "notes/command-syntax" %}}).
- **Events** are facts: a yellow note that records what the system accepted, such as "Book progress updated". See [Event syntax]({{% relref "notes/event-syntax" %}}).
- **Views**, or read models, are green notes with the information someone needs before acting, such as the reading progress page.

Put them side by side and the CQRS split is already on the wall.

{{< sketch src="sides.svg" >}}

The command side holds the writes and the decisions: the command, the policy that decides which event follows, and the entity that owns the change. The query side holds the representations for reading. The dotted arrow closes the loop: the event updates the view, and the reader looks at that view before the next command.

This is not a coincidence. Event Storming borrowed its vocabulary from the community that was building CQRS and event-sourced systems around 2010, so a board translates into that kind of design very smoothly.

## Why it depends on neither

None of this means you need DDD or CQRS to run an Event Storming session.

You can use Event Storming without DDD. Teams run Big Picture sessions to onboard new people, to find the bottlenecks in a business process, or to agree on how a process works before changing it. Nobody in the room needs to know what an aggregate is.

You can use Event Storming without CQRS too. A board full of commands, events and views can turn into a plain application with one database and one model. The views on the board are information people need, not a promise of separate read models in the code. "Book progress updated" can be a row update just as well as an event in a stream.

And the reverse holds. Plenty of teams practise DDD with interviews and whiteboards, or build CQRS systems from a written spec, without ever holding a sticky note.

The way I think about it: Event Storming is the conversation, DDD is the way of thinking about the model, and CQRS is one of the shapes the code can take. Each makes the others easier, and each stands on its own.

## See also

- [History of Event Storming]({{% relref "notes/history-of-event-storming" %}}), for where these ideas came from.
- [Your first Event Storming session]({{% relref "notes/your-first-event-storming-session" %}}), to see commands, events and views appear on a real board.
- [Color legend]({{% relref "notes/color-legend" %}}), [Actor definitions]({{% relref "notes/actor-definitions" %}}), [Command syntax]({{% relref "notes/command-syntax" %}}) and [Event syntax]({{% relref "notes/event-syntax" %}}), for the notation used on this blog.
- [Why Event Storming uses past tense]({{% relref "notes/why-event-storming-uses-past-tense" %}}), for why every event on the board is a fact that has already happened.

+++
title = 'Actor definitions'
date = '2025-11-20'
draft = false
description = 'What an actor is in Event Storming, how to draw one, and how it differs from an entity with the same name.'

diataxis = ['reference']
topics = ['event-storming']
tags = ['actor', 'entity', 'command', 'read-model']
+++

Actors represent the people or external systems that initiate commands. They sit outside the domain model: they act on the system, but the system does not keep track of them as actors.

The examples come from the book tracking domain used in [Your first Event Storming session]({{% relref "notes/your-first-event-storming-session" %}}).

## Definition

| Aspect | Description |
| --- | --- |
| **What it is** | A person, or an external system, that initiates a command. |
| **Where it lives** | Outside the domain model. |
| **Named after** | A role in the business, such as Reader, never a specific person. |
| **Placed** | At the start of the flow it performs, before the first command. |

## Characteristics

An actor:

- Initiates actions, by issuing commands.
- Interacts with views to decide what to do next.
- Exists outside the domain model.

## How to draw it

| Kind of actor | Note | Example |
| --- | --- | --- |
| Person | Small yellow note with a stick figure on top | Reader |
| External system | Grey note | Scheduler |

{{< sketch src="actor-and-entity.svg" >}}

The Reader uses the Registration form view, issues the Register reader command, and the system records Reader registered. The orange bar on top is the Reader entity, described below.

## Examples

| Actor | Kind | Description |
| --- | --- | --- |
| Reader | Person | Person who tracks the books they read. |
| Author | Person | Person who writes books. |
| Librarian | Person | Person responsible for maintaining the catalogue. |
| Administrator | Person | Person responsible for managing the system. |
| Scheduler | External system | System that issues commands at a set time, such as a weekly reading reminder. |

## Non-examples

The following are not actors:

| Element | What it is instead | Reason |
| --- | --- | --- |
| Book | Entity | It is changed by commands. It never issues one. |
| Wishlist | Domain concept | It is something a Reader keeps, not someone who acts. |
| Reading progress | Domain concept | It is data the system records about a book. |
| Registration form | View | It is what the actor looks at before acting. |

## Actor and entity with the same name

The same name can be both an actor and an entity. They are two different things on the board:

| Aspect | Actor | Entity |
| --- | --- | --- |
| **Represents** | The person in front of the application | What the system knows about that person and keeps track of |
| **Lives** | Outside the domain model | Inside the domain model |
| **Drawn as** | Stick figure over a yellow name, at the start of the flow | Orange bar on top of the flow it owns |
| **Example** | Reader, who presses Register | Reader, created by Reader registered |

Reader and Author are both. The Reader actor registers, and the Reader entity is what the system stores as a result. A Librarian or Administrator usually stays only an actor, unless the system needs to keep track of them too.

> [!TIP]
> When the room argues whether Reader is an actor or an entity, ask: "Are we talking about the person doing something, or about what the system remembers?" If it is both, put it on the board twice.

## Relationships

Actors:

- Perform commands.
- Consume views.
- Observe outcomes through events.

Actors do not:

- Own business rules. Entities and policies do.
- Represent persisted data. When the system needs to remember the person, add an entity with the same name.
- Replace entities.

## See also

- [Your first Event Storming session]({{% relref "notes/your-first-event-storming-session" %}}), where actors and entities are added to the board in step 4.
- [How to facilitate an Event Storming session]({{% relref "notes/how-to-facilitate-an-event-storming-session" %}}), for when to introduce actors during a workshop.
- [How to resolve common problems in an Event Storming session]({{% relref "notes/how-to-resolve-common-problems-in-an-event-storming-session" %}}), for getting a session back on track.

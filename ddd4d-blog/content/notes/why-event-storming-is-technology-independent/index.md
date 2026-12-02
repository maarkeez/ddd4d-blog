+++
title = 'Why Event Storming is technology-independent'
date = '2026-06-14'
draft = false
description = 'Event Storming models what the business does, not how the software is built, and that is what keeps the board useful.'

diataxis = ['explanation']
topics = ['event-storming', 'domain-driven-design']
tags = ['domain-event', 'ubiquitous-language', 'bounded-context', 'event-sourcing']
+++

Event Storming focuses on **business behavior**, not implementation. Nothing on the wall says which database, framework or architecture the team will use. That is not an oversight. It is one of the reasons the method works at all.

## It models the domain, not the system

The questions an Event Storming session asks are business questions:

- What happens in the business?
- Who is involved?
- How do things influence each other?

Look at the notes on a board and you will find the same thing every time. [Events]({{% relref "notes/event-syntax" %}}) say what happened, [commands]({{% relref "notes/command-syntax" %}}) say what someone wanted to do, [actors]({{% relref "notes/actor-definitions" %}}) say who did it, and views say what they needed to see first. None of them assumes a technical architecture.

Take the book tracking board from [Your first Event Storming session]({{% relref "notes/your-first-event-storming-session" %}}). *Book read* is true whether the application stores it in a table, appends it to an event log, or a reader ticks a box in a notebook. The board describes the business that exists before any of those choices, and it keeps describing it after them.

## It prevents premature design decisions

When technical constraints come into the room too early, the conversation drifts towards the solution. Teams start to:

- Design database schemas.
- Choose frameworks.
- Define APIs.

Each of those is a decision that should come *from* an understanding of the domain, and each of them is made here before that understanding exists. Worse, they change who can take part. The moment someone draws a table with foreign keys, the domain experts stop talking, and the people who know the business become an audience.

Event Storming avoids this by only allowing domain behavior on the wall. When someone says "and then we save it to Postgres", the facilitator asks what happened in the business at that moment, and writes that down instead. If the idea is worth keeping, it goes on a grey note next to the event, to come back to once the flow is clear, as [How to resolve common problems in an Event Storming session]({{% relref "notes/how-to-resolve-common-problems-in-an-event-storming-session#participants-focus-on-solutions-instead-of-events" %}}) suggests. If it is a real open question, it becomes a red [hotspot]({{% relref "notes/color-legend" %}}). Either way, it is not a design decision made in passing.

## It allows multiple implementation outcomes

Because the board says nothing about technology, a single Event Storming model can lead to very different solutions:

- A monolithic application.
- Microservices.
- An event-driven architecture.
- A solution with no software at all.

{{< sketch src="outcomes.svg" >}}

The last option matters more than it looks. Sometimes the board shows that the real problem is a missing conversation between two departments, or a form that asks for the wrong thing. The best fix can be a new checklist, not a new service. A session that started with a framework already chosen could never reach that conclusion.

The model stays valid whatever the team picks. If the team builds a monolith today and splits it later, the events, commands and boundaries on the board are still the same. That makes the board a good place to argue about architecture, because everyone is arguing about the same business.

## It keeps language aligned with the business

By staying away from technology, the words on the board remain:

- **Understandable by non-technical stakeholders.** A domain expert can read *Book read* and say whether it is right. They cannot do that with `UPDATE books SET status = 3`.
- **Stable over time.** Frameworks and databases are replaced every few years. The fact that readers finish books does not change when the team migrates to a new stack.
- **Reusable across implementations.** The same words can name the module, the service, the message and the column, so the code keeps the [ubiquitous language]({{% relref "notes/your-first-event-storming-session#step-7-build-your-ubiquitous-language" %}}) the team agreed on at the wall.

## What about the event-sourcing vocabulary?

There is an obvious objection. Commands, events, read models and policies are also the building blocks of CQRS and event sourcing, and the [history of Event Storming]({{% relref "notes/history-of-event-storming" %}}) shows the method borrowed that vocabulary directly. Doesn't that tie it to one architecture?

It doesn't. The vocabulary is borrowed because it is a good way to describe *behavior*, and every business has behavior. A board full of events makes event sourcing easy to adopt if the team wants it, because the translation is almost one to one. It does not require it. A CRUD application with a status column can implement *Book read* just as well, and so can the paper log. [Relationship between Event Storming, DDD and CQRS]({{% relref "notes/relationship-between-event-storming-ddd-and-cqrs" %}}) goes deeper into why the method fits CQRS so well without depending on it.

The closest Event Storming gets to the code is the Software Design format, where the team groups the flow under the entities and aggregates that own each change. Even there, the decision is about ownership and consistency in the business ("who decides that a book is read?"), not about which technology enforces it. Picking the technology is the next step, and it happens after the session, with a much better idea of what it needs to support.

## See also

- [Your first Event Storming session]({{% relref "notes/your-first-event-storming-session" %}}), to build a board and see what ends up on it.
- [How to facilitate an Event Storming session]({{% relref "notes/how-to-facilitate-an-event-storming-session" %}}) and [How to resolve common problems in an Event Storming session]({{% relref "notes/how-to-resolve-common-problems-in-an-event-storming-session" %}}), for keeping the conversation on the business when it drifts to technology.
- [History of Event Storming]({{% relref "notes/history-of-event-storming" %}}), for where the vocabulary came from.
- [Relationship between Event Storming, DDD and CQRS]({{% relref "notes/relationship-between-event-storming-ddd-and-cqrs" %}}), for how the board connects to those two without depending on them.
- [Color legend]({{% relref "notes/color-legend" %}}), [Actor definitions]({{% relref "notes/actor-definitions" %}}), [Command syntax]({{% relref "notes/command-syntax" %}}) and [Event syntax]({{% relref "notes/event-syntax" %}}), for the notation used on this blog.
- [Why Event Storming uses past tense]({{% relref "notes/why-event-storming-uses-past-tense" %}}), for why every event on the board is a fact that has already happened.

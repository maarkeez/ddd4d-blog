+++
title = 'Why Event Storming uses past tense'
date = '2026-06-14'
draft = false
description = 'Why every event on an Event Storming board is written in the past tense, and what that small rule does for the team in the room.'

diataxis = ['explanation']
topics = ['event-storming', 'domain-driven-design']
tags = ['domain-event', 'command', 'ubiquitous-language', 'event-sourcing']
+++

Event Storming describes a domain through **events that have already happened**. That is why every event on the board is written in the past tense: *Book registered*, not *Register book* or *Book registration*.

It looks like a small style rule. In practice it changes the conversation in the room. This note explains why. For the exact naming format, see [Event syntax]({{% relref "notes/event-syntax" %}}).

## Events describe facts, not intentions

The core idea of Event Storming is that an event is a **fact in the business**. It is not a plan, a wish or something that might happen. It is something that is already true.

From the book tracking domain used in [Your first Event Storming session]({{% relref "notes/your-first-event-storming-session" %}}):

- Book registered.
- Reader registered.
- Book progress updated.

Each one has happened, and nothing can make it un-happen. If a reader registered a book by mistake, we don't delete *Book registered*. A new event records the correction instead. The past tense keeps that in front of everyone: an event is **immutable**, and it is not an action waiting to be executed.

## It separates events from commands

The tense is the quickest way to tell an event from a [command]({{% relref "notes/command-syntax" %}}):

- Command: *Register book*. An intention, in the imperative.
- Event: *Book registered*. A fact, in the past tense.

The difference matters because an intention can still fail. A reader can ask to mark a book as read, and the system can say no, for example because the reader never started it. Only when the system accepts the command does it become a fact.

{{< sketch src="intent-and-fact.svg" >}}

Without the tense, both notes on the board would read like "book read", and nobody could tell whether it is something the reader wants or something that has already happened. With it, a note's grammar tells you which side of that line it is on, even before you look at its color.

## It aligns the team around shared reality

Different people describe the same system in different ways. A developer talks about tables and endpoints. A designer talks about screens and buttons. A domain expert talks about the steps of their work. Each of these is real, but none of them is shared.

The past tense moves everyone to the same question:

> What actually happened?

Anyone in the room can answer that, without knowing the code or the screens. "The reader clicked the save button" turns into *Book progress updated*. "We insert a row in the books table" turns into *Book registered*. The board ends up describing things the business can observe and agree on, in the business's own words. That is the start of the ubiquitous language Domain-Driven Design asks for, and it keeps the board free of technology, as [Why Event Storming is technology-independent]({{% relref "notes/why-event-storming-is-technology-independent" %}}) explains.

It also exposes disagreement early. If two people write different past-tense notes for the same moment, they are describing two different facts, and that becomes a conversation (or a hotspot) instead of a bug in production.

## It supports event-driven thinking

In an event-driven system, state is not something you edit directly. It is the result of everything that has happened so far.

{{< sketch src="state-from-events.svg" >}}

A book is "read, 100%" because *Book registered*, *Book started*, *Book progress updated* and *Book read* all happened, in that order. Read models and policies work the same way: they react to past events, they don't reach in and change the state themselves. The split between commands that change things and read models that show them is the heart of CQRS, covered in [Relationship between Event Storming, DDD and CQRS]({{% relref "notes/relationship-between-event-storming-ddd-and-cqrs" %}}).

Modeling in the past tense trains the team to think like that from the first sticky note. When the board later turns into code, the events on it are already the events the system will publish, and with [event sourcing](https://martinfowler.com/eaaDev/EventSourcing.html) they are even the data the system stores. This link between the board and the code is part of [where Event Storming came from]({{% relref "notes/history-of-event-storming" %}}).

## When the past tense sounds wrong

Sometimes the past tense doesn't fit. That is useful information, not a grammar problem:

- **The note is a command.** *Update progress* is a request. Ask what happens if the system accepts it.
- **The note is a state or an ongoing activity.** *Reading* is not a single fact. Ask which moment matters: *Book started*, or *Book read*.
- **The note is a screen or a technical step.** *Save button clicked* is UI. Ask what changed in the business because of it.

If none of those helps, the room probably doesn't agree yet on what happens there. Mark it as a hotspot and come back to it. [How to resolve common problems in an Event Storming session]({{% relref "notes/how-to-resolve-common-problems-in-an-event-storming-session" %}}) covers that case.

## See also

- [Event syntax]({{% relref "notes/event-syntax" %}}), for the exact format of an event name and names to avoid.
- [Command syntax]({{% relref "notes/command-syntax" %}}), for the imperative side of each event.
- [Your first Event Storming session]({{% relref "notes/your-first-event-storming-session" %}}), where past-tense events are the first notes on the board.
- [History of Event Storming]({{% relref "notes/history-of-event-storming" %}}), for where the past-tense rule and the event-driven vocabulary came from.
- [Relationship between Event Storming, DDD and CQRS]({{% relref "notes/relationship-between-event-storming-ddd-and-cqrs" %}}) and [Why Event Storming is technology-independent]({{% relref "notes/why-event-storming-is-technology-independent" %}}), the other explanations of why the board works the way it does.

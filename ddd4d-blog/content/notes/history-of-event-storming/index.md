+++
title = 'History of Event Storming'
date = '2025-12-04'
draft = false
featured = ['event-storming']
description = 'Where Event Storming came from, what shaped it, and how one workshop grew into three formats.'

diataxis = ['explanation']
topics = ['event-storming', 'domain-driven-design']
tags = ['domain-event', 'facilitation', 'bounded-context', 'aggregate', 'event-sourcing']
+++

Event Storming was created by **Alberto Brandolini**, an Italian consultant and Domain-Driven Design practitioner. He introduced it to the public in a blog post called [Introducing Event Storming](https://ziobrando.blogspot.com/2013/11/introducing-event-storming.html), published on 18 November 2013. He had been running the workshop with clients for a while before that, so 2013 is the year it got a name and an audience, not the year of the first session.

## The problem it set out to solve

Domain-Driven Design asks developers and domain experts to build a shared model of the business together. In practice, that conversation was slow and fragile. Experts were interviewed one at a time, developers wrote up what they understood, and the misunderstandings only surfaced once the code was running in production.

Brandolini wanted a format where everyone who knows a piece of the business is in the same room, at the same wall, at the same time. The design choices of Event Storming all follow from that goal:

- **A paper roll on a long wall**, so the space to model never runs out and nobody has to decide too early what fits.
- **Sticky notes instead of a notation**, so a domain expert can join in without learning UML first.
- **Events in the past tense**, because "what happened" is something everyone can answer, while "what are the entities" is a question only developers think about.
- **Everybody writes at once**, instead of one person holding the pen. Disagreements show up on the wall quickly, and they become [hotspots]({{% relref "notes/color-legend" %}}) instead of being lost.

The name is a play on *brainstorming*: lots of ideas out fast, then sort them.

## What shaped it

Event Storming did not appear from nowhere. Three ideas were already around when it was born.

**Domain-Driven Design.** Eric Evans' book *Domain-Driven Design* (2003) gave the community the goals Event Storming serves: a ubiquitous language, bounded contexts and aggregates. Event Storming is, in a way, a fast route into Evans' "knowledge crunching".

**Events, CQRS and event sourcing.** In the years around 2010, the DDD community started to model systems as a stream of things that happened, with commands that ask for a change and read models that show the result. Event Storming borrowed this vocabulary almost directly. Commands, events, aggregates, read models and policies on the board are the same building blocks an event-sourced system uses in code. That is why a board can turn into a design so smoothly.

**Collaborative modeling on a wall.** Agile teams were already used to sticky notes, story maps and visible work on walls. Event Storming took that habit and pointed it at the business process instead of at the backlog.

## From one workshop to three formats

The first sessions mixed everything: business discovery and software design in one long day. Over time Brandolini separated them, because they need different people and answer different questions. Today he describes three main formats.

| Format | Question it answers | Who is in the room | What is on the wall |
| --- | --- | --- | --- |
| **Big Picture** | How does the whole business work, and where does it hurt? | Many people from across the organisation | Mostly events, hotspots and the people and systems involved |
| **Process Modelling** | How does this one process work, step by step? | The people who run that process, plus developers | Actors, commands, policies, read models and events |
| **Software Design** | What software should we build for it? | The development team, with domain experts at hand | The same flow, grouped under the aggregates that own each change |

The software design format is also called *design-level* Event Storming, which is the older name you will still find in many articles.

{{< sketch src="levels.svg" >}}

Each format zooms into the previous one. A Big Picture session shows where the boundaries of the business probably are. A Process Modelling session takes one of those areas and makes the rules explicit. A Software Design session decides which part of the model owns each change, which is where Event Storming meets [bounded contexts and aggregates]({{% relref "notes/how-to-facilitate-an-event-storming-session" %}}).

[Your first Event Storming session]({{% relref "notes/your-first-event-storming-session" %}}) on this blog walks through something close to the second and third formats, on a single small domain.

## Why the colors on this blog differ

Brandolini's original grammar uses **orange** for domain events, blue for commands and a larger **pale yellow** note for aggregates.

The boards on this blog swap two of them: events are **yellow** and entities are **orange**. The structure of the board is the same either way. If you join a workshop run by someone else, expect orange events. The [Color legend]({{% relref "notes/color-legend" %}}) lists the colors used here.

I also say *entity* where Brandolini says *aggregate*. In a first session, "the thing this change is about" is easier to explain than an aggregate, and the aggregate boundaries can be found later, in the Software Design format.

## Where it went next

Brandolini kept writing about the method in the open, in a book called *Introducing EventStorming*, self-published on [Leanpub](https://leanpub.com/introducing_eventstorming) and updated as the practice changed. The DDD community adopted it quickly. It became a regular workshop at DDD conferences, and teams started using it for things beyond software design, such as onboarding new people, finding bottlenecks in a business, or running retrospectives.

When teams moved to remote work, the wall moved to online whiteboards. The notes and colors stayed the same, which says a lot about how little the method depends on its original paper roll.

The reason it spread is the same reason it was created: it lets the people who know the business and the people who build the software look at the same picture, early, before the code makes the misunderstandings expensive.

## See also

- [Your first Event Storming session]({{% relref "notes/your-first-event-storming-session" %}}), to try it on a small domain.
- [How to facilitate an Event Storming session]({{% relref "notes/how-to-facilitate-an-event-storming-session" %}}) and [How to resolve common problems in an Event Storming session]({{% relref "notes/how-to-resolve-common-problems-in-an-event-storming-session" %}}), to run one yourself.
- [Color legend]({{% relref "notes/color-legend" %}}), [Actor definitions]({{% relref "notes/actor-definitions" %}}), [Command syntax]({{% relref "notes/command-syntax" %}}) and [Event syntax]({{% relref "notes/event-syntax" %}}), for the notation used on this blog.

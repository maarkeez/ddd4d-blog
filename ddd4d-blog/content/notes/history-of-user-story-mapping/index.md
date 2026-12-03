+++
title = 'History of User Story Mapping'
date = '2025-12-25'
draft = false
featured = ['user-story-mapping']
description = 'Where User Story Mapping came from, the problem with flat backlogs that it set out to fix, and how an article idea became a book.'

diataxis = ['explanation']
topics = ['user-story-mapping']
tags = ['user-story-map', 'user-story', 'release-planning', 'facilitation']
+++

User Story Mapping is the work of **Jeff Patton**, an agile coach and product designer who spent his career bringing user-centred design into agile teams. The Agile Alliance gave him the [Gordon Pask Award](https://www.exampler.com/blog/2007/08/18/pask-award-2007-plus-a-surprise/) in 2007 for exactly that. The idea took shape across two articles, in 2005 and 2008, and got its full treatment in his book *User Story Mapping*, published by O'Reilly in 2014.

Patton is the first to say the parts are not new. In the book's acknowledgements he writes that he is pretty sure he doesn't have any original ideas, and that everything he knows he learned from the people he worked with. What he did was put those parts together into one picture that a team can build on a wall in an afternoon.

## Stories came first

To see what the map fixes, start with the thing it organises.

Stories come from **Extreme Programming**. Kent Beck used them for planning in XP, and his book *Extreme Programming Explained* (1999) made them known. Beck called them just *stories*. The word *user* was added later. In 2001, Ron Jeffries summed up what a story is with the [three Cs](https://agilealliance.org/glossary/three-cs): a **card** to write it on, a **conversation** to understand it, and a **confirmation** that it was done right. In 2004, Mike Cohn's book *User Stories Applied* took the practice beyond XP teams and index cards.

The point of a story was always the conversation. The card is only a reminder that the conversation has to happen.

## The problem it set out to solve

As stories spread, teams kept them in a **backlog**: one list, sorted by priority, top to bottom. That works for the next few weeks of work. It fails at everything else.

- A flat list can't tell you **what the product does**. Fifty cards in a column don't show a user's journey.
- Sorting by value alone gives you **releases nobody can use**. The most valuable features end up done first, while the boring step in between, the one users need to get from one to the other, waits at the bottom.
- Once a story is split, it loses its **context**. Nobody remembers which bigger goal "Remove a book" was serving.

Patton wrote about the second problem in January 2005, in an article for *Better Software* magazine called [It's All in How You Slice It](https://www.stickyminds.com/better-software-magazine/its-all-how-you-slice-it). He compared most incremental releases to a fruitcake: bits of functionality customers asked for, thrown together in no order. Instead, he proposed slicing a product into thin layers, each one usable from end to end, with the first release being the smallest set of features that is useful to someone in their actual work.

{{< sketch src="flat-vs-map.svg" >}}

## The backlog becomes a map

In August 2008, Patton named the fix in a blog post on AgileProductDesign.com, [The new user story backlog is a map](https://bibbase.org/network/publication/patton-thenewuserstorybacklogisamap-2008). The answer was to give the backlog a second dimension:

- **Left to right** is the order in which users do things. The big things they do, the activities, form a row called the **backbone**. It tells the story of the product in one line.
- **Top to bottom** is priority. Under each step, the most important story sits at the top.

A horizontal line across the map then marks a release. Everything above it ships together, and because the line crosses every column, the release covers the whole journey, even if only thinly. Patton calls that first slice a **walking skeleton**, a term he borrowed from Alistair Cockburn: the smallest version of the product that works from start to end.

Read with these two axes, the map does what a list cannot. It explains the product, it shows the gaps, and it keeps each small story under the bigger goal it serves.

## What shaped it

Three threads came together in the map.

**User-centred design.** Patton came to agile from interaction design, which thinks in terms of users, their goals and the tasks they do to reach them. Activities over tasks over stories is that same way of thinking, laid out on a wall. The book cites the design literature it draws from, such as Larry Constantine and Lucy Lockwood's *Software for Use*.

**Agile planning.** Stories, iterations and small releases came from XP. The map keeps all of them. It only changes how the backlog is arranged, not what goes in it.

**Walls and sticky notes.** Agile teams were already used to cards on walls. A story map is a wall that the whole team, developers, designers and the business, can build and read together. In that respect it is a cousin of [Event Storming]({{% relref "notes/history-of-event-storming" %}}), which grew out of the same habit a few years later and points it at the business process instead of the product.

## The book

In 2014, O'Reilly published [*User Story Mapping: Discover the Whole Story, Build the Right Product*](https://search.worldcat.org/oclc/880566740), written by Patton with Peter Economy. It has forewords by Martin Fowler, Alan Cooper and Marty Cagan, which says something about its audience: programmers, designers and product managers all claim it.

The book goes beyond the map itself. Its main message is that stories are meant to be talked about, not just written down, and that the goal is not more software but the right software. In the book's words, your job is to minimize output, and maximize outcome and impact. The map is the tool that keeps the conversation about the whole product, rather than about one card at a time.

## Why the colors on this blog are what they are

Patton doesn't prescribe colors. His own maps use whatever sticky notes are at hand, and the conventions vary from team to team.

This blog fixes one set: **blue** for activities, **green** for tasks, **yellow** for stories, a **white** note under a stick figure for personas, and a **grey** release line. They are listed in the [User Story Mapping color legend]({{% relref "notes/user-story-mapping-color-legend" %}}). They are deliberately different from the [Event Storming colors]({{% relref "notes/color-legend" %}}), so keep each board labelled.

## Where it went next

Story mapping is now a standard agile practice. It appears in agile glossaries, in training courses and as a ready-made template in most online whiteboards. Teams use it to plan a first release, to onboard people to a product, or to make sense of a backlog that has grown too long to read.

The reason it spread is the same reason it was created: a backlog is a list of things to build, but a product is a story about what people do. The map lets a team see both at once, before they start building.

## See also

- [Your first User Story Mapping session]({{% relref "notes/your-first-user-story-mapping-session" %}}), to build a map step by step for a book tracking application.
- [User Story Mapping color legend]({{% relref "notes/user-story-mapping-color-legend" %}}), for the notation used on this blog.
- [History of Event Storming]({{% relref "notes/history-of-event-storming" %}}), the story of the other wall on this blog.

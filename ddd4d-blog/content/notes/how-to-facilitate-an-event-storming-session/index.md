+++
title = 'How to facilitate an Event Storming session'
date = '2025-11-13'
draft = false
featured = ['event-storming']
description = 'Prepare and run an Event Storming workshop, from an empty wall to a timeline, its open questions and candidate boundaries.'

diataxis = ['how-to']
topics = ['event-storming']
tags = ['domain-event', 'hotspot', 'aggregate', 'bounded-context', 'facilitation']
+++

Use this guide to prepare and run an Event Storming workshop as its facilitator. It assumes you already have a business problem or domain to explore, and that you know the basic notes. If you have never built a board, start with [Your first Event Storming session]({{% relref "notes/your-first-event-storming-session" %}}).

## Before you begin

Make sure you have:

- A clear scope or problem statement, written in one sentence.
- People from different roles in the domain: someone who does the work, someone who decides the rules, and someone who will build the software.
- A facilitator who is not also the main domain expert. Your job is to keep the room moving, not to have the answers.
- A long wall and sticky notes in seven colours, or a shared digital board.
- Between one and three hours.

## Prepare the workspace

1. Book a room with at least five metres of free wall, or create a shared digital board. Remove the chairs from in front of the wall: people talk more when they stand.
2. Cover the wall with a roll of paper, so the board can be moved or kept afterwards.
3. Put out sticky notes in every colour and one thick marker per person. Thick markers keep each note short.
4. Stick a legend in a corner of the wall, so nobody has to remember which colour means what.

   {{< sketch src="legend.svg" >}}

5. Write the scope at the top of the wall. For example: "Readers track the books they are reading, or want to read."
6. Invite participants who understand different parts of the domain. Six to ten people is a good size.

## Plan the time

Share a rough agenda at the start, and keep an eye on the clock. For a two hour session:

| Phase | Time |
| --- | --- |
| Introduction and scope | 10 min |
| Capture domain events | 25 min |
| Arrange the timeline and mark hotspots | 20 min |
| Add commands and actors | 25 min |
| Find aggregates and boundaries | 20 min |
| Review the timeline | 15 min |
| Capture the results | 5 min |

If one phase runs long, cut the later ones short and plan a second session. Do not skip the review.

## Capture domain events

1. Ask participants to write things that happen in the business, one per yellow note.
2. Check that each note is in past tense: "Book registered", not "Register book".
3. Let everyone write in silence for the first ten minutes. It stops the loudest person from setting the agenda.
4. Ask participants to place their notes on the wall, roughly in the order they happen. Duplicates are fine for now.
5. Continue until nobody has anything new to add, from the first event to the last.

## Arrange the timeline

1. Ask the group to sort the events from left to right in the order they happen.
2. Remove exact duplicates. When two notes say almost the same thing, ask if they are the same event. If they are not, keep both.
3. Walk the timeline aloud from left to right, and ask: "What happens next?" and "What has to happen before this?"
4. Where the flow can take two paths, place them on separate rows.

## Identify hotspots

1. Encourage participants to raise questions, assumptions, disagreements and pain points as they appear.
2. Write each one on a red note and place it next to the event it is about. Turn it slightly, so it stands out from the timeline.
3. Keep the flow going. Do not try to resolve every hotspot now: you only need to make it visible.

{{< sketch src="hotspots.svg" >}}

> [!TIP]
> A crowd of hotspots around the same events usually marks the part of the business people understand least, or argue about most. That is where your next session should go.

## Explore commands and actors

1. For each event, ask: "What caused this to happen?"
2. Write the command on a blue note and place it before its event.
3. Ask who or what issues the command. Add an actor at the start of the flow they perform: a small yellow note with a stick figure for a person, or a grey note for an external system.
4. Where a rule decides between two events, add a purple policy note between the command and the events.
5. Where someone needs information to decide, add a green view note under the command.

## Discover aggregates and boundaries

1. Group the commands and events that change the same thing. Place an orange note on top of each group with the name of that thing, such as Reader or Book. These are your candidate aggregates.
2. Look for groups that change together, use the same words, and are looked after by the same people.
3. Ask which participants or systems are responsible for each group.
4. Mark candidate boundaries with a long grey note above the groups they contain, or a line drawn on the paper. Name each boundary after the part of the business it covers.
5. Note where the same word means different things on each side of a boundary. That is a strong sign that the boundary is real.

{{< sketch src="boundaries.svg" >}}

The boundaries are candidates, not decisions. Write them down as input for further modelling.

## Review the timeline

1. Ask one participant who did not write most of the notes to tell the story of the board from left to right.
2. Ask the group to stop the story whenever the board does not match how the business really works.
3. Fix misunderstandings on the spot where you can.
4. Go through the hotspots. Remove the ones that were answered and record the decisions. Give each remaining hotspot an owner.

## Capture the results

1. Photograph the whole board in sections, or export the digital board, before anyone takes it down.
2. Write down the significant findings: decisions, remaining hotspots and their owners, and candidate boundaries.
3. Share the photos and notes with participants within a day, while the session is fresh.
4. Agree on the follow-up activities, such as refining requirements, modelling one bounded context in detail, or running a second session on the hottest part of the board.

## Verification checklist

At the end of the session you should have:

- [ ] A shared understanding of the domain within the scope.
- [ ] A timeline of business events from the first to the last.
- [ ] Hotspots for the open questions and areas of uncertainty, each with an owner.
- [ ] Commands and actors for the main flow.
- [ ] Candidate aggregates, boundaries and responsibilities.
- [ ] Photos or an export of the board, and a list of follow-up activities.

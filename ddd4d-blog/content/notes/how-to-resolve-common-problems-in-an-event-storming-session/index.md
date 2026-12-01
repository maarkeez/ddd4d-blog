+++
title = 'How to resolve common problems in an Event Storming session'
date = '2026-06-15'
draft = false
description = 'Get an Event Storming workshop back on track when time runs short, the board grows too large, or the room stops agreeing.'

diataxis = ['how-to']
topics = ['event-storming']
tags = ['facilitation', 'hotspot', 'domain-event', 'bounded-context']
+++

Even a well prepared Event Storming session goes off track. The clock runs out, the wall fills up, two people describe the same process in different ways, or the room starts designing screens. Use this guide when that happens and you need to get the session moving again.

It assumes you are the facilitator and that you already know how to run a session. If you don't, start with [How to facilitate an Event Storming session]({{% relref "notes/how-to-facilitate-an-event-storming-session" %}}). If you have never built a board, try [Your first Event Storming session]({{% relref "notes/your-first-event-storming-session" %}}) first.

Most of the fixes below come down to one move: write the problem on a red hotspot note, stick it on the board, and keep the flow going. A hotspot keeps the question visible without letting it stop the room.

## Quick guide

| What you notice | First thing to do |
| --- | --- |
| Time is running short | Finish the main scenario, and park the rest as hotspots |
| The board is too large to follow | Walk and tidy the timeline, then split it into areas |
| Participants disagree about the process | Capture each version on its own row |
| New areas of the domain emerge | Park them outside the scope for a future session |
| Participants talk about solutions | Ask what has happened in the business |
| A discussion goes into too much detail | Write a hotspot and move on |

## Time is running short

If the session can't cover the whole domain in the time you have:

1. Focus on the main scenario first: the path most users follow on a normal day. In the book tracking example, that is a reader who starts a book and finishes it.
2. Capture the alternative flows and the unanswered questions as hotspots, next to the event where they start.
3. Mark the areas that need more exploration. A circle on the paper or a grey note above them is enough.
4. Schedule another session if you need one, and tell the room which area it will cover before everyone leaves.

A complete main scenario is more useful than a board with every corner half explored.

## The board becomes too large to follow

When the timeline grows until nobody can tell the story from left to right, tidy it first, and split it only if that is not enough.

1. Walk the timeline aloud from left to right. Remove duplicates, and move events that are out of order.
2. Put alternative paths on their own rows, so the main flow reads in a straight line.
3. If the board is still too large, divide it into smaller areas of the domain. Look for groups of events that change the same thing and are looked after by the same people, and give each group a grey note with its name.
4. Explore each area on its own. Leave a little space between areas, so it is clear where one ends and the next begins.
5. At the end of the session, review the relationships between the areas. Where one area depends on another, write a hotspot at the point where they meet.

{{< sketch src="areas.svg" >}}

> [!TIP]
> The areas you find here are often good first candidates for bounded contexts. Keep them, and use them as input when you look for boundaries.

## Participants disagree about the process

When participants describe different versions of the same process:

1. Capture each version separately. Give each one its own row and a grey note that names it, such as "Version A: the app decides".
2. Find the point where the timelines diverge, and keep the events before that point shared. Use dotted arrows to show where the paths split.
3. Record the assumptions and the open questions as hotspots at that point.
4. Keep exploring without asking the room to agree now. The disagreement is a finding, not a blocker.
5. Review the differences with the participants before you close the session, and give each open hotspot an owner.

{{< sketch src="scenarios.svg" >}}

Often both versions are true for different people, or one describes how the business works today and the other how somebody wishes it worked. Either way, the board now shows a decision that somebody has to make.

## New areas of the domain emerge

When the conversation drifts into parts of the domain that are outside the scope:

1. Point to the scope at the top of the wall, and keep the session on it.
2. Write each new area on a note and stick it in a corner reserved for future workshops.
3. Don't expand the current session beyond its scope, even when the new area looks interesting.

The parked notes are a ready made list of topics for the next session.

## Participants focus on solutions instead of events

People who build software tend to talk about screens, buttons and tables. When someone says "We need a button to mark a book as read", ask: "What has happened in the business when they press it?" Write the answer as a past-tense event, "Book read", and place it on the timeline.

The solution isn't wrong. It is just early. If the idea is worth keeping, write it on a grey note next to the event, and come back to it once the flow is clear.

## Discussions become too detailed

When two people spend ten minutes on whether progress is counted in pages or as a percentage, the rest of the room stops working.

1. Write the open question on a hotspot, for example "Progress: pages or percentage?", and stick it next to its event.
2. Ask who can answer it after the session, and write their name on the note.
3. Continue building the flow.

> [!TIP]
> Agree on a short time box at the start of the session, such as two minutes per discussion. When it runs out, anybody can call for a hotspot, not only the facilitator.

## Check before you close the session

When the problem is handled, make sure that:

- [ ] The main scenario reads from the first event to the last.
- [ ] Every open question, disagreement and parked detail is on a hotspot, with an owner.
- [ ] Areas left for later, and areas outside the scope, are written down for a future session.
- [ ] The participants have reviewed any differing versions of the process.

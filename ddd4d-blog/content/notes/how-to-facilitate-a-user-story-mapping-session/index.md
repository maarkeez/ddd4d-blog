+++
title = 'How to facilitate a User Story Mapping session'
date = '2025-12-30'
draft = false
featured = ['user-story-mapping']
description = 'Prepare and run a User Story Mapping workshop, from framing the problem and finding personas to splitting stories, slicing milestones and keeping the map alive.'

diataxis = ['how-to']
topics = ['user-story-mapping']
tags = ['user-story-map', 'user-story', 'persona', 'release-planning', 'facilitation']
+++

Use this guide to prepare and run a User Story Mapping workshop as its facilitator. It assumes you know what activities, tasks and stories are. If you have never built a map, start with [Your first User Story Mapping session]({{% relref "notes/your-first-user-story-mapping-session" %}}).

The sections follow the order of a session: frame the problem, find the personas, build the map, prioritise and split the stories, slice the milestones, and keep the map alive afterwards.

## Before you begin

Make sure you have:

- A product idea or a problem to solve. It does not need to be clear yet: making it clear is the first step.
- People from different roles: someone who knows the users, someone who decides what ships, and someone who will build it. Five to eight people is a good size.
- A facilitator who is not also the product owner. Your job is to keep the map honest, not to defend a roadmap.
- A long wall or a shared digital board, sticky notes in white, blue, green and yellow, one thick marker per person, and tape for the release lines.
- Between two and four hours.

## Prepare the workspace

1. Book a room with a long free wall, or set up a digital board. A story map grows sideways, so width matters more than height.
2. Remove the chairs from in front of the wall. People move notes more when they stand.
3. Stick a legend in a corner, so nobody has to remember which colour means what. The full key is in the [User Story Mapping color legend]({{% relref "notes/user-story-mapping-color-legend" %}}).

   {{< sketch src="legend.svg" >}}

4. Leave a strip at the top of the wall empty. The problem statement goes there.

## Plan the time

Share a rough agenda at the start. For a three hour session:

| Phase | Time |
| --- | --- |
| Frame the problem | 15 min |
| Identify personas | 15 min |
| Build the backbone and the tasks | 35 min |
| Write the stories | 30 min |
| Prioritise and split the stories | 35 min |
| Define the milestones | 30 min |
| Capture the results | 20 min |

If you run out of time, stop after the first milestone. A map with one honest release line is more useful than a full map with none.

## Frame the problem

A map without a goal turns into a list of everything anyone ever wanted. Agree on the goal before the first note goes up.

1. Ask the group: "What problem are we solving, and for whom?" Let everyone answer on a note, in silence, for three minutes.
2. Read the answers aloud and look for the words that come back.
3. Write one sentence at the top of the wall, in the user's terms. For example: "Our goal is to allow people to track the books they are reading, or want to read."
4. Ask: "How will we know it worked?" Write one or two signs of success under the goal, such as "Readers come back to update their progress at least once a week."
5. Write down what is out of scope, if anyone asks. "No social features yet" saves a lot of discussion later.

> [!TIP]
> If the group can't agree on one sentence, you have found the first thing to fix, and it is not a story. Spend the time on the goal, or end the session and come back when it is settled.

## Identify personas

Personas tell you whose journey the map follows. Without them, every story is for "the user", and nobody can tell which ones matter.

1. Ask: "Who uses this product to reach the goal?" Write each answer on a white note.
2. Group the answers by what people **do** and **want**, not by job title or age. A reader who tracks two books a year and one who tracks fifty may need different things. A reader who is 25 and one who is 60 may not.
3. Keep three to five personas at most. Merge the ones whose journeys look the same.
4. For each persona, write one line about their goal under the name. For example: "Reader: wants to remember what to read next."
5. Pick a **primary persona**, the one the first release has to work for. Mark it with a star.
6. As you build the backbone, place each persona above the activities they perform. Two personas that share an activity sit side by side.

These are proto-personas: the group's best guess. Mark any you are unsure about with a question, and check them with real users later.

## Build the backbone

The details are in the tutorial, so keep this phase short and moving.

1. Ask the group to tell the story of the primary persona, from the moment they meet the product to the moment they reach the goal. Write each big step on a blue note: these are the **activities**.
2. Place them in one row from left to right. This is the **backbone**.
3. Under each activity, write the **tasks** the persona does, on green notes, in the order they do them.
4. Walk the backbone aloud. Ask: "What happens before this?" and "What happens next?" Add the missing steps.
5. Then do the same for the other personas, and add their tasks where they belong in the flow.

Write the stories under each task on yellow notes, as in the tutorial. Don't sort them yet.

## Prioritise stories

Priority on a story map is height. The higher a story sits in its column, the sooner it ships.

1. Remind the group of the goal and the primary persona. Every priority call is made against them.
2. Work one column at a time. Ask: "Which of these does the primary persona need first to reach the goal?" Move it to the top.
3. Move the rest down in order. Keep each story under its task: only its height changes.
4. When two stories seem equally important, ask: "If we could build only one this month, which one?"
5. Watch out for columns with nothing near the top. A task with no high story is a step the persona can't take, and the release won't work end to end.

> [!WARNING]
> Don't let the group sort by effort. "It's quick" is not a reason to put a story high. Sort by what the persona needs, and talk about effort when you draw the release lines.

## Split stories

A story is too big when the team can't finish it in a few days, or when the group argues about what it means. Split it so each part still gives the persona something they can use.

1. Look for stories with "and", "or", "any" or "all" in them, such as "Find any book I want". Those are usually several stories.
2. Ask the people who will build it: "Could you finish this in a few days?" If not, split it.
3. Split it with one of these questions:

   | Split by | Ask | Example |
   | --- | --- | --- |
   | Path | Is there a simple path and a harder one? | Start a book, then start a book again after finishing it |
   | Data | Can it work for one kind of data first? | Search by title, then by author |
   | Rule | Can the first version skip a business rule? | Mark as read, then require reaching the last page |
   | Interface | Can it work on one screen or device first? | Update progress on mobile, then on the web |
   | Detail | Can it be plain first and better later? | See the page number, then a progress bar |

4. Put the new stories in the same column, and sort them by priority like the rest. Often only the first one stays near the top.
5. Throw away the original note. Keeping it makes people count the work twice.

{{< sketch src="split.svg" >}}

Don't split by layer, such as "build the database" and "build the screen". Neither part gives the persona anything on its own.

## Define milestones

A milestone is a horizontal slice across the whole map: the stories above a line, from every column, that together let a persona reach an outcome.

1. Start with the thinnest slice that works from left to right. Ask: "What is the least the primary persona needs to reach the goal, even if it is ugly?" This first slice is often called a walking skeleton.
2. Tape a line across the whole map under those stories. Move stories up or down until each task has what it needs above the line, or nothing if the persona can skip it.
3. Name the line after the **outcome**, not a date or a version number: "Release 1: track a book" is better than "v1.0, March".
4. Read the slice aloud as a story: "A reader signs up, finds a book, starts it, updates the page and marks it read." If the story breaks, a story is missing above the line.
5. Draw the next line under it, for the next outcome. Two or three lines are enough. Further down, the map is a list of ideas, and that's fine.
6. Now ask the builders for a rough size of each slice. If the first one is too big, move stories down or split them, and keep the outcome.

{{< sketch src="milestones.svg" >}}

> [!TIP]
> When the group can't agree whether a story goes above a line, ask: can the persona reach this milestone's outcome without it? If they can, it goes below.

## Capture the results

1. Photograph the whole map in sections, or export the digital board, before anyone takes it down.
2. Write the stories above the first line into the backlog, from left to right, with their activity and task.
3. Write down the goal, the personas, the milestone names, and any open questions with an owner.
4. Share the photos and notes with the participants within a day.

## Keep the story map alive

A map that is photographed and forgotten goes stale in a few weeks. The backlog keeps changing, so the map has to change with it.

1. Keep the map where the team sees it every day: on the team wall, or pinned in the team's channel. Don't hide it in a folder.
2. Mark stories as they are done. A tick, a dot or a different colour of tape works. The map then shows progress against each milestone at a glance.
3. Review the map at the end of every iteration or every few weeks. Ask: "What did we learn?" Add new stories where they belong, move stories between slices, and remove the ones nobody needs any more.
4. When users surprise you, update the personas first. A new persona or a changed goal usually moves several stories at once.
5. When a milestone ships, move its line to the top, or start a new map for the next outcome. Keep the backbone: it rarely changes.
6. Give the map an owner, often the product owner, who makes sure the review happens. Everyone can move notes; one person makes sure someone does.

> [!INFO]
> The backlog tool is for the next few weeks of work. The map is for the whole journey. Keep both, and treat the map as the place where a new story gets its context before it goes into the tool.

## Verification checklist

At the end of the session you should have:

- [ ] A one sentence goal, with one or two signs of success.
- [ ] Three to five personas, with a primary persona marked.
- [ ] A backbone of activities from left to right, with tasks under each.
- [ ] Stories under each task, sorted by priority and small enough to build in a few days.
- [ ] At least one release line, named after the outcome it gives.
- [ ] Photos or an export of the map, the first release backlog, and an owner for keeping the map up to date.

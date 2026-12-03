+++
title = 'Your first User Story Mapping session'
date = '2025-12-18'
draft = false
featured = ['user-story-mapping']
description = 'Build your first User Story Map, step by step, for a simple book tracking application, and slice it into a first release.'

diataxis = ['tutorial']
topics = ['user-story-mapping']
tags = ['user-story-map', 'user-story', 'persona', 'release-planning', 'facilitation']
+++

We will build our first User Story Map for a simple book tracking application. It is the same application as in [Your first Event Storming session]({{% relref "notes/your-first-event-storming-session" %}}), so if you have done that tutorial, the words will feel familiar.

By the end of this exercise, you will have:

- Identified the main activities users perform, in the order they perform them.
- Placed the personas who perform each activity.
- Broken those activities into tasks.
- Written user stories for each task.
- Sorted the stories by priority.
- Drawn the line for a first release.
- Produced the first version of your product backlog.

## Before you start

You will need:

- A whiteboard
- Sticky notes in blue, green, yellow and orange
- A marker, and some tape or a long strip of paper for the release line

## Step 1: Frame the problem

Write the goal at the top of the board, where everyone can see it:

> Our goal is to allow people to **track the books** they are reading, or want to read.

Every note you add from now on should help with this goal. When the group drifts, point at it.

## Step 2: Identify the activities

Start with the big things a reader wants to do with the application.

Use **blue notes**. In a story map, these are called **activities**.

Write:

- Register
- Manage wishlist
- Read books

{{< sketch src="map-1-activities.svg" >}}

Keep them big. If a note sounds like a single click, such as "Add book", it is too small for now. It will come back in Step 5.

## Step 3: Arrange the activities

Place the activities in a row, from **left to right**, in the order a reader goes through them.

A reader registers first. Then they build a wishlist of books they want to read. Then they read them.

{{< sketch src="map-2-backbone.svg" >}}

This row is the **backbone** of the map. It tells the story of the product from the user's point of view, in one line.

## Step 4: Add the personas

Ask: who does each activity?

Place a **persona** above each activity, drawn as a small figure over an **orange note** with its name. If two personas share an activity, place both, side by side.

In our application:

- Register: a reader and an author.
- Manage wishlist: a reader.
- Read books: a reader.

{{< sketch src="map-3-personas.svg" >}}

Notice that the reader appears over every activity, while the author only registers. That already tells you who the product is mostly for.

## Step 5: Break the activities into tasks

Look at each activity and ask:

What does the user do to accomplish this?

Write each answer on a **green note**. These are the **tasks**. Place them in a row under their activity, from left to right, in the order the user does them. Stretch each activity so it sits on top of all its tasks.

Under **Register**:

- Create reader account
- Create author account

Under **Manage wishlist**:

- Search books
- View book details
- Add book to wishlist
- Remove book from wishlist

Under **Read books**:

- Start reading
- Update reading progress
- Mark book as read

{{< sketch src="map-4-tasks.svg" >}}

Read the tasks from left to right, out loud. You should hear the whole journey of a reader, from signing up to finishing a book. If a step sounds missing, add it now.

> [!INFO]
> A real board keeps all the activities in one long row. The diagrams here wrap each activity onto its own row only so they fit on the page.

## Step 6: Write the user stories

For each task, write one or more **user stories**.

Use **yellow notes**, and place them in a column under their task.

Each story follows the same sentence:

> As a **persona**, I want **something** so that **a benefit**.

For example:

- As a reader, I want to search books by title so that I can find something interesting.
- As a reader, I want to add a book to my wishlist so that I can remember it later.
- As a reader, I want to update the page I am on so that I know how far I have read.

The full sentence rarely fits on a sticky note. Say it out loud when you place the note, and write a short version on it, such as "Search by title". You will collect the full sentences at the end.

Don't sort the stories yet. Stack them under their task in the order people come up with them.

{{< sketch src="map-5-stories.svg" >}}

Your map now captures the functionality readers need, organised by what they are trying to do.

## Step 7: Sort the stories by priority

Not everything is equally important.

Within each column, move the stories **up or down**. The most important stories go to the top, and the rest go lower. Keep each story under its task: only its height changes.

Look at **Manage wishlist**:

- "Search by title" goes above "Search by author". Most readers know the title of the book they want.
- "Remove a book from my wishlist" goes down a row. Readers need to add books before removing them matters.

Do the same with the other activities. "See progress as a percentage" goes below "Update the page I am on", and "Sign up as an author" goes down a row too, because readers can track books without any author on the platform.

{{< sketch src="map-6-priorities.svg" >}}

The top row now holds the stories you can't do without. Everything else waits further down.

## Step 8: Define the first release

Draw a horizontal line across the whole map, under the top row of stories. A strip of tape works well.

Everything **above the line** belongs to the first release. Everything below it waits for a later one.

Check the slice against the goal from Step 1: can a reader **track the books** they are reading, or want to read, with only what is above the line? They can sign up, find a book, add it to their wishlist, start it, update their page and mark it as read. That is enough.

{{< sketch src="map-7-release.svg" >}}

Notice that a whole task can sit below the line. Nothing about removing a book from the wishlist ships in release 1, and that's fine.

> [!TIP]
> When the group can't agree whether a story goes above the line, ask: can a reader track their books without it? If they can, it goes below.

## Review the board

Take a moment to inspect the complete map.

{{< sketch src="map-8-complete.svg" >}}

Now write down the stories above the line, reading the map from left to right. This is your first release backlog:

| Activity        | Task                    | Story                                                                                  |
| --------------- | ----------------------- | -------------------------------------------------------------------------------------- |
| Register        | Create reader account   | As a reader, I want to sign up with my email so that my books are saved.               |
| Manage wishlist | Search books            | As a reader, I want to search books by title so that I can find something interesting. |
| Manage wishlist | View book details       | As a reader, I want to see a book's title, author and pages so that I can decide if I want it. |
| Manage wishlist | Add book to wishlist    | As a reader, I want to add a book to my wishlist so that I can remember it later.      |
| Read books      | Start reading           | As a reader, I want to start a book so that I can track it while I read.               |
| Read books      | Update reading progress | As a reader, I want to update the page I am on so that I know how far I have read.     |
| Read books      | Mark book as read       | As a reader, I want to mark a book as read so that I know I finished it.               |

The stories below the line stay on the map. They are the backlog for the next releases, already in context.

Congratulations!

You have built your first User Story Map.

Starting from a simple product idea, you identified:

- Activities, in the order users perform them.
- Personas.
- Tasks.
- User stories.
- Priorities.
- A first release.

You now have the first version of your product backlog, and a map that explains where every story fits.

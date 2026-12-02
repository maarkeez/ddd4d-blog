+++
title = 'Your first Event Storming session'
date = '2025-11-11'
draft = false
featured = ['event-storming']
description = 'Build your first Event Storming board, step by step, for a simple book tracking application.'

diataxis = ['tutorial']
topics = ['event-storming', 'domain-driven-design']
tags = ['domain-event', 'command', 'read-model', 'policy', 'ubiquitous-language']
+++

We will build our first Event Storming diagram for a simple book tracking application.

By the end of this exercise, you will have:

- Identified the important events of the business.
- Connected them with the actions that produce them.
- Introduced actors and entities.
- Added the views required by users.
- Explored a more detailed workflow with policies.
- Produced the first version of your team's ubiquitous language.

## Before you start

You will need:

- A whiteboard
- Sticky notes in several colors

> Our goal is to allow people to **track the books** they are reading, or want to read.

## Step 1: Capture what happened

Begin by writing things that have **already happened** in the system.

Use **yellow notes.**

Write down:

- Reader registered
- Author registered
- Book registered
- Book authored
- Book wishlisted
- Book started
- Book progress updated
- Book read

{{< sketch src="board-1-events.svg" >}}

At this point, do not worry about search features or technical details. Focus only on the business activities.

## Step 2: Arrange the events

Move the notes so they appear from **left to right** in the **order they could happen**.

For example, a book must be registered before it can be wishlisted.

{{< sketch src="board-2-timeline.svg" >}}

You now have the first timeline of your business.

Notice that once a book is in the catalogue, a reader can wishlist it first, or start reading it straight away. When the path diverges like this, draw a light arrow: grey and dotted, so it does not draw too much attention. Everywhere else, the order of the notes is enough.

## Step 3: Add the actions

Look at each event and ask:

What action caused this to happen?

Write those **actions** on **blue notes**. In Event Storming, they are called **commands**.

Examples:

- Register reader.
- Register author.
- Register book.
- Associate author with book.
- Wishlist book.
- Start reading book.
- Update reading progress.
- Mark book as read.

Place each action before the event it produces.

{{< sketch src="board-3-commands.svg" >}}

You now have the complete flow of actions and outcomes.

## Step 4: Identify who and what participates

Next, introduce the **people** and **objects** involved.

Use **orange notes**.

Examples:

- Actors: Reader.
- Entities: Reader, Author, Book.

Place each actor at the start of the flow they perform, with a small figure on top of the note so they stand out.

Place each entity as a long note **on top of the flow it owns**. The Reader and the Author own their registrations. The Book owns everything that happens to it after that.

Notice that the Reader appears twice. As an actor, it is the actual person in front of the application. As an entity, it is the reader our system knows about and keeps track of, just like the Author.

{{< sketch src="board-4-actors-entities.svg" >}}

Your model now shows who performs the actions and which business concepts are involved.

## Step 5: Add the views

Users need information before they can perform actions.

Add those **views** using **green notes**. You will also hear them called **read models**.

Examples:

- Registration form
- Book catalogue
- Wishlist
- Reading progress page

Place each view **under** the command that depends on it. If several commands need the same view, write one note for each of them.

{{< sketch src="board-5-views.svg" >}}

Your Event Storming board now represents a complete user journey.

## Step 6: Explore a workflow in more detail

Pick one use case and go deeper.

For example, updating reading progress may involve additional rules:

- When the page is before the last page, the book progress is updated.
- When the page is the last page, the book is read.

These rules are called **policies**. Introduce them using **purple notes**, between the command and the event they lead to.

{{< sketch src="board-6-policies.svg" >}}

The same command now ends in two different events, so this is one of the few places where the grey dotted arrows earn their place.

Not every workflow needs this level of detail immediately. Start with the most important ones.

## Step 7: Build your ubiquitous language

Review the **terms** that appeared during the exercise.

Write down the **vocabulary** that we will use to refer to them.

For example:

| Term             | Meaning                                                    |
| ---------------- | ---------------------------------------------------------- |
| Reader           | Person using the application to track their books, and the record the application keeps about them |
| Author           | Person who wrote a book                                    |
| Book             | A book that can be tracked                                 |
| Book catalogue   | Every book registered in the application                   |
| Wishlist         | Collection of books a reader wants to read                 |
| Wishlist a book  | Add a book to the reader's wishlist                        |
| Start a book     | Begin reading a book, with or without wishlisting it first |
| Reading progress | Current position within a book, as a page number           |
| Book read        | A book that has been completely finished                   |

Pick **one** word for each concept and stick to it. We say "read", not "finished" or "completed". We say "reader", not "user".

Use these words everywhere: in conversations, on the board, in tickets and in the code. When a new word appears, or someone needs a translation to follow the discussion, add it to the table or fix the board.

> [!TIP]
> Keep the table next to the board. It will change every time the team learns something new about the business, and that is expected.

## Review the board

Take a moment to inspect the complete diagram.

{{< sketch src="board-7-complete.svg" >}}

Congratulations!

You have built your first Event Storming model.

Starting from a simple business idea, you identified:

- Events.
- Actions.
- Actors.
- Entities.
- Views.
- Policies.
- Ubiquitous language.

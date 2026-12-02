+++
title = 'Event syntax'
date = '2025-11-27'
draft = false
description = 'How to name an event in Event Storming: the format, examples from the book tracking domain, and names to avoid.'

diataxis = ['reference']
topics = ['event-storming']
tags = ['domain-event', 'command', 'entity', 'ubiquitous-language']
+++

Events describe facts that have already occurred in the business. Each event records what happened after the system accepted a command. Events are yellow notes on the board. See the [Color legend]({{% relref "notes/color-legend" %}}).

The examples come from the book tracking domain used in [Your first Event Storming session]({{% relref "notes/your-first-event-storming-session" %}}).

## Format

Use the past tense.

```text
<Entity> <past participle>
```

| Part | Rule | Example |
| --- | --- | --- |
| **Entity** | First word. The thing the fact is about, by its business name, in the singular. | Book |
| **Past participle** | What happened to it, in the past tense. | wishlisted |

## Examples

| Event | Entity it is about | Command that leads to it |
| --- | --- | --- |
| Reader registered | Reader | Register reader |
| Author registered | Author | Register author |
| Book registered | Book | Register book |
| Book authored | Book | Associate author with book |
| Book wishlisted | Book | Wishlist book |
| Book started | Book | Start reading book |
| Book progress updated | Book | Update reading progress |
| Book read | Book | Mark book as read |

On the board, events read from left to right in the order they happen, under the entity they are about:

{{< sketch src="event-timeline.svg" >}}

## Naming guidelines

- Use business terminology.
- Use singular nouns.
- Use the past tense.
- Prefer explicit names.

## Recommended and avoid

| Recommended | Avoid | Problem |
| --- | --- | --- |
| Book wishlisted | Wishlist | A noun. It names a thing, not something that happened. |
| Book read | Book action | Vague. Nobody can tell which fact it is. |
| Book progress updated | Update progress | Imperative. That is a command, not an event. |
| Book read | Reading | An ongoing activity. It is not a fact that has already happened. |

The top row shows good names. The bottom row shows the names to avoid, each with a red note that says what is wrong:

{{< sketch src="recommended-and-avoid.svg" >}}

> [!TIP]
> If an event name is hard to find, read the command forwards. Register book leads to Book registered. If the past tense sounds odd, the note may describe a state or an activity rather than a single fact.

## Event and command

An event and its command describe the same action from two sides. See [Command syntax]({{% relref "notes/command-syntax" %}}) for the other side.

| Aspect | Event | Command |
| --- | --- | --- |
| **Tense** | Past | Imperative |
| **Means** | A fact. It has already happened and can't be rejected. | A request. It can still be rejected. |
| **Produced or issued by** | The system, after accepting the command | An actor, or an external system |
| **Color** | Yellow | Blue |
| **Example** | Book read | Mark book as read |

## See also

- [Command syntax]({{% relref "notes/command-syntax" %}}), for naming the command that leads to each event.
- [Your first Event Storming session]({{% relref "notes/your-first-event-storming-session" %}}), where events are the first notes on the board.
- [Color legend]({{% relref "notes/color-legend" %}}), for where events go in the template.
- [How to resolve common problems in an Event Storming session]({{% relref "notes/how-to-resolve-common-problems-in-an-event-storming-session" %}}), for when the room can't agree on a name.

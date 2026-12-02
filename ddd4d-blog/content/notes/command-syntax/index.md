+++
title = 'Command syntax'
date = '2026-06-14'
draft = false
description = 'How to name a command in Event Storming: the format, examples from the book tracking domain, and names to avoid.'

diataxis = ['reference']
topics = ['event-storming']
tags = ['command', 'domain-event', 'actor', 'ubiquitous-language']
+++

Commands represent requests to perform actions. An actor issues a command, and if the system accepts it, an event records what happened. Commands are blue notes on the board. See the [Color legend]({{% relref "notes/color-legend" %}}).

The examples come from the book tracking domain used in [Your first Event Storming session]({{% relref "notes/your-first-event-storming-session" %}}).

## Format

Use the imperative tense.

```text
<Verb> <entity>
```

When the action involves a second thing, add it after the entity:

```text
<Verb> <entity> with <other entity>
```

| Part | Rule | Example |
| --- | --- | --- |
| **Verb** | First word, in the imperative. | Associate |
| **Entity** | The thing the command acts on, by its business name. | author |
| **Complement** | Optional. Only when a second entity takes part. | with book |

## Examples

| Command | Entity that owns it on the board | Event it leads to |
| --- | --- | --- |
| Register reader | Reader | Reader registered |
| Register author | Author | Author registered |
| Register book | Book | Book registered |
| Associate author with book | Book | Book authored |
| Wishlist book | Book | Book wishlisted |
| Start reading book | Book | Book started |
| Update reading progress | Book | Book progress updated |
| Mark book as read | Book | Book read |

On the board, each command sits after the actor who issues it and before the event it leads to:

{{< sketch src="command-in-context.svg" >}}

## Naming guidelines

- Start with a verb.
- Use the imperative tense.
- Describe a single intention.
- Use business terminology.

## Recommended and avoid

| Recommended | Avoid | Problem |
| --- | --- | --- |
| Register book | Book registration | A noun. It names a process, not a request. |
| Start reading book | Reading started | Past tense. That is an event, not a command. |
| Update reading progress | Progress | No verb. It names data, not an action. |
| Mark book as read | Book stuff | Vague. Nobody can tell which intention it is. |

The top row shows good names. The bottom row shows the names to avoid, each with a red note that says what is wrong:

{{< sketch src="recommended-and-avoid.svg" >}}

> [!TIP]
> If a command name is hard to find, read the event backwards. Book registered comes from Register book. If no event comes to mind either, the command may not be a single intention yet.

## Command and event

A command and its event describe the same action from two sides. See [Event syntax]({{% relref "notes/event-syntax" %}}) for the other side.

| Aspect | Command | Event |
| --- | --- | --- |
| **Tense** | Imperative | Past |
| **Means** | A request. It can still be rejected. | A fact. It has already happened. |
| **Issued or produced by** | An actor, or an external system | The system, after accepting the command |
| **Color** | Blue | Yellow |
| **Example** | Mark book as read | Book read |

## See also

- [Event syntax]({{% relref "notes/event-syntax" %}}), for naming the event each command leads to.
- [Your first Event Storming session]({{% relref "notes/your-first-event-storming-session" %}}), where commands are added to the board in step 3.
- [Actor definitions]({{% relref "notes/actor-definitions" %}}), for who issues commands.
- [Color legend]({{% relref "notes/color-legend" %}}), for where commands go in the template.
- [How to resolve common problems in an Event Storming session]({{% relref "notes/how-to-resolve-common-problems-in-an-event-storming-session" %}}), for when the room can't agree on a name.

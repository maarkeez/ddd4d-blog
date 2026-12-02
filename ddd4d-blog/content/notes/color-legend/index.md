+++
title = 'Color legend'
date = '2025-11-25'
draft = false
featured = ['event-storming']
description = 'Which sticky note color stands for which Event Storming element, and where each note goes on the board.'

diataxis = ['reference']
topics = ['event-storming']
tags = ['domain-event', 'command', 'actor', 'entity', 'read-model', 'policy', 'hotspot']
+++

The following colors are used throughout the Event Storming boards on this blog. Each color stands for one kind of element, so anyone can read the board without asking what a note means.

The examples come from the book tracking domain used in [Your first Event Storming session]({{% relref "notes/your-first-event-storming-session" %}}).

## Legend

| Color | Element | Purpose |
| --- | --- | --- |
| Yellow | Event | Something that has already happened in the business. Written in the past tense. |
| Blue | Command | An action that requests a change. Written as an instruction. |
| Yellow, with a stick figure | Actor | A person interacting with the domain. See [Actor definitions]({{% relref "notes/actor-definitions" %}}). |
| Orange | Entity | A business concept that commands change and events are about. |
| Green | View | Information someone needs before performing an action. Also called a read model. |
| Purple | Policy | A condition, rule, or reaction within the process. |
| Red | Hotspot | An open question, a disagreement, or a problem to come back to. |
| Grey | External system or boundary | A system outside the domain that issues commands, or the name of a part of the board. |

> [!INFO]
> Actors and entities are often explained together, as "who and what participates", and some teams use orange notes for both. On this blog only entities are orange. A person acting as an actor is a small yellow note with a stick figure, so it never gets confused with the entity of the same name, such as Reader. See [Actor and entity with the same name]({{% relref "notes/actor-definitions#actor-and-entity-with-the-same-name" %}}).

## Example

| Element | Example |
| --- | --- |
| Event | Book read |
| Command | Mark book as read |
| Actor | Reader |
| Entity | Book |
| View | Reading progress page |
| Policy | Prevent updates after the book is marked as read |
| Hotspot | Read means last page, or a button? |
| External system | Scheduler |

## Template

Every flow on the board follows the same layout:

| Element | Where it goes |
| --- | --- |
| Actor | At the start of the flow it performs, before the first command. |
| Command | Before the event it produces. |
| Policy | Between the command and the event it leads to. |
| Event | At the end of the flow, in time order with the other events. |
| Entity | As a long bar on top of the commands and events it owns. |
| View | Under the command that depends on it. |

{{< sketch src="template.svg" >}}

The same template, filled in with the example above:

{{< sketch src="example.svg" >}}

Hotspots and grey notes sit next to the flow rather than in it. Stick a hotspot, turned slightly, next to the note it questions. Put a grey bar above a group of notes to name a boundary, or a grey note where an external system issues a command.

{{< sketch src="extras.svg" >}}

## See also

- [Your first Event Storming session]({{% relref "notes/your-first-event-storming-session" %}}), where each color is added to the board one step at a time.
- [How to facilitate an Event Storming session]({{% relref "notes/how-to-facilitate-an-event-storming-session" %}}), which starts by sticking this legend in a corner of the wall.
- [Actor definitions]({{% relref "notes/actor-definitions" %}}), for the difference between an actor and an entity.

+++
title = 'User Story Mapping color legend'
date = '2025-12-23'
draft = false
featured = ['user-story-mapping']
description = 'Which sticky note color stands for which User Story Mapping element, and where each note goes on the map.'

diataxis = ['reference']
topics = ['user-story-mapping']
tags = ['user-story-map', 'user-story', 'persona', 'release-planning']
+++

The following colors are used throughout the User Story Maps on this blog. Each color stands for one kind of element, so anyone can read the map without asking what a note means.

The examples come from the book tracking application used in [Your first User Story Mapping session]({{% relref "notes/your-first-user-story-mapping-session" %}}).

## Legend

| Color | Element | Purpose |
| --- | --- | --- |
| Orange, with a stick figure | Persona | A kind of user who performs an activity. |
| Blue | Activity | A big thing the user wants to do with the product. Stretched as a bar over its tasks. |
| Green | Task | A step the user takes to complete an activity. |
| Yellow | Story | One piece of functionality for a task, written as "As a persona, I want something so that a benefit". |
| Grey | Release line | A line across the map. Everything above it belongs to the release. |

> [!INFO]
> These are not the [Event Storming colors]({{% relref "notes/color-legend" %}}). On an Event Storming board blue is a command, green is a view and yellow is an event. On a story map blue is an activity, green is a task and yellow is a story. Keep the two boards on separate walls, or label each one, so nobody reads a note with the wrong legend.

## Example

| Element | Example |
| --- | --- |
| Persona | Reader |
| Activity | Manage wishlist |
| Task | Search books |
| Story | Search by title |
| Release line | Release 1 |

## Reading the map

| Direction | Meaning |
| --- | --- |
| Left to right | The order the user goes through the activities and tasks. The row of activities is the **backbone**. |
| Top to bottom | Priority. The most important story of a task is at the top of its column. |

## Template

Every activity on the map follows the same layout:

| Element | Where it goes |
| --- | --- |
| Persona | Above the activity it performs. Two personas that share an activity sit side by side. |
| Activity | As a long bar on top of its tasks, in the backbone row. |
| Task | In a row under its activity, from left to right in the order the user does them. |
| Story | In a column under its task, the most important at the top. |
| Release line | Across the whole map, under the last row of stories in the release. |

{{< sketch src="template.svg" >}}

The same template, filled in with the example above:

{{< sketch src="example.svg" >}}

A task can have no story above the line. It still stays on the map, waiting for a later release.

## See also

- [Your first User Story Mapping session]({{% relref "notes/your-first-user-story-mapping-session" %}}), where each color is added to the map one step at a time.
- [Color legend]({{% relref "notes/color-legend" %}}), the Event Storming colors, for comparison.

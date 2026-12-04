# How content is organised

The home page and navigation are generated from front matter. Follow these rules and new posts land in the right place automatically.

## Two kinds of post

| Kind | Folder | Read | Classified by |
| --- | --- | --- | --- |
| **Note** | `content/notes/<slug>.md` | in any order | one Diátaxis type, one or more topics, free tags |
| **Saga part** | `content/sagas/<saga>/<slug>.md` | in order, part 1 first | its saga and `weight` (part number), free tags. No Diátaxis type |

Create them from the archetypes so the front matter is right:

```sh
cd ddd4d-blog
hugo new content notes/why-a-sword-means-two-things.md
hugo new content sagas/tessavar-devlog/saving-games-as-events.md
```

New files start as `draft = true`. Set it to `false` to publish.

## The date is the post's publishing slot

Posts come out on a fixed rhythm, one every Tuesday and Thursday. A post's `date` is its slot: the next Tuesday or Thursday after the newest published post (notes and saga parts share one schedule). Write it as a plain day, such as `date = '2025-12-18'`. Everything that sorts or shows dates (Latest, topic grids, saga part lists, the date under each title) uses this value.

The Tessavar devlog saga is the exception. A part's `date` is the `date:` at the top of its entry in `maarkeez/tessavar` `docs/devlog/`, even when that day isn't a Tuesday or Thursday. Entries without one count backwards in Tuesday and Thursday slots from the earliest dated entry.

The archetypes fill in today's date. Replace it with the slot before publishing. Never use a future date: Hugo does not build pages dated in the future.

## Notes

```toml
+++
title = 'Why a sword means two things'
date = '2025-12-18'                       # next Tuesday or Thursday slot
draft = false
description = 'The same word, two models, one translation.'
diataxis = ['explanation']                # exactly one
topics = ['domain-driven-design']         # one or more
tags = ['bounded-context', 'ubiquitous-language']
+++
```

- **`diataxis`**: exactly one of `tutorial`, `how-to`, `explanation`, `reference`.
  - *tutorial*: learning by doing, a guided first run with a working result at the end.
  - *how-to*: steps to reach one goal, for a reader who knows the basics.
  - *explanation*: background and reasons, the "why".
  - *reference*: exact facts to look up: patterns, notation, checklists.
  
  If a draft mixes two types, split it into two notes and link them.
- **`topics`**: slugs of folders in `content/topics/`. Topics are chosen by hand. To add one, create `content/topics/<slug>/_index.md` with `title`, `linkTitle` (short name), `description` (one sentence) and `weight` (order on the home page). Add `hide_on_home = true` to keep a topic off the home page while it has no notes of its own; its topic page and links still work.
- **`tags`**: lowercase, words joined by dashes, singular (`aggregate`, not `Aggregates`). Reuse existing tags before inventing new ones. Tags drive "Related notes" at the end of every post, so they are how ideas link across topics and sagas.
- **`description`**: one sentence. Shown in lists and search.
- **`featured`** (optional): topic slugs whose home page card should show this note in its Diátaxis slot, such as `featured = ['event-storming']`. Feature at most one note per type and topic. A slot with no featured note shows the newest note of that type.

## Saga parts

```toml
+++
title = 'Saving games as events'
date = '2025-12-18'                       # next Tuesday or Thursday slot
draft = false
description = 'Why Tessavar stores every move instead of the board.'
weight = 5                                 # part number
tags = ['tessavar', 'event-sourcing']
+++
```

- `weight` is the part number and sets the reading order and the previous/next links.
- No `diataxis` and no `topics`. Use tags (such as `bounded-context`) to connect a part to related notes.
- A new saga is a folder `content/sagas/<slug>/_index.md` with `title`, `description`, `status` (`ongoing` or `finished`), `weight`, and optionally `plannedParts` to show a progress bar. Keep the `{{< saga-parts >}}` line in its body.
- Optional `repo` (a URL) and `repoText` (the sentence before it) on a saga's `_index.md` add a link to that repository at the end of every part. The Tessavar devlog uses it to point to the game's code.

## Diagrams

Diagrams are hand-drawn SVGs in the Excalidraw look, made with `tools/sketch` and stored next to the post in its page bundle (`content/notes/<slug>/index.md`). Write a board file in `tools/sketch/boards/<slug>.mjs`, run it with `node`, and embed each SVG with `{{< sketch src="<name>.svg" >}}`. See `tools/sketch/boards/your-first-event-storming-session.mjs` for an example.

## Where things show up

- **Home**: one card per topic with a 2×2 grid of Diátaxis types (the featured note of each type, or the newest one), the saga shelf, the 8 latest notes and saga parts, and the most used tags.
- **Topic page** (`/topics/<slug>/`): every note of that topic grouped by Diátaxis type.
- **All notes** (`/notes/`): everything, newest first.
- **Tags** (`/tags/`): the Zettelkasten index.
- Every note and saga part shows its type or part number above the title and related notes at the end.

The templates for all of this are in `layouts/home/`, `layouts/topics/`, `layouts/partials/ddd4d/` and `layouts/shortcodes/`. Styles are at the end of `assets/css/custom.css`.

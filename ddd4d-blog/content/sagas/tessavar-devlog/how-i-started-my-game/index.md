+++
title = 'How I started my game'
date = '2026-09-08'
draft = false
description = 'Why I started Tessavar with a small prototype instead of a design document, and how I ended up writing it in Kotlin with KorGE.'

weight = 1
tags = ['tessavar', 'prototype', 'user-story-map', 'ubiquitous-language']
+++

Have you ever had a game idea and no idea where to start? That was me. I didn't want to wait for the perfect idea, and I didn't want to learn a huge game engine before making anything. So I treated it like any other software project: start small, iterate quickly, and learn along the way.

This is how I started building my first game, Tessavar.

## Why a turn-based RPG

I'm a software engineer. At work I'm used to short, iterative milestones that get feedback as early as possible, so I wanted to make games the same way.

I've always loved turn-based strategy and RPG games. As a kid I spent countless hours on Pokémon, Final Fantasy and Advance Wars on the Game Boy. More recently, *Into the Breach* reminded me why I enjoy the genre so much: tactical gameplay, decisions that matter, and the freedom to play at my own pace without an internet connection.

LitRPG novels pushed me the rest of the way. Reading *He Who Fights With Monsters* and *Dungeon Crawler Carl* brought back that childhood excitement and made me want to build a game of my own.

This is a hobby project, and I'm not trying to make money from it. I'd like it to be an open-source game that people can contribute to, and that might one day grow into a community project for fans of turn-based RPGs.

Over the past few years I've read books about game development, listened to podcasts, and followed many developers on YouTube and Twitch. I know this will take years. But my goal is simple:

> If, one day, a few strangers on the internet play my game and genuinely have fun with it, I'll consider it a success.

## Iterating instead of a design document

I'm building the game alone, but I still wanted to use the processes that have worked for me in professional software development.

Many game development resources recommend starting with a large Game Design Document. I chose an iterative loop instead: ideate, design, implement, gather feedback, and repeat. If you have worked in an Agile team, this will sound familiar.

{{< sketch src="from-idea-to-korge.svg" >}}

### A prototype that answers one question

My first goal wasn't to build a game. It was to find out whether the core gameplay loop was fun. There's no point writing a story or creating lots of content if the combat itself isn't fun.

Once I knew what I wanted to validate, I made a user story map with sticky notes. The first prototype only needed four milestones:

{{< sketch src="first-prototype-map.svg" >}}

Keeping the scope this small on purpose helped me stay focused.

### Design before code

Before writing any code, I spent time understanding the problem. I made an [Event Storming]({{% relref "notes/your-first-event-storming-session" %}}) diagram, wrote a ubiquitous language document, and drew rough UI sketches.

That work paid for itself before a single line of code:

- I understood the scope of the project before implementing anything.
- I found the uncertain areas early.
- I explored more than one solution before committing to one.
- I could write much more detailed feature specifications.

### A throwaway prototype with AI

With the features written in Gherkin, I used AI to generate a prototype quickly. The goal wasn't production-ready code. It was to check the design.

It paid off straight away. After playing the prototype, I realised I had forgotten to define two essential features: **Battle Victory** and **Game Over**. Playing it also gave me ideas for several UI improvements I hadn't thought of during the design.

### Choosing Kotlin and KorGE

The AI prototype was written in React and TypeScript. It confirmed that the design worked, and it confirmed something else: I'd rather write the real game in Kotlin.

My free time is limited, and I want to spend it building gameplay, not learning a new language or framework. That left two options: a game engine such as Unity, Unreal or Godot, or a Kotlin game framework such as LibGDX or KorGE.

I chose KorGE, for three reasons:

- I stay in the JVM ecosystem I'm already comfortable with.
- It's easier for contributors to clone, build and review an open-source project.
- KorGE has fewer static dependencies than LibGDX, which makes automated testing easier.

That last point matters because most of the game's complexity lives in the battle logic, not in the graphics. Automated tests won't tell me whether the game is fun. That still takes real players. But they let me change the gameplay with confidence as the project grows.

Once I'd decided, I rebuilt my UI mockups in KorGE and quickly confirmed that it could support the style I had in mind.

## What I took from it

- Software engineering practices transfer surprisingly well to game development.
- Build a prototype to answer questions, not to write production code.
- Keep the first milestone as small as you can.
- Check the gameplay before you invest time in content or story.
- Pick tools that let you spend your time on the game, not on learning new technology.

## Next

In this part I mentioned user story mapping, Event Storming, ubiquitous language and Gherkin without explaining them. In the next devlog I'll take a single feature from start to finish and show how I use each of these techniques while building the game.

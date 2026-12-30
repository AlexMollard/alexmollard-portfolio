---
title: Oathmere
summary: An early prototype of a small online role-playing game set around a village at dusk. Players on Windows and in the browser share one world, which a C++ server runs.
date: 2026-12-30
category: Hobby
role: Creator and sole programmer. I directed coding agents on the design, server, client and tools, and reviewed the result in the running game.
media_images:
  - /media/hobbies/oathmere/campfire.webp
  - /media/hobbies/oathmere/skills.webp
  - /media/hobbies/oathmere/level-up.webp
engine: AetherCore (C# client), C++ server
domain: Networking
problem: I wanted to see whether my engine could carry a real online game, with a server that never trusts the player and a browser version of the same world.
approach:
  - Kept the server separate from the engine. It has no window or GPU, so it runs on a plain Windows or Linux box.
  - Clients only send requests. The server finds the path, checks reach and tools, runs the timer and hands over the item.
  - Browser messages pass through a gateway, so desktop and browser players share one village and one protocol.
  - The client plays the world back three server ticks late, which keeps movement smooth from 20 updates a second.
  - A bot plays the whole game against the real server code, from an empty backpack to a full set of steel, to check the pacing.
outcomes:
  - The first load test with 64 clients in one spot took 37 to 58 ms per step, against a budget of 50 ms. Writing each player once per step and sharing the text cut it to 15 ms.
  - A playable prototype. There is no public server, so you host your own world.
features:
  - "Nine skills: Woodcutting, Mining, Fishing, Cooking, Smithing, Leatherworking, Fletching, Firemaking and Combat"
  - Tools, bows and armour to make, in copper, iron, steel and leather
  - Creatures to fight, including a boss that players can take on together
  - Quests, chat and parties of up to four
external_url: https://github.com/AlexMollard/Oathmere
evidence_links:
  - label: How it was built
    url: https://alexmollard.github.io/AetherCore/articles/online-world.html
build_mode: Agent-directed
---

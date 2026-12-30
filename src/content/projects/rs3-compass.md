---
title: RS3 Compass
summary: A web app for friends who play RuneScape 3 together. It shows who levelled, who is ahead and which quests and bosses the group is ready for.
date: 2026-12-23
category: Hobby
role: Creator and sole programmer, directing and reviewing agent-assisted work.
media_images:
  - /media/hobbies/rs3-compass/quest.webp
engine: SvelteKit, TypeScript, Cloudflare Workers
domain: Applications
problem: A Group Ironman team has to compare several public profiles by hand to work out what everyone can do together.
approach:
  - Used only public Jagex data, with no sign-in, and kept saved progress in the player's own browser.
  - Prerendered every page, so only player lookups run on the server.
  - Imported quests, bosses and equipment from the RuneScape Wiki with scripts that show what changed.
outcomes:
  - Live and free to use, on desktop and phone.
features:
  - A recap of each player's level-ups, quests, boss kills and drops since the last visit
  - Side-by-side comparison of skills and quests for two or three players
  - Group planning that lists what everyone is ready for and who is short
  - Quest preparation with level checks, a packing list and a map
external_url: https://github.com/AlexMollard/RS3-Compass
evidence_links:
  - label: Open the app
    url: https://rs3-compass.alexmollard.workers.dev/
build_mode: Agent-directed
---
Unofficial fan project, not affiliated with Jagex. Game artwork and maps belong to Jagex, by way of the RuneScape Wiki.

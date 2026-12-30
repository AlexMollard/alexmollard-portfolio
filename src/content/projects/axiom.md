---
title: Axiom
summary: A Windows app for Markdown notes that people and coding agents share. Notes stay ordinary files, and a live 3D map shows what each tool has read and written.
date: 2026-12-11
category: Big Project
role: Creator and sole programmer. I set the product direction and the rules for what agents may change, and direct and review agent-assisted work.
media_images:
  - /media/hobbies/axiom/graph.webp
  - /media/hobbies/axiom/overview.webp
engine: Tauri 2 (Rust), React, Node.js, SQLite
domain: Applications
problem: Coding agents learn useful things about a project, then forget them or keep them somewhere the owner cannot read or correct.
approach:
  - Kept notes as plain Markdown, so they open in any editor and the owner can always read them.
  - Split ownership. Agents write under their own folder and cite sources, while the owner's rules stay theirs.
  - Put a review step between an agent's finding and a trusted note, with exact versions to compare.
  - Took a recovery snapshot before any automatic clean-up, and moved removals to a bin.
outcomes:
  - Published as an installer that updates itself from GitHub Releases, under the MIT licence.
  - Works with Claude Code, GitHub Copilot CLI and other tools through hooks, a command line and an MCP server.
features:
  - Tabs, split view, pop-out windows and a quick switcher that opens from anywhere
  - 2D and 3D graphs of linked notes, with recent agent activity drawn on top
  - Search with the matching passage shown, and optional local GPU search by meaning
  - Checksummed export and merge for moving a vault between computers
external_url: https://github.com/AlexMollard/Axiom
external_label: Source
evidence_links:
  - label: Download
    url: https://github.com/AlexMollard/Axiom/releases/latest
build_mode: Agent-directed
---

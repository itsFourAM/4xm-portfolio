# 4xm.dev — project handoff notes

Working state as of 2026-07. Drop this file (or the whole zip) into any chat
to bring the assistant fully up to speed.

## Design language ("4am")
- Palette: ink #060910, panel #0c121d, raise #111a28, line #1c2635,
  mist #8a97ab, fog #5c6a80, paper #d8e0ec, accent signal #b45cff
  (soft #d8a8ff, dim #6a2fb0), warm glow dawn #ff8a5b (used sparingly)
- Fonts: Space Grotesk (display), IBM Plex Sans (body), JetBrains Mono (code)
- Signature devices: terminal hero, shell-prompt section headers
  (4am@4xm:~$ <command>), tree-style coursework cards
- All copy/data lives in src/data/content.js (single source of truth)

## Effects layer (src/components/fx/, zero npm deps, reduced-motion safe)
- SignalField: canvas particle constellation behind hero
- DecryptText: scramble-resolve text on scroll into view
- SpotlightCard: cursor-tracking radial glow on cards
- Magnetic: buttons pull toward cursor
- Reveal: staggered scroll fade/slide

## V2 concept (approved, not yet ported into this project)
Preview file: 4xm_portfolio_v2_preview.jsx. Approved features to port:
boot overlay (ACCESS GRANTED), custom cursor, scroll progress bar,
interactive terminal (help/neofetch/sudo/ls/contact/clear...), glitch hero
title, 3D tilt cards (replacing flat spotlight), nav scramble-on-hover,
packet pulses on infra diagram, skills marquee, CRT scanlines, footer
session clock. REMOVED by owner decision: hero stats strip (count-up
numbers) — pending better stat ideas.

Cosmetic decisions from live-site screenshots (2026-07):
- Hero: '$ ./welcome' mono line above the name
- Navbar brand: 4xm.dev wordmark (4x violet, m paper, .dev fog), ./nav links
- Experience: education + work in ONE left column; right sidebar cards for
  CERTIFICATIONS (Security+ SY0-701) and COMPETITIONS chips
  (MACCDC, eCitadel, HiveStorm, MAGIC CTF, Emagine CTF)
- Icon tiles on project cards (server/bot/net/shield/lock/globe), icons on
  section labels, coursework/skills categories, and contact cards
- Contact = 'Get in Touch': icon tiles + hover arrow, live-site intro copy
- Footer matches live site (brand, 'Designed & self-hosted by Carlos Gamez.
  © 2026', built-with list, 'view source →') + session timer kept

## Content now confirmed (from live site)
Name: Carlos Gamez · email cagamez@captechu.edu · github.com/itsFourAM
LinkedIn /in/carlos-gamez-44b382351 · B.S. Fall 2024 – May 2028
Cyber Battle Lab: September 2025 – Present
Still open: [Resume PDF Link], Signal-9 [Start], Security+ [Year],
whether to display 3.9 GPA.

## Deployment
Ubuntu Server VM → Nginx (/var/www/4xm) → Cloudflare Tunnel → 4xm.dev.
See README.md for full nginx config and deploy.sh.

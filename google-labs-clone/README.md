# Labs Clone — Google Labs–style experiment playground

A fan-made, zero-build demo inspired by **Google Labs**: a landing page of AI/creative experiments with search, category filters, bookmarking, detail pages, and 12 fully interactive mini-apps that launch in a sandboxed overlay.

> This is a learning/demo project. It is not affiliated with or endorsed by Google, and all experiments run 100% locally in your browser — no API keys, no network calls, no data leaves the page.

## Run it

It's plain HTML/CSS/JS with no dependencies. Either:

```bash
# Option 1: just open it
open google-labs-clone/index.html

# Option 2: serve it (recommended, mirrors a real host)
cd google-labs-clone && python3 -m http.server 5173
# then visit http://localhost:5173
```

Deploy anywhere static (GitHub Pages, Netlify, Vercel, Cloudflare Pages) by publishing the `google-labs-clone/` folder.

## Features

- **Experiment gallery** — 12 experiments with gradient art cards, ratings, user counts, and "NEW" badges
- **Featured experiment** — spotlight card with save + launch actions
- **Live search & category chips** — filters by name, tagline, category, and description; `/` focuses search
- **Bookmarking** — save/unsave experiments persisted to `localStorage`, with a dedicated **Saved** view
- **Experiment detail pages** — about, highlights, tips, at-a-glance stats, and related experiments (`#/experiment/<id>`)
- **Sandboxed launcher overlay** — experiments run in an `<iframe srcdoc>` with Restart/Close controls and `Esc` support
- **Dark / light theme** — respects `prefers-color-scheme`, toggleable, experiments follow the shell theme
- **Responsive + accessible** — keyboard-navigable cards, focus rings, ARIA labels, reduced-motion support
- **Hash routing** — `#/`, `#/saved`, `#/experiment/<id>` (works on any static host with no rewrite rules)

## The 12 experiments

| # | Experiment | Category | What it does |
|---|-----------|----------|--------------|
| 1 | 🧪 **Prompt Lab** | Writing | Prompt-format playground with a deterministic rule-based engine (haiku, steps, email, fact, story), tone controls, presets, copy |
| 2 | 🎨 **Dream Draw** | Image | Seeded generative canvas art — palettes for sunset, aurora, blossom, neon city, desert, forest; 6 re-skin swatches |
| 3 | 🎹 **Soundscape** | Audio | Web Audio synthesizer — 8 keys (mouse or A–K), 4 waveforms, volume, ambient auto-loop, live spectrum visualizer |
| 4 | 🧠 **Memory Match** | Games | 8-pair card game with 3D flips, move/pair/stopwatch stat tracking, and win message |
| 5 | 🔤 **Word Lab** | Games | 5-letter word guess with 6 tries, accurate duplicate-letter scoring, tile animations |
| 6 | 🪐 **Orbit Explorer** | Space | Hand-rolled 3D projection solar system on a 2D canvas — drag to orbit, scroll to zoom, trails, pause, labels |
| 7 | 💡 **Idea Forge** | Writing | Remixes subject × format × twist into project briefs; copy pitch, pin to shortlist |
| 8 | 🌈 **Mood Mixer** | Image | Animated ambient gradient blender with 3 color pickers, speed control, presets, randomize, pause |
| 9 | ⌨️ **Code Kata Coach** | Code | 3 JS katas with in-browser test runner, hints, reset, and a session streak counter |
| 10 | 📜 **History Lens** | Learning | Searchable timeline of 8 everyday inventions with expandable story cards |
| 11 | 🪶 **Photo Poet** | Writing | Keyword → haiku / limerick / free verse, deterministic per input, copyable |
| 12 | 🔭 **Night Sky Atlas** | Space | Interactive sky dome with star field, constellations, planets, time slider, toggleable layers |

Everything is real, runnable code — no simulations of loading, no external libraries, no fonts or scripts fetched from a CDN.

## Project structure

```
google-labs-clone/
├── index.html          # App shell, views, footer, and 12 <template> experiment sandboxes
├── css/
│   └── styles.css      # Design tokens, light/dark themes, layout, cards, overlay
├── js/
│   ├── data.js         # Experiment catalog (window.LABS_EXPERIMENTS)
│   └── app.js          # Router, search/filter, saved state, detail pages, launcher
└── README.md
```

## How the launcher works

Each experiment lives in a `<template id="tpl-...">` in `index.html` containing a complete tiny HTML page (styles + script). `app.js` clones the template's markup into an `<iframe srcdoc>`, prepends a doctype, and maps `prefers-color-scheme: dark` rules to the shell's current theme. Experiments are fully isolated from the shell and from each other, and the iframe is torn down when closed.

## Adding your own experiment

1. Add a `<template id="tpl-my-thing">…</template>` near the bottom of `index.html` (a complete HTML doc body with inline `<style>` and `<script>`).
2. Add an entry to `window.LABS_EXPERIMENTS` in `js/data.js` (copy an existing object; `template: 'tpl-my-thing'`).
3. Pick a new category or reuse one — filter chips are generated automatically from the catalog.

## Tech notes

- No build step, no frameworks, no dependencies at runtime
- Works from `file://` as well as any static server
- State keys: `labs.theme.v1` (light/dark), `labs.saved.v1` (saved experiment ids)
- All experiment scripts are written in ES5-style JS for maximum browser compatibility

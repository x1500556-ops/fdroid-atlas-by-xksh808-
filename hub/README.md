# Hoolulu Intelligence AI Hub — `HiAi808`

Modern, phone-first hub UI. Dark glass design system, data-driven from `data.json`.

## Run

```bash
cd hub && python3 -m http.server 8080   # → http://localhost:8080
```

## Files

| File | Purpose |
|---|---|
| `index.html` | App shell: rail, tabs, hero, ask box, tools, agents, Quest Board, loadouts, Endpoint Chain, flow, architecture, 3-piece, modules |
| `style.css` | Design tokens + components (responsive; rail → bottom bar on mobile) |
| `app.js` | Renders everything from `data.json`; XP claims, endpoint save (localStorage), module search, spin, wear-it |
| `data.json` | **Module Registry (source of truth)** — tools, agents, quests, loadouts, modules, architecture |

## Behavior

- **Quest Board** — claim XP with proof; persists in `localStorage` (`hiai808.xp`, `hiai808.claimed`).
- **Endpoint Chain** — paste your phone/OpenMuse MCP URL and Save; it joins the chain (`hiai808.endpoint`). Leave empty + Save to clear.
- **Modules** — live search; empty state says: *Don't want to do it? Build the tool for it.*
- **Tabs / rail** — scroll to sections; `New` focuses the ask box.

## Edit content

Change `data.json` only — the UI re-renders from it. No build step.

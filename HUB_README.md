<div align="center">

# 🌺 Hoolulu Intelligence AI Hub

### `HiAi808` — Reverse-build anything. Assemble everything.

**3 intelligence systems on everything:** Skeleton (Tools) + Jacket (Build) + Jewelry (Loadouts)

[![Hub](https://img.shields.io/badge/HUB-HiAi808-f5c518?style=for-the-badge)](hub/index.html)
[![Modules](https://img.shields.io/badge/modules-523-2dd4bf?style=for-the-badge)](hub/data.json)
[![Binders](https://img.shields.io/badge/binders-144-a78bfa?style=for-the-badge)](hub/data.json)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue?style=for-the-badge)](LICENSE)
[![XP](https://img.shields.io/badge/XP-proof--only-34d399?style=for-the-badge)](hub/index.html)

> *Don't want to do it? Build the tool for it.*
> *Intent first. Evidence last. Everything between is replaceable.*

</div>

---

## ✨ What this is

A modern, phone-first workspace hub — every module, binder, container, pipeline, and language carries all three systems:

| Piece | Role | Count |
|---|---|---|
| 🦴 **Skeleton** | Tools — pick pieces from the skeleton | 523 modules |
| 🧥 **Jacket** | Build — wire them on the jacket, drag & drop | drag & drop |
| 💎 **Jewelry** | Loadouts — save the finished outfit | 10 saved |

Free to use — no paywall, no sign-in.

## 🚀 Quickstart

```bash
# serve the hub (any static server works)
cd hub && python3 -m http.server 8080
# → open http://localhost:8080
```

Or open [`hub/index.html`](hub/index.html) directly. All content lives in [`hub/data.json`](hub/data.json) — the Module Registry (source of truth).

## 🗺️ Repo map

```text
.
├── hub/                  ← the Hub (this layer)
│   ├── index.html        ← Hoolulu Intelligence AI Hub UI
│   ├── style.css         ← modern dark, phone-first design system
│   ├── app.js            ← data-driven app logic
│   ├── data.json         ← modules · loadouts · quests · tools (source of truth)
│   └── README.md         ← hub docs
├── src/transformers/     ← core library (unchanged)
├── tests/  docs/  examples/
└── HUB_README.md         ← you are here
```

## 🔗 Endpoint Chain 808

Muse first. Your endpoint second. Fallback last. If one is down, the next answers.

```mermaid
flowchart LR
    A[1 · Muse endpoint<br/>xksh808-mcp-bridge] -->|down?| B[2 · Founder endpoint<br/>phone / OpenMuse]
    B -->|down?| C[3 · Local fallback<br/>always answers]
    C --> D[Answer]
```

Paste your endpoint URL in the Hub — the second it is saved it joins the chain.

## 🧩 Flow

```mermaid
flowchart LR
    I[INTENT<br/>what must exist] --> C[CONSTELLATION<br/>which modules]
    C --> E[EXECUTION<br/>run it]
    E --> V[EVIDENCE<br/>did reality match]
```

## 🏗️ Architecture

`OpenMuse interface` · `REA reverse engine` · `Module Registry (source of truth)` · `Brain Router` · `Agent Factory` · `MCP Gateway` · `Automation808` · `Knowledge Shelf` · `Verification Engine` · `Approval Gate`

## 📦 Featured modules

| Module | What it does |
|---|---|
| `call_endpoint` | Calls through the chain so a down link never breaks you |
| `get_brand_pack` | Grabs your brand rules so everything sounds like you |
| `rea_trace` | Looks at a shop's page and names what is missing |
| `draft_post_pack` | Writes a post that is ready to send |
| `Barber — Booking/Menu/Reviews/Gallery/Offer Door 808` | Five doors, one corner |

Full list: [`hub/data.json`](hub/data.json) · searchable in the Hub.

## 🌴 Canopy

**Canopy: `xksh808digitalserviceshawaii`** — every 808 piece sits under it; GPT, Claude, Gemini, Copilot, and ClickUp plug in beneath.

---

<div align="center">

**xksh808dsh · Reverse-build anything. Assemble everything.**

</div>

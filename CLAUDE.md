# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Purpose

This is a marketing/lead-generation website for an AI automation consultancy. The business offers custom AI automations for SMBs and enterprises — the sales process flows: website → audit call booking → discovery call → custom automation proposal. The site's job is to build credibility and drive call bookings (via Cal.com).

## Design Reference

The target aesthetic is captured in `screenshot.png`: dark near-black background, large editorial serif headline (mixed roman + italic), muted olive/green accent color, minimal layout with generous whitespace, two CTA buttons (primary pill-shaped, secondary ghost text link). Think agency-grade, not SaaS-template.

Key visual rules:
- Background: very dark charcoal/near-black (e.g., `#0e0e0e` or similar)
- Typography: large serif font for headlines (mixed weight/style), small sans-serif for labels/body
- Accent: muted yellow-green / olive (e.g., `#c5d44a` or similar)
- CTAs: rounded pill buttons, not square
- No gradients, no hero images — typography does the work
- Label text in all-caps small sans above the headline (e.g., "B1 / NEUREL // ENTERPRISE AI")

## Tech Stack (to be chosen)

This project has no framework yet. When initializing:
- Prefer **Next.js** (App Router) + **Tailwind CSS** for fast iteration
- Use **Cal.com embed** or Cal.com booking links for CTA buttons ("Book the diagnostic")
- Font recommendation: a serif like **Playfair Display** or **Lora** for headlines; **Inter** or **DM Sans** for body

## Architecture Intent

Single-page marketing site with these sections (in order):
1. **Hero** — headline + two CTAs (book call, read manifesto)
2. **Problem/Diagnosis** — what AI actually moves the needle for businesses
3. **Process** — audit call → discovery call → custom build
4. **Social proof / case studies** — time/revenue saved
5. **CTA section** — book the diagnostic call

The Cal.com booking link should be consistent across all CTA touchpoints.

## Commands

No build system exists yet. Once initialized (e.g., `npx create-next-app@latest`), standard commands will be:

```bash
npm run dev      # local dev server
npm run build    # production build
npm run lint     # ESLint
```

## Content Voice

Confident, direct, no filler. Model after the screenshot copy: "We diagnose where AI actually moves the needle in your business — then we implement it alongside the team you already trust. No outsourcing. No replacement-theater. Just leverage."

---
name: editorial-portfolio-builder
description: >-
  Co-design and vibe-code deeply personalized, visually distinct static portfolio
  websites using HTML5, Tailwind CSS v4, Vanilla JavaScript (ES Modules), and
  Vite. Use when a user wants to create a unique personal portfolio tailored to
  their personality, field, colors, and layout preferences—first drafting and
  locking a tailored specification in docs/ and then building sprint-by-sprint
  from that spec with a clean 100% data-driven architecture.
---

# Personalized Portfolio Studio (Spec-First Vibe Coding)

Use this skill to create **one-of-a-kind personal portfolio websites** built on a clean, framework-free **HTML5 + Tailwind CSS v4 + Vanilla JS (ES Modules) + Vite** engineering foundation.

## Anti-Clone Rule (Critical)

**Same engineering backbone, NEVER the same visual website.**
- Keep the clean technical architecture (Vite, Tailwind v4 `@theme`, Vanilla ES Modules, `src/js/data/` separation, safe DOM rendering, anti-FOUC `<head>`, accessible reduced-motion).
- **DO NOT** blindly reuse another project's visual identity (such as zig-zag alternating splits on every section, pastel waves, card-flip photo stacks, floating hearts/bows, or serif-pastel palettes) unless the user's personality and brief specifically call for them.
- Every portfolio must look and feel custom-designed for its owner: different layout grammar, hero composition, typography voice, color temperature, section rhythm, and signature interaction.

## Workflow (4 Phases)

### Phase 1: Personal Discovery (Brief Interview)

Check what the user has already shared. If they have NOT yet provided a completed spec file in `docs/`, ask a concise, friendly set of questions (or skip whatever they already answered) covering:
1. **Owner & Audience:** Name, major/profession, school/organization, and who will view the site (lecturers, recruiters, clients, peers).
2. **Aesthetic & Personality:** 2–3 adjectives for the vibe (e.g., *editorial calm, sharp technical, warm organic, playful tactile, bold gallery*), favorite colors or things to avoid, and personal hobbies/motifs.
3. **Content & Assets:** What real info/photos/links they have, and whether missing text should stay marked as `[Mẫu]` placeholders OR be drafted naturally by AI to match their persona.
4. **Sections & Language:** Which sections they need (add, remove, or reorder freely) and preferred language style (pure Vietnamese, pure English, or English nav/eyebrows + Vietnamese body).

### Phase 2: Propose 2–3 Distinct Design Directions

Before writing `docs/` or code, read [persona-design-presets.md](./references/persona-design-presets.md), [layout-and-section-catalog.md](./references/layout-and-section-catalog.md), and [interactions-and-polish.md](./references/interactions-and-polish.md), then present **2–3 genuinely contrasting concepts** tailored to the user:
- **Concept Name & Metaphor** (e.g., *"Monolith Tech Index"*, *"Botanical Field Notebook"*, *"Warm Film Contact Sheet"*).
- **Layout Grammar** (vary across Bento grid, fixed left sidebar, Swiss typographic grid, classic magazine split, centered essay, or full-bleed gallery—NOT always zig-zag).
- **Color Palette & Font Pairing** with clear WCAG contrast.
- **1–2 Signature Interactions** suited to that specific persona (e.g., filterable project tags, command-style index, sticky reading rail, `<dialog>` lightbox, or tactile card stack).

Ask the user which direction they prefer or what they want tweaked.

### Phase 3: Lock the Personalized Spec in `docs/`

Once the user chooses or refines a direction (or if they prefer a fast start, draft it and ask for confirmation):
1. Read [spec-template.md](./resources/spec-template.md).
2. Create `docs/<concept-slug>-project-spec.md` capturing **every** agreed decision: Concept, Brand Voice, `@theme` Color & Font Tokens, Layout Grammar, Section-by-Section Blueprint, Data Module Schemas, Bespoke Interactions, Responsive/Accessibility rules, Sprints, and Acceptance Checklist.
3. Confirm the spec with the user before starting implementation.
   *(If the user already provided an existing `docs/*.md` spec file at the start, read it thoroughly and skip straight to Phase 4.)*

### Phase 4: Sprint-by-Sprint Vibe Coding from `docs/`

Read [architecture-and-tech.md](./references/architecture-and-tech.md), [base-css-patterns.md](./resources/base-css-patterns.md), and [data-module-schemas.md](./resources/data-module-schemas.md), then build strictly according to the locked `docs/` spec:
- **Sprint 1 — Foundation:** Configure Vite (`base` for deploy), Tailwind v4 `@theme` tokens, `@layer components`, anti-FOUC `<head>`, safe DOM/observer/scroll utilities, all `src/js/data/*.js` modules (100% content + image imports separated), and basic nav/footer.
- **Sprint 2 — Hero & Identity:** Build the bespoke Hero and About/Profile sections matching the spec's layout grammar and image priority (`fetchpriority="high"` for LCP).
- **Sprint 3 — Core Sections:** Implement each section module from `src/js/data/`, honoring custom section types, flexible counts (never hardcode "6 items" in UI copy), and hiding empty contact/link fields cleanly.
- **Sprint 4 — Signature Interactions & Polish:** Add the spec's chosen interactions, keyboard/focus support, reduced-motion safeguards, and responsive checks across mobile (`<768px`), tablet (`768–1023px`), and desktop (`>=1024px`).
- **Sprint 5 — Real Content & Acceptance:** Swap placeholders if provided, run `npm run build` to verify bundles and asset paths, check against the Acceptance Checklist in `docs/`, and configure `.github/workflows/deploy.yml` if deploying to GitHub Pages.

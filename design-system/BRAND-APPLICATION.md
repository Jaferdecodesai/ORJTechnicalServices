# ORJ Website — Brand Application

How this site applies **ORJ / Brand Guidelines** (01 The Emblem, 02 Colour, 03 Typography).
The guideline pages are themselves the design language: numbered section index on the left,
meta on the right, hairline rule beneath, a large display heading, and a monospaced spec grid.
That structure is carried through the site.

## 01 — The Emblem

Master artwork is `public/brand/emblem.svg`, placed from the vector master and never traced,
re-drawn or rebuilt. Three derived one-colour variants are generated from the same master so
the geometry can never drift:

| File | Use |
| --- | --- |
| `emblem.svg` | Full colour. Bone and white grounds. |
| `emblem-bone.svg` | One colour Bone. **Required on Cypress and Graphite** (footer, company band, WebGL fallback). |
| `emblem-mono.svg` | One colour Graphite. Embroidery, etching, below 18 mm. |
| `emblem-cypress.svg` | One colour Cypress. Small sizes on Bone. |

- Header lockup renders at 52 px, above the 48 px minimum.
- Clear space is held by the emblem's own canvas plus the 14 px rule that separates it from the wordmark.
- The emblem is **never** set in Copper.
- The 3D hero deliberately contains **no emblem**: a rotating or extruded mark would be a rebuild
  of the master artwork. The hero states the service instead, and the emblem stays in the lockup.

## 02 — Colour

Six values, no seventh. Declared once as tokens in `src/brand.css`; every legacy alias in
`styles.css` (`--green-800`, `--mint`, `--signal`, …) is remapped onto them, so no
off-palette colour can re-enter through older rules.

| Token | Value | Role |
| --- | --- | --- |
| `--graphite` | `#0F1315` | Primary ground / type |
| `--cypress` | `#14453A` | Identity / structure bands |
| `--zinc` | `#8C979B` | Structure / sublines |
| `--copper` | `#B7794E` | Accent / the worker |
| `--mist` | `#D9DEDB` | Rules / dividers |
| `--bone` | `#F4F2EE` | Ground / reversed |

**Proportion of use.** Ground carries the page (Graphite hero, page heroes and footer; Bone for the
reading sections). Cypress carries the structure bands. Zinc and Mist carry every rule, label and
divider. Copper is held back to roughly one element per surface — the hero call to action, the
promise band, the eyebrow tick, the first value rule, the worker figures in the 3D field.

**Flat matte is enforced, not just intended.** A global rule nulls `box-shadow`, `text-shadow`,
`filter` and `backdrop-filter`, and the legacy gradient/mesh backgrounds are switched off. Because
that also removes shadow-based focus rings, focus is re-stated with outlines (Copper on light
grounds, Bone on dark) so keyboard users keep a visible indicator.

Corner radius is 0 throughout; the previous 4–8 px radii are reset.

## 03 — Typography

Two registers, no third voice.

- **Display — Instrument Sans.** Headlines Bold at `-3%` tracking. Subheads Bold. Body Regular at 1.6 leading.
- **Technical — Geist Mono.** Sublines `+16%`, labels and specs `+18%`, folios Bold. Every index number,
  eyebrow, spec label, filter, form label, nav item and footer heading sits in this register.
- **Wordmark.** `ORJ` in Instrument Sans Bold at `+6%` tracking, divided by a hairline rule from the
  subline in Geist Mono Regular at `+16%` in Zinc — matching the lockup spec.
  The oversized CSS `ORJ` watermark that the old page heroes typed out has been removed, since the
  wordmark is supplied as outlines and is not re-typed.

> Note: the wordmark is set in live text rather than placed outlines so it stays selectable,
> translatable and responsive. It uses the licensed brand faces at the specified tracking. If the
> outline lockup must be used verbatim, drop the SVG in and swap `Brand()` in `src/components/Layout.tsx`.

## The hero field — `src/components/EngineeringScene.tsx`

The hero 3D states what ORJ sells: **skilled technical manpower supplied to construction companies
and builders in the UAE.**

- An **ORJ dispatch hub** — a Cypress pad ringed in Copper — holds the pool of hard-hatted technicians.
- Three **structures under construction** stand in the field: steel frames with decked lower levels,
  open upper levels, facade mullions and a tower crane.
- **Supply routes** run from the hub to each site as dashed Zinc hairlines, ending in a Copper marker.
- **Copper worker units travel those routes continuously**, fading in at the hub and out at the site —
  the supply of manpower, running.

Brand handling in three dimensions: Lambert shading only, so there is no gloss, bevel or specular
highlight; no shadow casting; palette values only. Copper is reserved for the workers and the two
hub/site markers.

Behaviour: pointer parallax on desktop; the render loop drops to `demand` when the hero scrolls out of
view or `prefers-reduced-motion` is set, in which case the travellers hold a static position. Devices
without WebGL fall back to the one-colour Bone emblem. `@react-three/drei` was dropped — the routes
use a native `LineDashedMaterial`, which also gives a truer hairline.

## Layout system

- `.spec-head` — the guideline page header: index left, meta right, 2 px rule beneath.
- `.hero-spec` / `.spec-grid` — the datasheet strip, mono labels over display values.
- Hairline matrices rather than cards: the service grid is a bordered matrix with mono indices,
  inverting to Graphite on hover.
- Shell is `min(1360px, 100% - 64px)`; sections are 128 px on desktop, 72 px on phones.

## Responsive

Copy sits left and the field right on desktop. Below 760 px the hero stacks — lockup, index, headline,
lead, paired buttons, a 2×2 spec grid — and the field moves underneath with its own camera framing, so
nothing renders behind the type. The legacy 914 px phone hero grid and its fixed dock are retired.

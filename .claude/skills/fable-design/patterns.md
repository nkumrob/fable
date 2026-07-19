# Fable Design — pattern & vocabulary library

The raw moves for spec-authoring, **indexed by register**. When you author a spec (see fable-design "Spec-first"), diagnose the register first, then pull type / palette / layout / motion / signature moves **only from the matching shelf**. Applying a spectacle move to a trust brief (or vice versa) is the core miscalibration this index exists to prevent.

This library **grows**: every great example you study deposits its moves onto the right shelf (see "Deposited examples").

---

## Register 1 — Trust / calm (local & small business)
*plumber, clinic, law, dentist, trades, salon, café, local contractor.* Reference tier: an elegant minimal studio site (Velorah-baseline), NOT a municipal form. Bar: a homeowner trusts it instantly AND it visibly looks like someone with taste made it.
- **THE TWO TRAPS (both are failure).** (1) *Basic* — a tidy wireframe, generic clean template, no POV. (2) *Utilitarian document* — rendering a local business as an official form: hairline ledgers, spec sheets, and especially a **DATA TABLE for a menu or price list**. A table is not a good way to show a menu or rates; it reads basic and utilitarian. **Local does not mean basic, and calm does not mean a spreadsheet. Minimal ≠ basic.**
- **Layout — minimal, cinematic, greatly sectioned.** Generous whitespace, one clear idea per section, alternating light/dark grounds for rhythm, strong composition. Real photography used LARGE and cinematically (full-bleed hero with a scrim, big framed section images), never plopped thumbnails. This is the Velorah baseline adapted to a local business.
- **Present information as designed sections, not tables.** A menu or price list becomes an airy, spacious list — item name in the display face, a quiet one-line description, the price — with generous vertical rhythm and light separators. Designed, not tabulated.
- **Type**: clean confident grotesk (Inter) for body + a cinematic display serif (Instrument Serif) or a strong grotesk for headings. Elegance comes from scale, spacing, and restraint — never a novelty/toy face.
- **Palette**: calm and premium; one restrained accent. Alternate a light body with one dark section for section rhythm. No beige-by-habit.
- **Signature move**: a beautiful minimal hero (a full-bleed photograph with one elegant line over it) plus one memorable calm section — an airy honest price list, a real crew you can see, a single expressive statement. Quiet, not loud.
- **Motion**: restrained and elegant — a fade-rise on scroll, hover states. Reduced-motion safe. No spectacle, but never dead.
- **Assets**: real crew/job/interior photography in one grade, used large and cinematically, is the biggest upgrade.

## Register 2 — Editorial / brand conviction
*restaurant, culture, hospitality, fashion, a bold local brand.* Reference tier: motionsites / Nash & Smashed / Lantern-class.
- **Type**: characterful display (a real editorial serif or a confident grotesk) + clean workhorse. Scale contrast can go big **when logical**.
- **Palette**: commit — a brand color as the ENTIRE ground, or a full-bleed atmospheric photo as the canvas with six words over it.
- **Layout**: imagery as canvas (full-bleed, cut-outs on a brand ground); asymmetry with intent; a recurring motif.
- **Signature move**: one atmospheric memorable moment — a hero that IS a photograph, a live status line, a recurring mark/ember motif carried hero→footer.
- **Motion**: tasteful, tied to a state change or the signature moment; reduced-motion safe; no scroll-jack.
- **Assets**: real food/atmosphere photography in one shoot and grade is make-or-break.

## Register 3 — Product / tool, alive
*dashboard, SaaS app, developer platform, console.* Reference tier: refero / Linear / Vercel / Baseten-class.
- **Type**: clean neutral grotesk (Inter/Geist-tier); a genuine mono for real DATA only, never as decorative kicker chips.
- **Palette**: committed dark or light; SEMANTIC color that means something (green/amber/red paired with sign + word). Near-monochrome-gray-with-one-accent reads dull.
- **Layout**: respect the archetype (sidebar + top bar + KPI cards + charts + table). Innovate inside the frame; a blueprint grid gives structure.
- **Signature move**: the product insight made visible/interactive — a bind toggle, an exception flare, a live chart that responds to pointer.
- **Motion**: refined micro-interactions (150–300ms), honest live data (ticking clock, advancing statuses, events feed), every control responds. A static-looking tool is a fail. Reduced-motion respected.

## Register 4 — Spectacle / forward-looking
*AI / frontier tech, startup, creative studio, space / aspirational, web3.* Reference tier: godly.design / Cohere / Awwwards-class.
- **Type**: a crafted identity voice — a tight heavy grotesk OR a cinematic editorial serif (e.g. Instrument Serif italic). Huge display **when the register earns it** (here it usually does).
- **Palette**: one committed accent on ink/near-black, or a crafted light; organic texture or full-bleed media for depth. Never #667eea purple.
- **Layout**: full-bleed imagery/VIDEO as canvas; ONE crafted identity system (type + texture + grid + motion arguing one idea, Cohere-style); alternating dramatic grounds for rhythm.
- **Signature move**: a screenshot-worthy interactive moment born of a product insight — a state/bind toggle, a scroll-driven reveal, a magnetic focal element, a seamless looping hero.
- **Motion craft (this is where it belongs)**: full-bleed looping video with a rAF crossfade (~0.5s fade, ~0.55s out-lead so the loop seam never shows); word-by-word blur-in headlines; scroll-position marquees; sticky-stacking cards that scale; magnetic mouse-follow. All reduced-motion safe.
- **Chrome**: liquid-glass over video (frosted glass with a ~1.4px gradient-masked border; contrast from the glass edge, not a dark overlay). Glass stat cards + tag chips as the info layer.

---

## Cross-register (always true)
- **Author a specific spec first**: exact faces, hex palette + ground decision, section-by-section structure, the ONE signature move, motion level, real content. Specificity = intentionality = craft.
- One consistent radius + type + spacing scale (tokens). Scale contrast tuned to the register, **not maxed by default**.
- No banned tells (em/en dashes in copy, emoji icons, mono kicker chips, numbered 01/02 section furniture, default system fonts, three-identical-cards). See fable-design "Banned".
- Real assets over placeholders (fable-assets). Both themes with a toggle. Verify by screenshotting and judge **elegance**, not checkbox compliance.

## Deposited examples (studied 2026-07-19)
- **Jack 3D Creator** (editorial/spectacle portfolio): 14–17.5vw hero type with the subject bursting *through* the letters; scroll-position marquee band; numbered editorial services list; sticky-stacking project cards that scale; alternating dark/white grounds for rhythm; playful 3D corner anchors. Built in `opusfable/jack-portfolio/`.
- **Aeon Voyage** (spectacle/cinematic): liquid-glass chrome over full-bleed looping video with a rAF crossfade (`FadingVideo`, no CSS transitions, 0.55s out-lead); Instrument Serif italic display; `BlurText` word-by-word blur-in; glass stat cards + tag chips; no dark overlay — contrast from the glass. Built in `opusfable/voyage.html`.

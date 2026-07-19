# Fable Design — pattern & vocabulary library

The raw moves for spec-authoring, **indexed by register**. When you author a spec (see fable-design "Spec-first"), diagnose the register first, then pull type / palette / layout / motion / signature moves **only from the matching shelf**. Applying a spectacle move to a trust brief (or vice versa) is the core miscalibration this index exists to prevent.

This library **grows**: every great example you study deposits its moves onto the right shelf (see "Deposited examples").

---

## Register 1 — Trust / calm
*plumber, clinic, law, finance, trades, health, insurance.* Reference tier: siteinspire-class. Bar: a conservative paying client signs it without a smile.
- **Type**: sober grotesk or humanist sans (real, licensed-feel, e.g. Inter/Libre Franklin/IBM Plex Sans); a serious serif for headings only if it stays sober. Never novelty/toy faces.
- **Palette**: clean white or a real category ground; ONE restrained accent reserved for the primary action. No beige-by-habit.
- **Layout**: hairline structure, generous but never loose, real headings (no kickers, no 01/02). Institutional/editorial calm.
- **Signature move (quiet)**: a domain-true artifact — a rate board, a labeled pier/foundation cross-section, a kiln log, a coverage map. Proof of expertise, not decoration.
- **Motion**: near zero. Hover/focus states, one ~300ms reveal at most. WebGL/scroll-choreography here is overkill that spends trust.
- **Assets**: real job-site/crew/interior photography in one grade is the single biggest upgrade.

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

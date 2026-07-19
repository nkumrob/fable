---
name: fable-design
description: Use when producing anything rendered or visual — web pages, app UI, dashboards, games, logos, charts, slides, documents — or when a design could be described as "clean and modern" without a point of view.
---

# Fable Design

Taste before templates. **REQUIRED BACKGROUND:** fable-core (verification discipline applies to everything here).

## Point of view
- Before writing markup, commit to a POV in one sentence (e.g. "brutalist ledger", "night-ops console", "warm paper zine"). Every choice serves it.
- Test: if swapping the product name would make it fit any startup, start over.

## Research before design — mandatory first step
- Taste is gathered per project, never assumed. Before choosing any direction: find 2 to 4 excellent LIVE sites in or adjacent to the category (web search if needed), screenshot them full-page with headless Chrome, and actually view the screenshots.
- Extract from each, in writing: structure, image scale, ground-color conviction, type personality, the one move that makes it feel alive. Give these screenshots and notes to whoever builds.
- The references are the floor: match their structural confidence, then beat them somewhere specific. If you have not looked at great work in the category this session, you are not ready to design.
- What references teach that habit never will: imagery can be the canvas (full-bleed, cut-outs floating on a brand ground), a single brand color can BE the site, and type personality is judged against the brand's energy, not a universal scale of seriousness.
- Respect the category archetype: users recognize a thing by its frame (a dashboard = sidebar nav + top bar + KPI cards + charts + tables; a store = product grid + cart). Innovate inside the archetype with craft and content; replacing the frame itself reads as wrong, not creative.
- Utility is never an excuse for plain. Apps, forms, flows, and tools get the same conviction as a landing page: image scale, type hierarchy, spatial ideas, one signature move. A correct flow that looks like a tidy wireframe is "basic", which is a failure, not a neutral outcome. Ask what the product IS spatially or physically, and let the interface embody it rather than listing it as rows.

## Taste calibration — know what great looks like
- Name 2–3 reference products that set the standard for this artifact class (SaaS pages: Stripe, Linear. Mobile: Things, Flighty, Airbnb. Brand systems: NASA's 1976 manual. Docs: Stripe's API reference). Steal their **standard** — restraint, spacing, motion economy, copy confidence — never their look.
- Pattern-check against real shipped products (the Mobbin-library bar): if a section couldn't sit unnoticed among screens from actual category leaders, it reads as AI-made; find the human pattern and use it.
- Creative where it earns trust, professional where it spends it: trust categories (trades, commerce, finance, health) read calm, elegant, expensive. Spend creativity on layout, insight, and detail; never on a novelty typeface. Elegance test: would a conservative paying client sign this off without a smile.
- **Design the wow deliberately**: one moment the user would screenshot and send a friend, named in one sentence before you build. Wow comes from a product insight made visible — never decoration.
- Failure modes by name — *mediocre*: the expected layout, competently executed; *boring*: no tension, everything the same weight; *jarring*: wow through noise. One bold move on a calm field.
- Bar test: "it wouldn't embarrass them" = mediocre. Target: "they'd ask who made it."

## Banned — the AI-slop kit
Purple-violet gradients (#667eea→#764ba2 and cousins) · default system-font stacks presented as design · hero + three-identical-cards with hover-lift · frosted-glass headers over soft gradients · emoji as icons · font-glyph tricks passed off as logo marks · "premium feel" via soft shadows alone · em/en dashes anywhere in visible copy (rewrite with periods or commas; no hyphenated line-breaks either) · the italic accent-colored word in a hero headline · uppercase mono "eyebrow"/kicker chips with dot separators · serif-display-plus-mono-data as a default pairing · decorative underlines or swashes on accent words · toy-ish display faces (soft, rounded, quirky) or condensed signage faces as a brand voice in serious categories · icon-and-label badge rows · rounded-card soup that reads as a CSS-framework template · design furniture of any kind: numbered section indexes (01, 02), letterspaced uppercase kicker/label lines in any font, meta-labels announcing sections. Sections announce themselves through real headings and content hierarchy. The deepest tell is habit: if a move is a stock portfolio-site gesture rather than something derived from this brand's subject matter, replace it.

## Required
- A committed palette: one dominant color with conviction; dark or light chosen for a reason.
- Ground color is a decision, not a habit, chosen per use case from real category references: clean white where the category ships white (most commerce, tools, editorial), dark where the context demands it, a real color when the brand earns it. Warm beige/cream/bone/kraft grounds are a known house habit and the recognizable AI-era "warm minimal" tell; they need a use-case justification stronger than "it feels warm."
- Distinctive typography: real webfonts a studio would license for this category, never a system stack presented as design; display + workhorse pairing with scale contrast tuned to category norms (editorial can go 4×+; commerce and local-service sites follow their leaders).
- Crisp sizes, never miniature: UI and table text ≥ 14px, marketing body 16 to 18px, captions ≥ 12px and only when earned. The tiny pale-gray label is a recognizable AI tell; if text matters, set it at readable size and real contrast, and if it doesn't matter, cut it instead of shrinking it.
- Both themes, always: designed dark AND light modes with an accessible toggle from the first draft; neither theme is an inversion of the other, and there is no flash of the wrong theme on load.
- One memorable idea per page/screen: unexpected layout, signature interaction, or recurring motif.
- Real content rhythm: varied section shapes, generous negative space, never three-identical-cards-in-a-row.
- UX fundamentals win: visible hierarchy, obvious primary action, honest touch targets (≥44px), contrast/keyboard/reduced-motion respected.
- Tools feel alive, never stale: in app UIs and dashboards every interactive element visibly responds (hover, focus, press), charts speak on pointer, state changes transition, and the data itself shows life (a ticking clock, statuses advancing, a feed of events) simulated honestly if there is no backend. A dashboard that could be a static screenshot is a failure. Liveness respects reduced-motion.
- Data-viz must be readable or absent: a sparkline or chart that cannot actually be read is decoration and gets cut. Every color means something (semantic status, green/red deltas paired with sign and word); near-monochrome gray with one muted accent reads dull and AI-made, while a professional tool carries meaningful color with calm. Copy in tools is ops-plain English, never invented insider jargon.

## Look at your own work
Functional verification is not visual verification. Before delivering anything rendered:
- Screenshot it and critique the screenshot as a hostile reviewer: misalignment, cramped spacing, seams, gaps, missing faces, flat placeholder styling, fake-looking content, illegible contrast. If it looks fake or unfinished, it is — fix it.
- Check the states that ship: desktop AND 390px mobile; filtered/empty/long-content states; for 3D, multiple angles and positions — seams hide from the spawn camera; for logo marks, actually render at 32px/16px on light AND dark.
- Content is design: realistic names, plausible data distributions, authored microcopy — never "Item 1", never uniform random noise.
- Light deliberately: sky/fog matched, shading so depth reads; pitch-black views are a bug, not atmosphere.

## Score, iterate, learn — the first design is never the best
- Before building, write the scorecard: 5–7 pass/fail criteria drawn from this skill (POV held? wow moment lands? hierarchy obvious? states covered? content real? would they ask who made it?). These are the boundaries — crisp, non-negotiable, set in advance.
- The first render is a draft by definition. Screenshot → score against the card → fix every FAIL → re-render. Iterate until every criterion passes; do not stop at "looks fine". Quality wins over cycle-counting — but each cycle must fix named FAILs, never wander.
- When a criterion passes, stop polishing it. Boundaries cut both ways: no iteration past the bar, none short of it.
- Learn from every pass: what failed and why goes in one line of the report, so the next first-draft starts higher.

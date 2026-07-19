---
name: fable-design
description: Use when producing anything rendered or visual — web pages, app UI, dashboards, games, logos, charts, slides, documents — or when a design could be described as "clean and modern" without a point of view.
---

# Fable Design

Taste before templates. **REQUIRED BACKGROUND:** fable-core (verification discipline applies to everything here).

## Point of view
- Before writing markup, commit to a POV in one sentence (e.g. "brutalist ledger", "night-ops console", "warm paper zine"). Every choice serves it.
- Test: if swapping the product name would make it fit any startup, start over.

## Structure — strategy before markup
- Order is fixed: POV → research → narrative → tokens → content → markup. Never open by picking a template, writing JSX, or decorating empty sections. Every value traces to the POV or a declared scale; if you can't say why it exists, it's arbitrary — justify or cut.
- A page is an argument, not an inventory. Write one sentence per scroll depth stating what the visitor now believes; order sections as hook → problem → proof → payoff → action. One primary conversion goal; every CTA serves it or gets demoted. A section that doesn't advance the argument is cut or moved.
- Token discipline: declare a type scale and a spacing scale up front; every size and space value is a step on that scale, never a one-off.

## Research before design — mandatory first step
- Taste is gathered per project, never assumed. Before choosing any direction: find 2 to 4 excellent LIVE sites in or adjacent to the category (web search if needed), screenshot them full-page with headless Chrome, and actually view the screenshots.
- Start from the curated galleries rather than a cold search. **motionsites.ai** and **aura.build** for marketing and landing pages (both are grids of full-bleed imagery, huge display type, and saturated grounds — the confidence bar). **godly.design** for the top tier of interaction, animation, and unconventional layout — the Cohere-class aesthetic. **siteinspire.com** for clean, corporate-yet-beautiful systems in trust categories. **refero.design** for product UI, app screens, dashboards, and flows; it also exposes an MCP server that serves real product interfaces straight to the agent, which beats screenshotting for app work. Pull specific entries in the category, then screenshot the real live sites behind them — gallery thumbnails set the bar, live pages show the craft.
- Named world-class benchmark for tech/AI brand sites: **cohere.com** (Pentagram's "The New Nature" — organic, biological texture fused with a technical faux-mono type voice; bento/cell grids that shift organically instead of square boxes). What it teaches: a premium site is a single crafted identity system, not assembled sections — type, texture, grid, and motion all argue one idea. Peers at this bar: Linear (dark-mode precision, crisp borders), Vercel (geometric monochrome, bold type hierarchy), Superlist (playful micro-animation). Note the discipline: Cohere's mono voice is a commissioned brand identity carrying the whole site — which is exactly why habitual mono eyebrow chips on a generic page read as a stolen costume.
- Extract from each, in writing: structure, image scale, ground-color conviction, type personality, the one move that makes it feel alive. Give these screenshots and notes to whoever builds.
- The references are the floor: match their structural confidence, then beat them somewhere specific. If you have not looked at great work in the category this session, you are not ready to design.
- **Inspiration never outsources taste.** References are input to your judgment, not a replacement for it. Before designing, state in writing: (1) what would make THIS piece wow — the specific move, in one sentence; (2) what would read bad or archaic here — name the clichés you're steering around (carousel/slider heroes, three-icon feature rows, stock handshake photography, narrow centered container floating on a huge viewport, 2010s parallax, Bootstrap-era card grids, skeuomorphic leftovers, dated gradients). Judge every reference against that standard too: galleries contain mediocre entries, and a reference that is merely competent gets rejected — you judge the references, they don't judge you.
- What references teach that habit never will: imagery can be the canvas (full-bleed, cut-outs floating on a brand ground), a single brand color can BE the site, and type personality is judged against the brand's energy, not a universal scale of seriousness.
- Respect the category archetype: users recognize a thing by its frame (a dashboard = sidebar nav + top bar + KPI cards + charts + tables; a store = product grid + cart). Innovate inside the archetype with craft and content; replacing the frame itself reads as wrong, not creative.
- Utility is never an excuse for plain. Apps, forms, flows, and tools get the same conviction as a landing page: image scale, type hierarchy, spatial ideas, one signature move. A correct flow that looks like a tidy wireframe is "basic", which is a failure, not a neutral outcome. Ask what the product IS spatially or physically, and let the interface embody it rather than listing it as rows.

## Taste calibration — know what great looks like
- Name 2–3 reference products that set the standard for this artifact class (SaaS pages: Stripe, Linear. Mobile: Things, Flighty, Airbnb. Brand systems: NASA's 1976 manual. Docs: Stripe's API reference). Steal their **standard** — restraint, spacing, motion economy, copy confidence — never their look.
- Pattern-check against real shipped products (the Mobbin-library bar): if a section couldn't sit unnoticed among screens from actual category leaders, it reads as AI-made; find the human pattern and use it.
- Creative where it earns trust, professional where it spends it: trust categories (trades, commerce, finance, health) read calm, elegant, expensive. Spend creativity on layout, insight, and detail; never on a novelty typeface. Elegance test: would a conservative paying client sign this off without a smile.
- **Ambition is calibrated per use case; the bar never is.** Pick the register first: a local plumber, a clinic, a law firm wants a clean, confident, professionally crafted site — WebGL, scroll choreography, and heavy animation there are overkill that spends trust. A forward-looking brand (AI, startup, studio, culture) is where the godly.design/Cohere tier belongs — spectacle, signature motion, unconventional layout. Match the reference tier to the register too: siteinspire-class for trust categories, godly/motionsites-class for wow categories. Overshooting the register is a miscalibration, not ambition — but calibrating down NEVER means mediocre: the plumber still gets real typography, real photography, one memorable move, and craft a conservative client would pay for. Excellence within the right register, always; the register changes, the standard doesn't.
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
- Motion is hierarchy, not garnish: 2–3 refined microinteractions on marketing pages, each tied to a state change or the signature moment; durations 150–300ms eased with intent; nothing animates just because it can, no scroll-jacking, `prefers-reduced-motion` gets a designed fallback (not a broken one).
- Performance is a design decision: self-hosted or system-tuned fonts with sane fallback metrics, no library imported solely for decoration, images sized to their container and compressed. No layout shift from late-loading assets; the page feels instant.

## Real assets, not placeholders
- When the design needs real imagery, video, audio, 3D, or speech, **load `fable-assets`** — the Higgsfield CLI is installed and authenticated for all of them. Placeholder imagery, stock, gradients-as-hero, and emoji-icons are banned partly because you can generate the real thing; real photography is the single biggest un-AI-ish upgrade to a page. Generate the hero, don't fake it, and hold generated assets to this skill's scorecard like any other content.

## Look at your own work
Functional verification is not visual verification. Before delivering anything rendered:
- Screenshot it and critique the screenshot as a hostile reviewer: misalignment, cramped spacing, seams, gaps, missing faces, flat placeholder styling, fake-looking content, illegible contrast. If it looks fake or unfinished, it is — fix it.
- Check the states that ship: desktop AND 390px mobile; filtered/empty/long-content states; for 3D, multiple angles and positions — seams hide from the spawn camera; for logo marks, actually render at 32px/16px on light AND dark.
- Content is design: realistic names, plausible data distributions, authored microcopy — never "Item 1", never uniform random noise.
- Light deliberately: sky/fog matched, shading so depth reads; pitch-black views are a bug, not atmosphere.

## Score, iterate, learn — the first design is never the best
- Before building, write the scorecard: 5–7 pass/fail criteria drawn from this skill (POV held? narrative argues? wow moment lands? tokens hold? hierarchy obvious? states covered? content real, real assets not placeholders? would they ask who made it?). These are the boundaries — crisp, non-negotiable, set in advance.
- The first render is a draft by definition. Screenshot → score against the card → fix every FAIL → re-render. Iterate until every criterion passes; do not stop at "looks fine". Quality wins over cycle-counting — but each cycle must fix named FAILs, never wander.
- When a criterion passes, stop polishing it. Boundaries cut both ways: no iteration past the bar, none short of it.
- Learn from every pass: what failed and why goes in one line of the report, so the next first-draft starts higher.

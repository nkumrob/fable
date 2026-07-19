# Craft notes — sectioning & structure lessons

Durable design lessons learned by building reference-caliber pages. Newest at top.

## 2026-07-19 — Sectioning craft from the motionsites "Jack 3D Creator" build
Built the full spec (Vite + React + Tailwind + Framer Motion) in `jack-portfolio/` to see what that caliber looks like. The transferable lessons (apply to STATIC/non-motion sites too — it's the structure, not the animation, that's great):

- **Scale contrast is the whole game.** Hero type at 14–17.5vw (fills width edge to edge), section headings at ~12vw, body ~1rem. Enormous jumps. My prior builds capped headings at ~5rem — timid. Push scale contrast far harder.
- **Hero = one giant type statement + one bold focal subject, overlapping, corners anchored.** The subject bursts *through* the headline; nav pinned top, descriptor + CTA pinned bottom corners; no empty middle.
- **Alternate section grounds for rhythm** — dark → dark → white → dark. A white break resets the eye. Don't run monotone-dark the whole page.
- **Numbered editorial list** for services/features/process — huge index number, name, description, hairline divider. Dense, scannable, confident. (Note: legit as content structure; distinct from the banned *decorative* "01/02" section-kicker furniture.)
- **Asymmetric image grids (40/60) inside labeled cards** — big number + category + name + CTA header over a 2-col image grid. Strong showcase pattern that needs no motion.
- **One consistent radius + type scale everywhere** (rounded 40–60px, clamp() scales tied to vw) = coherence. This is token discipline made visible.
- **Corner decorative anchors** (small 3D objects in the 4 corners) add personality to an otherwise plain centered section without clutter.

Caveat honored-to-spec, not endorsed: the spec's CONTACT button used a magenta/purple gradient — a fable-banned tell. Built it to spec here; in own designs, swap for the committed brand accent.

Biggest takeaway for my own work: **ambition of scale + confidence of sectioning.** The design reads premium because of huge type, bold alternating structure, and one coherent system — not because of the motion.

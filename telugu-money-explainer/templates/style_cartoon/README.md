# Cartoon story style (current main style, Dec 19 2026)

Demo: `cartoon_demo.html` (10 s cotton: trader offers ₹6,800 → farmer close-up shock "MSP ₹7,710 కదా?!" → calculator in hand
₹8,190 నష్టం → "దళారీ దెబ్బ!" stamp). Assets go in `a/` next to it (see repo `demo-assets/cartoon/`).
Render: `node render.mjs /abs/cartoon_demo.html /home/user/media/out 10 2`, then concat the parts.

## Making characters (Nano Banana 3)
1. `nb3.ts out.png 2:3 1 "<character> ... $STYLE"` — full body, transparent.
2. `nb3edit.ts base.png out.png - 1 "Edit: change ONLY his mouth so it is open mid-speech ... keep everything identical"` for talk,
   same for blink (eyes closed); a close-up bust with an emotion (4:3), then its talking variant from the bust.
3. In HTML stack variants and show the variant only over the head with `clip-path: inset(0 0 66% 0)` so the body never jumps.
STYLE = "flat 2D vector cartoon illustration for a Telugu village explainer animation, clean bold dark-brown outlines of even width,
simple flat cel shading, warm saturated colours, friendly rounded proportions, big round expressive eyes with white sclera, no text".
Background: 21:9 empty scene (sky, palms, crop field, dirt path at bottom for characters to stand on).

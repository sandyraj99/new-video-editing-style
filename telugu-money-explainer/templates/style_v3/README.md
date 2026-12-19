# Style v3 "పల్లె పుస్తకం" (textbook + notebook mix) — demo, Dec 19 2026, awaiting user approval

One world, several looks: old Telugu school-textbook illustration (2.5D parallax + pop-up characters) →
page turn → khata notebook handwriting (costs) → phone on the notebook (market-rate chat + calculator) →
real ₹500 notes on the notebook (income minus cost) → result. Same recurring character in every scene.

- `cotton_demo.html`: deterministic page; animations are Web Animations created paused, `window.at(t)` sets time.
  Assets expected in `a/` next to it (village.jpg, farmer.png, woman.png, cottonrow.png).
- Render: `node render_v3.mjs /abs/path/demo.html /home/user/media/out 15 2` then concat the parts.
- Illustrations: `nb3.ts` (Nano Banana 3, 2K, TRANSPARENT for characters). Style line used:
  "hand-painted illustration from an old 1980s Andhra Pradesh state school textbook (Telugu vachakam), soft gouache
  and watercolour on slightly yellowed paper, gentle ink outlines, muted natural greens, earthy browns, warm ochre,
  nostalgic, simple and charming, flat 2D, no text".
- Fonts: Ramabhadra (titles), Gurajada (handwritten Telugu), Kalam 700 (handwritten numbers), Noto Sans Telugu (UI).
- 3D gotcha: anything moving in front of the notebook needs translateZ(>0) or it sorts behind the sheet.
- Asset URLs: see /MEDIA.md.

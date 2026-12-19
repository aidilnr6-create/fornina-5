# DESIGN.md: Flowers for Nina

Decision ledger. One line per choice, so nothing is a default by accident.

## Reading
Reading this as: a single-recipient personal gift page (one visitor, one sitting), in a candlelit obsidian-gallery language, dial ENERGY 2 / RHYTHM 2 / MOTION 3.

- **ENERGY 2**: quiet typography around one loud object (the bouquet). The page says hello with a single button, not a wall of sections.
- **RHYTHM 2**: three acts (bouquet, garden, heart) that change composition, but share one frame: black stage, thin corner controls.
- **MOTION 3**: motion is the product. The bouquet assembles, the camera orbits, butterflies carry light, flowers re-form into a heart, so a pause control exists in every phase.

## Palette (2 cores + 1 accent)
- **Obsidian `#000000`**: the reference video's pure black void; makes colored text-glyph petals glow without any light source.
- **Bone ink `#fbf4f7` / `#d8c7cf`**: warm off-white copy that stays calm against saturated pinks.
- **Rose accent `#f294b8`**: pulled from the lily petals; used only for eyebrow labels, the focus border, and the active mode fill.
- **Morpho blue `#1876f8`**: reserved for the butterfly geometry, so its blue reads as a living character, not UI chrome.
- **Focus ring `#7cd4ff`**: deliberately outside the palette so keyboard focus is never confused with a pink accent.

## Typography
- **Cormorant Garamond**: the personal note and the intro headline. A high-contrast serif signals a handwritten card, not a product page.
- **JetBrains Mono (UI + glyph atlas)**: the petals are literally built from monospace glyph cells, so the interface shares the artwork's own typeface. It is the subject, not a "tech" costume; the atlas needs a fixed advance width to tile without seams.
- **Sizes**: only two families and four sizes (eyebrow mono 0.72-0.78rem, UI mono 0.75-0.88rem, serif headline clamp, serif body clamp). No display-scale type.

## Layout
- **Full-bleed canvas, HUD floating**: the artwork is the page. Every control sits in a corner so it never crosses the bouquet.
- **Top bar**: dedication left, utility buttons right (`Tutup/Baca Pesan`, `Musik`, `Jeda Gerak`), all >= 44px.
- **Bottom bar**: one contextual action per act. Bouquet shows the hint plus `Mekarkan Semua Bunga`; garden and heart show the mode switcher (`Kembali ke Buket`, `Taman`, `Love`).
- **Note card**: bottom-center on narrow screens (keeps the heart above it), docked right at >= 1100px (keeps the heart's silhouette whole). The same breakpoint shifts the bottom nav and the heart camera so the composition is centered in the left pane.
- **Landmarks**: `<h1>` is a permanent screen-reader title; `<main>` wraps only the stage; `<header>` and `<nav>` are `<main>`'s siblings, so heading order never breaks when the intro unmounts.

## Radius, border, elevation
- **Pills (999px)**: only the two primary actions (`Buka Buket`, `Mekarkan Semua Bunga`). They are the only irreversible steps, so they get the roundest shape.
- **6px**: utility and mode buttons. Keeps secondary controls looking secondary.
- **10px**: note card. A reading surface, not a control.
- **Hairline border `rgba(244,206,220,0.24)`**: the whole UI is one border weight; hierarchy comes from the active border color, not from shadow.
- **Blur on one element only** (note card, `backdrop-filter: blur(10px)`): the card floats above a moving field of glyphs and needs to stay readable.
- **No glow, no gradient backgrounds**: light belongs to the flowers.

## Motion & accessibility
- **Why it moves**: assembly (act 1), parallax orbit (act 2), re-formation (act 3) are the narrative, not decoration.
- **Pause everywhere**: `Jeda Gerak` freezes time-driven motion (auto-orbit, wing flap, sway, particles, transitions) while manual drag and zoom still work. Any act change resumes automatically.
- **Reduced motion**: `prefers-reduced-motion` replaces transitions with short fades, disables sway and auto-orbit, and calms the wing flap.
- **Butterfly**: wings rest in a raised V (base tilt 0.86 rad) instead of flapping through horizontal, so the Morpho silhouette stays readable from eye level.

## Copy rules
- Indonesian, second person, lowercase-casual ("kamu"), no em dashes.
- Microcopy names real gestures (`Geser`, `Zoom`, `Klik`) and matches what the canvas actually does.

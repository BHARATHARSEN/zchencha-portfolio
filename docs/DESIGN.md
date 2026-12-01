# A creator’s reel

A portrait starts inside a frame and expands to fill the screen with the first scroll. The crop, the marquee and the reel track use the framing and movement of an edit. The mobile layout gives the portrait its own block and gives each reel card a visible leading edge to swipe toward.

## Art direction

The palette uses ink `#0B0B0C`, surface `#141416`, bone `#F2EFE9`, muted `#8A867F` and signal orange `#FF5B1F`. Orange marks actions, progress and the film band. Portrait tones stay warm. The waveform still supplies the gallery’s concentrated color.

Geist sets the wordmark, controls and body. Instrument Serif carries the second line of the display headings. The wordmark scales from 16vw on small screens to 12vw on desktop, capped at 174px. Captions and controls start at 12px. Body copy starts at 16px on phones and 17px for main section copy on desktop. Larger sections share a capped 1280px measure and responsive gutters.

- Hero uses a two-column title and portrait spread. Mobile stacks the type, actions and portrait.
- About pairs readable copy and sample stats with window light.
- Reels mix portrait and widescreen posters at their original aspect ratios.
- Work uses an editorial index with a still on focus and hover. Mobile puts the still above each row.
- Gallery resolves scattered stills into four frames. Its static arrangement uses the same four images.
- Socials, contact and footer give the page a quieter finish with readable destinations.

## Motion

The loader overlaps its 1.15-second counter with the 0.55-second wipe to stay within 1.6 seconds. The masked hero entrance uses `power4.out` and 30ms staggering. The 28-second marquee responds to wheel velocity while it is in view. The hero, about and gallery pins use one-second catch-up over 120%, 160% and 150% of the viewport respectively. Reel travel follows the difference between the track and its viewport. The route curtain spends 300ms on each side of navigation. Reduced motion uses a 140ms opacity handoff.

Pointer motion is scoped to fine pointers. The short press spring uses 420 stiffness and 28 damping. Native focus outlines use signal orange. A visitor can read the whole site with reduced motion or scripting off.

## Theme variants

Editorial uses paper, thin rules and a Fraunces masthead. Neon pairs a mono signal grid with cyan outlines and an Unbounded headline. Film uses warm contrast, a contact-sheet border and sprocket details. Brutalist sets yellow against a visible grid with Archivo. Aurora uses violet and teal gradients with soft frames. The themes share the same type hierarchy, section order and image captions. Their palettes, image slots and motion rules are recorded in [Site themes](THEMES.md).

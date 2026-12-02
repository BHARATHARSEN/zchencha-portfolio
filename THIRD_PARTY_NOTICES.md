# Third-party notices

The design and implementation patterns ported from **Sarang Next.js cinematic portfolio** are licensed under the MIT License.

Copyright (c) 2025 Sarang

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Geist and Instrument Serif are distributed under the SIL Open Font License 1.1. Next.js self-hosts the selected Google Fonts subsets. Lenis is distributed under the MIT license. GSAP, ScrollTrigger, Flip and SplitText use the GSAP Standard License.

## Interface and animation components

- [shadcn/ui](https://github.com/shadcn-ui/ui), MIT, copyright shadcn. The Button and Separator use the registry component conventions. Dialog uses a native top-layer implementation with the shadcn content slot.
- [Kokonut UI Slide Text Button](https://kokonutui.com/docs/components/slide-text-button), MIT, copyright Kokonut Labs. The header adapts the shared-grid text swap.
- [Motion](https://github.com/motiondivision/motion), MIT. Used for press, focus, menu and toast motion.
- [Radix UI Slot](https://github.com/radix-ui/primitives), MIT. Used by the shadcn Button adaptation.

Licensed MIT components are subject to the permission and warranty terms above.

## Theme variants

- [React Bits LetterGlitch](https://reactbits.dev/r/LetterGlitch-TS-TW), MIT with Commons Clause. The theme adapts the changing character grid into a small Canvas 2D layer. The adaptation uses a 30 fps GSAP ticker, a 1.5 DPR cap and a static frame for reduced motion. It omits the upstream WebGL pipeline, pointer interaction and full-screen effects.
- [GSAP CustomEase and ScrambleText](https://gsap.com/docs/v3/Plugins/), GSAP Standard License. Theme motion supplies local ease paths and uses a limited set of scramble glyphs for Neon.
- Fraunces, Instrument Sans, Unbounded, JetBrains Mono, Cormorant Garamond, IBM Plex Mono, Archivo and Sora use the SIL Open Font License 1.1 and are self-hosted through Next Font. The Latin WOFF2 files came from Google Fonts. Copyright and license notices are included with each typeface in `src/themes/fonts/`.

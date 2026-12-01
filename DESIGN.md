# Design system

## Creative direction
A precise, light editorial portfolio: architectural rules, an understated pixel mark, technical annotations, and large typography frame real engineering work. The hero pairs a compact editorial introduction with a wide, explanatory system map rather than a floating metrics dashboard. Project sections read as a curated exhibition; each interface illustration is grounded in a described deliverable. The work has been anonymized and no client company names are presented.

Three directions considered:
1. **Signal / grid** — white canvas, disciplined blue system maps, editorial type, and small mono labels. Selected: it directly reflects the documented voice, routing, and research systems.
2. **Ink / dossier** — monochrome case notes, almost no blue, and static printed-paper compositions. Credible, but it would understate the interactive engineering work.
3. **Kinetic / pixel** — larger pixel transitions and a stronger motion-led opening. Distinctive, but too game-like and less legible for a professional portfolio.

## Tokens
- Color: white `#FFFFFF` (dominant), black `#000000`, blue `#0057FF`, sky blue `#38BDF8`. Muted text and rules use opacity or tints of these colors only.
- Typography: Manrope for display and interface copy; DM Mono for metadata and technical annotations.
- Spacing: 4px base rhythm; component spacing 8/12/16/24/32/48/64px; section padding scales from 78px to 144px.
- Grid: centered 1160px content composition within a 1320px max viewport shell; five subtle vertical hero rules; project detail uses a 0.85:1.15 editorial split.
- Borders: 1px black at 11% opacity, stronger rule black at 20% opacity; square corners by default, small square-cut technical nodes, no decorative pill system.
- Iconography: small inline, stroked SVG symbols and CSS geometry. No emoji or third-party logo marks.

## Behavior and motion
- Micro-interactions: 160–200ms; component transitions: 200–300ms; small illustration cycles: 1.1–2.2s, transform/opacity only.
- Easing: `cubic-bezier(.2,.75,.25,1)` for entrances and `cubic-bezier(.65,0,.35,1)` for in-out movement.
- A keyboard-operable flow control advances the hero’s lead-routing map through its documented stages; the voice waveform supports the conversational system demo. Accordion reveals only the selected answer. Navigation opens a full-screen mobile panel. The contextual pointer ring supplements rather than replaces the native cursor.
- Honor `prefers-reduced-motion`; keep content readable and controls available without animation. No scroll hijacking, cursor replacement, or interaction gate.

## Responsive rules
- Desktop: editorial introduction, wide technical hero map, asymmetric project copy and system visual.
- Tablet: tighten gaps and type while preserving the systems-first hierarchy.
- Mobile: stacked introduction and diagram; vertical content; navigation opens to a full-screen menu; adjust diagram scales and text to avoid clipping. Minimum main content gutters: 16px at 320px, 20px at standard mobile sizes.

## Accessibility
Semantic landmarks and headings, meaningful labels for system illustrations, keyboard-accessible nav/accordion/legal dialog, visible focus styles, reduced-motion support, high-contrast text, and tap targets sized for mobile. No location claims are made unless the source material verifies the location; the India label indicates legal jurisdiction in the research demonstration, not a client address.

## Prohibited patterns
No client company names or logos; invented client locations, outcomes, and partnerships; unverified metrics; unrelated hues; purple/pink/green/orange/beige/brown; generic feature-card grids; floating vanity dashboards; gradients on headings; glass; meaningless metrics; stock illustrations; emoji; excessive roundness; motion that delays reading or navigation.

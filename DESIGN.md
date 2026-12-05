---
name: DenkiLab
description: A three-developer software studio presented as a high-voltage lab.
colors:
  current-yellow: "#ffda0a"
  carbon-black: "#0b0b0a"
  insulated-panel: "#141413"
  graphite: "#1f1f1e"
  bus-line: "#2d2d2a"
  input-line: "#353532"
  off-white: "#f3f2ec"
  ash: "#aeaca3"
  arc-core: "#fffdf0"
  fault-red: "#ec5b51"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.35rem, 5.4vw, 5.25rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.4vw, 4rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 1.35vw, 1.3rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 125"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.08em"
    fontFeature: "'tnum' 1"
  kanji:
    fontFamily: "Denki Kanji, Hiragino Sans, Yu Gothic, Noto Sans CJK JP, sans-serif"
    fontSize: "clamp(7rem, 19vw, 17rem)"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "-0.04em"
rounded:
  square: "0px"
  plate: "2px"
spacing:
  hairline: "1px"
  module: "24px"
  gutter: "32px"
  cage: "56px"
  band: "80px"
  section: "96px"
  section-lg: "128px"
components:
  button-primary:
    backgroundColor: "{colors.current-yellow}"
    textColor: "{colors.carbon-black}"
    typography: "{typography.label}"
    rounded: "{rounded.plate}"
    padding: "0 24px"
    height: "52px"
  button-ink:
    backgroundColor: "{colors.carbon-black}"
    textColor: "{colors.current-yellow}"
    rounded: "{rounded.plate}"
    padding: "0 24px"
    height: "52px"
  panel-module:
    backgroundColor: "{colors.carbon-black}"
    textColor: "{colors.off-white}"
    rounded: "{rounded.square}"
    padding: "24px 24px 28px"
  panel-module-hover:
    backgroundColor: "{colors.insulated-panel}"
  card-project:
    backgroundColor: "{colors.insulated-panel}"
    textColor: "{colors.off-white}"
    rounded: "{rounded.square}"
    padding: "32px"
  input:
    backgroundColor: "{colors.carbon-black}"
    textColor: "{colors.off-white}"
    rounded: "{rounded.square}"
    padding: "8px 12px"
    height: "40px"
  band:
    backgroundColor: "{colors.current-yellow}"
    textColor: "{colors.carbon-black}"
  slab:
    backgroundColor: "{colors.carbon-black}"
    textColor: "{colors.off-white}"
    rounded: "{rounded.plate}"
    padding: "clamp(1.5rem, 3vw, 2.5rem)"
---

# Design System: DenkiLab

## Overview

**Creative North Star: "The High-Voltage Lab"**

The studio is shown as a lab under tension: a carbon-black bench, a faint Faraday-cage grid, and the logo's yellow used as live current. Yellow appears in two registers only: thin and charged (the arc, a terminal, a pilot light, a 2px current line), or as whole drenched bands where the page closes. Everything between is off-white type on carbon, with hairline rules doing the structural work that cards and shadows do elsewhere.

Type carries the voltage. One variable family, Archivo, spans the whole system on its width axis: expanded black uppercase for display and headings, normal width for reading text. Equipment labels (small, tracked, tabular) appear only where they carry a datum: a stack on a rating plate, a team size, an office. Surfaces read as schematic parts, not rendered objects: electrodes are line drawings with a yellow terminal, services are breaker modules with a lever and a pilot light. Corners are square or nearly so.

Motion is compositor-only and sparse. The only continuous motion lives in the hero (the three.js scene on desktop with a fine pointer, an opacity flicker on the still SVG arc elsewhere); everything else moves once on entry or responds to hover. Reduced motion stops all of it.

**Key Characteristics:**
- Carbon ground, off-white type, yellow as current.
- Archivo on the wdth axis: 125 for display, 112 for emphasis, 100 for text.
- Hairline borders (1px) and 1px-gap panels instead of card shadows.
- Square to 2px corners everywhere; the pilot light is the only circle.
- Hazard stripes as section dividers around the yellow band.
- No glass, no gradient text, no infinite motion outside the hero.

## Colors

A near-monochrome warm carbon scale with one saturated electric yellow.

### Primary
- **Current Yellow** (#ffda0a): the logo's yellow as electricity. The arc body, electrode terminals, pilot lights on hover, the top current line of a module, the live word of the hero title, the primary button, the kanji, link accents, focus outlines, selection, caret. Also the full background of the closing contact band.

### Neutral
- **Carbon Black** (#0b0b0a): the page ground, the module background, the form slab, the text color on yellow.
- **Insulated Panel** (#141413): cards and the hovered module; the About section sits on it at 40%.
- **Graphite** (#1f1f1e): secondary fills (media placeholders, code) and the engraved footer signature.
- **Bus Line** (#2d2d2a): every hairline border and the 1px gaps of the services panel.
- **Input Line** (#353532): form field strokes.
- **Off-White** (#f3f2ec): primary text, the electrode line work and the breaker housing with its printed I/O markings (at 50-70% opacity). The cage grid is this color at 4.5%.
- **Ash** (#aeaca3): secondary text, descriptions, equipment labels.
- **Arc Core** (#fffdf0): the white-hot core stroke of the arc, nowhere else.
- **Fault Red** (#ec5b51): form validation errors only.

### Named Rules
**The Current Rule.** Yellow is either a thin live line or a whole drenched band. It is never a tinted card, a soft wash behind content, or a gradient.

**The Ink-on-Yellow Rule.** On the yellow band, text is Carbon Black (secondary copy at 78%, labels at 70%, rules at 25%); the office map is inked Carbon at 90%. Never off-white on yellow.

## Typography

**Display Font:** Archivo variable, wdth 125 (with system-ui, sans-serif)
**Body Font:** Archivo variable, wdth 100 (with system-ui, sans-serif)
**Kanji Font:** Denki Kanji, a 2-glyph subset (電気) at weight 900

**Character:** One family stretched to two voices: a wide, black, uppercase engineering-plate display and a plain, legible text face. The expansion is the brand; contrast comes from width and weight, not from a second family.

### Hierarchy
- **Display** (800, clamp(2.35rem, 5.4vw, 5.25rem), 0.92, uppercase, balanced wrap): the hero title only, centered between the electrodes; the live phrase is yellow.
- **Headline** (800, clamp(2rem, 4.4vw, 4rem), 0.92, uppercase): section titles, left-aligned in the section head. The contact band uses clamp(2.25rem, 4.2vw, 4rem).
- **Title** (800, clamp(1.1rem, 1.35vw, 1.3rem), 1.1, uppercase, wdth 125): service module titles. Card titles use the display treatment at 1.5-1.875rem.
- **Emphasis** (700, wdth 112): readout values, contact links, partner names, button text.
- **Body** (400, 1.0625rem, 1.6, max 48-62ch): section descriptions and paragraphs in Ash. Hero subline 1-1.2rem at 1.55, max 46ch.
- **Label** (600, 0.75rem, 0.08em, uppercase, tabular figures): equipment labels in Ash; yellow on a module rating plate.
- **Signature** (display treatment, clamp(3rem, 13.2vw, 13rem), 0.8, Graphite): the full-width DenkiLab name engraved at the foot of the footer.

### Named Rules
**The Data-Plate Rule.** A label appears only where it names a value next to it (a stack, a team size, an office, a tag). Never as a decorative kicker above a heading.

**The One-Family Rule.** Every Latin string is Archivo; voice changes through the wdth axis (125 / 112 / 100) and weight, never through a second typeface.

## Layout

A centered container (max 1400px, 2rem side padding) on a full-bleed carbon ground. Sections breathe at 96px vertical padding (128px from md); the yellow contact band at 80px (112px from md). Section heads are a two-column grid at lg (7fr title / 5fr description, aligned to the bottom) closed by a hairline, then content after 40-56px.

The hero is a full-viewport stage: a masked 56px cage grid behind, two electrodes entering from the screen edges, the arc band (220-340px tall, full screen width) anchored behind the title, and a readout row pinned to the bottom (three facts and a wider stack cell divided by hairlines). Below 768px the arc moves under the title and the readout becomes two columns.

The services panel is a 4-column grid with 1px gaps showing the Bus Line color as rules (2 columns below 1024px, 1 below 640px). Content grids use 24px gaps (32px from md). The About and Contact sections split 5/7 on a 12-column grid at lg.

## Elevation & Depth

Flat. Depth comes from tonal steps (Carbon to Insulated Panel) and hairlines, not shadows. Shadows exist only as responses or as the one physical object on the yellow band.

### Shadow Vocabulary
- **Button charge** (`box-shadow: 0 10px 34px -10px hsl(51 100% 52% / 0.7)`): primary button on hover, a yellow discharge under the plate.
- **Card lift** (`box-shadow: 0 1px 2px hsl(60 4% 2% / 0.4), 0 12px 28px -8px hsl(60 4% 2% / 0.55), 0 0 0 1px hsl(51 100% 52% / 0.08)`): project and post cards on hover/focus, with a 2px rise.
- **Slab** (`box-shadow: 0 30px 60px -30px hsl(60 4% 4% / 0.55)`): the black form slab resting on the yellow band.
- **Pilot glow** (`box-shadow: 0 0 10px 2px hsl(51 100% 52% / 0.6)`): a lit pilot light.

### Named Rules
**The Flat-At-Rest Rule.** Nothing casts a shadow at rest except the slab on yellow. Lift, glow and charge are hover or state responses.

## Shapes

Square by default. The theme radius is 2px (plate) and applies to buttons, the services panel frame and the slab; cards, tags and inputs resolve to 0. Borders are 1px Bus Line hairlines; panels use 1px grid gaps to draw rules. The one dashed line is the 1px Bus Line rule above a module's rating plate. Hazard stripes (-45deg, 14px yellow / 14px carbon, 14px tall) frame the yellow band top and bottom. The only round form is the 8px pilot light; the breaker housing has 3px corners and its slot 2px.

## Components

### Buttons
Tactile plates that press.
- **Shape:** plate corners (2px), min height 52px (40px compact in the header), 24px horizontal padding.
- **Primary:** Current Yellow plate, Carbon text, 0.875rem bold uppercase at wdth 112, trailing arrow icon.
- **Hover / Focus:** rises 2px, yellow charge shadow, arrow advances 3px; press scales to 0.98; focus is a 2px off-white outline offset 3px.
- **Ink:** Carbon plate with yellow text, for use on the yellow band.
- **Text link:** bold label with a 2px underline drawn at 25% that extends to full width on hover; the quiet variant starts at 0 (nav, footer, contacts).

### Cards / Containers
- **Corner Style:** square (0).
- **Background:** Insulated Panel with a 1px Bus Line border; media sits flush at the top over a hairline, Graphite placeholder.
- **Shadow Strategy:** flat at rest; card lift on hover/focus, border goes yellow at 60%, a faint yellow wash appears from the top, media zooms to 1.03.
- **Internal Padding:** 24px (32px from md on project cards).
- **Tags:** bordered square chips using the label style.

### Inputs / Fields
- **Style:** 40px tall, square, 1px Input Line stroke on Carbon, Ash placeholder, medium-weight label above.
- **Focus:** 2px yellow ring with a 2px offset.
- **Error:** Fault Red message below, linked by aria-describedby.

### Navigation
Fixed header, 64px (80px from md), carbon at 90% with a hairline under it, no blur. Logo plus the DenkiLab name in display style. Links are small Ash quiet links that turn off-white with a drawn underline; a compact primary button closes the row. On mobile, the menu unfolds by grid-row transition into display-style links divided by hairlines and a full-width primary button.

### Breaker Panel (signature)
The services as eight breaker modules in a hairline panel. Each module reads top to bottom like the real part: a toggle housing (36 x 64px, 1.5px Off-White stroke at 50%) with a printed I above and O below a slot that holds the lever, a pilot light beside it, an expanded uppercase title, a description, and at the foot, under a dashed rule, a yellow rating plate naming the stack. No icon: the breaker is the module's only figure. At rest the lever sits on O. On hover (fine pointers only): the module steps to Insulated Panel, the lever snaps up to I and turns yellow with a slight overshoot, the I marking turns yellow, the pilot lights, and a 2px yellow current line draws across the top.

### Plasma Arc Stage (signature)
Two schematic electrodes (insulator discs, rod, yellow terminal) enter from the screen edges with a plasma arc between them behind the title. Desktop with a fine pointer replaces them with a three.js scene covering the hero (loaded on demand, never on phones): chrome sphere electrodes on ribbed porcelain insulators with real environment reflections, a 3D Faraday cage (floor and back-wall grid lit by the arc), a constantly regenerating lightning arc with branches (Line2 cores, bloom post-processing), a GPU plasma vortex of particles swirling around the arc and sparks that spray from the contacts and bounce on the floor. The electrodes slide in on load and the first strike fires with a flash and camera shake; the camera follows the pointer, a bolt chases the cursor from the nearest electrode, a click fires a strike, and hovering the primary button overcharges the arc. Render budget: about 1.1 megapixels, a quarter less if frames slow down, paused offscreen. Phones and reduced motion get a still SVG arc spanning terminal to terminal, in layers: a stepped glow of three widening, fading yellow strokes (7 / 14 / 26px at 18 / 9 / 5%, roughly halved on phones), branches as 1px pale-yellow lines, a 4px yellow body and a 1.5px Arc Core center, all non-scaling strokes, with an opacity flicker. No blur filters. The live title phrase powers on once like a tube.

### Closing Band
A full-bleed Current Yellow section between two hazard stripes: Carbon headline and description, then, under a 25% Carbon rule, the contact details (a definition list of label and quiet link) beside the office map (a 9.5rem column, inked Carbon at 90%) with the Nice-Milano connection; the two stack on phones (map capped at 18rem). The contact form sits on a Carbon slab in the wider column.

## Do's and Don'ts

### Do:
- **Do** use Current Yellow (#ffda0a) as a thin live element or as a whole band, nothing in between.
- **Do** set display and headings in Archivo at wdth 125, weight 800, uppercase, line-height 0.92.
- **Do** draw structure with 1px Bus Line (#2d2d2a) hairlines and 1px-gap panels.
- **Do** keep corners at 0 or the 2px plate radius.
- **Do** restrict equipment labels to places where they name a real value.
- **Do** animate only transform and opacity, and stop everything under prefers-reduced-motion.
- **Do** keep WebGL and continuous motion in the hero, desktop and fine pointer only.

### Don't:
- **Don't** use glass, backdrop blur or gradient text.
- **Don't** add rounded pills or large radii to new surfaces.
- **Don't** put off-white text on the yellow band.
- **Don't** add a second Latin typeface; vary the wdth axis instead.
- **Don't** run infinite animations outside the hero arc.
- **Don't** add 3D effects on mobile.

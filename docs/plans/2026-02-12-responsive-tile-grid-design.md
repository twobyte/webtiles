# Responsive Tile Grid Redesign

## Goal

Rebuild the TwoByte homepage tile grid as a responsive, full-viewport experience using Vite + React. Keep the same visual identity — colored geometric tiles with animated shape cycling over a dark noise background — while making it adapt to any screen size.

## Stack

- **Vite + React** in a new subfolder (`/v4/app/`)
- No UI libraries. Minimal dependencies.
- References existing assets (fuzz2.gif, twobyte.png) from the parent directory.

## Grid

- **Tile size:** 80×80px (fixed, same as original)
- **Columns:** `Math.ceil(window.innerWidth / 80)` — fills the viewport width
- **Rows:** `Math.ceil(window.innerHeight / 80)` — fills the viewport height
- **Recalculates** on window resize
- **Bleeds off edges** so no gaps appear at viewport boundaries

## Colors

Five colors defined as CSS custom properties on `:root`:

```css
:root {
  --tile-blue: #18A3FF;
  --tile-pink: #DB2967;
  --tile-orange: #FF900A;
  --tile-green: #32C84E;
  --tile-yellow: #FFCD39;
}
```

- Shuffled into a random order on each page load
- Each tile has a **foreground color** and a **background color** (offset +2 in the shuffled array)
- React reads the CSS variables via `getComputedStyle` at startup

## Color Pattern Algorithm

Produces random rectangular blocks of color, layered to create the geometric block aesthetic.

1. Shuffle the 5 colors
2. Initialize all tiles to color index 0
3. Place 8–15 random rectangles (count scaled to grid size):
   - Width: 2–4 tiles
   - Height: 2–4 tiles
   - Position: random (clipped at grid edges)
   - Color: random from the 5
4. Later rectangles overwrite earlier ones, creating layered regions
5. Each page load generates a unique pattern

## 27 Geometric Shapes

Each tile renders a foreground div clipped to one of 27 shapes, sitting on a background-colored tile div.

### Shape definitions (clip-path values)

**Column 1 — Corner shapes:**

| # | Shape | clip-path |
|---|-------|-----------|
| 0 | Full square | `polygon(0 0, 100% 0, 100% 100%, 0 100%)` |
| 1 | Triangle BR | `polygon(100% 0, 100% 100%, 0 100%)` |
| 2 | Triangle BL | `polygon(0 0, 100% 100%, 0 100%)` |
| 3 | Triangle TL | `polygon(0 0, 100% 0, 0 100%)` |
| 4 | Triangle TR | `polygon(0 0, 100% 0, 100% 100%)` |
| 5 | Quarter-circle TL | `circle(100% at 0 0)` |
| 6 | Quarter-circle TR | `circle(100% at 100% 0)` |
| 7 | Quarter-circle BR | `circle(100% at 100% 100%)` |
| 8 | Quarter-circle BL | `circle(100% at 0 100%)` |

**Column 2 — Centered/edge shapes:**

| # | Shape | clip-path |
|---|-------|-----------|
| 9 | Full circle | `circle(50% at 50% 50%)` |
| 10 | Donut quarter TR | SVG clipPath (evenodd fill-rule) |
| 11 | Donut quarter TL | SVG clipPath (evenodd fill-rule) |
| 12 | Donut quarter BR | SVG clipPath (evenodd fill-rule) |
| 13 | Donut quarter BL | SVG clipPath (evenodd fill-rule) |
| 14 | Triangle up | `polygon(50% 0, 100% 100%, 0 100%)` |
| 15 | Triangle right | `polygon(0 0, 100% 50%, 0 100%)` |
| 16 | Triangle down | `polygon(0 0, 100% 0, 50% 100%)` |
| 17 | Triangle left | `polygon(100% 0, 100% 100%, 0 50%)` |

**Column 3 — Compound shapes:**

| # | Shape | clip-path |
|---|-------|-----------|
| 18 | Octagon | `polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%)` |
| 19 | Square minus right quarter | 5-point polygon |
| 20 | Square minus bottom quarter | 5-point polygon |
| 21 | Square minus left quarter | 5-point polygon |
| 22 | Square minus top quarter | 5-point polygon |
| 23 | Rectangle top half | `polygon(0 0, 100% 0, 100% 50%, 0 50%)` |
| 24 | Rectangle right half | `polygon(50% 0, 100% 0, 100% 100%, 50% 100%)` |
| 25 | Rectangle bottom half | `polygon(0 50%, 100% 50%, 100% 100%, 0 100%)` |
| 26 | Rectangle left half | `polygon(0 0, 50% 0, 50% 100%, 0 100%)` |

### Donut shapes

The 4 donut quarter shapes require SVG `<clipPath>` elements with `clip-rule="evenodd"`. Each combines an outer quarter-circle path with an inner circle cutout. Defined once in an SVG `<defs>` block, referenced via `clip-path: url(#donut-tr)`.

## Animations

### Initial reveal
- All tiles start at `opacity: 0`
- Fade in with staggered delays (left-to-right, top-to-bottom, ~5ms between tiles)
- Overlay content fades in after tiles

### Hover
- **Mouse enter:** Cycle through shapes rapidly (80–100ms steps, 8–20 random steps), landing on a new random shape. Foreground color shifts to next in palette.
- **Mouse leave:** Background color transitions to +2 offset complement.
- Color transitions use CSS `transition` for smooth blending.

### Periodic scatter
- Every ~10 seconds, trigger a cascade across the entire grid
- Each tile starts its shape cycle with a random delay (0–500ms, based on distance from a random origin point) — creates a ripple/wave effect
- Each tile spins through 5–15 random shape steps and lands on a new shape

### Click
- Cycle the tile's foreground color to the next in the palette

## React Components

### `App`
- Calculates grid dimensions (cols × rows) from viewport size
- Manages the scatter animation timer (10s interval)
- Renders `ShapeDefs`, `TileGrid`, and `Overlay`

### `TileGrid`
- Receives cols, rows, scatter trigger
- Generates the color pattern (algorithmic rectangles)
- Renders a flat grid of `Tile` components
- Uses CSS Grid layout: `grid-template-columns: repeat(cols, 80px)`

### `Tile`
- Receives: foreground color, background color, initial shape index
- Renders background div + foreground div with clip-path
- Handles hover/click animations via local state + `useEffect`
- Shape cycling uses `setInterval` stepping through shape indices

### `Overlay`
- Logo image + cycling headline text + social links
- `position: absolute` over the grid
- `pointer-events: none` on container (tiles remain hoverable), `pointer-events: auto` on links
- Dark semi-transparent scrim behind text for legibility

### `ShapeDefs`
- Renders an inline SVG with `<defs>` containing the 4 donut `<clipPath>` elements
- Placed once in the DOM, referenced by all tiles that use donut shapes

## Responsive Overlay

### Desktop (≥880px)
- Logo: 3×3 tile area (240×240px), top-left
- Headlines: right of logo, spanning middle rows
- Social links: bottom footer

### Tablet (640–879px)
- Logo: 3×3, text wraps narrower

### Mobile (<640px)
- Logo: 2×2 tile area (160×160px), centered top
- Headlines: stacked below logo, centered, smaller font
- Social links: below headlines

## Background

- Body background: `#000000` with `fuzz2.gif` animated noise texture (existing asset, 108KB)
- Referenced from the parent directory: `url(../../images/layout/fuzz2.gif)` or copied into the app's public folder

## Performance

- `clip-path` swaps trigger compositing only — no layout or paint cost
- CSS `transition` on `background-color` is GPU-composited
- No canvas, no heavy JS animation loops
- Should handle 200+ tiles at 60fps comfortably
- `will-change: clip-path` on tile foreground elements if needed

## Content

- **Logo:** Existing `twobyte.png`
- **Headlines:** "ARTIST/DESIGNER/CODER DIGITAL COMMUNICATOR" and "SOLVING PROBLEMS WITH CREATIVITY AND PASSION" (cycling with fade)
- **Social links:** Twitter and LinkedIn (kept from original)
- **Email signup form:** Dropped

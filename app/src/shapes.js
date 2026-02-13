// ABOUTME: Defines the 27 geometric tile shapes as CSS clip-path values.
// ABOUTME: Shapes include squares, triangles, quarter-circles, donuts, octagon, and half-rectangles.

// All shapes use CSS clip-path: polygon(), circle(), or path().
// Donut shapes use path() with arc commands (hardcoded to 80px tile size).

const SHAPES = [
  // Column 1: Corner shapes
  'polygon(0 0, 100% 0, 100% 100%, 0 100%)',           // 0: Full square
  'polygon(100% 0, 100% 100%, 0 100%)',                 // 1: Right-angle triangle BR
  'polygon(0 0, 100% 100%, 0 100%)',                     // 2: Right-angle triangle BL
  'polygon(0 0, 100% 0, 0 100%)',                        // 3: Right-angle triangle TL
  'polygon(0 0, 100% 0, 100% 100%)',                     // 4: Right-angle triangle TR
  'circle(100% at 0% 0%)',                               // 5: Quarter-circle TL
  'circle(100% at 100% 0%)',                             // 6: Quarter-circle TR
  'circle(100% at 100% 100%)',                           // 7: Quarter-circle BR
  'circle(100% at 0% 100%)',                             // 8: Quarter-circle BL

  // Column 2: Centered/edge shapes
  'circle(50% at 50% 50%)',                              // 9: Full circle
  "path('M 0 0 A 80 80 0 0 1 80 80 L 40 80 A 40 40 0 0 0 0 40 Z')",    // 10: Donut quarter TR (center at BL corner)
  "path('M 80 0 A 80 80 0 0 0 0 80 L 40 80 A 40 40 0 0 1 80 40 Z')",   // 11: Donut quarter TL (center at BR corner)
  "path('M 80 0 A 80 80 0 0 1 0 80 L 0 40 A 40 40 0 0 0 40 0 Z')",     // 12: Donut quarter BR (center at TL corner)
  "path('M 0 0 A 80 80 0 0 0 80 80 L 80 40 A 40 40 0 0 1 40 0 Z')",    // 13: Donut quarter BL (center at TR corner)
  'polygon(0 100%, 50% 50%, 100% 100%)',                 // 14: Triangle up (apex at center, base at bottom)
  'polygon(0 0, 50% 50%, 0 100%)',                       // 15: Triangle right (apex at center, base at left)
  'polygon(0 0, 100% 0, 50% 50%)',                       // 16: Triangle down (apex at center, base at top)
  'polygon(100% 0, 100% 100%, 50% 50%)',                 // 17: Triangle left (apex at center, base at right)

  // Column 3: Compound shapes
  'polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%)', // 18: Octagon
  'polygon(0 0, 100% 0, 50% 50%, 100% 100%, 0 100%)',   // 19: Square minus right quarter
  'polygon(0 0, 100% 0, 100% 100%, 50% 50%, 0 100%)',   // 20: Square minus bottom quarter
  'polygon(0 0, 100% 0, 100% 100%, 0 100%, 50% 50%)',   // 21: Square minus left quarter
  'polygon(0 0, 50% 50%, 100% 0, 100% 100%, 0 100%)',   // 22: Square minus top quarter
  'polygon(0 0, 100% 0, 100% 50%, 0 50%)',               // 23: Rectangle top half
  'polygon(50% 0, 100% 0, 100% 100%, 50% 100%)',         // 24: Rectangle right half
  'polygon(0 50%, 100% 50%, 100% 100%, 0 100%)',         // 25: Rectangle bottom half
  'polygon(0 0, 50% 0, 50% 100%, 0 100%)',               // 26: Rectangle left half
]

export const SHAPE_COUNT = SHAPES.length

export default SHAPES

// ABOUTME: Generates algorithmic color patterns for the tile grid.
// ABOUTME: Places random overlapping rectangles of color to create geometric block regions.

export function generatePattern(cols, rows, colorCount) {
  const grid = new Array(cols * rows).fill(0)

  // Scale rectangle count to grid size
  const area = cols * rows
  const rectCount = Math.floor(8 + (area / 66) * 7)

  for (let i = 0; i < rectCount; i++) {
    const w = 2 + Math.floor(Math.random() * 3)
    const h = 2 + Math.floor(Math.random() * 3)
    const x = Math.floor(Math.random() * cols)
    const y = Math.floor(Math.random() * rows)
    const color = Math.floor(Math.random() * colorCount)

    for (let dy = 0; dy < h; dy++) {
      for (let dx = 0; dx < w; dx++) {
        const cx = x + dx
        const cy = y + dy
        if (cx < cols && cy < rows) {
          grid[cy * cols + cx] = color
        }
      }
    }
  }

  return grid
}

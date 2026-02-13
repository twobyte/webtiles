// ABOUTME: Reads tile color palette from CSS custom properties.
// ABOUTME: Provides shuffled color array and complementary offset logic.

const COLOR_VARS = [
  '--tile-blue',
  '--tile-pink',
  '--tile-orange',
  '--tile-green',
  '--tile-yellow',
]

function shuffle(array) {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export function getColors() {
  const style = getComputedStyle(document.documentElement)
  const palette = COLOR_VARS.map((v) => style.getPropertyValue(v).trim())
  return shuffle(palette)
}

export function complementIndex(colorIndex, paletteLength) {
  return (colorIndex + 2) % paletteLength
}

export function nextIndex(colorIndex, paletteLength) {
  return (colorIndex + 1) % paletteLength
}

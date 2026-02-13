// ABOUTME: Renders a full-viewport grid of animated tiles with algorithmic color pattern.
// ABOUTME: Calculates grid dimensions from window size and triggers periodic scatter animations.

import { useState, useEffect, useCallback, useRef } from 'react'
import Tile from './Tile'
import { getColors, complementIndex } from './colors'
import { generatePattern } from './pattern'
import { SHAPE_COUNT } from './shapes'

const TILE_SIZE = 80
const GRID_BORDER = 20
const SCATTER_INTERVAL = 10000

export default function TileGrid() {
  const [grid, setGrid] = useState(null)
  const [revealed, setRevealed] = useState(false)
  const paletteRef = useRef(null)
  const scatterCounter = useRef(0)
  const [scatterSignals, setScatterSignals] = useState(null)

  const buildGrid = useCallback(() => {
    const cols = Math.floor((window.innerWidth - GRID_BORDER * 2) / TILE_SIZE)
    const rows = Math.floor((window.innerHeight - GRID_BORDER * 2) / TILE_SIZE)

    if (!paletteRef.current) {
      paletteRef.current = getColors()
    }
    const palette = paletteRef.current
    const pattern = generatePattern(cols, rows, palette.length)

    const tiles = []
    for (let i = 0; i < cols * rows; i++) {
      const colorIdx = pattern[i]
      const bgIdx = complementIndex(colorIdx, palette.length)
      tiles.push({
        key: i,
        colorIndex: colorIdx,
        fgColor: palette[colorIdx],
        bgColor: palette[bgIdx],
        shapeIndex: Math.floor(Math.random() * SHAPE_COUNT),
      })
    }

    return { cols, rows, tiles, palette }
  }, [])

  // Build grid on mount and resize
  useEffect(() => {
    setGrid(buildGrid())

    let resizeTimeout
    const handleResize = () => {
      clearTimeout(resizeTimeout)
      resizeTimeout = setTimeout(() => {
        paletteRef.current = null
        setGrid(buildGrid())
      }, 200)
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      clearTimeout(resizeTimeout)
    }
  }, [buildGrid])

  // Staggered reveal
  useEffect(() => {
    if (grid && !revealed) {
      const timeout = setTimeout(() => setRevealed(true), 50)
      return () => clearTimeout(timeout)
    }
  }, [grid, revealed])

  // Periodic scatter
  useEffect(() => {
    if (!grid) return
    const interval = setInterval(() => {
      scatterCounter.current++
      const originCol = Math.floor(Math.random() * grid.cols)
      const originRow = Math.floor(Math.random() * grid.rows)
      const counter = scatterCounter.current

      const signals = grid.tiles.map((tile) => {
        const col = tile.key % grid.cols
        const row = Math.floor(tile.key / grid.cols)
        const dist = Math.abs(col - originCol) + Math.abs(row - originRow)
        return {
          delay: dist * 30 + Math.random() * 100,
          steps: 5 + Math.floor(Math.random() * 11),
          id: counter,
        }
      })
      setScatterSignals(signals)
    }, SCATTER_INTERVAL)

    return () => clearInterval(interval)
  }, [grid])

  if (!grid) return null

  return (
    <div
      className="tile-grid"
      style={{
        '--grid-cols': grid.cols,
        '--grid-rows': grid.rows,
      }}
    >
      {grid.tiles.map((tile, i) => {
        const col = i % grid.cols
        const row = Math.floor(i / grid.cols)
        const revealDelay = (row * grid.cols + col) * 5

        return (
          <div
            key={tile.key}
            style={{
              opacity: revealed ? 1 : 0,
              transition: `opacity 300ms ease ${revealDelay}ms`,
            }}
          >
            <Tile
              fgColor={tile.fgColor}
              bgColor={tile.bgColor}
              colorIndex={tile.colorIndex}
              shapeIndex={tile.shapeIndex}
              palette={grid.palette}
              scatterSignal={scatterSignals ? scatterSignals[i] : null}
            />
          </div>
        )
      })}
    </div>
  )
}

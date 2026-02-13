// ABOUTME: Renders a single 80x80 tile with foreground shape clipped over background color.
// ABOUTME: Handles hover spin animation, click color cycling, and scatter-triggered shape cycling.

import { useState, useCallback, useRef, useEffect } from 'react'
import SHAPES, { SHAPE_COUNT } from './shapes'
import { nextIndex, complementIndex } from './colors'

export default function Tile({ fgColor, bgColor, colorIndex, shapeIndex, palette, scatterSignal }) {
  const [currentShape, setCurrentShape] = useState(shapeIndex)
  const [currentColorIdx, setCurrentColorIdx] = useState(colorIndex)
  const [fgColorValue, setFgColorValue] = useState(fgColor)
  const [bgColorValue, setBgColorValue] = useState(bgColor)
  const spinTimer = useRef(null)
  const scatterTimer = useRef(null)
  const prevScatter = useRef(scatterSignal)

  const stopSpin = useCallback(() => {
    if (spinTimer.current) {
      clearInterval(spinTimer.current)
      spinTimer.current = null
    }
  }, [])

  const runSpin = useCallback((steps, onComplete) => {
    let remaining = steps
    const interval = setInterval(() => {
      setCurrentShape(() => Math.floor(Math.random() * SHAPE_COUNT))
      remaining--
      if (remaining <= 0) {
        clearInterval(interval)
        if (onComplete) onComplete()
      }
    }, 90)
    return interval
  }, [])

  const handleMouseEnter = useCallback(() => {
    stopSpin()
    const steps = 8 + Math.floor(Math.random() * 13)
    spinTimer.current = runSpin(steps)
    setCurrentColorIdx((prev) => {
      const next = nextIndex(prev, palette.length)
      setFgColorValue(palette[next])
      return next
    })
  }, [palette, stopSpin, runSpin])

  const handleMouseLeave = useCallback(() => {
    stopSpin()
    setCurrentColorIdx((prev) => {
      setBgColorValue(palette[complementIndex(prev, palette.length)])
      return prev
    })
  }, [palette, stopSpin])

  const handleClick = useCallback(() => {
    setCurrentColorIdx((prev) => {
      const next = nextIndex(prev, palette.length)
      setFgColorValue(palette[next])
      setBgColorValue(palette[complementIndex(next, palette.length)])
      return next
    })
  }, [palette])

  // Scatter animation
  useEffect(() => {
    if (scatterSignal !== prevScatter.current && scatterSignal != null) {
      prevScatter.current = scatterSignal
      const { delay, steps } = scatterSignal
      const timeout = setTimeout(() => {
        scatterTimer.current = runSpin(steps)
      }, delay)
      return () => clearTimeout(timeout)
    }
  }, [scatterSignal, runSpin])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopSpin()
      if (scatterTimer.current) clearInterval(scatterTimer.current)
    }
  }, [stopSpin])

  return (
    <div
      className="tile"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      <div className="tile-bg" style={{ backgroundColor: bgColorValue }} />
      <div
        className="tile-fg"
        style={{
          backgroundColor: fgColorValue,
          clipPath: SHAPES[currentShape],
        }}
      />
    </div>
  )
}

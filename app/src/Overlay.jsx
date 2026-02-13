// ABOUTME: Renders the logo, cycling headlines, and social links over the tile grid.
// ABOUTME: Responsive layout adapts from 3x3 logo on desktop to 2x2 centered on mobile.

import { useState, useEffect, useRef } from 'react'

const HEADLINES = [
  ['ARTIST/DESIGNER/CODER', 'DIGITAL COMMUNICATOR'],
  ['SOLVING PROBLEMS WITH', 'CREATIVITY AND PASSION'],
]

const CYCLE_DURATION = 7000
const FADE_DURATION = 500

export default function Overlay() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [visible, setVisible] = useState(false)
  const [headlineVisible, setHeadlineVisible] = useState(true)
  const timerRef = useRef(null)

  // Fade in after tiles reveal
  useEffect(() => {
    const timeout = setTimeout(() => setVisible(true), 800)
    return () => clearTimeout(timeout)
  }, [])

  // Cycle headlines
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setHeadlineVisible(false)
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % HEADLINES.length)
        setHeadlineVisible(true)
      }, FADE_DURATION)
    }, CYCLE_DURATION)

    return () => clearInterval(timerRef.current)
  }, [])

  return (
    <>
      <div
        className="overlay"
        style={{
          opacity: visible ? 1 : 0,
          transition: 'opacity 500ms ease',
        }}
      >
        <div className="overlay-content">
          <a href="https://twobyte.com/">
            <img src="/twobyte.png" alt="twobyte" className="logo" />
          </a>
          <div className="headlines">
            <div className="headline-scrim" />
            <div className="headline" style={{ opacity: headlineVisible ? 1 : 0 }}>
              <h1>
                {HEADLINES[activeIndex][0]}
                <br />
                {HEADLINES[activeIndex][1]}
              </h1>
            </div>
          </div>
        </div>
      </div>
      <div
        className="social-links"
        style={{
          opacity: visible ? 1 : 0,
          transition: 'opacity 500ms ease 300ms',
        }}
      >
        <ul>
          <li>
            <a href="https://twitter.com/tobtee">Twitter</a>
          </li>
          <li>
            <a href="https://uk.linkedin.com/in/tobytrembath">LinkedIn</a>
          </li>
        </ul>
        <p>&copy; Toby Trembath {new Date().getFullYear()}</p>
      </div>
    </>
  )
}

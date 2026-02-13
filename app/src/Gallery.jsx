// ABOUTME: Debug gallery showing all 27 tile shapes numbered for visual verification.
// ABOUTME: Renders each shape at 80x80 with index label against a contrasting background.

import SHAPES, { SHAPE_COUNT } from './shapes'

const DESCRIPTIONS = [
  '0: Full square',
  '1: Triangle BR',
  '2: Triangle BL',
  '3: Triangle TL',
  '4: Triangle TR',
  '5: Quarter-circle TL',
  '6: Quarter-circle TR',
  '7: Quarter-circle BR',
  '8: Quarter-circle BL',
  '9: Full circle',
  '10: Donut quarter TR',
  '11: Donut quarter TL',
  '12: Donut quarter BR',
  '13: Donut quarter BL',
  '14: Triangle up',
  '15: Triangle right',
  '16: Triangle down',
  '17: Triangle left',
  '18: Octagon',
  '19: Square minus right',
  '20: Square minus bottom',
  '21: Square minus left',
  '22: Square minus top',
  '23: Rect top half',
  '24: Rect right half',
  '25: Rect bottom half',
  '26: Rect left half',
]

export default function Gallery() {
  return (
    <div style={{
      background: '#111',
      minHeight: '100vh',
      padding: 40,
      fontFamily: 'Helvetica, Arial, sans-serif',
    }}>
      <h1 style={{ color: '#fff', marginBottom: 30, fontSize: 24 }}>
        Tile Shape Gallery — 27 Shapes
      </h1>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, 140px)',
        gap: 20,
      }}>
        {SHAPES.map((shape, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <div style={{
              width: 80,
              height: 80,
              margin: '0 auto 8px',
              position: 'relative',
              border: '1px solid #333',
            }}>
              <div style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: '#DB2967',
              }} />
              <div style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: '#18A3FF',
                clipPath: shape,
              }} />
            </div>
            <div style={{
              color: '#aaa',
              fontSize: 11,
              lineHeight: '14px',
            }}>
              {DESCRIPTIONS[i]}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

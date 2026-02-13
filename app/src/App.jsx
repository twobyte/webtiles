// ABOUTME: Root component for the responsive tile grid homepage.
// ABOUTME: Renders the full-viewport tile grid with overlay content.

import './App.css'
import TileGrid from './TileGrid'
import Overlay from './Overlay'
import Gallery from './Gallery'

const isGallery = window.location.search.includes('gallery')

export default function App() {
  if (isGallery) return <Gallery />

  return (
    <>
      <TileGrid />
      <Overlay />
    </>
  )
}

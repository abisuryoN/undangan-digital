import { useEffect, useRef, useState } from 'react'

export default function MapSection({ lat, lng, locationName, theme = {} }) {
  const mapRef = useRef(null)
  const [mapLoaded, setMapLoaded] = useState(false)

  useEffect(() => {
    if (!lat || !lng || mapLoaded) return

    // Dynamically load Leaflet CSS
    if (!document.querySelector('link[href*="leaflet"]')) {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
      document.head.appendChild(link)
    }

    // Small delay to ensure CSS is loaded
    const timer = setTimeout(() => {
      if (mapRef.current && window.L) {
        try {
          const map = window.L.map(mapRef.current).setView([lat, lng], 15)
          window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap',
            maxZoom: 19,
          }).addTo(map)
          window.L.marker([lat, lng])
            .addTo(map)
            .bindPopup(`<b>Lokasi Acara</b><br>${locationName || ''}`)
            .openPopup()
          setMapLoaded(true)
        } catch (e) {
          console.warn('Map init error:', e)
        }
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [lat, lng, locationName, mapLoaded])

  const handleRoute = () => {
    if (!navigator.geolocation) {
      window.open(`https://maps.google.com/?q=${lat},${lng}`, '_blank')
      return
    }
    navigator.geolocation.getCurrentPosition(
      (p) => window.open(`https://www.google.com/maps/dir/${p.coords.latitude},${p.coords.longitude}/${lat},${lng}`, '_blank'),
      () => window.open(`https://www.google.com/maps/dir//${lat},${lng}`, '_blank')
    )
  }

  return (
    <section className="map-section">
      <p className="sec-label" style={{ color: theme.labelColor }}>Lokasi Acara</p>
      <h2 className="sec-title" style={{ color: theme.titleColor }}>Temukan Kami</h2>
      <div
        ref={mapRef}
        className="leaflet-map-container"
        style={{ borderColor: theme.accent || '#e8d5a3' }}
      />
      <div className="btn-row">
        <button
          className="btn-map primary"
          onClick={handleRoute}
          style={{ background: theme.accent, color: theme.btnTextColor || '#3d2c1e' }}
        >
          📍 Lihat Rute
        </button>
        <a
          className="btn-map outline"
          href={`https://maps.google.com/?q=${lat},${lng}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ borderColor: theme.accent, color: theme.accent }}
        >
          🗺️ Buka di Maps
        </a>
      </div>
    </section>
  )
}

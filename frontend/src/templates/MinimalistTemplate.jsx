import { useState, useEffect, useRef } from 'react'
import CountdownTimer from '../components/CountdownTimer'
import MapSection from '../components/MapSection'
import MusicPlayer from '../components/MusicPlayer'
import ShareLink from '../components/ShareLink'
import { formatTanggal, formatTime } from '../utils/dateFormatter'
import './MinimalistTemplate.css'

export default function MinimalistTemplate({ data, guestName }) {
  const [coverOpen, setCoverOpen] = useState(false)
  const observerRef = useRef(null)

  const handleOpen = () => {
    setCoverOpen(true)
    if (window.__playMusic) window.__playMusic()
    setTimeout(() => initFadeIn(), 600)
  }

  const initFadeIn = () => {
    const els = document.querySelectorAll('.fi')
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('vis')
          observerRef.current?.unobserve(e.target)
        }
      })
    }, { threshold: 0.12 })
    els.forEach((el) => {
      const r = el.getBoundingClientRect()
      if (r.top < window.innerHeight) el.classList.add('vis')
      else observerRef.current.observe(el)
    })
  }

  useEffect(() => () => observerRef.current?.disconnect(), [])

  const galeri = data.foto_galeri
    ? (typeof data.foto_galeri === 'string' ? JSON.parse(data.foto_galeri) : data.foto_galeri)
    : []
  const accentColor = data.accent_color || '#1a1a1a'
  const tanggalAcara = data.tanggal_acara?.split('T')[0] || data.tanggal_acara

  return (
    <div className="template-minimalist" style={{ '--accent': accentColor }}>
      {/* COVER */}
      <div className={`cover ${coverOpen ? 'exit' : ''}`}
        style={{ backgroundImage: `url(${data.bg_image})` }}>
        <div className="cover-overlay" />
        <div className="cover-inner">
          <p className="cover-date">{formatTanggal(tanggalAcara)}</p>
          <div className="cover-line" />
          <h1 className="cover-names">
            {data.nama_pengantin_pria}
          </h1>
          <p className="cover-and">&</p>
          <h1 className="cover-names">
            {data.nama_pengantin_wanita}
          </h1>
          <div className="cover-line" />
          {guestName && <p className="cover-guest">{guestName}</p>}
          <button className="cover-btn" onClick={handleOpen}>
            BUKA UNDANGAN
          </button>
        </div>
      </div>

      {/* MAIN */}
      <div className={`main-content ${coverOpen ? 'in' : ''}`}>
        <section className="hero-section">
          <div className="hero-overline fi">THE WEDDING OF</div>
          <h2 className="hero-names fi">
            {data.nama_pengantin_pria}
          </h2>
          <p className="hero-and fi">&</p>
          <h2 className="hero-names fi">
            {data.nama_pengantin_wanita}
          </h2>
          {guestName && <p className="guest-pill fi">Kepada: {guestName}</p>}
          {data.kata_sambutan && <p className="hero-desc fi">{data.kata_sambutan}</p>}
        </section>

        <section className="gallery-section">
          <div className="mini-header fi">
            <span className="mini-line" />
            <span className="mini-label">GALLERY</span>
            <span className="mini-line" />
          </div>
          <div className="gallery-grid fi">
            {data.foto_utama && (
              <div className="gallery-item gallery-main">
                <img src={data.foto_utama} alt="Main" />
              </div>
            )}
            {galeri.map((src, i) => (
              <div key={i} className="gallery-item">
                <img src={src} alt={`Photo ${i + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
        </section>

        <CountdownTimer
          targetDate={tanggalAcara}
          targetTime={data.jam_akad}
          theme={{ countdownBg: '#111111', accent: '#ffffff', countdownColor: '#fff' }}
        />

        <section className="event-section">
          <div className="mini-header fi">
            <span className="mini-line" />
            <span className="mini-label">ACARA</span>
            <span className="mini-line" />
          </div>
          <div className="event-row">
            <div className="event-card fi">
              <h3 className="ev-title">AKAD NIKAH</h3>
              <div className="ev-line" />
              <p className="ev-detail">
                {formatTanggal(tanggalAcara)}<br />
                {formatTime(data.jam_akad)} WIB<br />
                {data.lokasi_akad}
              </p>
            </div>
            <div className="event-card fi">
              <h3 className="ev-title">RESEPSI</h3>
              <div className="ev-line" />
              <p className="ev-detail">
                {formatTanggal(data.tanggal_resepsi?.split('T')[0] || data.tanggal_resepsi)}<br />
                {formatTime(data.jam_resepsi)} WIB<br />
                {data.lokasi_resepsi}
              </p>
            </div>
          </div>
        </section>

        {data.quote_ayat && (
          <section className="quote-section fi">
            <p className="quote-text">{data.quote_ayat}</p>
          </section>
        )}

        <MapSection
          lat={data.lat}
          lng={data.lng}
          locationName={data.lokasi_resepsi || data.lokasi_akad}
          theme={{ accent: '#1a1a1a', labelColor: '#999', titleColor: '#1a1a1a' }}
        />

        <ShareLink slug={data.slug} />

        <section className="closing-section">
          {data.pesan_penutup && <p className="closing-text fi">{data.pesan_penutup}</p>}
          <div className="closing-line" />
          <p className="closing-from fi">WITH LOVE</p>
          <h3 className="closing-name fi">{data.nama_keluarga}</h3>
        </section>
      </div>

      <MusicPlayer songUrl={data.lagu} />
    </div>
  )
}

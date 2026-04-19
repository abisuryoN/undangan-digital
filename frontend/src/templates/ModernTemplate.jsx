import { useState, useEffect, useRef } from 'react'
import CountdownTimer from '../components/CountdownTimer'
import MapSection from '../components/MapSection'
import MusicPlayer from '../components/MusicPlayer'
import ShareLink from '../components/ShareLink'
import { formatTanggal, formatTime } from '../utils/dateFormatter'
import './ModernTemplate.css'

export default function ModernTemplate({ data, guestName }) {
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
  const accentColor = data.accent_color || '#4a90d9'
  const tanggalAcara = data.tanggal_acara?.split('T')[0] || data.tanggal_acara

  return (
    <div className="template-modern" style={{ '--accent': accentColor }}>
      {/* COVER */}
      <div className={`cover ${coverOpen ? 'exit' : ''}`}
        style={{ backgroundImage: `url(${data.bg_image})` }}>
        <div className="cover-overlay" />
        <div className="cover-inner">
          <div className="cover-line" />
          <p className="cover-label">WEDDING INVITATION</p>
          <h1 className="cover-names">
            {data.nama_pengantin_pria} <span className="amp">&</span> {data.nama_pengantin_wanita}
          </h1>
          <p className="cover-date">{formatTanggal(tanggalAcara)}</p>
          {guestName && <p className="cover-guest">Dear {guestName}</p>}
          <button className="cover-btn" onClick={handleOpen}>
            Open Invitation →
          </button>
          <div className="cover-line" />
        </div>
      </div>

      {/* MAIN */}
      <div className={`main-content ${coverOpen ? 'in' : ''}`}>
        <section className="hero-section">
          <div className="hero-tag fi">The Wedding Of</div>
          <h2 className="hero-names fi">
            {data.nama_pengantin_pria}
            <span className="amp-h">&</span>
            {data.nama_pengantin_wanita}
          </h2>
          {guestName && <p className="guest-badge fi">Kepada Yth. {guestName}</p>}
          {data.kata_sambutan && <p className="hero-desc fi">{data.kata_sambutan}</p>}
        </section>

        {/* GALLERY */}
        <section className="gallery-section">
          <div className="sec-header fi">
            <span className="sec-tag">Gallery</span>
            <h2 className="sec-title">Our Moments</h2>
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
          theme={{ countdownBg: '#1a2332', accent: accentColor, countdownColor: '#fff' }}
        />

        {/* EVENTS */}
        <section className="event-section">
          <div className="sec-header fi">
            <span className="sec-tag">Schedule</span>
            <h2 className="sec-title">Wedding Events</h2>
          </div>
          <div className="event-grid">
            <div className="event-card fi">
              <div className="ev-badge">01</div>
              <h3 className="ev-title">Akad Nikah</h3>
              <div className="ev-sep" />
              <p className="ev-detail">
                {formatTanggal(tanggalAcara)}<br />
                {formatTime(data.jam_akad)} WIB<br />
                {data.lokasi_akad}
              </p>
            </div>
            <div className="event-card fi">
              <div className="ev-badge">02</div>
              <h3 className="ev-title">Resepsi</h3>
              <div className="ev-sep" />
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
            <div className="quote-line" />
            <p className="quote-text">{data.quote_ayat}</p>
            <div className="quote-line" />
          </section>
        )}

        <MapSection
          lat={data.lat}
          lng={data.lng}
          locationName={data.lokasi_resepsi || data.lokasi_akad}
          theme={{ accent: accentColor, labelColor: accentColor, titleColor: '#1a2332' }}
        />

        <ShareLink slug={data.slug} />

        <section className="closing-section">
          <div className="closing-line" />
          {data.pesan_penutup && <p className="closing-text fi">{data.pesan_penutup}</p>}
          <p className="closing-from fi">With love,</p>
          <h3 className="closing-name fi">{data.nama_keluarga}</h3>
        </section>
      </div>

      <MusicPlayer songUrl={data.lagu} />
    </div>
  )
}

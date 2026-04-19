import { useState, useEffect, useRef } from 'react'
import CountdownTimer from '../components/CountdownTimer'
import MapSection from '../components/MapSection'
import MusicPlayer from '../components/MusicPlayer'
import ShareLink from '../components/ShareLink'
import { formatTanggal, formatTime } from '../utils/dateFormatter'
import './RomanticTemplate.css'

export default function RomanticTemplate({ data, guestName }) {
  const [coverOpen, setCoverOpen] = useState(false)
  const [fadeVisible, setFadeVisible] = useState(new Set())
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
      if (r.top < window.innerHeight) {
        el.classList.add('vis')
      } else {
        observerRef.current.observe(el)
      }
    })
  }

  useEffect(() => {
    return () => observerRef.current?.disconnect()
  }, [])

  const galeri = data.foto_galeri
    ? (typeof data.foto_galeri === 'string' ? JSON.parse(data.foto_galeri) : data.foto_galeri)
    : []
  const accentColor = data.accent_color || '#c9a84c'
  const tanggalAcara = data.tanggal_acara?.split('T')[0] || data.tanggal_acara

  return (
    <div className="template-romantic" style={{ '--accent': accentColor }}>
      {/* COVER */}
      <div className={`cover ${coverOpen ? 'exit' : ''}`}
        style={{ backgroundImage: `url(${data.bg_image})` }}>
        <div className="cover-overlay" />
        <div className="cover-inner">
          <div className="cover-badge">Undangan Pernikahan</div>
          <h1 className="cover-names">
            {data.nama_pengantin_pria}
            <span className="amp">&</span>
            {data.nama_pengantin_wanita}
          </h1>
          <p className="cover-date">{formatTanggal(tanggalAcara)}</p>
          {guestName && (
            <p className="cover-guest">Kepada Yth. {guestName}</p>
          )}
          <button className="cover-btn" onClick={handleOpen}>
            ✦ Buka Undangan ✦
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className={`main-content ${coverOpen ? 'in' : ''}`}>
        {/* HERO */}
        <section className="hero-section">
          <p className="sec-label fi">The Wedding Of</p>
          <div className="gold-line fi" />
          <h2 className="hero-names fi">
            {data.nama_pengantin_pria}
            <span className="amp-h">&</span>
            {data.nama_pengantin_wanita}
          </h2>
          <div className="gold-line fi" />
          {guestName && <p className="guest-name fi">Kepada Yth. {guestName}</p>}
          {data.kata_sambutan && <p className="hero-sub fi">{data.kata_sambutan}</p>}
        </section>

        {/* GALLERY */}
        <section className="gallery-section">
          <p className="sec-label fi">Momen Kami</p>
          <h2 className="sec-title fi">Foto Prewedding</h2>
          <div className="gallery-grid fi">
            {data.foto_utama && (
              <div className="gallery-item gallery-main">
                <img src={data.foto_utama} alt="Foto Utama" loading="eager" />
              </div>
            )}
            {galeri.map((src, i) => (
              <div key={i} className="gallery-item">
                <img src={src} alt={`Foto ${i + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
        </section>

        {/* COUNTDOWN */}
        <CountdownTimer
          targetDate={tanggalAcara}
          targetTime={data.jam_akad}
          theme={{ countdownBg: '#3d2c1e', accent: accentColor }}
        />

        {/* EVENTS */}
        <section className="event-section">
          <p className="sec-label fi">Rangkaian Acara</p>
          <h2 className="sec-title fi">Hari Istimewa Kami</h2>
          <div className="event-card fi">
            <span className="ev-icon">💒</span>
            <div>
              <h3 className="ev-title">Akad Nikah</h3>
              <p className="ev-detail">
                {formatTanggal(tanggalAcara)}<br />
                Pukul {formatTime(data.jam_akad)} WIB<br />
                {data.lokasi_akad}
              </p>
            </div>
          </div>
          <div className="event-card fi">
            <span className="ev-icon">🥂</span>
            <div>
              <h3 className="ev-title">Resepsi Pernikahan</h3>
              <p className="ev-detail">
                {formatTanggal(data.tanggal_resepsi?.split('T')[0] || data.tanggal_resepsi)}<br />
                Pukul {formatTime(data.jam_resepsi)} WIB<br />
                {data.lokasi_resepsi}
              </p>
            </div>
          </div>
        </section>

        {/* QUOTE */}
        {data.quote_ayat && (
          <section className="quote-section fi">
            <div className="divider-ornament">✦ ✦ ✦</div>
            <p className="quote-block">{data.quote_ayat}</p>
          </section>
        )}

        {/* MAP */}
        <MapSection
          lat={data.lat}
          lng={data.lng}
          locationName={data.lokasi_resepsi || data.lokasi_akad}
          theme={{ accent: accentColor, labelColor: '#5a7a52', titleColor: '#3d2c1e' }}
        />

        {/* SHARE */}
        <ShareLink slug={data.slug} />

        {/* CLOSING */}
        <section className="closing-section">
          <div className="divider-ornament">✦ ✦ ✦</div>
          {data.pesan_penutup && <p className="quote-block fi">{data.pesan_penutup}</p>}
          <div className="gold-line" />
          <p className="closing-from fi">Kami yang berbahagia</p>
          <h3 className="sec-title fi">{data.nama_keluarga}</h3>
        </section>
      </div>

      <MusicPlayer songUrl={data.lagu} />
    </div>
  )
}

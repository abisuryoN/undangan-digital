import { useState, useEffect, useRef } from 'react'
import CountdownTimer from '../components/CountdownTimer'
import MapSection from '../components/MapSection'
import MusicPlayer from '../components/MusicPlayer'
import ShareLink from '../components/ShareLink'
import { formatTanggal, formatTime } from '../utils/dateFormatter'
import './ElegantTemplate.css'

export default function ElegantTemplate({ data, guestName }) {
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
  const accentColor = data.accent_color || '#d4af37'
  const tanggalAcara = data.tanggal_acara?.split('T')[0] || data.tanggal_acara

  return (
    <div className="template-elegant" style={{ '--accent': accentColor }}>
      {/* COVER */}
      <div className={`cover ${coverOpen ? 'exit' : ''}`}
        style={{ backgroundImage: `url(${data.bg_image})` }}>
        <div className="cover-overlay" />
        <div className="cover-inner">
          <div className="cover-frame">
            <div className="cover-corner tl" /><div className="cover-corner tr" />
            <div className="cover-corner bl" /><div className="cover-corner br" />
            <p className="cover-label">You Are Invited</p>
            <h1 className="cover-names">
              {data.nama_pengantin_pria}
              <span className="amp">&</span>
              {data.nama_pengantin_wanita}
            </h1>
            <p className="cover-date">{formatTanggal(tanggalAcara)}</p>
            {guestName && <p className="cover-guest">Kepada Yth. {guestName}</p>}
            <button className="cover-btn" onClick={handleOpen}>
              Buka Undangan
            </button>
          </div>
        </div>
      </div>

      {/* MAIN */}
      <div className={`main-content ${coverOpen ? 'in' : ''}`}>
        <section className="hero-section">
          <p className="sec-label fi">The Wedding Of</p>
          <div className="ornament-line fi">
            <span className="orn-side" /><span className="orn-diamond">◆</span><span className="orn-side" />
          </div>
          <h2 className="hero-names fi">
            {data.nama_pengantin_pria}
            <span className="amp-h">&</span>
            {data.nama_pengantin_wanita}
          </h2>
          <div className="ornament-line fi">
            <span className="orn-side" /><span className="orn-diamond">◆</span><span className="orn-side" />
          </div>
          {guestName && <p className="guest-name fi">Kepada Yth. {guestName}</p>}
          {data.kata_sambutan && <p className="hero-sub fi">{data.kata_sambutan}</p>}
        </section>

        <section className="gallery-section">
          <p className="sec-label fi">Our Gallery</p>
          <h2 className="sec-title fi">Precious Moments</h2>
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
          theme={{ countdownBg: '#0a1a14', accent: accentColor }}
        />

        <section className="event-section">
          <p className="sec-label fi">Wedding Events</p>
          <h2 className="sec-title fi">Rangkaian Acara</h2>
          <div className="event-timeline">
            <div className="timeline-line" />
            <div className="event-card fi">
              <div className="ev-dot" />
              <div className="ev-content">
                <h3 className="ev-title">Akad Nikah</h3>
                <p className="ev-detail">
                  {formatTanggal(tanggalAcara)}<br />
                  Pukul {formatTime(data.jam_akad)} WIB<br />
                  {data.lokasi_akad}
                </p>
              </div>
            </div>
            <div className="event-card fi">
              <div className="ev-dot" />
              <div className="ev-content">
                <h3 className="ev-title">Resepsi Pernikahan</h3>
                <p className="ev-detail">
                  {formatTanggal(data.tanggal_resepsi?.split('T')[0] || data.tanggal_resepsi)}<br />
                  Pukul {formatTime(data.jam_resepsi)} WIB<br />
                  {data.lokasi_resepsi}
                </p>
              </div>
            </div>
          </div>
        </section>

        {data.quote_ayat && (
          <section className="quote-section fi">
            <div className="ornament-line">
              <span className="orn-side" /><span className="orn-diamond">◆</span><span className="orn-side" />
            </div>
            <p className="quote-text">{data.quote_ayat}</p>
            <div className="ornament-line">
              <span className="orn-side" /><span className="orn-diamond">◆</span><span className="orn-side" />
            </div>
          </section>
        )}

        <MapSection
          lat={data.lat}
          lng={data.lng}
          locationName={data.lokasi_resepsi || data.lokasi_akad}
          theme={{ accent: accentColor, labelColor: accentColor, titleColor: '#f5f0e8' }}
        />

        <ShareLink slug={data.slug} />

        <section className="closing-section">
          <div className="ornament-line">
            <span className="orn-side" /><span className="orn-diamond">◆</span><span className="orn-side" />
          </div>
          {data.pesan_penutup && <p className="closing-text fi">{data.pesan_penutup}</p>}
          <p className="closing-from fi">Dengan hormat,</p>
          <h3 className="closing-name fi">{data.nama_keluarga}</h3>
        </section>
      </div>

      <MusicPlayer songUrl={data.lagu} />
    </div>
  )
}

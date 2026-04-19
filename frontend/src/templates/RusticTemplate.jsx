import { useState, useEffect, useRef } from 'react'
import CountdownTimer from '../components/CountdownTimer'
import MapSection from '../components/MapSection'
import MusicPlayer from '../components/MusicPlayer'
import ShareLink from '../components/ShareLink'
import { formatTanggal, formatTime } from '../utils/dateFormatter'
import './RusticTemplate.css'

export default function RusticTemplate({ data, guestName }) {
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
  const accentColor = data.accent_color || '#8B6F47'
  const tanggalAcara = data.tanggal_acara?.split('T')[0] || data.tanggal_acara

  return (
    <div className="template-rustic" style={{ '--accent': accentColor }}>
      {/* COVER */}
      <div className={`cover ${coverOpen ? 'exit' : ''}`}
        style={{ backgroundImage: `url(${data.bg_image})` }}>
        <div className="cover-overlay" />
        <div className="cover-inner">
          <div className="leaf-deco">🌿</div>
          <p className="cover-label">Undangan Pernikahan</p>
          <h1 className="cover-names">
            {data.nama_pengantin_pria}
            <span className="amp">&</span>
            {data.nama_pengantin_wanita}
          </h1>
          <p className="cover-date">{formatTanggal(tanggalAcara)}</p>
          {guestName && <p className="cover-guest">Kepada Yth. {guestName}</p>}
          <button className="cover-btn" onClick={handleOpen}>
            🌿 Buka Undangan 🌿
          </button>
        </div>
      </div>

      {/* MAIN */}
      <div className={`main-content ${coverOpen ? 'in' : ''}`}>
        <section className="hero-section">
          <div className="leaf-top">🍃</div>
          <p className="sec-label fi">The Wedding Of</p>
          <div className="rustic-divider fi"><span>✿</span></div>
          <h2 className="hero-names fi">
            {data.nama_pengantin_pria}
            <span className="amp-h">&</span>
            {data.nama_pengantin_wanita}
          </h2>
          <div className="rustic-divider fi"><span>✿</span></div>
          {guestName && <p className="guest-name fi">Kepada Yth. {guestName}</p>}
          {data.kata_sambutan && <p className="hero-sub fi">{data.kata_sambutan}</p>}
        </section>

        <section className="gallery-section">
          <p className="sec-label fi">🌿 Momen Kami 🌿</p>
          <h2 className="sec-title fi">Foto Prewedding</h2>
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
          theme={{ countdownBg: '#2a1f14', accent: accentColor }}
        />

        <section className="event-section">
          <p className="sec-label fi">Rangkaian Acara</p>
          <h2 className="sec-title fi">Hari Istimewa</h2>
          <div className="event-card fi">
            <div className="ev-wreath">💒</div>
            <h3 className="ev-title">Akad Nikah</h3>
            <div className="rustic-divider small"><span>~</span></div>
            <p className="ev-detail">
              {formatTanggal(tanggalAcara)}<br />
              Pukul {formatTime(data.jam_akad)} WIB<br />
              {data.lokasi_akad}
            </p>
          </div>
          <div className="event-card fi">
            <div className="ev-wreath">🥂</div>
            <h3 className="ev-title">Resepsi Pernikahan</h3>
            <div className="rustic-divider small"><span>~</span></div>
            <p className="ev-detail">
              {formatTanggal(data.tanggal_resepsi?.split('T')[0] || data.tanggal_resepsi)}<br />
              Pukul {formatTime(data.jam_resepsi)} WIB<br />
              {data.lokasi_resepsi}
            </p>
          </div>
        </section>

        {data.quote_ayat && (
          <section className="quote-section fi">
            <div className="rustic-divider"><span>🌿</span></div>
            <p className="quote-text">{data.quote_ayat}</p>
            <div className="rustic-divider"><span>🌿</span></div>
          </section>
        )}

        <MapSection
          lat={data.lat}
          lng={data.lng}
          locationName={data.lokasi_resepsi || data.lokasi_akad}
          theme={{ accent: accentColor, labelColor: '#6b7b3a', titleColor: '#3a2a1a' }}
        />

        <ShareLink slug={data.slug} />

        <section className="closing-section">
          <div className="rustic-divider"><span>🌿</span></div>
          {data.pesan_penutup && <p className="closing-text fi">{data.pesan_penutup}</p>}
          <p className="closing-from fi">Kami yang berbahagia</p>
          <h3 className="closing-name fi">{data.nama_keluarga}</h3>
          <div className="leaf-bottom">🍃</div>
        </section>
      </div>

      <MusicPlayer songUrl={data.lagu} />
    </div>
  )
}

import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'

export default function ShareLink({ slug }) {
  const [guestName, setGuestName] = useState('')
  const [copied, setCopied] = useState(false)
  const [showQR, setShowQR] = useState(false)

  const baseUrl = window.location.origin
  const link = guestName
    ? `${baseUrl}/${slug}?to=${encodeURIComponent(guestName)}`
    : `${baseUrl}/${slug}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback
      const input = document.createElement('input')
      input.value = link
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <section className="share-section">
      <p className="sec-label">Bagikan Undangan</p>
      <h2 className="sec-title" style={{ marginBottom: '1.2rem' }}>Kirim ke Tamu</h2>

      <div className="share-card">
        <div className="share-input-group">
          <label htmlFor="share-guest-name">Nama Tamu</label>
          <input
            id="share-guest-name"
            type="text"
            placeholder="Masukkan nama tamu..."
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
          />
        </div>

        <div className="share-link-display">
          <code>{link}</code>
        </div>

        <div className="share-btn-row">
          <button className="share-btn copy" onClick={handleCopy}>
            {copied ? '✅ Tersalin!' : '📋 Copy Link'}
          </button>
          <button className="share-btn qr" onClick={() => setShowQR(!showQR)}>
            {showQR ? '✕ Tutup QR' : '📱 QR Code'}
          </button>
        </div>

        {showQR && (
          <div className="qr-container">
            <QRCodeSVG
              value={link}
              size={200}
              bgColor="#ffffff"
              fgColor="#000000"
              level="M"
              includeMargin
            />
            <p className="qr-hint">Scan QR code untuk membuka undangan</p>
          </div>
        )}
      </div>
    </section>
  )
}

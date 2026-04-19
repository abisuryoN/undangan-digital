import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="not-found">
      <div className="not-found-content">
        <div className="not-found-icon">💌</div>
        <h1>Undangan Tidak Ditemukan</h1>
        <p>Maaf, link undangan yang Anda cari tidak tersedia atau sudah tidak aktif.</p>
        <p className="not-found-hint">Pastikan link yang Anda masukkan sudah benar.</p>
      </div>
    </div>
  )
}

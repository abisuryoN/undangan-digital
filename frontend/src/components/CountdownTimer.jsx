import { useState, useEffect } from 'react'
import { pad } from '../utils/dateFormatter'

export default function CountdownTimer({ targetDate, targetTime, theme = {} }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    // targetTime can be "08:00" or "08:00:00"
    const timeStr = targetTime ? (targetTime.length === 5 ? `${targetTime}:00` : targetTime) : '00:00:00'
    const target = new Date(`${targetDate}T${timeStr}`).getTime()

    const tick = () => {
      const now = Date.now()
      const diff = target - now
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      })
    }

    tick()
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [targetDate, targetTime])

  const style = {
    background: theme.countdownBg || '#3d2c1e',
    color: theme.countdownColor || '#fff',
  }

  return (
    <div className="countdown-section" style={style}>
      <div className="cd-save" style={{ color: theme.accent || '#e8d5a3' }}>Save The Date</div>
      <div className="cd-grid">
        <div className="cd-box">
          <div className="cd-num">{pad(timeLeft.days)}</div>
          <div className="cd-lbl">Hari</div>
        </div>
        <span className="cd-sep" style={{ color: theme.accent || '#c9a84c' }}>:</span>
        <div className="cd-box">
          <div className="cd-num">{pad(timeLeft.hours)}</div>
          <div className="cd-lbl">Jam</div>
        </div>
        <span className="cd-sep" style={{ color: theme.accent || '#c9a84c' }}>:</span>
        <div className="cd-box">
          <div className="cd-num">{pad(timeLeft.minutes)}</div>
          <div className="cd-lbl">Menit</div>
        </div>
        <span className="cd-sep" style={{ color: theme.accent || '#c9a84c' }}>:</span>
        <div className="cd-box">
          <div className="cd-num">{pad(timeLeft.seconds)}</div>
          <div className="cd-lbl">Detik</div>
        </div>
      </div>
    </div>
  )
}

import { useState, useEffect, useRef } from 'react'

export default function MusicPlayer({ songUrl }) {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.35
    }
  }, [])

  const play = () => {
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true)
      }).catch(() => {
        setIsPlaying(false)
      })
    }
  }

  const toggle = () => {
    if (!audioRef.current) return
    if (audioRef.current.paused) {
      audioRef.current.play()
      setIsPlaying(true)
    } else {
      audioRef.current.pause()
      setIsPlaying(false)
    }
  }

  // Expose play function via ref-like pattern
  useEffect(() => {
    window.__playMusic = play
    return () => { delete window.__playMusic }
  }, [])

  return (
    <>
      <audio ref={audioRef} loop preload="auto">
        <source src={songUrl || 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3'} type="audio/mpeg" />
      </audio>
      <button
        className="music-btn"
        onClick={toggle}
        title="Play/Pause Musik"
        aria-label="Toggle musik"
      >
        {isPlaying ? '🔊' : '🎵'}
      </button>
    </>
  )
}

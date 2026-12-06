import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const STORAGE_KEY = 'dgtlwork-intro-offer-seen'

export default function PromoPopup() {
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)
  const cardRef = useRef(null)

  useEffect(() => {
    let seen = false
    try { seen = localStorage.getItem(STORAGE_KEY) === '1' } catch { /* storage unavailable */ }
    if (seen) return undefined
    const timer = setTimeout(() => setOpen(true), 900)
    return () => clearTimeout(timer)
  }, [])

  const close = () => {
    try { localStorage.setItem(STORAGE_KEY, '1') } catch { /* storage unavailable */ }
    setClosing(true)
    setTimeout(() => setOpen(false), 280)
  }

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => { if (event.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const handleMove = (event) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    card.style.setProperty('--tilt-x', `${(-y * 5).toFixed(2)}deg`)
    card.style.setProperty('--tilt-y', `${(x * 5).toFixed(2)}deg`)
    card.style.setProperty('--glow-x', `${((x + 0.5) * 100).toFixed(1)}%`)
    card.style.setProperty('--glow-y', `${((y + 0.5) * 100).toFixed(1)}%`)
  }

  const handleLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.setProperty('--tilt-x', '0deg')
    card.style.setProperty('--tilt-y', '0deg')
  }

  if (!open) return null

  return (
    <div className={`promo-overlay${closing ? ' is-closing' : ''}`} onClick={close}>
      <div
        ref={cardRef}
        className="promo-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="promo-title"
        onClick={(event) => event.stopPropagation()}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        <span className="promo-glow" aria-hidden="true" />
        <button type="button" className="promo-close" onClick={close} aria-label="Close offer">
          <span aria-hidden="true">×</span> Close
        </button>
        <div className="promo-eyebrow"><span className="status-dot" /> LAUNCH OFFER</div>
        <h2 id="promo-title">Our first customers get a <em>discounted rate.</em></h2>
        <p>
          We're just getting started, and we'd love to build with you. Book a free consultation
          and lock in special early-client pricing while spots last.
        </p>
        <div className="promo-actions">
          <Link className="button button-primary" to="/appointment" onClick={close}>Claim your rate ↗</Link>
          <button type="button" className="promo-later" onClick={close}>Maybe later</button>
        </div>
      </div>
    </div>
  )
}

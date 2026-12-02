import { Link } from 'react-router-dom'

export default function Brand({ home = false }) {
  return (
    <Link className="brand" to={home ? '/#top' : '/'} aria-label="dgtlwork home">
      <span className="brand-mark" aria-hidden="true"><span /><span /><span /><span /></span>
      <span>dgtlwork<span className="brand-dot">.</span></span>
    </Link>
  )
}

import { Link } from 'react-router-dom'
import logo from './dgtlwork-logo.png'

export default function Brand({ home = false }) {
  return (
    <Link className="brand" to={home ? '/#top' : '/'} aria-label="dgtlwork home">
      <img className="brand-logo" src={logo} alt="" />
    </Link>
  )
}

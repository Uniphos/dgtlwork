import { Link } from 'react-router-dom'
import Brand from './Brand'
import Icon from './Icon'

export default function Header({ home }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand home={home} />
        <nav className="navigation" aria-label="Main navigation">
          <Link className="nav-cta" to="/appointment">Let's talk <Icon name="diagonal" /></Link>
        </nav>
      </div>
    </header>
  )
}

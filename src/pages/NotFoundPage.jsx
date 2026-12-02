import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Icon from '../components/Icon'

export default function NotFoundPage() {
  return (
    <div className="site-shell">
      <Header home={false} />
      <main className="appointment container">
        <div className="appointment-intro">
          <div className="eyebrow">404 / PAGE NOT FOUND</div>
          <h1>Looks like you're <span>off the path.</span></h1>
          <p>Let's get you back to the good stuff.</p>
          <Link className="button button-primary hero-actions" to="/">Back to home <Icon name="arrow" /></Link>
        </div>
      </main>
    </div>
  )
}

import Brand from './Brand'

export default function Footer({ home = false }) {
  return (
    <footer className="footer">
      <div className="container footer-inner"><Brand home={home} /><p>Thoughtful digital, made for you.</p><span>© {new Date().getFullYear()} DGTLWORK</span><a href="#top">BACK TO TOP ↑</a></div>
    </footer>
  )
}

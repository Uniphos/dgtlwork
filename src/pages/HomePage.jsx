import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Icon from '../components/Icon'
import PromoPopup from '../components/PromoPopup'

const services = [
  {
    number: '01',
    name: 'Websites',
    description: 'Distinctive digital homes that make a great first impression and keep working long after.',
    icon: 'window',
    tags: ['Development', 'Modifications', 'Design' ],
  },
  {
    number: '02',
    name: 'Web applications',
    description: 'Smart, intuitive web experiences built to make complex things feel beautifully simple.',
    icon: 'grid',
    tags: ['Platforms', 'Dashboards', 'Tools'],
  },
  {
    number: '03',
    name: 'Digital applications',
    description: 'Increasing efficiency for businesses or trying to keep customers engaged easily done .',
    icon: 'app',
    tags: ['Mobile', 'CRM / ERM', 'Desktop'],
  },
  {
    number: '04',
    name: 'Shopify stores',
    description: 'Elevated online stores designed to tell your story, connect with customers, and grow.',
    icon: 'bag',
    tags: ['E-commerce', 'Customizations', 'Add-ons'],
  },
]

const differentiators = [
   {
    number: '01',
    title: 'Get continuous support even after launch',
    description: 'After launch, we continue to provide updates and visual revisions for up to six months after the completion of your project.',
    symbol: '☆',
  },
  {
    number: '02',
    title: 'Made for your business, not a template',
    description: 'Your customers, priorities, and day-to-day needs are different. Every solution is custom-made from the ground up for your unique business.',
    symbol: '✳',
  },
  {
    number: '03',
    title: 'Design and development, be in the loop always',
    description: 'We keep you involved throughout the design and development process, ensuring your vision is realized and your feedback is incorporated at every stage.',
    symbol: '◎',
  },
  {
    number: '04',
    title: 'Knowing the impact is Essential',
    description: 'After the launch, we provide analytical data to ensure you know the impact that our digital solutions have made for you and make improvements accordingly.',
    symbol: '—',
  },
 /* {
    number: '05',
    title: 'The right solution—not more than you need',
    description: 'We focus on what will make a real difference for your business, without adding complexity just for the sake of it.',
    symbol: '◇',
  },
  {
    number: '06',
    title: 'Built to keep being useful',
    description: 'We think beyond launch, creating digital experiences that are practical to use today and ready to grow with your ideas.',
    symbol: '→',
  },*/
]

function Hero() {
  return (
    <section className="hero container">
      <div className="hero-copy">
        <div className="eyebrow"><span className="status-dot" /> INDEPENDENT DEVELOPMENT STUDIO <span className="eyebrow-line" /></div>
        <h1>Great ideas<br />deserve a<span><br className="desktop-break" /> Platform.</span></h1>
        <p>We turn your ideas into thoughtful digital experiences that look good, work beautifully, and make an impact.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#difference">What Sets Us Apart <span className="popup-content">↗</span></a>
        </div>
        <div className="hero-note"><span className="tiny-cross">✳</span> MADE FOR WHAT'S NEXT</div>
      </div>
      <div className="hero-art" aria-label="Abstract illustration of a digital experience" role="img">
        <div className="art-grid" />
        <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        <div className="art-star">✳</div>
        <div className="art-label art-label-top"><span /> BUILT WITH PURPOSE</div>
        <div className="art-window">
          <div className="window-top"><div className="window-dots"><i /><i /><i /></div><div className="window-address">your next big thing <span>↗</span></div></div>
          <div className="window-body">
            <div className="window-mini-label"><span /> THE DIGITAL SPACE</div>
            <div className="window-headline">Ideas in<br /><em>motion.</em></div>
            <div className="window-bottom"><span>THOUGHTFUL BY DESIGN.</span><span className="window-arrow">↗</span></div>
          </div>
        </div>
        <div className="art-badge"><span>✦</span><div>GREAT DESIGN<br /><strong>GREATER WORKS.</strong></div></div>
        <div className="art-label art-label-bottom">A LITTLE DIFFERENT. A LOT MORE YOU. <span>✳</span></div>
      </div>
      <div className="hero-bottom"><span>SCROLL TO EXPLORE <span className="down-arrow">↓</span></span></div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="services section-pad">
      <div className="container">
        <div className="section-heading">
          <div><div className="section-label"><span>01 / WHAT WE DO</span><span className="label-line" /></div><h2>Good on the eyes.<br /><span>Great at its job.</span></h2></div>
          <p>From the first spark to the final pixel, we create digital experiences with purpose and personality.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="card-top"><span>{service.number} / 04</span><Icon name="diagonal" /></div>
              <div className="service-icon"><Icon name={service.icon} /></div>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <div className="tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Approach() {
  return (
    <section id="approach" className="approach section-pad">
      <div className="container approach-grid">
        <div>
          <div className="section-label"><span>02 / THE DGTLWORK WAY</span><span className="label-line" /></div>
          <h2>Less noise.<br /><span>More meaning.</span></h2>
          <p className="approach-lead">The best digital experiences don't just look the part. They have a reason for every detail.</p>
          <Link className="text-link light-link" to="/appointment">Let's make something good <span>↗</span></Link>
        </div>
        <div className="principles">
          <div className="principle"><span>01</span><div><h3>Thoughtful from the start</h3><p>We listen, ask questions, and get to the heart of what you really need.</p></div><span className="principle-symbol">✳</span></div>
          <div className="principle"><span>02</span><div><h3>Designed with intention</h3><p>Every interaction and detail is considered, making the experience feel just right.</p></div><span className="principle-symbol">↗</span></div>
          <div className="principle"><span>03</span><div><h3>Built for real life</h3><p>Beautiful is only the beginning. We build with usability and longevity in mind.</p></div><span className="principle-symbol">◎</span></div>
        </div>
      </div>
    </section>
  )
}

function Differentiators() {
  return (
    <section id="difference" className="differentiators section-pad">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="section-label"><span>03 / WHY DGTLWORK</span><span className="label-line" /></div>
            <h2>What Sets Us Apart</h2>
          </div>
          <p>Choosing a development partner is about more than the finished product. It’s about finding a team that understands what you’re trying to do—and makes the process feel good, too.</p>
        </div>
        <div className="difference-grid">
          {differentiators.map((item) => (
            <article className="difference-card" key={item.number}>
              <div className="difference-card-top"><span>{item.number} / {String(differentiators.length).padStart(2, '0')}</span><span className="difference-symbol" aria-hidden="true">{item.symbol}</span></div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
        <div className="difference-cta">
          <p>Have an idea in mind? Let’s make it work for you.</p>
          <Link className="text-link" to="/appointment">Start a conversation <span>↗</span></Link>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container contact-inner">
        <div className="contact-copy"><div className="section-label"><span>04 / YOUR NEXT MOVE</span><span className="label-line" /></div><h2>Let's make<br /><span>something matter.</span></h2><p>Have an idea? We'd love to help you bring it to life.</p></div>
        <Link className="contact-circle" to="/appointment" aria-label="Request an appointment"><Icon name="diagonal" /><span>LET'S<br />TALK</span></Link>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <div id="top" className="site-shell">
      <Header home />
      <main>
        <Hero />
        <Services />
        <Approach />
        <Differentiators />
        <Contact />
      </main>
      <Footer home />
      <PromoPopup />
    </div>
  )
}

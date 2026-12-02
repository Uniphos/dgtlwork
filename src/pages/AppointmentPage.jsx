import AppointmentForm from '../components/AppointmentForm'
import Footer from '../components/Footer'
import Header from '../components/Header'

export default function AppointmentPage() {
  return (
    <div id="top" className="site-shell">
      <Header home={false} />
      <main className="appointment container">
        <div className="appointment-intro">
          <div className="eyebrow"><span className="status-dot" /> LET'S MAKE SOMETHING GOOD <span className="eyebrow-line" /></div>
          <h1>Let's talk<br /><span>about your idea.</span></h1>
          <p>Every great project starts with a conversation. Tell us a little about yours and choose a time that works for you.</p>
          <div className="appointment-note"><span>✳</span><p>Your chosen time is a request, not a confirmed booking. We'll follow up by email to confirm availability.</p></div>
        </div>
        <AppointmentForm />
      </main>
      <Footer />
    </div>
  )
}

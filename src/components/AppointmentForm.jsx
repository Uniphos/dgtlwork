import { useState } from 'react'
import Icon from './Icon'

const appointmentTimes = Array.from({ length: 17 }, (_, index) => {
  const hour = 8 + Math.floor(index / 2)
  const minutes = index % 2 === 0 ? '00' : '30'
  return {
    value: `${String(hour).padStart(2, '0')}:${minutes}`,
    label: `${hour % 12 || 12}:${minutes} ${hour < 12 ? 'AM' : 'PM'}`,
  }
})

function earliestDate() {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const year = tomorrow.getFullYear()
  const month = String(tomorrow.getMonth() + 1).padStart(2, '0')
  const day = String(tomorrow.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export default function AppointmentForm() {
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'your local time'

  async function handleSubmit(event) {
    event.preventDefault()
    if (isSubmitting) return

    const form = event.currentTarget
    const values = new FormData(form)
    const date = values.get('date')
    if (date < earliestDate()) {
      setMessage('Please choose a date at least one calendar day ahead.')
      return
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
    if (!accessKey || !accessKey.trim()) {
      setMessage('The appointment form is not configured yet. Please try again later.')
      return
    }

    values.set('access_key', accessKey.trim())
    values.set('subject', 'Appointment request from dgtlwork')
    values.set('time_zone', timeZone)
    setMessage('')
    setIsSubmitting(true)

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(values)),
      })
      const result = await response.json()
      if (!response.ok || result.success !== true) {
        setMessage('Your request could not be sent. Please try again later.')
        return
      }

      form.reset()
      setMessage('Your request was sent. We will follow up by email to confirm availability.')
    } catch (error) {
      console.error('Appointment request failed:', error)
      setMessage('Your request could not be sent. Please check your connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="appointment-card">
      <div className="section-label"><span>REQUEST A CONVERSATION</span><span className="label-line" /></div>
      <h2>Find a time.</h2>
      <p>Choose a date at least one calendar day ahead and a time from 8:00 AM to 4:00 PM in 30-minute increments.</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" autoComplete="name" required />
        <label htmlFor="email">Email address</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
        <div className="appointment-fields">
          <div><label htmlFor="date">Preferred date</label><input id="date" name="date" type="date" min={earliestDate()} required /></div>
          <div><label htmlFor="time">Preferred time</label><select id="time" name="time" defaultValue="" required><option value="" disabled>Select a time</option>{appointmentTimes.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}</select></div>
        </div>
        <p className="timezone">Time zone: {timeZone}</p>
        <label htmlFor="details">Tell us about your project <span>(optional)</span></label>
        <textarea id="details" name="details" rows="4" />
        <button className="button button-primary appointment-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending...' : 'Send request'} <Icon name="arrow" /></button>
        <p className="form-note">Your request is sent through Web3Forms. The requested time is not a confirmed booking.</p>
        {message && <p className="form-message" role="status">{message}</p>}
      </form>
    </div>
  )
}

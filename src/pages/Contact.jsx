import { useState } from 'react'
import { site, services, tel } from '../data/site.js'
import usePageTitle from '../hooks/usePageTitle.js'
import PageHeader from '../components/PageHeader.jsx'

// The form has no backend: it opens WhatsApp with the enquiry already written,
// so the message reaches the business directly.
export default function Contact() {
  usePageTitle('Contact')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const service = services.find((s) => s.id === f.get('service'))?.title ?? 'Not sure / Other'
    const text = [
      `Hello ${site.name}, I would like free guidance / an inspection.`,
      `Name: ${f.get('name')}`,
      `Phone: ${f.get('phone')}`,
      f.get('location') && `Location: ${f.get('location')}`,
      `Service: ${service}`,
      f.get('message') && `Details: ${f.get('message')}`,
    ]
      .filter(Boolean)
      .join('\n')
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    setSent(true)
  }

  return (
    <>
      <PageHeader title="Contact Us" subtitle="Free guidance and information — call, WhatsApp, email or visit us." />
      <section className="section">
        <div className="container contact" data-reveal="stagger">
          <div className="contact__info">
            <h2>Get in touch</h2>
            <ul>
              <li><strong>Contact person:</strong> {site.owner}</li>
              <li>
                <strong>Phone:</strong> <a href={tel(site.phone)}>{site.phone}</a>,{' '}
                <a href={tel(site.phone2)}>{site.phone2}</a>
              </li>
              <li>
                <strong>WhatsApp:</strong>{' '}
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">{site.phone}</a>
              </li>
              <li><strong>Email:</strong> <a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><strong>Address:</strong> {site.address}</li>
            </ul>
            <div className="map">
              <iframe
                title={`Map showing ${site.name}, Kothamangalam`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=16&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {sent ? (
            <div className="notice">
              <p><strong>Thanks!</strong> WhatsApp should have opened with your message — just press send.</p>
              <p>If it didn’t open, call us on <a href={tel(site.phone)}>{site.phone}</a> or email{' '}
                <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
              <button className="btn btn--small" type="button" onClick={() => setSent(false)}>Send another</button>
            </div>
          ) : (
            <form className="form" onSubmit={handleSubmit}>
              <h3>Send an enquiry</h3>
              <input name="name" placeholder="Your name" required />
              <input name="phone" type="tel" placeholder="Phone number" required />
              <input name="location" placeholder="Location" />
              <select name="service" defaultValue="">
                <option value="" disabled>Select a service</option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>{s.title}</option>
                ))}
                <option value="products">Buying products</option>
                <option value="other">Not sure / Other</option>
              </select>
              <textarea name="message" rows="4" placeholder="Describe the leak, problem or product you need" />
              <button className="btn" type="submit">Send via WhatsApp</button>
              <p className="form__note">Opens WhatsApp with your message ready to send.</p>
            </form>
          )}
        </div>
      </section>
    </>
  )
}

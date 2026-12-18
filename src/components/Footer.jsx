import { Link } from 'react-router-dom'
import { site, navLinks, services, tel } from '../data/site.js'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Link to="/" className="footer__brand">
            <img src="/images/logo-mark.png" alt="" width="44" height="44" />
            <span>
              {site.name}
              <small>Since {site.since}</small>
            </span>
          </Link>
          <p>{site.tagline}</p>
          <p className="footer__slogan">{site.slogan}</p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul>
            {navLinks.map((l) => (
              <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Services</h4>
          <ul>
            {services.map((s) => (
              <li key={s.id}><Link to={`/services/${s.id}`}>{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul>
            <li>{site.owner}</li>
            <li><a href={tel(site.phone)}>{site.phone}</a></li>
            <li><a href={tel(site.phone2)}>{site.phone2}</a></li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li>{site.address}</li>
          </ul>
        </div>
      </div>

      <div className="footer__giant" aria-hidden="true">{site.name}</div>
      <p className="footer__copy">© {year} {site.name}. All rights reserved.</p>
    </footer>
  )
}

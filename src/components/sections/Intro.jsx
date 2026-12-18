import { Link } from 'react-router-dom'
import { site } from '../../data/site.js'
import SplitText from '../fx/SplitText.jsx'

const roles = ['Waterproofing Experts', 'Repairs Experts', 'Exterior Coating Experts']

export default function Intro() {
  return (
    <section className="section">
      <div className="container duo">
        <figure className="duo__media" data-reveal>
          <img
            src="/images/pk-team-banner.jpg"
            alt="PK Tradings team applying a white waterproof coating on a terrace"
            loading="lazy"
            width="1536"
            height="1024"
          />
        </figure>
        <div className="duo__text">
          <span className="eyebrow" data-reveal>Since {site.since}</span>
          <SplitText text="A complete *waterproofing solution* provider." />
          <p data-reveal>
            {site.name} has been protecting homes and buildings in and around Kothamangalam since{' '}
            {site.since}. We apply waterproofing with our own trained team, and we sell the
            branded products to do it right — so you get expert advice, quality materials and
            careful workmanship from one place.
          </p>
          <ul className="checklist" data-reveal="stagger">
            {roles.map((r) => <li key={r}>{r}</li>)}
          </ul>
          <div data-reveal>
            <Link to="/about" className="btn">About Us</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

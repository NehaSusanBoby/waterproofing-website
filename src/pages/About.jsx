import { site, stats } from '../data/site.js'
import usePageTitle from '../hooks/usePageTitle.js'
import PageHeader from '../components/PageHeader.jsx'
import WhyChooseUs from '../components/sections/WhyChooseUs.jsx'
import Brands from '../components/sections/Brands.jsx'
import CtaBanner from '../components/sections/CtaBanner.jsx'

export default function About() {
  usePageTitle('About Us')

  return (
    <>
      <PageHeader title={`About ${site.name}`} subtitle={site.tagline} />
      <section className="section">
        <div className="container detail" data-reveal="stagger">
          <div className="detail__main">
            <img
              className="detail__img"
              src="/images/logo-full.jpg"
              alt="PK Tradings logo"
              width="1050"
              height="190"
            />
            <h2>Our Story</h2>
            <p>
              {site.name} started in {site.since} in Kothamangalam with a simple aim: to give
              homeowners and builders one reliable place for waterproofing. Led by {site.owner},
              we have grown into a complete waterproofing solution provider — we apply waterproofing,
              repairs and exterior coatings with our own team, and we sell the products to do it.
            </p>
            <p>
              As dealers for Dr. Fixit, Sika, MYK Arment and BASF, and suppliers of cement, bricks and
              construction chemicals, we know which system works for each part of a building — from
              the foundation and basement to bathrooms, water tanks, walls and the open terrace.
            </p>
            <h2>Our Promise</h2>
            <p>
              <strong>{site.slogan}</strong> We find the real cause of a leak, use quality branded
              materials, and finish every job carefully — and our guidance is always free.
            </p>
          </div>
          <aside className="detail__aside">
            <ul className="stat-list">
              {stats.map((s) => (
                <li key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
        <div className="container">
          <div className="grid grid--2 mt" data-reveal="stagger">
            <img className="rounded" src="/images/pk-team-back.jpg" alt="PK Tradings applicator with a coating roller" loading="lazy" width="439" height="440" />
            <img className="rounded" src="/images/pk-team-detail.jpg" alt="PK Tradings applicator coating a parapet wall" loading="lazy" width="436" height="440" />
          </div>
        </div>
      </section>
      <WhyChooseUs />
      <Brands />
      <CtaBanner />
    </>
  )
}

import { brands, productRanges } from '../data/site.js'
import usePageTitle from '../hooks/usePageTitle.js'
import PageHeader from '../components/PageHeader.jsx'
import CtaBanner from '../components/sections/CtaBanner.jsx'

export default function Products() {
  usePageTitle('Products')

  return (
    <>
      <PageHeader
        title="Products & Sales"
        subtitle="Dealers in cement, bricks and construction chemicals from India’s leading brands."
      />
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow" data-reveal>What we sell</span>
            <h2 data-reveal>Everything you need to build dry.</h2>
            <p data-reveal>Visit our shop in Kothamangalam or call us for availability and the right product for your job.</p>
          </div>
          <div className="grid" data-reveal="stagger">
            {productRanges.map((p) => (
              <div key={p.title} className="feature">
                <span className="card__icon" aria-hidden="true">{p.icon}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
            <div className="feature">
              <span className="card__icon" aria-hidden="true">🏗️</span>
              <h3>Cement &amp; Bricks</h3>
              <p>Cement and bricks for new construction and repair work.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section section--alt">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow" data-reveal>Our brands</span>
            <h2 data-reveal>Authorised dealers of trusted names.</h2>
          </div>
          <ul className="brands" data-reveal="stagger">
            {brands.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </div>
      </section>
      <CtaBanner title="Not sure which product you need?" text="Get free guidance and information — call or WhatsApp us." />
    </>
  )
}

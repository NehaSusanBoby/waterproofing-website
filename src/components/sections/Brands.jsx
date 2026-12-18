import { Link } from 'react-router-dom'
import { brands } from '../../data/site.js'
import SplitText from '../fx/SplitText.jsx'

export default function Brands({ showLink = true }) {
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow" data-reveal>Applicator &amp; Sales</span>
          <SplitText text="Trusted brands, *expert hands.*" />
          <p data-reveal>
            Dealers in cement, bricks and construction chemicals from India’s leading brands.
          </p>
        </div>
        <ul className="brands" data-reveal="stagger">
          {brands.map((b) => <li key={b}>{b}</li>)}
        </ul>
        {showLink && (
          <div className="center mt" data-reveal>
            <Link to="/products" className="btn">View Products</Link>
          </div>
        )}
      </div>
    </section>
  )
}

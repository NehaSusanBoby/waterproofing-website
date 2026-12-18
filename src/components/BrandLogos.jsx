import { brands } from '../data/site.js'

// Logos of the brands PK Tradings applies and sells.
export default function BrandLogos() {
  return (
    <ul className="brands" data-reveal="stagger">
      {brands.map((b) => (
        <li key={b.name} className="brands__item">
          <img src={b.logo} alt={`${b.name} logo`} width={b.w} height={b.h} loading="lazy" />
        </li>
      ))}
    </ul>
  )
}

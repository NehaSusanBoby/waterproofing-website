import { Link, useParams } from 'react-router-dom'
import { services } from '../data/site.js'
import usePageTitle from '../hooks/usePageTitle.js'
import PageHeader from '../components/PageHeader.jsx'
import CtaBanner from '../components/sections/CtaBanner.jsx'
import NotFound from './NotFound.jsx'

export default function ServiceDetail() {
  const { serviceId } = useParams()
  const service = services.find((s) => s.id === serviceId)
  usePageTitle(service?.title ?? 'Service not found')

  if (!service) return <NotFound />

  const others = services.filter((s) => s.id !== service.id)

  return (
    <>
      <PageHeader title={service.title} subtitle={service.description} />
      <section className="section">
        <div className="container detail" data-reveal="stagger">
          <div className="detail__main">
            <img className="detail__img" src={service.image} alt={service.title} />
            <h2>Overview</h2>
            <p>{service.details}</p>
            <p>{service.extra}</p>
            <h3>Where we apply it</h3>
            <ul className="tags">
              {service.areas.map((a) => <li key={a}>{a}</li>)}
            </ul>
            <h3>Benefits</h3>
            <ul className="checklist">
              {service.benefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <Link to="/contact" className="btn">Get Free Guidance</Link>
          </div>
          <aside className="detail__aside">
            <h3>Other Services</h3>
            <ul>
              {others.map((s) => (
                <li key={s.id}><Link to={`/services/${s.id}`}>{s.title}</Link></li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
      <CtaBanner />
    </>
  )
}

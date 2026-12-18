import { projects } from '../data/site.js'
import usePageTitle from '../hooks/usePageTitle.js'
import PageHeader from '../components/PageHeader.jsx'
import CtaBanner from '../components/sections/CtaBanner.jsx'

export default function Projects() {
  usePageTitle('Projects')

  return (
    <>
      <PageHeader title="Our Work" subtitle="Photos from our team on site." />
      <section className="section">
        <div className="container">
          <div className="grid grid--2" data-reveal="stagger">
            {projects.map((p) => (
              <article key={p.id} className="project">
                <img className="project__img" src={p.image} alt={p.title} width="1280" height="960" />
                <div className="project__body">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </article>
            ))}
          </div>
          <figure className="banner-img mt" data-reveal>
            <img
              src="/images/pk-team-banner.jpg"
              alt="PK Tradings team in uniform coating a terrace — Quality Work. Lasting Protection."
              loading="lazy"
              width="1536"
              height="1024"
            />
          </figure>
        </div>
      </section>
      <CtaBanner />
    </>
  )
}

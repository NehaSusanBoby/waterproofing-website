import { Link } from 'react-router-dom'
import { projects } from '../../data/site.js'
import SplitText from '../fx/SplitText.jsx'

export default function RecentWork() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow" data-reveal>On site</span>
          <SplitText text="Our team, *at work.*" />
          <p data-reveal>Real photos from a recent commercial terrace waterproofing job.</p>
        </div>
        <div className="grid grid--2" data-reveal="stagger">
          {projects.map((p) => (
            <article key={p.id} className="project">
              <img className="project__img" src={p.image} alt={p.title} loading="lazy" width="1280" height="960" />
              <div className="project__body">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="center mt" data-reveal>
          <Link to="/projects" className="btn">See Our Work</Link>
        </div>
      </div>
    </section>
  )
}

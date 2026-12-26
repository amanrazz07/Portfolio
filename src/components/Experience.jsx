import { FiAward } from 'react-icons/fi'
import { timeline } from '../data'

const illustrations = ['cap', 'bulb', 'coffee', 'award']

export default function Experience() {
  return <section className="wrap chapter" id="experience" data-reveal>
    <h2 data-rise>Experience &amp; Achievements</h2>
    <ol className="timeline">
      {timeline.map(({title,period,org,description,stat,stats,badges},i) =>
        <li key={title} data-rise id={badges ? 'achievements' : undefined}>
          <div className="illustration" aria-hidden="true">
            <img src={'/' + illustrations[i] + '.webp'} alt="" width="128" height="128" loading="lazy" />
          </div>
          <div>
            <h3>{title}</h3>
            <p>{org}<br/>{period}</p>
            <details>
              <summary aria-label={'Learn more about ' + title}><span>Learn more</span><span>Show less</span></summary>
              <p>{description}</p>
              {(stats || stat) && <div className="scores">{(stats || [stat]).map(item =>
                <span key={item.label}><b>{item.value}</b> {item.label}</span>)}</div>}
              {badges && <div className="badges">{badges.map(label => <span key={label}><FiAward/>{label}</span>)}</div>}
            </details>
          </div>
        </li>
      )}
    </ol>
  </section>
}

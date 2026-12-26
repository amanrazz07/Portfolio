import { FiAward } from 'react-icons/fi'
import { HiOutlineAcademicCap } from 'react-icons/hi'
import { SiCodechef, SiLeetcode } from 'react-icons/si'
import { timeline } from '../data'

const icons = [HiOutlineAcademicCap, SiLeetcode, SiCodechef, FiAward]

export default function Experience() {
  return <section className="wrap chapter journey" id="experience">
    <div data-reveal>
      <div className="eyebrow" data-rise>Journey</div>
      <h2 data-rise>Experience <br/>&amp; Achievements<span>.</span></h2>
    </div>
    <div className="timeline">
      <div className="thread" aria-hidden="true"/>
      <ol>
        {timeline.map(({title,period,org,description,stat,stats,badges},i) => {
          const Icon = icons[i]
          return <li key={title} data-reveal id={badges ? 'achievements' : undefined}>
            <span className="milestone"><Icon aria-hidden="true" /></span>
            <div data-rise className="date">{period}</div>
            <h3 data-rise>{title}</h3>
            <div data-rise>{org}</div>
            <p data-rise>{description}</p>
            {(stats || stat) && <div className="scores">{(stats || [stat]).map(item =>
              <span key={item.label}><b>{item.value}</b> {item.label}</span>)}</div>}
            {badges && <div className="badges">{badges.map(label => <span key={label}><FiAward/>{label}</span>)}</div>}
          </li>
        })}
      </ol>
    </div>
  </section>
}

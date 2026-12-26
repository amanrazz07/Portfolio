import { FiArrowUpRight, FiAward, FiCode, FiZap, FiTarget } from 'react-icons/fi'
import { credentials, timeline } from '../data'

const icons = [FiCode,FiZap,FiTarget,FiAward]

export default function Experience() {
  return <>
    <section className="wrap chapter journey" id="experience">
      <div data-reveal>
        <div className="eyebrow" data-rise>04 / Journey</div>
        <h2 data-rise>Experience<br/>&amp; education<span>.</span></h2>
        <a className="text-link" href="#achievements">Achievements <FiArrowUpRight /></a>
      </div>
      <ol className="timeline">
        <span className="thread" aria-hidden="true"/>
        {timeline.map(([date,title,org,details]) =>
          <li key={date} data-reveal>
            <div data-rise className="date">{date}</div>
            <h3 data-rise>{title}</h3>
            <div data-rise>{org}</div>
            <p data-rise>{details}</p>
          </li>)}
      </ol>
    </section>
    <section id="achievements" className="wrap chapter honors" data-reveal>
      <div className="eyebrow" data-rise>05 / Achievements &amp; certifications</div>
      <h2 data-rise>Coding milestones<span>.</span></h2>
      <ul>
        {credentials.map(([source,title,detail,url],i) => {
          const Icon = icons[i]
          return <li key={title} data-rise>
            <Icon />
            <span>{source}</span>
            <h3>{url ? <a href={url} target="_blank" rel="noreferrer">{title} <FiArrowUpRight /></a> : title}</h3>
            <p>{detail}</p>
          </li>
        })}
      </ul>
    </section>
  </>
}

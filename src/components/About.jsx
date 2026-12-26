import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { FiLayers, FiZap, FiMonitor, FiCode } from 'react-icons/fi'
import { features, stats, roles } from '../data'
import { useStill } from './Portfolio'

const icons = [FiLayers, FiZap, FiMonitor, FiCode]

function Role() {
  const heading = useRef(null)
  const visible = useInView(heading)
  const still = useStill()
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (still || !visible) return
    const timer = setInterval(() => setIndex(i => (i + 1) % roles.length), 4800)
    return () => clearInterval(timer)
  }, [still, visible])
  return <h2 ref={heading}>
    <span className="sr-only">Who I Am. {roles.join(', ')}</span>
    <span aria-hidden="true">I'm a <span key={index} className="role">{roles[still ? 0 : index]}.</span></span>
  </h2>
}

export default function About() {
  return <section id="about" className="chapter wrap" data-reveal>
    <div data-rise><Role /></div>
    <p data-rise>I'm <strong>Aman Kumar</strong>, a CS student at <strong>Galgotias University</strong> (2027) — focused on frontend development, responsive design, and interactive web experiences.</p>
    <p data-rise>I build with HTML, CSS, JavaScript &amp; React, and actively solve 500+ DSA problems across LeetCode, CodeChef &amp; GFG.</p>
    <dl className="facts" data-rise>
      {stats.map(({value,label}) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
    <ul className="features">
      {features.map(({title,desc},i) => {
        const Icon = icons[i]
        return <li key={title} data-rise><Icon aria-hidden="true"/><h3>{title}</h3><p>{desc}</p></li>
      })}
    </ul>
  </section>
}

import { useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { FiLayers, FiZap, FiMonitor, FiCode } from 'react-icons/fi'
import { features, stats } from '../data'
import { useStill } from './Portfolio'
import Stage from './Stage'
import { tools } from './TechStack'

const icons = [FiLayers,FiZap,FiMonitor,FiCode]

function SkillOrbit() {
  const area = useRef(null)
  const inView = useInView(area,{once:true,margin:'180px'})
  const control = useRef({drag:0,turns:0})
  const [ready,setReady] = useState(false)
  const [selected,setSelected] = useState(null)
  const still = useStill()
  return <div ref={area} className="skills-world">
    {inView && <Stage area={area} still={still} control={control} onReady={setReady} />}
    {!ready && <img className="fallback-mark" src="/favicon.svg" alt="" width="140" height="84" />}
    {!still && ready && <button className="rotate" aria-label="Rotate the 3D AK monogram"
      onClick={() => control.current.turns++} />}
    <div className="tools-orbit">
      {tools.map(([name,Icon,color],i) => {
        const angle = i*Math.PI/4 - Math.PI/2
        return <button style={{ left:50+42*Math.cos(angle)+'%', top:50+42*Math.sin(angle)+'%', '--tool':color }}
          key={name} aria-label={name} aria-pressed={selected===name}
          onClick={() => { setSelected(selected===name ? null : name); control.current.turns++ }}>
          <Icon aria-hidden="true"/>
        </button>
      })}
    </div>
    <span className="tool-caption" role="status">{selected}</span>
  </div>
}

export default function About() {
  return <section id="about" className="chapter wrap">
    <div className="about-grid">
      <div data-reveal>
        <div className="eyebrow" data-rise>About</div>
        <h2 data-rise>Who I Am<span>.</span></h2>
        <p data-rise>I'm <strong>Aman Kumar</strong>, a CS student at <strong>Galgotias University</strong> (2027) — focused on frontend development, responsive design, and interactive web experiences.</p>
        <p data-rise>I build with HTML, CSS, JavaScript &amp; React, and actively solve 500+ DSA problems across LeetCode, CodeChef &amp; GFG.</p>
        <dl className="facts">
          {stats.map(({value,label}) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </div>
      <SkillOrbit />
    </div>
    <ul className="features" data-reveal>
      {features.map(({title,desc},i) => {
        const Icon = icons[i]
        return <li key={title} data-rise><Icon aria-hidden="true"/><h3>{title}</h3><p>{desc}</p></li>
      })}
    </ul>
  </section>
}

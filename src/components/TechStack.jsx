import { useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { useStill } from './Portfolio'
import Stage from './Stage'
import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaGitAlt, FaFigma } from 'react-icons/fa'
import { SiTailwindcss, SiVite } from 'react-icons/si'

export const tools = [
  ['HTML', FaHtml5, '#ff7241'], ['CSS', FaCss3Alt, '#469bff'],
  ['JavaScript', FaJsSquare, '#f8dc4a'], ['React', FaReact, '#62dafb'],
  ['Tailwind CSS', SiTailwindcss, '#29cbff'], ['Vite', SiVite, '#a587ff'],
  ['Git', FaGitAlt, '#ff6e4c'], ['Figma', FaFigma, '#c495ff'],
]

function Monogram({ control }) {
  const area = useRef(null)
  const inView = useInView(area, { once:true, margin:'240px' })
  const [ready, setReady] = useState(false)
  const still = useStill()
  return <div ref={area} className="core">
    {inView && <Stage area={area} still={still} control={control} onReady={setReady} />}
    {!ready && <img className="fallback-mark" src="/favicon.svg" alt="" width="120" height="72" />}
    {!still && ready && <button className="rotate" aria-label="Rotate the 3D AK monogram"
      onClick={() => control.current.turns++} />}
  </div>
}

export default function TechStack() {
  const system = useRef(null)
  const visible = useInView(system)
  const control = useRef({ turns:0 })
  const [selected, setSelected] = useState('')
  return <section className="chapter wrap" id="skills" data-reveal>
    <h2 data-rise>My <span>Tech Stack</span></h2>
    <div className="skills-world">
      <div className="toolbox">
        {tools.map(([name,Icon,color]) =>
          <button key={name} style={{ '--tool':color }} title={name} aria-label={name}
            aria-pressed={selected===name} onClick={() => {
              setSelected(selected===name ? '' : name)
              control.current.turns++
            }}>
            <Icon aria-hidden="true" />
          </button>
        )}
      </div>
      <svg className="connections" viewBox="0 0 500 295" preserveAspectRatio="none" fill="none" aria-hidden="true">
        {[50,150,250,350,450,150,250,350].map((x,i) => {
          const y = i < 5 ? 0 : 80
          const end = 250+(x-250)*.19
          return <path key={i} d={`M${x} ${y} Q${end} ${y+110} ${end} 295`}
            className={selected===tools[i][0] ? 'active' : ''} />
        })}
      </svg>
      <div className="system" ref={system} data-visible={visible}>
        <div className="rings" aria-hidden="true">
          {[0,1,2].map(n => <div className="orbit-line" key={n}>
            {tools.map(([name,Icon],i) => i%3===n && <span key={name}
              className={selected===name ? 'active' : ''} style={{ '--start': i*45+12+'deg' }}>
              <Icon />
            </span>)}
          </div>)}
        </div>
        <Monogram control={control} />
      </div>
      <div role="status" className="tool-caption">{selected}</div>
    </div>
  </section>
}

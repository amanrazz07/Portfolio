import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import { FaJava } from 'react-icons/fa'
import {
  SiPython, SiReact, SiJavascript, SiMysql, SiGit, SiTailwindcss,
  SiHtml5, SiCss, SiTensorflow, SiKeras, SiFastapi, SiNodedotjs, SiMongodb, SiFigma,
} from 'react-icons/si'
import { useStill } from './Portfolio'
import Stage from './Stage'

const skills = [
  ['Machine learning', [['Python',SiPython],['TensorFlow',SiTensorflow],['Keras',SiKeras],['FastAPI',SiFastapi]]],
  ['Frontend', [['React',SiReact],['JavaScript',SiJavascript],['Tailwind CSS',SiTailwindcss],['HTML',SiHtml5],['CSS',SiCss]]],
  ['Backend', [['Java',FaJava],['Node.js',SiNodedotjs],['MySQL',SiMysql],['MongoDB',SiMongodb]]],
  ['Tools', [['Git',SiGit],['Figma',SiFigma]]],
]
const allSkills = skills.flatMap(([,list]) => list)

export default function TechStack() {
  const area = useRef(null)
  const visible = useInView(area, { once:true, margin:'280px' })
  const [mode, setMode] = useState(0)
  const [ready, setReady] = useState(false)
  const still = useStill()
  return <section id="skills" className="chapter skills">
    <div className="wrap skill-grid" data-reveal>
      <div>
        <div className="eyebrow" data-rise>02 / Skills</div>
        <h2 data-rise>My toolkit<span>.</span></h2>
        <div className="skill-index">
          {skills.map(([category,list],i) =>
            <button key={category} onClick={() => setMode(i)} aria-pressed={mode === i} className="w-full text-left">
              <span className="flex items-center justify-between">{category} <FiArrowUpRight /></span>
              <span className="skill-list">{list.map(s => s[0]).join(' · ')}</span>
            </button>)}
        </div>
      </div>
      <div className="universe" ref={area}>
        {visible && <Stage area={area} mode={mode} still={still} onReady={setReady} />}
        {!ready && <div className="still-core" />}
        <div className="orbit-icons" key={mode} aria-hidden="true">
          {skills[mode][1].map(([name,Icon],i,list) => {
            const angle = (i / list.length) * Math.PI * 2 - .53
            return <motion.span key={name} initial={still ? false : {scale:0,rotate:-60}}
              animate={{scale:1,rotate:0}} transition={{delay:i*.06,type:'spring',stiffness:130}}
              style={{left: 50 + Math.cos(angle)*39+'%', top:50 + Math.sin(angle)*38+'%'}}>
              <Icon />{name}
            </motion.span>
          })}
        </div>
      </div>
    </div>
    <div className="marquee" aria-hidden="true">
      {[0,1].map(n => <div key={n}>{allSkills.map(([name,Icon]) =>
        <span key={name}><Icon/>{name}</span>
      )}</div>)}
    </div>
  </section>
}

import { useRef, useState } from 'react'
import { motion, useSpring } from 'framer-motion'
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiGithub, FiX, FiShield, FiCheckSquare, FiCalendar, FiCheck } from 'react-icons/fi'
import { FaChessKnight } from 'react-icons/fa'
import { projects, otherProjects, github } from '../data'
import { useStill } from './Portfolio'
import { Magnetic } from './Motion'

function Cover({ project, index, open }) {
  const still = useStill()
  const rx = useSpring(0,{stiffness:165,damping:18})
  const ry = useSpring(0,{stiffness:165,damping:18})
  const ripple = useRef(null)
  const inside = useRef(false)
  function tilt(e) {
    if (still || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    rx.set(((e.clientY-rect.top)/rect.height-.5)*-14)
    ry.set(((e.clientX-rect.left)/rect.width-.5)*14)
    if (!inside.current) {
      inside.current = true
      ripple.current?.beginElement?.()
    }
  }
  return <article className="project" aria-label={project.title}>
    <button onClick={() => open(project)} onPointerMove={tilt}
      onPointerLeave={() => { rx.set(0); ry.set(0); inside.current=false }}
      className="project-link w-full text-left" aria-haspopup="dialog">
      <motion.div className="cover" style={{rotateX:rx, rotateY:ry}}>
        <svg aria-hidden="true" width="0" height="0" className="absolute">
          <filter id={'water'+index} x="-8%" y="-8%" width="116%" height="116%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency=".013 .026" numOctaves="2" seed="3" result="waves" />
            <feDisplacementMap in="SourceGraphic" in2="waves" scale="0" xChannelSelector="R" yChannelSelector="G">
              <animate ref={ripple} attributeName="scale" begin="indefinite" dur=".78s" values="0;62;14;0" keyTimes="0;.2;.57;1"/>
            </feDisplacementMap>
          </filter>
        </svg>
        <img src={project.image} alt="" loading="lazy" decoding="async" width="832" height="466"
          style={{'--liquid':'url(#water'+index+')'}} />
        <span className="round"><FiArrowUpRight /></span>
      </motion.div>
      <span className="project-label">{'0'+(index+1)} / {project.role} <i /> {project.status}</span>
      <span className="project-name">{project.title}</span>
      <span className="summary">{project.subtitle}</span>
      <span className="tags">{project.tech.map(name => <span key={name}>{name}</span>)}</span>
    </button>
  </article>
}


function ProjectInfo({ project, dialog }) {
  return <dialog ref={dialog} aria-labelledby="detail-title" data-lenis-prevent
    onClick={e => { if (e.target === dialog.current) dialog.current.close() }}>
    {project && <div>
      <button className="round close" aria-label="Close project" onClick={() => dialog.current.close()}><FiX /></button>
      <img src={project.image} alt="" width="832" height="466" />
      <div className="details">
        <div className="eyebrow">{project.role} / {project.status}</div>
        <h3 id="detail-title">{project.title}</h3>
        <h4>{project.subtitle}</h4>
        <p>{project.description}</p>
        <ul>{project.highlights.map(item => <li key={item}><FiCheck />{item}</li>)}</ul>
        <div className="tags">{project.tech.map(name => <span key={name}>{name}</span>)}</div>
        {project.github && <a className="text-link" target="_blank" rel="noreferrer" href={project.github}><FiGithub /> Source Code <FiArrowUpRight /></a>}
      </div>
    </div>}
  </dialog>
}

const icons = [FiShield, FaChessKnight, FiCheckSquare, FiCalendar]

export default function Projects() {
  const gallery = useRef(null)
  const dialog = useRef(null)
  const still = useStill()
  const [current,setCurrent] = useState(0)
  const [project,setProject] = useState(null)
  function open(p) {
    setProject(p)
    dialog.current.showModal()
  }
  function step(to, focus=false) {
    const item = gallery.current.children[to]
    if (!item) return
    if (focus) item.querySelector('button').focus({preventScroll:true})
    gallery.current.scrollTo({left:item.offsetLeft-gallery.current.children[0].offsetLeft, behavior:still ? 'instant' : 'smooth'})
  }
  return <section id="projects" className="chapter" aria-label="Projects">
    <div className="wrap">
      <div className="heading-row" data-reveal>
        <div>
          <div className="eyebrow" data-rise>Projects</div>
          <h2 data-rise>What I've Built<span>.</span></h2>
        </div>
        <div className="arrows gap-2">
          <button className="round" disabled={current === 0} aria-label="Previous project" onClick={() => step(0)}><FiArrowLeft /></button>
          <button className="round" disabled={current === 1} aria-label="Next project" onClick={() => step(1)}><FiArrowRight /></button>
        </div>
      </div>
      <div className="gallery" ref={gallery}
        onScroll={e => setCurrent(e.currentTarget.scrollLeft > e.currentTarget.clientWidth/2 ? 1 : 0)}
        onKeyDown={e => {
          const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
          if (!dir) return
          e.preventDefault()
          step([...gallery.current.children].indexOf(e.target.closest('article'))+dir,true)
        }}>
        {projects.map((p,i) => <Cover key={p.title} project={p} index={i} open={open} />)}
      </div>
      <div className="archive" data-reveal>
        <h3 data-rise>More Projects</h3>
        {otherProjects.map((p,i) => {
          const Icon = icons[i]
          return <a data-rise key={p.title} href={p.github} target="_blank" rel="noreferrer">
            <Icon aria-hidden="true" />
            <div><h4>{p.title}</h4><span>{p.subtitle}</span></div>
            <p>{p.description}</p>
            <div className="tools-used">{p.tech.join(' · ')}</div>
            <FiArrowUpRight aria-label="View Code" />
          </a>
        })}
      </div>
      <Magnetic className="text-link" href={github+'?tab=repositories'} target="_blank" rel="noreferrer">
        <FiGithub/> View all on GitHub <FiArrowUpRight/>
      </Magnetic>
    </div>
    <ProjectInfo project={project} dialog={dialog} />
  </section>
}

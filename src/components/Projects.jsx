import { useRef, useState } from 'react'
import { motion, useSpring } from 'framer-motion'
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiGithub, FiX, FiPlus } from 'react-icons/fi'
import { projects, moreWork, github } from '../data'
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
  return <article className="project" aria-label={project.name}>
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
      <span className="project-label">{'0'+(index+1)} / {project.field}</span>
      <span className="project-name">{project.name}</span>
      <span className="summary">{project.summary}</span>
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
        <div className="eyebrow">{project.field}</div>
        <h3 id="detail-title">{project.name}</h3>
        <p>{project.summary} {project.detail}</p>
        <div className="stack">{project.stack.join('  /  ')}</div>
        <div className="flex items-center flex-wrap gap-6">
          {project.live && <a className="pill primary" href={project.live} target="_blank" rel="noreferrer">Live site <FiArrowUpRight /></a>}
          {project.repo ? <a className="text-link" target="_blank" rel="noreferrer" href={github+'/'+project.repo}><FiGithub /> Source code</a>
            : <a className="text-link" href="#contact" onClick={() => dialog.current.close()}>Ask about SmartCart <FiArrowUpRight /></a>}
        </div>
      </div>
    </div>}
  </dialog>
}

export default function Projects() {
  const gallery = useRef(null)
  const dialog = useRef(null)
  const still = useStill()
  const [current,setCurrent] = useState(0)
  const [end,setEnd] = useState(false)
  const [project,setProject] = useState(null)
  function open(p) {
    setProject(p)
    dialog.current.showModal()
  }
  function step(by) {
    const rail = gallery.current
    const distance = rail.children[1].offsetLeft-rail.children[0].offsetLeft
    rail.scrollBy({left:distance*by,behavior:still ? 'instant' : 'smooth'})
  }
  function measure() {
    const rail = gallery.current
    const distance = rail.children[1].offsetLeft-rail.children[0].offsetLeft
    setCurrent(Math.round(rail.scrollLeft/distance))
    setEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth-2)
  }
  return <section id="projects" className="chapter" aria-label="Projects">
    <div className="wrap flex items-end justify-between" data-reveal>
      <div>
        <div className="eyebrow" data-rise>03 / Projects</div>
        <h2 data-rise>Selected work<span>.</span></h2>
      </div>
      <div className="arrows flex gap-3">
        <Magnetic as="button" className="round" disabled={!current} aria-label="Previous project" onClick={() => step(-1)}><FiArrowLeft /></Magnetic>
        <Magnetic as="button" className="round" disabled={end} aria-label="Next project" onClick={() => step(1)}><FiArrowRight /></Magnetic>
      </div>
    </div>
    <div className="gallery" ref={gallery} onScroll={measure}
      onKeyDown={e => {
        const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
        if (!dir) return
        e.preventDefault()
        const item = e.target.closest('article')
        const next = dir > 0 ? item?.nextElementSibling : item?.previousElementSibling
        next?.querySelector('button').focus({preventScroll:true})
        next?.scrollIntoView({inline:'center',block:'nearest',behavior:still?'instant':'smooth'})
      }}>
      {projects.map((p,i) => <Cover key={p.name} project={p} index={i} open={open} />)}
    </div>
    <div className="wrap">
      <details className="archive">
        <summary className="flex justify-between items-center">More projects <FiPlus /></summary>
        {moreWork.map(([name,url]) => <a key={url} className="flex justify-between items-center" href={github+'/'+url} target="_blank" rel="noreferrer">{name} <FiArrowUpRight/></a>)}
        <a className="flex justify-between items-center" href={github+'?tab=repositories'} target="_blank" rel="noreferrer">All GitHub repositories <FiGithub /></a>
      </details>
    </div>
    <ProjectInfo project={project} dialog={dialog} />
  </section>
}

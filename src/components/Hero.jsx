import { useEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiMail, FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi'
import { SiReact } from 'react-icons/si'
import { email, github, linkedin, instagram, roles } from '../data'
import { Magnetic } from './Motion'
import { useStill } from './Portfolio'
import { outline } from './portrait'
import Stage from './Stage'

const links = [
  ['GitHub', github, FiGithub],
  ['LinkedIn', linkedin, FiLinkedin],
  ['Instagram', instagram, FiInstagram],
  ['Email', 'mailto:' + email, FiMail],
]

export function Socials({ footer = false }) {
  return <div className="socials flex items-center">
    {links.map(([label, href, Icon]) => (footer || label !== 'Instagram') && (
      <Magnetic key={label} href={href} aria-label={label} title={label}
        target={label === 'Email' ? undefined : '_blank'} rel="noreferrer">
        <Icon aria-hidden="true"/>
      </Magnetic>
    ))}
  </div>
}

function Role() {
  const [index, setIndex] = useState(0)
  const still = useStill()
  useEffect(() => {
    if (still) return
    const id = setInterval(() => {
      if (!document.hidden && window.scrollY < window.innerHeight) {
        setIndex(i => (i + 1) % roles.length)
      }
    }, 5600)
    return () => clearInterval(id)
  }, [still])
  return <div className="role">
    <span className="sr-only">{roles.join(', ')}</span>
    <span key={index} aria-hidden="true">{roles[still ? 0 : index]}</span>
  </div>
}

function Portrait({onReady, ready}) {
  const still = useStill()
  const area = useRef(null)
  const control = useRef({ turns:0, drag:0, down:null })
  function release(e) {
    const c = control.current
    if (c.down !== null && Math.abs(e.clientX-c.down) < 6 && e.type !== 'pointercancel') c.turns++
    c.down = null
    c.drag = 0
  }
  return <div className="portrait-scene" ref={area}>
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        <clipPath id="silhouette" clipPathUnits="objectBoundingBox">
          <path transform="scale(.0009765625)" d={outline} />
        </clipPath>
      </defs>
    </svg>
    <div className="halo" />
    {!ready && <div aria-hidden="true" className="orbit-fallback">
      <span><SiReact /></span><span>&lt;/&gt;</span><span>JS</span>
    </div>}
    <div className="photo">
      <img src="/profile.jpg" alt="Aman Kumar" width="1024" height="1024" fetchPriority="high" />
    </div>
    <Stage area={area} onReady={onReady} control={control} still={still} portrait />
    {!still && ready && <button type="button" className="orbit-control" aria-label="Spin the 3D icons around Aman"
      onPointerDown={e => {
        control.current.down = e.clientX
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={e => {
        const c = control.current
        if (c.down !== null) c.drag = (e.clientX-c.down) * .012
      }}
      onPointerCancel={release} onPointerUp={release}
      onClick={e => { if (e.detail === 0) control.current.turns++ }} />}
    <div className="availability"><i/>Open to opportunities</div>
  </div>
}

export default function Hero({onReady, ready}) {
  return <section id="hero" aria-label="Introduction">
    <div className="wrap hero-content">
      <div className="intro">
        <div className="hello"><span aria-hidden="true">&gt;</span> Hello, I'm</div>
        <h1>Aman Kumar</h1>
        <Role />
        <p>Crafting beautiful and interactive web experiences. Passionate about responsive design, pixel-perfect UI, and bringing creative ideas to life with clean code.</p>
        <div className="actions flex items-center">
          <Magnetic className="pill primary" href="#projects">View Projects <FiArrowUpRight /></Magnetic>
          <Magnetic className="pill" href="#contact"><FiMail /> Contact Me</Magnetic>
        </div>
        <Socials />
      </div>
      <div className="portrait">
        <Portrait ready={ready} onReady={onReady} />
      </div>
    </div>
  </section>
}

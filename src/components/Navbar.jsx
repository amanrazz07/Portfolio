import { useEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'
import { sections } from '../data'
import { Magnetic, Scramble } from './Motion'

export default function Navbar() {
  const [active, setActive] = useState('hero')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const button = useRef(null)
  useEffect(() => {
    const targets = [...document.querySelectorAll('main > section')]
    function detect() {
      const here = targets.filter(node => node.getBoundingClientRect().top < innerHeight * .42).at(-1)
      setActive(here?.id === 'achievements' ? 'experience' : here?.id || 'hero')
      setScrolled(window.scrollY > 30)
    }
    detect()
    window.addEventListener('scroll', detect, { passive: true })
    window.addEventListener('resize', detect)
    return () => {
      window.removeEventListener('scroll', detect)
      window.removeEventListener('resize', detect)
    }
  }, [])
  return <header className={scrolled || open ? 'raised' : ''}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
    onKeyDown={e => { if (e.key === 'Escape') { setOpen(false); button.current.focus() } }}>
    <div className="bar wrap flex items-center justify-between">
      <a href="#hero" className="brand" aria-label="Aman Kumar, home" onClick={() => setOpen(false)}>
        <img src="/favicon.svg" width="58" height="35" alt=""/>
      </a>
      <button aria-expanded={open} aria-controls="nav" ref={button} type="button" className="menu"
        aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <FiX /> : <FiMenu />}
      </button>
      <nav id="nav" aria-label="Main" className={open ? 'open' : ''}>
        {sections.map(([id, label]) => <a href={'#' + id} key={id} aria-label={label}
          aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>
          <Scramble>{label}</Scramble>
        </a>)}
      </nav>
      <Magnetic className="pill talk" href="#contact" onClick={() => setOpen(false)}>Let’s talk <FiArrowUpRight /></Magnetic>
    </div>
  </header>
}

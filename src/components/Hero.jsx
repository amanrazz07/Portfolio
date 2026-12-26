import { motion, useSpring } from 'framer-motion'
import { useStill } from './Portfolio'

function Avatar({ onReady }) {
  const still = useStill()
  const x = useSpring(0, { stiffness: 120, damping: 13 })
  const y = useSpring(0, { stiffness: 120, damping: 13 })
  function follow(e) {
    if (still || e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    x.set(17 * ((e.clientX - box.left) / box.width - .5))
    y.set(-14 * ((e.clientY - box.top) / box.height - .5))
  }
  return <a href="#about" aria-label="About Aman Kumar" className="avatar"
    onPointerMove={follow} onPointerLeave={() => { x.set(0); y.set(0) }}>
    <motion.img style={still ? {} : { rotateY: x, rotateX: y }} src="/developer.webp" alt=""
      width="720" height="947" fetchPriority="high" onLoad={() => onReady(true)} onError={() => onReady(true)} />
  </a>
}

export default function Hero({ onReady }) {
  return <section id="hero" aria-label="Introduction">
    <div className="hero-content">
      <h1 className="hello">
        <svg aria-hidden="true" viewBox="0 0 155 100" fill="none" stroke="currentColor" strokeLinecap="round">
          <path pathLength="1" d="M153 4C111 4 44 30 16 81M10 62Q24 63 5 95Q19 86 34 85" />
        </svg>
        Hello! I Am <span>Aman Kumar</span>
      </h1>
      <div className="character"><Avatar onReady={onReady} /></div>
      <div className="intro">
        <a className="availability" href="#contact">Open to opportunities</a>
        <p className="headline">Frontend<br/>
          <span>Developer<svg aria-hidden="true" viewBox="0 0 440 112" preserveAspectRatio="none">
            <path pathLength="1" d="M437 52C440 93 342 109 213 109C83 109 4 97 3 59C2 10 54 1 221 3C341 4 435 11 437 52Z"/>
          </svg></span>.
        </p>
        <p className="tagline">Crafting beautiful and interactive web experiences. Passionate about responsive design, pixel-perfect UI, and bringing creative ideas to life with clean code.</p>
      </div>
    </div>
  </section>
}

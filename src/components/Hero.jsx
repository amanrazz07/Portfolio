import { useEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiArrowDown, FiGithub, FiLinkedin, FiInstagram, FiMail } from 'react-icons/fi'
import { email, github } from '../data'
import { Magnetic } from './Motion'
import { useStill } from './Portfolio'
import Stage from './Stage'

const links = [
  ['GitHub', github, FiGithub],
  ['LinkedIn', 'https://www.linkedin.com/in/aman-kumar-btech/', FiLinkedin],
  ['Instagram', 'https://www.instagram.com/aman_razz07/', FiInstagram],
  ['Email', 'mailto:' + email, FiMail],
]

export function Socials() {
  return <div className="socials flex items-center">
    {links.map(([name, url, Icon]) =>
      <Magnetic key={url} href={url} aria-label={name} target={name === 'Email' ? undefined : '_blank'} rel="noreferrer">
        <Icon aria-hidden="true" />
      </Magnetic>)}
  </div>
}

// A quiet, slowly beating A major ninth chord. No AudioContext until opt-in.
function Sound() {
  const engine = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  useEffect(() => () => { engine.current?.context.close() }, [])
  async function toggle() {
    try {
      if (!engine.current) {
        const context = new AudioContext()
        const gain = context.createGain()
        gain.gain.value = 0
        gain.connect(context.destination)
        ;[110, 164.81, 220.2, 277.18, 329.63, 415.3, 493.88].forEach((frequency, i) => {
          const note = context.createOscillator()
          note.frequency.value = frequency
          const level = context.createGain()
          level.gain.value = .55 / (1 + i)
          const pulse = context.createOscillator()
          pulse.frequency.value = .035 + .01 * i
          const depth = context.createGain()
          depth.gain.value = .42 / (1 + i)
          pulse.connect(depth).connect(level.gain)
          note.connect(level).connect(gain)
          pulse.start()
          note.start()
        })
        engine.current = { context, gain }
      }
      const { context, gain, timer } = engine.current
      clearTimeout(timer)
      await context.resume()
      gain.gain.setTargetAtTime(playing ? 0 : .095, context.currentTime, .18)
      if (playing) engine.current.timer = setTimeout(() => context.suspend(), 1000)
      setPlaying(!playing)
    } catch { setError(true) }
  }
  return <button className="sound flex items-center" disabled={error} aria-pressed={playing} onClick={toggle}>
    <span className="bars" aria-hidden="true">{[7,15,10,21,13,17,6].map(n => <i key={n} style={{height:n, animationDelay: -n * .16 + 's'}} />)}</span>
    {error ? 'Audio unavailable' : playing ? 'Sound on' : 'Sound off'}
  </button>
}

export default function Hero({ready, onReady}) {
  const area = useRef(null)
  const control = useRef({ drag: 0, turns: 0 })
  const still = useStill()
  const [step, setStep] = useState(0)
  const drag = useRef(null)
  function rotate() {
    if (!drag.current?.moved) {
      control.current.turns++
      setStep(n => n + 1)
    }
    drag.current = null
  }
  return <section id="hero" ref={area} aria-label="Introduction">
    <div className="landscape" aria-hidden="true">
      <img src="/horizon.webp" alt="" fetchPriority="high" width="1672" height="941" />
    </div>
    <div className="aura" aria-hidden="true" />
    {!ready && <div className="fallback" aria-hidden="true">
      <img src="/favicon.svg" alt="" style={{transform:'rotateY(' + (step * 360 + 12) + 'deg)'}}/>
    </div>}
    <Stage area={area} control={control} onReady={onReady} still={still} />
    <button type="button" className="rotate" aria-label="Rotate the 3D AK monogram" title="Drag or tap to rotate"
      onPointerDown={e => {
        drag.current = { x:e.clientX, moved:false }
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={e => {
        if (!drag.current) return
        const dx = e.clientX - drag.current.x
        if (Math.abs(dx) > 4) drag.current.moved = true
        control.current.drag = dx * .012
      }}
      onLostPointerCapture={() => { control.current.drag = 0 }}
      onClick={rotate} />
    <div className="wrap hero-content">
      <div className="intro">
        <div className="availability flex items-center"><i />Available for work</div>
        <h1 aria-label="Aman Kumar">
          <span><b>Aman</b></span>
          <span><b>Kumar<span>.</span></b></span>
        </h1>
        <p>Computer Science Engineering student exploring<br className="desktop-break" /> <strong>AI, Machine Learning</strong> &amp; <strong>Software Development.</strong></p>
        <div className="actions flex items-center">
          <Magnetic className="pill primary" href="#projects">View projects <FiArrowUpRight /></Magnetic>
          <Magnetic className="pill" href="#about">About me <FiArrowDown /></Magnetic>
        </div>
      </div>
    </div>
    <div className="wrap hero-foot flex items-center justify-between">
      <Socials />
      <a className="scroll flex items-center" href="#about"><span className="mouse" />Scroll to explore</a>
      <Sound />
    </div>
  </section>
}

import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useStill } from './Portfolio'

export function useChoreography(still) {
  useEffect(() => {
    if (still) return
    let disposed = false
    let teardown
    async function start() {
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import('gsap'), import('gsap/ScrollTrigger'), import('lenis'),
      ])
      if (disposed) return
      gsap.registerPlugin(ScrollTrigger)
      const scroll = new Lenis({ lerp: 0.105, anchors: true, stopInertiaOnNavigate: true,
        prevent: node => node.tagName === 'DIALOG' })
      const tick = seconds => scroll.raf(seconds * 1000)
      scroll.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
      const animations = gsap.context(() => {
        const hero = gsap.timeline({ scrollTrigger: {
          trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true,
        } })
        hero.to('.landscape', { yPercent: 20, scale: 1.08, ease: 'none' }, 0)
          .to('.intro', { yPercent: -24, opacity: 0, ease: 'power1.in' }, 0)
        gsap.utils.toArray('[data-reveal]').forEach(section => {
          gsap.from(section.querySelectorAll('[data-rise]'), {
            y: 55, rotateX: -12, transformOrigin: 'left bottom',
            clipPath: 'inset(0 0 100% 0)', duration: 0.95, stagger: 0.08, ease: 'power3.out',
            scrollTrigger: { trigger: section, start: 'top 90%', once: true },
          })
        })
        gsap.fromTo('.portrait img', { yPercent: -5 }, { yPercent: 5, ease: 'none',
          scrollTrigger: { trigger: '.portrait', start: 'top bottom', end: 'bottom top', scrub: true } })
        gsap.from('.thread', { scaleY: 0, ease: 'none', transformOrigin: 'top',
          scrollTrigger: { trigger: '.timeline', start: 'top 65%', end: 'bottom 65%', scrub: true } })
        gsap.fromTo('.signature', { yPercent: 40 }, { yPercent: 0, ease: 'none',
          scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'bottom bottom', scrub: true } })
      })
      teardown = () => {
        animations.revert()
        gsap.ticker.remove(tick)
        scroll.destroy()
      }
    }
    start()
    return () => { disposed = true; teardown?.() }
  }, [still])
}

export function Magnetic({ as = 'a', className = '', children, ...props }) {
  const still = useStill()
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 15 })
  const sy = useSpring(y, { stiffness: 220, damping: 15 })
  const Tag = as === 'button' ? motion.button : motion.a
  function pull(e) {
    if (still || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.17)
    y.set((e.clientY - r.top - r.height / 2) * 0.25)
  }
  return <Tag {...props} className={className} style={{ x: sx, y: sy }} onPointerMove={pull}
    onPointerLeave={() => { x.set(0); y.set(0) }}>{children}</Tag>
}

export function Scramble({ children }) {
  const span = useRef(null)
  const frame = useRef(0)
  const still = useStill()
  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  function scramble() {
    if (still) return
    cancelAnimationFrame(frame.current)
    const start = performance.now()
    function change(now) {
      const n = (now - start) / 37
      span.current.textContent = [...children].map((c, i) =>
        i < n || c === ' ' ? c : 'X010AK#=+*'[Math.floor(Math.random() * 10)]).join('')
      if (n < children.length) frame.current = requestAnimationFrame(change)
    }
    frame.current = requestAnimationFrame(change)
  }
  return <span className="scramble" onPointerEnter={scramble}>
    <span>{children}</span><span ref={span} aria-hidden="true">{children}</span>
  </span>
}

export function Cursor() {
  const trail = useRef(null)
  useEffect(() => {
    if (!matchMedia('(pointer:fine)').matches) return
    const node = trail.current
    let x, y, tx, ty, frame
    function loop() {
      x += (tx - x) * .2
      y += (ty - y) * .2
      node.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'
      frame = Math.abs(tx - x) + Math.abs(ty - y) > .2 ? requestAnimationFrame(loop) : 0
    }
    function move(e) {
      tx = e.clientX; ty = e.clientY
      x ??= tx; y ??= ty
      node.style.opacity = e.target.closest('input,textarea,dialog') ? '0' : '1'
      node.classList.toggle('over', !!e.target.closest('a,button,summary'))
      if (!frame) loop()
    }
    function leave() { node.style.opacity = '0' }
    document.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [])
  return <div className="cursor" ref={trail} aria-hidden="true"><i /></div>
}

import { useEffect, useRef } from 'react'

export default function Loader({ ready, finish }) {
  const progress = useRef(null)
  const scene = useRef(ready)
  useEffect(() => { scene.current = ready }, [ready])
  useEffect(() => {
    let frame, timeout
    const start = performance.now()
    function update(now) {
      const elapsed = now - start
      const percent = Math.floor(Math.min(100, elapsed / 8, scene.current || elapsed > 2050 ? 100 : 94 * (1 - Math.exp(-elapsed / 380)) + elapsed / 320))
      progress.current.textContent = String(percent).padStart(3, '0')
      progress.current.parentElement.style.setProperty('--progress', percent + '%')
      if (percent < 100) frame = requestAnimationFrame(update)
      else {
        progress.current.parentElement.classList.add('exit')
        timeout = setTimeout(() => finish(true), 430)
      }
    }
    frame = requestAnimationFrame(update)
    function skip() { finish(true) }
    window.addEventListener('keydown', skip)
    return () => {
      window.removeEventListener('keydown', skip)
      cancelAnimationFrame(frame)
      clearTimeout(timeout)
    }
  }, [finish])
  return <div className="loader" aria-hidden="true" onClick={() => finish(true)}>
    <img width="96" height="58" src="/favicon.svg" alt="" />
    <i /><span ref={progress}>000</span>
  </div>
}

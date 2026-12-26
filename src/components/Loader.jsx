import { useEffect } from 'react'

export default function Loader({ ready, finish }) {
  useEffect(() => {
    function skip() { finish(true) }
    const timeout = setTimeout(skip, ready ? 500 : 1500)
    window.addEventListener('keydown', skip)
    return () => {
      clearTimeout(timeout)
      window.removeEventListener('keydown', skip)
    }
  }, [ready, finish])
  return <div className={'loader' + (ready ? ' exit' : '')} aria-hidden="true" onClick={() => finish(true)}>
    <img width="96" height="58" src="/favicon.svg" alt="" />
  </div>
}

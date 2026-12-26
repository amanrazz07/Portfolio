import { Component, useEffect, useState } from 'react'
import dynamic from 'next/dynamic'

const Scene = dynamic(() => import('./Scene3D'), { ssr: false })

class Boundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onFail() }
  render() { return this.state.failed ? null : this.props.children }
}

export default function Stage({ onReady, ...props }) {
  const [enabled, setEnabled] = useState(false)
  function fail() {
    setEnabled(false)
    onReady(false)
  }
  useEffect(() => {
    if (typeof WebGL2RenderingContext !== 'undefined') setEnabled(true)
    function lost() { onReady(false) }
    const stage = props.area.current
    stage.addEventListener('webglcontextlost', lost, true)
    return () => stage.removeEventListener('webglcontextlost', lost, true)
  }, [onReady, props.area])
  return enabled && <Boundary onFail={fail}><Scene {...props} onReady={onReady} /></Boundary>
}

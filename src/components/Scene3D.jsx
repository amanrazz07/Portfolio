import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei/core/ContactShadows.js'
import * as T from 'three'
import * as glsl from './shaders'

function makeLogo() {
  const outlines = [
    [[0,120],[65,0],[88,0],[126,120],[101,120],[73,31],[26,120]],
    [[48,97],[59,77],[82,77],[88,97]],
    [[101,0],[126,0],[126,43],[168,0],[198,0],[142,57],[198,120],[165,120],[121,69]],
  ]
  const shapes = outlines.map(pts => new T.Shape(pts.map(([x,y]) => new T.Vector2((x-100)*.02,(60-y)*.02))))
  const geometry = new T.ExtrudeGeometry(shapes, {
    depth: .34, bevelSize: .036, bevelThickness: .06, bevelSegments: 4, curveSegments: 1,
  })
  geometry.translate(0,0,-.17)
  return geometry
}

function Metal() {
  const uniforms = useMemo(() => ({ time: {value:0} }), [])
  useFrame(({clock}) => { uniforms.time.value = clock.elapsedTime })
  return <shaderMaterial uniforms={uniforms} vertexShader={glsl.metalVertex} fragmentShader={glsl.metalFragment} />
}

function Stars({pointer}) {
  const {gl} = useThree()
  const [coordinates,seeds] = useMemo(() => {
    const count = innerWidth < 760 ? 65 : 110
    const positions = new Float32Array(count*3), seeds = new Float32Array(count)
    for (let i=0; i<count; i++){
      positions.set([(Math.random()-.5)*9,(Math.random()-.5)*9,-Math.random()*5],i*3)
      seeds[i] = Math.random()
    }
    return [positions,seeds]
  }, [])
  const uniforms = useMemo(() => ({ time:{value:0}, ratio:{value:1}, mouse:{value:pointer} }), [pointer])
  useFrame(({clock}) => {
    uniforms.time.value = clock.elapsedTime
    uniforms.ratio.value = gl.getPixelRatio()
  })
  return <points>
    <bufferGeometry>
      <bufferAttribute attach="attributes-position" args={[coordinates,3]} />
      <bufferAttribute attach="attributes-seed" args={[seeds,1]} />
    </bufferGeometry>
    <shaderMaterial uniforms={uniforms} vertexShader={glsl.starVertex} fragmentShader={glsl.starFragment}
      transparent depthWrite={false} blending={T.AdditiveBlending} />
  </points>
}

function Emblem({control, still, pointer, scroll}) {
  const logo = useMemo(makeLogo, [])
  const monogram = useRef(null)
  const assembly = useRef(null)
  const state = useRef({ angle:0, velocity:0 })
  useFrame(({clock}, dt) => {
    const t = still ? 0 : clock.elapsedTime
    const rig = assembly.current
    const mark = monogram.current
    const r = state.current
    const target = control.current.turns * Math.PI*2
    // Semi-implicit damped angular spring, substepped for slow frames.
    for (let left = Math.min(dt,.08); left > 0; left -= .008) {
      const step = Math.min(left,.008)
      r.velocity += ((target-r.angle)*87-r.velocity*15)*step
      r.angle += r.velocity*step
    }
    const mx = still ? 0 : pointer.x, my = still ? 0 : pointer.y
    rig.rotation.y = T.MathUtils.damp(rig.rotation.y,mx*.10,4,dt)
    rig.rotation.x = T.MathUtils.damp(rig.rotation.x,-my*.09,4,dt)
    rig.position.y = Math.sin(t*1.04)*.07 - .04
    mark.rotation.set(-.13+.06*Math.sin(t*.63)-my*.08,
      -.23+(still ? 0 : r.angle + mx*.1 + Math.sin(t*.53)*.16 + scroll.current*1.45),
      .075+Math.sin(t*.7)*.024,'YXZ')
  })
  return <>
    <Stars pointer={pointer}/>
    <group ref={assembly}>
      <mesh ref={monogram} geometry={logo}><Metal /></mesh>
    </group>
    <ContactShadows position={[0,-1.98,0]} opacity={.65} scale={[6,4]} blur={2.8}
      resolution={128} far={4} frames={1} color="#010319"/>
  </>
}


function World({area, still, onReady, control}) {
  const {camera, size, invalidate, gl} = useThree()
  const pointer = useMemo(() => new T.Vector2(0,0), [])
  const scroll = useRef(0)
  const ready = useRef(false)
  useLayoutEffect(() => {
    const listener = area.current
    camera.fov = 360/Math.PI * Math.atan(3.35/10)
    camera.position.set(0,0,10)
    camera.updateProjectionMatrix()
    function observe(e) {
      const rect = listener.getBoundingClientRect()
      pointer.set((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2)
    }
    function update() {
      const rect = listener.getBoundingClientRect()
      scroll.current = still ? 0 : (innerHeight-rect.top)/(innerHeight+rect.height)-.5
    }
    function restore() { ready.current = false; invalidate() }
    update()
    if (!still) {
      listener.addEventListener('pointermove',observe)
      window.addEventListener('scroll',update,{passive:true})
    }
    gl.domElement.addEventListener('webglcontextrestored',restore)
    return () => {
      listener.removeEventListener('pointermove',observe)
      window.removeEventListener('scroll',update)
      gl.domElement.removeEventListener('webglcontextrestored',restore)
    }
  },[size,camera,area,still,pointer,gl,invalidate])
  useFrame((_,dt) => {
    if (!ready.current) {
      ready.current = true
      onReady(true)
    }
    const s = scroll.current
    camera.position.z = 10-s*2.8
    camera.position.x = T.MathUtils.damp(camera.position.x,still ? 0 : pointer.x*.35+s,4,dt)
    camera.position.y = T.MathUtils.damp(camera.position.y,still ? 0 : pointer.y*.16-s*.6,4,dt)
    camera.lookAt(0,0,0)
  })
  return <Emblem control={control} still={still} pointer={pointer} scroll={scroll} />
}

export default function Scene3D(props) {
  const [visible, setVisible] = useState(true)
  const [quality, setQuality] = useState(() => Math.min(devicePixelRatio, innerWidth < 800 ? 1.35 : 1.65))
  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    watcher.observe(props.area.current)
    return () => watcher.disconnect()
  }, [props.area])
  return <div className="webgl" aria-hidden="true">
    <Canvas gl={{antialias:true, alpha:true, powerPreference:'high-performance'}}
      frameloop={props.still || !visible ? 'demand' : 'always'} dpr={quality}
      camera={{position:[0,0,10],near:.1,far:60}}>
      <World {...props} />
      <FrameBudget lower={setQuality} />
    </Canvas>
  </div>
}

function FrameBudget({ lower }) {
  const samples = useRef({ frames:0, elapsed:0 })
  useFrame((_,dt) => {
    if (dt > .25) return
    const s = samples.current
    s.elapsed += dt
    if (++s.frames === 90) {
      if (s.elapsed > 2.25) lower(n => Math.max(.8,n-.25))
      s.frames = 0
      s.elapsed = 0
    }
  })
  return null
}

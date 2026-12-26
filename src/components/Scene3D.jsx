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

function Metal({ gem = 0 }) {
  const uniforms = useMemo(() => ({ time: {value:0}, gem:{value:gem} }), [gem])
  useFrame(({clock}) => { uniforms.time.value = clock.elapsedTime })
  return <shaderMaterial uniforms={uniforms} vertexShader={glsl.metalVertex} fragmentShader={glsl.metalFragment} />
}

// A ribbon instead of WebGL lines gives a soft, subpixel luminous edge.
function Orbit({radius, tilt, roll, speed, offset, strength = 1}) {
  const beacon = useRef(null)
  const uniforms = useMemo(() => ({ time:{value:0}, strength:{value:strength} }), [strength])
  const geometry = useMemo(() => {
    const g = new T.RingGeometry(radius-.085, radius+.085, 256, 1)
    const uv = g.attributes.uv
    for (let i=0; i<uv.count; i++) uv.setXY(i,(i%257)/256,Math.floor(i/257))
    return g
  }, [radius])
  const flare = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const ctx = c.getContext('2d')
    const gradient = ctx.createRadialGradient(64,64,0,64,64,64)
    gradient.addColorStop(0,'#ffffff')
    gradient.addColorStop(.08,'#e8f7ff')
    gradient.addColorStop(.19,'#6289ffc9')
    gradient.addColorStop(.46,'#184eff4a')
    gradient.addColorStop(1,'#1130ff00')
    ctx.fillStyle = gradient
    ctx.fillRect(0,0,128,128)
    return new T.CanvasTexture(c)
  }, [])
  useEffect(() => () => flare.dispose(), [flare])
  useFrame(({clock}) => {
    const a = offset + clock.elapsedTime*speed
    uniforms.time.value = a*5
    beacon.current.position.set(radius*Math.cos(a),radius*Math.sin(a),0)
  })
  return <group rotation={[tilt,0,roll,'ZXY']}>
    <mesh geometry={geometry}>
      <shaderMaterial side={T.DoubleSide} transparent depthWrite={false} blending={T.AdditiveBlending}
        uniforms={uniforms} vertexShader={glsl.ringVertex} fragmentShader={glsl.ringFragment} />
    </mesh>
    <sprite ref={beacon} scale={.36*strength}>
      <spriteMaterial map={flare} blending={T.AdditiveBlending} transparent depthWrite={false}/>
    </sprite>
  </group>
}

function Stars({pointer}) {
  const {gl} = useThree()
  const [coordinates,seeds] = useMemo(() => {
    const count = innerWidth < 760 ? 480 : 1350
    const positions = new Float32Array(count*3), seeds = new Float32Array(count)
    for (let i=0; i<count; i++){
      positions.set([(Math.random()-.64)*22,(Math.random()-.34)*12,-Math.random()*5],i*3)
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

const chips = [
  [-2.28,1.18,-.48,.115], [1.97,1.95,-1,.16], [2.55,-.85,-.5,.128], [-2.36,-1.47,0,.067],
  [1.12,-1.72,.22,.058], [-1.17,2.10,.4,.044], [2.87,.65,0,.059], [-2.87,.15,0,.056],
]
function Debris() {
  const group = useRef()
  useFrame(({clock}) => {
    const t = clock.elapsedTime
    group.current.children.forEach((mesh,i) => {
      mesh.position.y = chips[i][1]+.09*Math.sin(t*.72+i*4)
      mesh.rotation.set(i+t*.21,i*3+t*.19,t*.24+i)
    })
  })
  return <group ref={group}>
    {chips.map(([x,y,z,s],i) => <mesh key={i} position={[x,y,z]} scale={[s,s*1.35,s*.85]}>
      <octahedronGeometry /><Metal gem={1} />
    </mesh>)}
  </group>
}

function Emblem({control, still, area, pointer, scroll}) {
  const logo = useMemo(makeLogo, [])
  const monogram = useRef(null)
  const assembly = useRef(null)
  const state = useRef({ angle:0, velocity:0 })
  useFrame(({clock}, dt) => {
    const t = still ? 0 : clock.elapsedTime
    const rig = assembly.current
    const mark = monogram.current
    const r = state.current
    const target = control.current.turns * Math.PI*2 + control.current.drag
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
      -.23+(still ? 0 : r.angle + mx*.1 + Math.sin(t*.53)*.16 + scroll.current*3.6),
      .075+Math.sin(t*.7)*.024,'YXZ')
  })
  return <>
    <Stars pointer={pointer}/>
    <group ref={assembly}>
      <mesh ref={monogram} geometry={logo}><Metal /></mesh>
      <Orbit radius={2.83} tilt={1.26} roll={.43} speed={.205} offset={3.24} strength={1.35}/>
      <Orbit radius={2.69} tilt={1.17} roll={-.59} speed={-.16} offset={.26} strength={.84}/>
      <Orbit radius={2.98} tilt={1.1} roll={.56} speed={.105} offset={1.56} strength={.62}/>
      <Debris/>
    </group>
    <ContactShadows position={[0,-1.98,0]} opacity={.65} width={6} height={4} blur={2.8}
      resolution={128} far={4} frames={1} color="#010319"/>
  </>
}

function Nucleus({mode}) {
  const core = useRef(null)
  const uniforms = useMemo(() => ({time:{value:0}, mode:{value:0}}), [])
  useFrame(({clock},dt) => {
    const t = clock.elapsedTime
    uniforms.time.value = t
    uniforms.mode.value = T.MathUtils.damp(uniforms.mode.value, mode, 5, dt)
    core.current.rotation.set(t*.14,t*.21+mode*.4,.2)
  })
  return <>
    <mesh ref={core}>
      <icosahedronGeometry args={[1,22]} />
      <shaderMaterial wireframe uniforms={uniforms} vertexShader={glsl.coreVertex}
        fragmentShader={glsl.coreFragment} transparent />
    </mesh>
    <Orbit radius={1.87} tilt={1.1} roll={-.3} speed={.42} offset={2} />
    <Orbit radius={1.64} tilt={1.35} roll={.95} speed={-.35} offset={0} />
    <Orbit radius={2.22} tilt={1.26} roll={.38} speed={.16} offset={1.6} />
  </>
}

function World({ area, still, onReady, mode, ...props }) {
  const {camera, size, invalidate, gl} = useThree()
  const pointer = useMemo(() => new T.Vector2(0,0), [])
  const scroll = useRef(0)
  const ready = useRef(false)
  const skills = mode !== undefined
  useLayoutEffect(() => {
    const host = area.current
    const { width, height } = size
    const target = skills ? host : host.querySelector('.rotate')
    // The hit area is translated back by 50% in CSS, so left/top are its centre.
    const x = skills ? width/2 : target.offsetLeft
    const y = skills ? height/2 : target.offsetTop
    // Offset the frustum so the mark stays centred over the landscape's light.
    const span = skills ? Math.min(width,height)*.79 : target.offsetWidth
    camera.fov = 360/Math.PI * Math.atan(2*height / (span*10))
    camera.setViewOffset(width,height,width*.5-x,height*.5-y,width,height)
    camera.position.set(0,0,10)
    camera.updateProjectionMatrix()
    function observe(e) {
      const rect = host.getBoundingClientRect()
      pointer.set((e.clientX-rect.left)/width*2-1,1-(e.clientY-rect.top)/height*2)
    }
    function update() {
      const rect = host.getBoundingClientRect()
      scroll.current = still ? 0 : skills ? (innerHeight-rect.top)/(innerHeight+height)-.5 : Math.max(0,-rect.top / height)
    }
    function restore() { invalidate(); ready.current = false }
    update()
    host.addEventListener('pointermove', observe)
    window.addEventListener('scroll', update, { passive:true })
    gl.domElement.addEventListener('webglcontextrestored',restore)
    return () => {
      host.removeEventListener('pointermove', observe)
      window.removeEventListener('scroll',update)
      gl.domElement.removeEventListener('webglcontextrestored',restore)
    }
  }, [size, camera, area, skills, still, pointer, gl, invalidate])
  useFrame((_,dt) => {
    if (!ready.current) {
      ready.current = true
      onReady(true)
    }
    const s = scroll.current
    camera.position.z = 10 - s*(skills ? 2.8 : 2)
    camera.position.x = T.MathUtils.damp(camera.position.x,still ? 0 : pointer.x*.23+s,4,dt)
    camera.position.y = T.MathUtils.damp(camera.position.y,still ? 0 : pointer.y*.15-s*.6,4,dt)
    camera.lookAt(0,0,0)
  })
  return skills ? <Nucleus mode={mode}/> : <Emblem {...props} still={still} pointer={pointer} scroll={scroll} />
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

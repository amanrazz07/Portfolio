import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei/core/ContactShadows.js'
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { outline } from './portrait'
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
    <ContactShadows position={[0,-1.98,0]} opacity={.65} scale={[6,4]} blur={2.8}
      resolution={128} far={4} frames={1} color="#010319"/>
  </>
}


// The image itself is a regular <img>. This depth stencil allows real meshes
// to travel both behind and in front of the portrait, without loading it twice.
function Silhouette() {
  const mask = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 1024
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = 'white'
    ctx.fill(new Path2D(outline))
    return new T.CanvasTexture(canvas)
  }, [])
  useEffect(() => () => mask.dispose(),[mask])
  return <mesh renderOrder={-1}>
    <planeGeometry args={[6,6]}/>
    <meshBasicMaterial colorWrite={false} map={mask} alphaTest={.5}/>
  </mesh>
}

function Portal() {
  const ribbon = useRef()
  const uniforms = useMemo(() => ({time:{value:0}}),[])
  const geometry = useMemo(() => {
    const ring = new T.RingGeometry(1.48,3.6,320,4)
    const uv = ring.attributes.uv
    for(let i=0;i<uv.count;i++) uv.setXY(i,(i%321)/320,Math.floor(i/321)/4)
    return ring
  },[])
  useFrame(({clock}) => {
    const t = clock.elapsedTime
    uniforms.time.value = t
    ribbon.current.rotation.set(.1+.07*Math.sin(t*.5),-.18+.07*Math.cos(t*.35),.1)
  })
  return <group position={[0,.05,-1.6]}>
    <mesh ref={ribbon} geometry={geometry}>
      <shaderMaterial vertexShader={glsl.haloVertex} fragmentShader={glsl.haloFragment}
        uniforms={uniforms} transparent depthWrite={false} blending={T.AdditiveBlending} />
    </mesh>
    <Orbit radius={3.05} tilt={.34} roll={.62} speed={.28} offset={.6} strength={1.4}/>
    <Orbit radius={2.91} tilt={.58} roll={.44} speed={-.21} offset={2.6} strength={.88}/>
  </group>
}

function iconTexture(symbol) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const ctx = canvas.getContext('2d')
  ctx.translate(128,128)
  ctx.strokeStyle = ctx.fillStyle = '#fff'
  ctx.lineCap = ctx.lineJoin = 'round'
  if (symbol === 'react') {
    ctx.lineWidth = 10
    for (let i = 0; i < 3; i++) {
      ctx.beginPath()
      ctx.ellipse(0,0,117,45,Math.PI*i/3,0,Math.PI*2)
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.arc(0,0,21,0,Math.PI*2)
    ctx.fill()
  } else if (symbol === 'code') {
    ctx.lineWidth = 17
    ctx.stroke(new Path2D('M-65 -45 L-111 0 L-65 45 M26 -78 L-26 78 M65 -45 L111 0 L65 45'))
  } else {
    ctx.font = 'bold 159px Arial, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('JS',0,58)
  }
  const texture = new T.CanvasTexture(canvas)
  texture.anisotropy = 4
  return texture
}

function Tile({symbol, position, size, tint, tilt, phase}) {
  const tile = useRef()
  const geometry = useMemo(() => new RoundedBoxGeometry(1,1,.4,6,.19),[])
  const texture = useMemo(() => iconTexture(symbol),[symbol])
  const uniforms = useMemo(() => ({time:{value:0},tint:{value:tint}}),[tint])
  useEffect(() => () => texture.dispose(),[texture])
  useFrame(({clock}) => {
    const t = clock.elapsedTime
    uniforms.time.value = t
    tile.current.position.y = position[1]+.075*Math.sin(t*1.1+phase)
    tile.current.rotation.set(.25*Math.sin(t*.62+phase), .42*Math.cos(t*.55+phase), tilt+.09*Math.sin(t*.55+phase))
  })
  return <group ref={tile} position={position} scale={size}>
    <mesh geometry={geometry}>
      <shaderMaterial uniforms={uniforms} vertexShader={glsl.tileVertex} fragmentShader={glsl.tileFragment}/>
    </mesh>
    <mesh position={[0,0,.205]}>
      <planeGeometry args={[.76,.76]}/>
      <meshBasicMaterial map={texture} alphaTest={.08} transparent color={symbol==='react'?'#74e5ff':symbol==='js'?'#ffe468':'#e4d8ff'} toneMapped={false}/>
    </mesh>
  </group>
}

function PortraitWorld({control, pointer, still, scroll}) {
  const rig = useRef()
  const tiles = useRef()
  const angular = useRef({x:0,v:0})
  useFrame((_,delta) => {
    const s = angular.current
    const target = control.current.turns * Math.PI*2 + control.current.drag
    for(let remaining=Math.min(delta,.08);remaining>0;remaining-=.008){
      const h = Math.min(remaining,.008)
      s.v += (48*(target-s.x)-13*s.v)*h
      s.x += s.v*h
    }
    const dx = still ? 0 : pointer.x
    const dy = still ? 0 : pointer.y
    rig.current.rotation.y = T.MathUtils.damp(rig.current.rotation.y,dx*.15,5,delta)
    rig.current.rotation.x = T.MathUtils.damp(rig.current.rotation.x,-dy*.13,5,delta)
    tiles.current.rotation.z = s.x-.38*scroll.current
    rig.current.position.z = scroll.current*.85
  })
  return <>
    <Silhouette />
    <Stars pointer={pointer} />
    <group ref={rig}>
      <Portal />
      <group ref={tiles}>
        <Tile symbol="react" position={[-1.93,.97,.63]} size={.74} tilt={.21} tint={[.14,.52,1]} phase={1}/>
        <Tile symbol="code" position={[1.98,1.31,.48]} size={.64} tilt={-.23} tint={[.58,.29,1]} phase={4}/>
        <Tile symbol="js" position={[2.06,-.96,.85]} size={.61} tilt={-.13} tint={[.34,.33,1]} phase={2}/>
      </group>
    </group>
  </>
}

function World({area, still, portrait, onReady, control}) {
  const {camera, size, invalidate, gl} = useThree()
  const pointer = useMemo(() => new T.Vector2(0,0), [])
  const scroll = useRef(0)
  const ready = useRef(false)
  useLayoutEffect(() => {
    const host = area.current
    const listener = portrait ? document.getElementById('hero') : host
    camera.fov = 360/Math.PI * Math.atan((portrait ? 3.6 : 3.9)/10)
    camera.position.set(0,0,10)
    camera.updateProjectionMatrix()
    function observe(e) {
      const rect = listener.getBoundingClientRect()
      pointer.set((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2)
    }
    function update() {
      const rect = listener.getBoundingClientRect()
      scroll.current = still ? 0 : portrait ? Math.max(0,-rect.top/rect.height) : (innerHeight-rect.top)/(innerHeight+rect.height)-.5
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
  },[size,camera,area,portrait,still,pointer,gl,invalidate])
  useFrame((_,dt) => {
    if (!ready.current) {
      ready.current = true
      onReady(true)
    }
    if (portrait) return
    const s = scroll.current
    camera.position.z = 10-s*2.8
    camera.position.x = T.MathUtils.damp(camera.position.x,still ? 0 : pointer.x*.35+s,4,dt)
    camera.position.y = T.MathUtils.damp(camera.position.y,still ? 0 : pointer.y*.16-s*.6,4,dt)
    camera.lookAt(0,0,0)
  })
  const Object3D = portrait ? PortraitWorld : Emblem
  return <Object3D control={control} still={still} pointer={pointer} scroll={scroll} />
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

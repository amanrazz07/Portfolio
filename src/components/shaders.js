// All lighting is evaluated in view space. The studio panels have analytic
// reflections to keep the polished edges sharp without a large HDR texture.
export const metalVertex = /* glsl */ `
  varying vec3 vN, vP, local, axis;
  void main(){
    local = position;
    axis = normalize(normalMatrix[2]);
    vN = normalize(normalMatrix * normal);
    vec4 p = modelViewMatrix * vec4(position, 1.);
    vP = p.xyz;
    gl_Position = projectionMatrix * p;
  }
`

export const metalFragment = /* glsl */ `
  varying vec3 vN, vP, local, axis;
  uniform float time;
  uniform float gem;
  float band(float x, float p, float w) {
    float d = (x-p)/w;
    return exp(-d*d);
  }
  void main(){
    vec3 n = normalize(vN), eye = normalize(-vP);
    vec3 ray = reflect(-eye,n);
    float edge = 1. - abs(dot(n,eye));
    float u = local.x;
    float v = local.y;
    float z = local.z;
    float h = ray.y + ray.x * .46 + .16 * v + .08 * u;
    float angle = h + .06*sin(time*.65);
    vec3 blue = vec3(.115,.31,1.);
    vec3 lilac = vec3(.57,.34,1.);
    vec3 white = vec3(.9,.95,1.);
    vec3 tint = mix(blue,lilac,smoothstep(-1.,2.,u));
    vec3 env = vec3(.022,.03,.066);
    env += white * (.78*band(angle,.58,.3) + .6*band(angle,-.42,.18));
    env += white * (.54*band(angle,.38,.04)+.45*band(angle,-.56,.03));
    env += blue * (band(angle,-.98,.42) + .8*band(angle,.04,.07));
    env += tint * band(ray.x - ray.y*.18,.8,.16);
    env += white * 1.5 * band(ray.x + .2*ray.y,-.88,.055);
    // Bevels and sides pick up narrower softboxes and a blue inset.
    float face = smoothstep(.977,.999,abs(dot(n,axis)));
    float sweep = .46*v + .27*u + ray.y*.5 + ray.x*.36 + sin(time*.6)*.03;
    vec3 panel = vec3(.056,.08,.14);
    panel += white * (.88*band(sweep,.58,.36) + .65*band(sweep,-.42,.24));
    panel += white * (.28*band(sweep,.27,.14) + .38*band(sweep,-.61,.052));
    panel += tint * (.64*band(sweep,-.82,.25)+.32*band(sweep,.02,.16));
    panel += white * .24*band(sweep,.93,.09);
    vec3 c = mix(env, panel, face*(1.-gem));
    c += edge*edge*(.42*white + .38*blue);
    if(gem < .5){
      if(abs(z)<.175){
        c *= .38;
        c += tint * (1.6*band(z,-.085,.012) + .68*band(z,-.085,.06) + .4*band(z,.158,.01));
      } else if(abs(z) < .227) {
        c += .26*white + .25*tint;
      }
      c += tint * .52 * pow(abs(v)*.81, 6.);
      c += vec3(.075,.085,.11)*sin((v+.3*u)*730.)*.055;
    } else {
      c *= vec3(.5,.62,.97);
    }
    float grit = fract(sin(dot(floor(gl_FragCoord.xy),vec2(41.641,87.11))) * 34875.63);
    gl_FragColor=vec4(c + (grit-.5)*.039,1.);
  }
`
export const ringVertex = /* glsl */ `
  varying vec2 vUv;
  void main(){
    vUv = uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`
export const ringFragment = /* glsl */ `
  varying vec2 vUv;
  uniform float time, strength;
  void main(){
    float d=abs(vUv.y-.5)*2.;
    float a=vUv.x*6.283185;
    float k=pow(max(0.,cos(a*2.-time*.26)),6.);
    vec3 color=mix(vec3(.24,.39,1.),vec3(.6,.3,1.),.5+.5*cos(a));
    float w=max(.064, fwidth(vUv.y)*2.15);
    float core=1.-smoothstep(0.,w,d);
    float glow=pow(1.-d,5.);
    float opacity=.155+.78*k+.32*pow(abs(cos(a)),4.);
    gl_FragColor=vec4(color + .5*core, (glow*.28+core)*opacity*strength);
  }
`
export const starVertex = /* glsl */ `
  uniform float time, ratio;
  uniform vec2 mouse;
  attribute float seed;
  varying float light;
  void main() {
    vec3 p = position;
    p.y += .08*sin(time*.5+seed*73.);
    vec4 clip = projectionMatrix * modelViewMatrix * vec4(p,1.);
    vec2 delta = clip.xy / clip.w - mouse;
    float pull = exp(-dot(delta,delta)*28.);
    clip.xy += delta*pull*clip.w*.68;
    gl_Position = clip;
    light = (.55+.45*sin(time*(.4+seed)+seed*423.))*.84+pull;
    gl_PointSize = ratio*(1.2+3.7*pow(seed,6.)+pull*3.);
  }
`
export const starFragment = /* glsl */ `
  varying float light;
  void main(){
    float r=length(gl_PointCoord-.5);
    gl_FragColor=vec4(.55,.68,1.,light*(1.-smoothstep(.0,.5,r)));
  }
`
export const coreVertex = /* glsl */ `
  uniform float time, mode;
  varying float vWave;
  varying vec3 vPos;
  void main() {
    vec3 p=position;
    float f=3.+mode;
    float wave=sin(f*p.x+time)*cos(f*p.y-time*.7)*sin(f*p.z+time*.3);
    float shape=pow(pow(abs(p.x),f)+pow(abs(p.y),f)+pow(abs(p.z),f),1./f);
    vPos=p*(1.+wave*.14+.47*(1.-shape));
    vWave=wave;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(vPos,1.);
  }
`
export const coreFragment = /* glsl */ `
  varying float vWave;
  varying vec3 vPos;
  uniform float time,mode;
  void main(){
    float v=.5+.5*sin(26.*vPos.y+vWave*5.+time);
    vec3 blue=vec3(.15,.32,.99);
    vec3 c=mix(blue,vec3(.66,.21,1.),.5+.5*sin(mode+vPos.x*2.));
    gl_FragColor=vec4(c+vec3(.6)*v*v, .58+.36*v);
  }
`

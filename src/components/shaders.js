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

// A narrow bundle of emissive glass filaments, with a softer outer envelope.
export const haloVertex = /* glsl */ `
  varying vec2 vUv;
  uniform float time;
  void main() {
    vUv = uv;
    float a = uv.x * 6.283185;
    vec3 p = position;
    float curve = .045*sin(3.*a+time*.32) + .038*sin(6.*a-time*.45);
    p.xy += normalize(p.xy)*curve;
    p.z += .21*sin(2.*a-time*.47);
    gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.);
  }
`
export const haloFragment = /* glsl */ `
  varying vec2 vUv;
  uniform float time;
  void main() {
    float a = vUv.x * 6.283185;
    float y = vUv.y - .5;
    float p = a - time*.27;
    float w = .028 + .036*(1.+sin(4.*a+time*.52));
    float v = y/w;
    float light = .54 + .46*pow(abs(sin(p*1.5)),4.);
    vec3 blue = mix(vec3(.075,.24,1.),vec3(.43,.08,1.),.48+.48*cos(a*2.+.89));
    vec3 body = blue * (exp(-abs(y)*10.)*.82 + .32*exp(-abs(y)*5.));
    float strand = pow(max(0.,cos(26.*v+sin(a*6.)*3.+time)),5.);
    body += (blue + vec3(.35,.75,1.))*(.28+.53*strand)*exp(-v*v*.87);
    body += vec3(.57,.86,1.)*exp(-abs(y)*180.);
    float hot = pow(abs(cos(p+.65)),16.);
    body += hot * vec3(.4,.75,1.)*exp(-abs(y)*18.);
    body += blue * .68 * exp(-abs(y-.13-.04*cos(3.*a+time*.61))*260.);
    float alpha = exp(-abs(y)*8.) * (1.-smoothstep(.35,.5,abs(y)));
    gl_FragColor = vec4(body*light / max(alpha,.02),alpha);
  }
`
export const tileVertex = /* glsl */ `
  varying vec3 norm, local;
  void main(){
    local = position;
    norm = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
  }
`
export const tileFragment = /* glsl */ `
  varying vec3 norm, local;
  uniform vec3 tint;
  uniform float time;
  void main() {
    vec3 n=normalize(norm);
    vec3 dir=reflect(vec3(0.,0.,-1.),n);
    float angle=dir.y+.3*dir.x;
    float face = smoothstep(.12,.20,local.z);
    float d = length(max(abs(local.xy)-.31,0.))-.19;
    float edge=exp(-abs(d+.038)*53.);
    float sweep = pow(max(0.,sin(3.*angle+time*.51+local.y*2.4+local.x)),6.);
    vec3 blue = tint * (.16+.16*local.y+.08*local.x);
    vec3 panel = blue + vec3(.026,.039,.082) + tint * .17*sweep;
    vec3 side = tint * (.48+.28*angle+.15*sweep) + vec3(.035,.03,.09);
    vec3 col = mix(side,panel,face);
    col += (tint+.42) * edge*(.3+.45*sweep);
    col += .35*vec3(.67,.82,1.) * pow(abs(angle)*.94,14.);
    col += tint*.22*pow(1.-abs(n.z),2.);
    gl_FragColor=vec4(col, .98);
  }
`

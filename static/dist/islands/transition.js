import{i as e,n as t,r as n,t as r}from"./chunks/jsx-runtime-DSegPreE.js";var i=t(),a=e(n(),1),o=r(),s=`
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = (a_position + 1.0) * 0.5;
  v_uv.y = 1.0 - v_uv.y;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`,c=`
precision highp float;
varying vec2 v_uv;
uniform float u_progress;
uniform float u_time;
uniform vec2 u_resolution;
uniform int u_mode;
uniform bool u_isDark;
uniform float u_aberration;

float rand(vec2 co) {
  return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
}
float noise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = rand(i);
  float b = rand(i + vec2(1.0, 0.0));
  float c = rand(i + vec2(0.0, 1.0));
  float d = rand(i + vec2(1.0, 1.0));
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}
float fbm(vec2 st) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amplitude * noise(st);
    st *= 2.1;
    amplitude *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = v_uv;
  vec2 center = vec2(0.5);
  float aspect = u_resolution.x / u_resolution.y;
  vec2 aspectUv = (uv - center) * vec2(aspect, 1.0) + center;
  float coverAmount = sin(u_progress * 3.14159265);
  vec3 color = vec3(0.0);
  float alpha = 0.0;
  vec3 bgBase = u_isDark ? vec3(0.035, 0.039, 0.043) : vec3(0.97, 0.96, 0.93);
  vec3 accentColor1 = u_isDark ? vec3(1.0, 0.20, 0.10) : vec3(0.78, 0.25, 0.12);
  vec3 accentColor2 = u_isDark ? vec3(0.91, 0.67, 0.30) : vec3(0.69, 0.48, 0.16);

  if (u_mode == 0) {
    float dist = length(aspectUv - center);
    float wave = sin(dist * 28.0 - u_time * 8.0) * 0.04 * coverAmount;
    float ring = smoothstep(u_progress - 0.25, u_progress, dist) - smoothstep(u_progress, u_progress + 0.25, dist);
    float radiusThreshold = u_progress * 1.4;
    float isCovered = smoothstep(radiusThreshold - 0.15, radiusThreshold + 0.05, dist + wave);
    float finalMask = 1.0 - isCovered;
    vec3 waveGlow = mix(accentColor1, accentColor2, sin(dist * 12.0 + u_time) * 0.5 + 0.5);
    color = mix(bgBase, waveGlow, ring * (u_isDark ? 0.45 : 0.75));
    alpha = clamp(finalMask + ring * (u_isDark ? 0.3 : 0.5), 0.0, 1.0);
  } else if (u_mode == 1) {
    float sliceId = floor(uv.y * 35.0);
    float sliceOffset = (rand(vec2(sliceId, floor(u_time * 20.0))) - 0.5) * 0.25 * coverAmount;
    float scanline = sin(uv.y * 180.0 + u_time * 10.0) * 0.04;
    float progressWipe = smoothstep(uv.x - 0.2, uv.x + 0.2, u_progress * 1.4 - sliceOffset);
    vec3 glitchAccent = mix(accentColor1, accentColor2, rand(vec2(sliceId, 1.0)));
    color = mix(bgBase, glitchAccent, clamp(scanline + abs(sliceOffset) * 1.5, 0.0, 1.0));
    alpha = clamp(progressWipe, 0.0, 1.0);
  } else if (u_mode == 2) {
    vec2 st = aspectUv - center;
    float dist = length(st);
    float angle = atan(st.y, st.x);
    float swirl = (1.0 - smoothstep(0.0, 0.8, dist)) * 8.0 * coverAmount;
    float currentAngle = angle + swirl;
    float threshold = u_progress * 1.2;
    float spiralMask = smoothstep(threshold + 0.1, threshold - 0.1, dist + sin(angle * 6.0 + u_time * 4.0) * 0.05);
    color = mix(bgBase, accentColor1, sin(currentAngle * 3.0) * 0.5 + 0.5);
    alpha = clamp(spiralMask, 0.0, 1.0);
  } else {
    float n = fbm(aspectUv * 3.5 + vec2(u_time * 0.3, u_time * 0.2));
    float threshold = u_progress * 1.3 - 0.15;
    float edge = 0.08;
    float noiseMask = smoothstep(threshold - edge, threshold + edge, n);
    float fluidBorder = smoothstep(threshold - edge * 2.0, threshold, n) - smoothstep(threshold, threshold + edge * 2.0, n);
    color = mix(bgBase, mix(accentColor1, accentColor2, n), fluidBorder * 0.8);
    alpha = clamp((1.0 - noiseMask) + fluidBorder, 0.0, 1.0);
  }

  alpha *= sin(u_progress * 3.14159265);
  gl_FragColor = vec4(clamp(color, 0.0, 1.0), alpha);
}`;function l(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(console.error(`Page transition shader compile error:`,e.getShaderInfoLog(r)),e.deleteShader(r),null)):null}function u(e){let t=l(e,e.VERTEX_SHADER,s),n=l(e,e.FRAGMENT_SHADER,c);if(!t||!n)return null;let r=e.createProgram();return r?(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),e.deleteShader(t),e.deleteShader(n),e.getProgramParameter(r,e.LINK_STATUS)?r:(console.error(`Page transition program link error:`,e.getProgramInfoLog(r)),e.deleteProgram(r),null)):null}var d={ripple:0,glitch:1,vortex:2,liquid:3};function f({trigger:e,onViewSwap:t,isDark:n=!0,shaderMode:r=`ripple`,duration:i=760,aberration:s=1}){let c=(0,a.useRef)(null),l=(0,a.useRef)(t);return l.current=t,(0,a.useEffect)(()=>{if(e<=0)return;let t=c.current;if(!t)return;let a=t.getContext(`webgl`,{alpha:!0,antialias:!0});if(!a){l.current?.();return}let o=Math.min(window.devicePixelRatio||1,2);t.width=Math.round(window.innerWidth*o),t.height=Math.round(window.innerHeight*o),a.viewport(0,0,t.width,t.height);let f=u(a);if(!f){l.current?.();return}a.useProgram(f);let p=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,p),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),a.STATIC_DRAW);let m=a.getAttribLocation(f,`a_position`);a.enableVertexAttribArray(m),a.vertexAttribPointer(m,2,a.FLOAT,!1,0,0);let h=a.getUniformLocation(f,`u_progress`),g=a.getUniformLocation(f,`u_time`),_=a.getUniformLocation(f,`u_resolution`);a.uniform2f(_,t.width,t.height),a.uniform1i(a.getUniformLocation(f,`u_mode`),d[r]),a.uniform1i(a.getUniformLocation(f,`u_isDark`),+!!n),a.uniform1f(a.getUniformLocation(f,`u_aberration`),s);let v=performance.now(),y=0,b=!1,x=!1,S=()=>{b||(b=!0,l.current?.())},C=e=>{if(x)return;let t=e-v,n=Math.min(t/i,1);n>=.56&&S(),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.uniform1f(h,n),a.uniform1f(g,t*.001),a.drawArrays(a.TRIANGLES,0,6),n<1&&(y=requestAnimationFrame(C))};return y=requestAnimationFrame(C),()=>{x=!0,cancelAnimationFrame(y),a.deleteBuffer(p),a.deleteProgram(f)}},[e,i,r,n,s]),(0,o.jsx)(`canvas`,{ref:c,"aria-hidden":`true`,style:{position:`fixed`,inset:0,zIndex:9999,width:`100vw`,height:`100vh`,pointerEvents:`none`,display:e>0?`block`:`none`,touchAction:`none`}})}var p=(0,a.createContext)({isEnabled:!0,setIsEnabled:()=>{},shaderMode:`ripple`,setShaderMode:()=>{},speed:760,setSpeed:()=>{},aberration:1,setAberration:()=>{},triggerTransition:()=>{}});function m({children:e}){let[t,n]=(0,a.useState)(!0),[r,i]=(0,a.useState)(`ripple`),[s,c]=(0,a.useState)(760),[l,u]=(0,a.useState)(1),[d,m]=(0,a.useState)(0),h=(0,a.useRef)(``),g=(0,a.useCallback)(e=>{e&&(h.current=e),!t||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?e&&window.location.assign(e):m(e=>e+1)},[t]),_=(0,a.useCallback)(()=>{h.current&&window.location.assign(h.current)},[]);return(0,a.useEffect)(()=>{if(!t)return;let e=e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let t=e.target;if(!(t instanceof Element))return;let n=t.closest(`a[href]`);if(!(n instanceof HTMLAnchorElement)||n.target===`_blank`||n.hasAttribute(`download`)||n.hasAttribute(`data-no-transition`))return;let r=n.getAttribute(`href`)||``;if(!r||r.startsWith(`#`)||/^(mailto:|tel:|javascript:)/i.test(r))return;let i=new URL(n.href,window.location.href);i.origin===window.location.origin&&(i.pathname!==window.location.pathname||i.search!==window.location.search)&&(e.preventDefault(),e.stopPropagation(),g(i.href))};return document.addEventListener(`click`,e,!0),()=>document.removeEventListener(`click`,e,!0)},[t,g]),(0,o.jsxs)(p.Provider,{value:{isEnabled:t,setIsEnabled:n,shaderMode:r,setShaderMode:i,speed:s,setSpeed:c,aberration:l,setAberration:u,triggerTransition:g},children:[(0,o.jsx)(f,{trigger:d,onViewSwap:_,shaderMode:r,duration:s,aberration:l}),e]})}var h=document.getElementById(`page-transition-root`);h&&(0,i.createRoot)(h).render((0,o.jsx)(m,{children:(0,o.jsx)(`span`,{})}));
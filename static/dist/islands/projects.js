import{i as e,n as t,r as n,t as r}from"./chunks/jsx-runtime-DSegPreE.js";var i=e(n(),1),a=t(),o={aurora:{style:`streak`,colors:[`#f4efe9`,`#e9c2b8`,`#c2433f`,`#2a1e2a`,`#22395e`,`#6f97c2`,`#e5edf4`],scale:.7,warp:1.4,angle:-.62,gloss:.18,veins:0},ember:{style:`marble`,colors:[`#07090c`,`#16252c`,`#3d5f68`,`#1a1416`,`#a3201a`,`#ef4a2b`,`#ff8a5c`],scale:.62,warp:3.2,angle:-.5,gloss:.55,veins:.6},dusk:{style:`marble`,colors:[`#120c18`,`#3e2850`,`#8f6c9c`,`#2b1a24`,`#b3502f`,`#eab08a`,`#fbe7d2`],scale:.75,warp:3.6,angle:.8,gloss:.5,veins:.5},glacier:{style:`streak`,colors:[`#f7f8fa`,`#d9e2ea`,`#9fb4c7`,`#e8edf2`,`#bccbd8`,`#ffffff`],scale:.7,warp:1.6,angle:.35,gloss:.25,veins:0},verdant:{style:`marble`,colors:[`#070b08`,`#173024`,`#4f7a5a`,`#141812`,`#a7843a`,`#e9cf87`,`#fbf3d6`],scale:.7,warp:3.4,angle:2.1,gloss:.5,veins:.5}};function s(e){let t=e.trim().replace(/^#/,``);t.length===3&&(t=t[0]+t[0]+t[1]+t[1]+t[2]+t[2]);let n=/^[0-9a-f]{6}$/i.test(t)?parseInt(t,16):8421504;return[n>>16&255,n>>8&255,n&255]}function c(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function l(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}function u(e){let t=c(e),n=new Uint8Array(512),r=new Float32Array(512),i=[];for(let e=0;e<256;e++)i.push(e);for(let e=255;e>0;e--){let n=Math.floor(t()*(e+1)),r=i[e];i[e]=i[n],i[n]=r}for(let e=0;e<512;e++)n[e]=i[e&255];for(let e=0;e<256;e++){let n=t()*Math.PI*2;r[e*2]=Math.cos(n),r[e*2+1]=Math.sin(n)}let a=(e,t)=>{let i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a,c=i&255,l=a&255,u=n[c+n[l]]*2,d=n[c+1+n[l]]*2,f=n[c+n[l+1]]*2,p=n[c+1+n[l+1]]*2,m=r[u]*o+r[u+1]*s,h=r[d]*(o-1)+r[d+1]*s,g=r[f]*o+r[f+1]*(s-1),_=r[p]*(o-1)+r[p+1]*(s-1),v=o*o*o*(o*(o*6-15)+10),y=s*s*s*(s*(s*6-15)+10);return m+v*(h-m)+y*(g-m+v*(_-g-h+m))};return(e,t,n)=>{let r=0,i=.5;for(let o=0;o<n;o++){r+=i*a(e,t);let n=1.6*e+1.2*t+7.1;t=-1.2*e+1.6*t+3.3,e=n,i*=.5}return r}}function d(e,t,n,r){let i=Math.max(1,Math.round(e)),a=Math.max(1,Math.round(t)),o=n.colors.length>=2?n.colors:[`#111111`,`#eeeeee`],l=o.map((e,t)=>({t:t/(o.length-1),c:s(e)})),d=n.scale??.7,f=n.warp??3,p=n.gloss??.4,m=n.veins??0,h=n.style===`streak`,g=u(r*977+13),_=c(r+1),v=_()*50,y=_()*50,b=(n.angle??0)+(_()-.5)*.5,x=Math.cos(b),S=Math.sin(b),C=Math.min(i,a),w=Math.ceil(i/2)+3,T=Math.ceil(a/2)+3,E=new Float32Array(w*T),D=new Float32Array(w*T),O=new Float32Array(i*a),k=new Float32Array(i*a),A=new Uint8ClampedArray(i*a*4),j=new Float32Array(i*T),M=0,N=1,P=0,ee=e=>{for(let t=0;t<w;t++){let n=((t-1)*2-i/2)/C,r=((e-1)*2-a/2)/C,o=(n*x-r*S)*d,s=(n*S+r*x)*d;h&&(o*=.14,s*=2.2),o+=v,s+=y;let c=g(o,s,3),l=g(o+5.2,s+1.3,3),u=g(o+f*c+1.7,s+f*l+9.2,3),p=g(o+f*c+8.3,s+f*l+2.8,3);E[e*w+t]=g(o+f*u,s+f*p,4),D[e*w+t]=Math.sqrt(c*c+l*l)}},F=(e,t,n,r)=>(-e+9*t+9*n-r)/16,I=e=>{let t=e*w;for(let n=0;n<i;n++){let r=(n>>1)+1;j[e*i+n]=n&1?F(E[t+r-1],E[t+r],E[t+r+1],E[t+r+2]):E[t+r]}},te=e=>{let t=(e>>1)+1;for(let n=0;n<i;n++){O[e*i+n]=e&1?F(j[(t-1)*i+n],j[t*i+n],j[(t+1)*i+n],j[(t+2)*i+n]):j[t*i+n];let r=(n>>1)+1,a=D[t*w+r],o=n&1?(a+D[t*w+r+1])/2:a,s=e&1?n&1?(D[(t+1)*w+r]+D[(t+1)*w+r+1])/2:D[(t+1)*w+r]:o;k[e*i+n]=(o+s)/2}},L=()=>{let e=[],t=Math.max(1,Math.floor(O.length/4096));for(let n=0;n<O.length;n+=t)e.push(O[n]);e.sort((e,t)=>e-t),M=e[Math.floor(e.length*.02)],N=1/(e[Math.floor(e.length*.98)]-M||1)},R=e=>{let t=N*C*.012;for(let n=0;n<i;n++){let r=e*i+n,o=(O[r]-M)*N;o=o<0?0:o>1?1:o;let s=1;for(;s<l.length-1&&l[s].t<o;)s++;let c=l[s-1],u=l[s],d=(o-c.t)/(u.t-c.t||1);d=d<0?0:d>1?1:d,d=d*d*(3-2*d);let f=(O[n<i-1?r+1:r]-O[n>0?r-1:r])*t,h=(O[e<a-1?r+i:r]-O[e>0?r-i:r])*t,g=(-f*-.55-h*-.65+.52)/Math.sqrt(f*f+h*h+1),_=(g>0?g:0)**24*p*255,v=1+.035*Math.sin(o*150+k[r]*24),y=m*Math.max(0,1-Math.abs(k[r]-.42)*14)*.6,b=(.82+.28*g)*v*(1-y);A[r*4]=(c.c[0]+(u.c[0]-c.c[0])*d)*b+_,A[r*4+1]=(c.c[1]+(u.c[1]-c.c[1])*d)*b+_,A[r*4+2]=(c.c[2]+(u.c[2]-c.c[2])*d)*b+_,A[r*4+3]=255}},z=T*2,B=z+a+1,V=B+a;return{width:i,height:a,pixels:A,step:e=>{let t=Math.min(V,P+Math.max(1,e));for(;P<t;P++)P<T?ee(P):P<z?I(P-T):P<B-1?te(P-z):P<B?L():R(P-B);return P>=V}}}var f=r();function p(e,t){return t<=1?0:e/(t-1)*2-1}var m=e=>typeof e==`string`?o[e]:e,h=24,g=4,_=new Map,v=[],y=!1,b=null,x=typeof Worker>`u`,S=0;function C(e){let t=v.shift();if(!t)return;let n=document.createElement(`canvas`);n.width=t.width,n.height=t.height,n.getContext(`2d`)?.putImageData(new ImageData(e,t.width,t.height),0,0),t.done(n)}function w(){if(b||x)return b;try{b=new Worker(new URL(new URL(`assets/folder-art.worker-BLX1K_gV.js`,import.meta.url).href,``+import.meta.url),{type:`module`})}catch{return x=!0,null}return b.onmessage=e=>{C(new Uint8ClampedArray(e.data)),T()},b.onerror=()=>{b?.terminate(),b=null,x=!0,T()},b}function T(){let e=v[0];if(y=!!e,window.clearTimeout(S),!e){S=window.setTimeout(()=>{b?.terminate(),b=null},5e3);return}let t=w();if(t){let n={recipe:e.recipe,seed:e.seed,width:e.width,height:e.height};t.postMessage(n)}else E()}function E(){let e=null,t=()=>{let n=performance.now()+g;for(;v.length&&performance.now()<n;){let{width:t,height:n,recipe:r,seed:i}=v[0];e??=d(t,n,r,i),e.step(1)&&(C(e.pixels),e=null)}v.length?requestAnimationFrame(t):y=!1};requestAnimationFrame(t)}function D(e,t,n,r,i){let a=Math.max(1,Math.round(n)),o=Math.max(1,Math.round(r)),s=JSON.stringify([e,t,a,o]),c=_.get(s);return c?_.delete(s):c=new Promise(n=>{let r=v.length;for(;r>1&&v[r-1].priority>i;)r--;v.splice(r,0,{recipe:e,seed:t,width:a,height:o,priority:i,done:n}),y||T()}),_.set(s,c),_.size>h&&_.delete(_.keys().next().value),c}function O({art:e,seed:t,w:n,h:r,density:a,priority:o,className:s}){let c=i.useRef(null),[l,u]=i.useState(!1),d=m(e),p=JSON.stringify(d),h=Math.round(n*a),g=Math.round(r*a),_=p+t,v=i.useRef(``);return i.useEffect(()=>{let e=!0,n=v.current===_;n||u(!1);let r=()=>D(JSON.parse(p),t,h,g,o).then(t=>{let n=c.current;e&&n&&(n.width=t.width,n.height=t.height,n.getContext(`2d`)?.drawImage(t,0,0),v.current=_,u(!0))}),i=n?window.setTimeout(r,250):0;return n||r(),()=>{e=!1,window.clearTimeout(i)}},[p,_,t,h,g,o]),(0,f.jsx)(`canvas`,{ref:c,"aria-hidden":`true`,className:s,"data-ready":l||void 0,style:{width:n,height:r,maxWidth:`none`}})}var k=340,A=54,j=272,M=184,N=`M0 56A22 22 0 0 1 22 34L146 34C170 34 172 0 198 0L318 0A22 22 0 0 1 340 22L340 250A22 22 0 0 1 318 272L22 272A22 22 0 0 1 0 250Z`,P=`M0 22A22 22 0 0 1 22 0L118 0C144 0 146 32 172 32L318 32A22 22 0 0 1 340 54L340 176A22 22 0 0 1 318 198L22 198A22 22 0 0 1 0 176Z`,ee=4,F=[{name:`Cover — final`,meta:`PNG · 4.8 MB`,art:`ember`},{name:`Moodboard`,meta:`24 images`,art:`dusk`},{name:`Brief.pdf`,meta:`PDF · 1.2 MB`}];function I({label:e=`My Files`,meta:t,tone:n=`light`,art:r=`aurora`,seed:a=3,image:o,files:s=F,action:u=`add`,onAdd:d,onFilesChange:m,menu:h=[],labelPlacement:g=`bottom-left`,open:_,defaultOpen:v=!1,onOpenChange:y,onFileSelect:b,width:x=340,appear:S=!0,appearDelay:C=0,className:w,style:T}){let E=i.useId().replace(/:/g,``),D=i.useRef(null),I=i.useRef(null),L=i.useRef(null),R=i.useRef(null),z=i.useRef(null),[B,V]=i.useState(s),H=i.useRef(s.map((e,t)=>t)),ne=i.useRef(s.length),[U,W]=i.useState(null),[G,re]=i.useState(0),[ie,ae]=i.useState(v),K=_??ie,q=i.useCallback(e=>{_===void 0&&ae(e),y?.(e)},[_,y]),[J,Y]=i.useState(!1),[oe,se]=i.useState(!S),X=x/k,ce=Math.min(1.5,Math.max(1,typeof window>`u`?1:window.devicePixelRatio||1))*X;i.useEffect(()=>{if(!S)return;let e=D.current;if(!e||typeof IntersectionObserver>`u`){se(!0);return}let t=0,n=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n.disconnect(),t=window.setTimeout(()=>se(!0),C))},{threshold:.25});return n.observe(e),()=>{n.disconnect(),window.clearTimeout(t)}},[S,C]),i.useEffect(()=>{let e=D.current;if(!e)return;let t=0,n=0,r=0,i=null,a=()=>{if(t=0,i){let t=e.getBoundingClientRect();n=(i.clientX-t.left)/t.width*2-1,r=(i.clientY-t.top)/t.height*2-1}e.querySelectorAll(`.gf-tilt, .gf-shadow, .gf-art, .gf-spec`).forEach(e=>{e.style.setProperty(`--gf-px`,n.toFixed(3)),e.style.setProperty(`--gf-py`,r.toFixed(3))})},o=e=>{e.pointerType!==`touch`&&(i=e,t||=requestAnimationFrame(a))},s=()=>{i=null,n=0,r=0,t||=requestAnimationFrame(a)};return e.addEventListener(`pointermove`,o),e.addEventListener(`pointerleave`,s),()=>{e.removeEventListener(`pointermove`,o),e.removeEventListener(`pointerleave`,s),cancelAnimationFrame(t)}},[]),i.useEffect(()=>{I.current?.toggleAttribute(`inert`,!K)},[K]),i.useEffect(()=>{if(!K&&!J)return;let e=e=>{e.key===`Escape`&&(J?(Y(!1),R.current?.focus()):(q(!1),L.current?.focus()))},t=e=>{let t=e.target;J&&!z.current?.contains(t)&&!R.current?.contains(t)&&Y(!1),K&&!J&&!D.current?.contains(t)&&q(!1)};return document.addEventListener(`keydown`,e),document.addEventListener(`pointerdown`,t),()=>{document.removeEventListener(`keydown`,e),document.removeEventListener(`pointerdown`,t)}},[K,J,q]),i.useEffect(()=>{J&&z.current?.querySelector(`[role=menuitem]`)?.focus()},[J]);let le=()=>{let e=d?.(B)||{name:`Untitled `+(B.length+1),meta:`Just now`},t=[...B,e],n=ne.current++;H.current=[...H.current,n],V(t),W(n),re(e=>e+1),m?.(t)},ue=[{label:K?`Close folder`:`Open folder`,onSelect:()=>q(!K)},...h],de=e=>{let t=Array.from(z.current?.querySelectorAll(`[role=menuitem]`)??[]),n=t.indexOf(document.activeElement),r=n=>{e.preventDefault(),t[(n+t.length)%t.length]?.focus()};e.key===`ArrowDown`?r(n+1):e.key===`ArrowUp`?r(n-1):e.key===`Home`?r(0):e.key===`End`?r(t.length-1):e.key===`Tab`&&Y(!1)},Z=Math.max(0,B.length-ee),Q=B.slice(Z),$=B.length,fe=t??$+($===1?` item`:` items`);return(0,f.jsxs)(`div`,{ref:D,className:`gf-root`+(w?` `+w:``),"data-tone":n,"data-open":K||void 0,"data-entered":oe||void 0,"data-place":g,style:{width:x,height:326*X,...T},children:[(0,f.jsx)(`style`,{href:`glass-folder`,precedence:`default`,children:te}),(0,f.jsx)(`div`,{className:`gf-stage`,style:{transform:`translateY(`+A*X+`px) scale(`+X+`)`},children:(0,f.jsxs)(`div`,{className:`gf-tilt`,children:[(0,f.jsx)(`div`,{className:`gf-shadow`,"aria-hidden":`true`}),(0,f.jsxs)(`div`,{className:`gf-back`,style:{clipPath:`path('`+N+`')`},"aria-hidden":`true`,children:[o?(0,f.jsx)(`img`,{className:`gf-art`,src:o,alt:``,width:364,height:296,draggable:!1}):r===`none`?null:(0,f.jsx)(O,{className:`gf-art`,art:r,seed:a,w:364,h:296,density:ce,priority:0}),(0,f.jsx)(`div`,{className:`gf-back-sheen`})]}),(0,f.jsx)(`svg`,{className:`gf-rim gf-back-rim`,viewBox:`0 0 340 272`,"aria-hidden":`true`,children:(0,f.jsx)(`path`,{d:N})}),(0,f.jsxs)(`div`,{className:`gf-front`+(G?` gf-front--bump`:``),style:{clipPath:`path('`+P+`')`},children:[(0,f.jsx)(`div`,{className:`gf-tint`,"aria-hidden":`true`}),(0,f.jsx)(`div`,{className:`gf-spec`,"aria-hidden":`true`}),(0,f.jsxs)(`svg`,{className:`gf-rim gf-front-rim`,viewBox:`0 0 340 198`,"aria-hidden":`true`,children:[(0,f.jsx)(`defs`,{children:(0,f.jsxs)(`linearGradient`,{id:`gf-rim-`+E,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[(0,f.jsx)(`stop`,{offset:`0`,stopColor:`#fff`,stopOpacity:`0.95`}),(0,f.jsx)(`stop`,{offset:`0.35`,stopColor:`#fff`,stopOpacity:`0.35`}),(0,f.jsx)(`stop`,{offset:`1`,stopColor:`#fff`,stopOpacity:`0.12`})]})}),(0,f.jsx)(`path`,{d:P,stroke:`url(#gf-rim-`+E+`)`})]}),(0,f.jsx)(`button`,{ref:L,type:`button`,className:`gf-hit`,"aria-expanded":K,"aria-label":(K?`Close `:`Open `)+e+`, `+$+($===1?` item`:` items`),onClick:()=>{Y(!1),q(!K)}}),(0,f.jsxs)(`div`,{className:`gf-label`,children:[(0,f.jsx)(`span`,{className:`gf-title`,children:e}),(0,f.jsx)(`span`,{className:`gf-meta`,children:fe},fe)]})]},G),(0,f.jsx)(`div`,{ref:I,className:`gf-files`,role:`list`,"aria-label":e+` contents`,children:Q.map((e,t)=>{let n=H.current[Z+t],r=p(t,Q.length),i=c(l(e.name)+n),a=!!(e.art||e.image),o=(0,f.jsxs)(f.Fragment,{children:[a?e.image?(0,f.jsx)(`img`,{className:`gf-sheet-art`,src:e.image,alt:``,width:j,height:M,draggable:!1}):(0,f.jsx)(O,{className:`gf-sheet-art`,art:e.art,seed:l(e.name)%997,w:j,h:M,density:Math.min(ce,1.25),priority:1}):(0,f.jsxs)(`span`,{className:`gf-lines`,"aria-hidden":`true`,children:[(0,f.jsx)(`i`,{style:{width:`86%`}}),(0,f.jsx)(`i`,{style:{width:`92%`}}),(0,f.jsx)(`i`,{style:{width:`64%`}}),(0,f.jsx)(`i`,{style:{width:`88%`}}),(0,f.jsx)(`i`,{style:{width:`42%`}})]}),(0,f.jsxs)(`span`,{className:`gf-sheet-head`,children:[(0,f.jsx)(`span`,{className:`gf-sheet-name`,children:e.name}),e.meta?(0,f.jsx)(`span`,{className:`gf-sheet-meta`,children:e.meta}):null]})]}),s={className:`gf-sheet`+(a?` gf-sheet--art`:``)+(n===U?` gf-sheet--drop`:``),style:{"--gf-slot":r,"--gf-depth":Q.length-1-t,"--gf-jx":((i()-.5)*10).toFixed(2)+`px`,"--gf-jr":((i()-.5)*3.2).toFixed(2)+`deg`,zIndex:t+1},onAnimationEnd:n===U?()=>W(null):void 0};return(0,f.jsx)(`div`,{role:`listitem`,className:`gf-sheet-slot`,children:e.href?(0,f.jsx)(`a`,{...s,href:e.href,onClick:()=>b?.(e,Z+t),children:o}):(0,f.jsx)(`button`,{...s,type:`button`,onClick:()=>b?.(e,Z+t),children:o})},n)})}),u===`none`?null:(0,f.jsx)(`button`,{ref:R,type:`button`,className:`gf-key gf-key--`+u,"aria-label":u===`add`?`Add a file to `+e:`More options for `+e,"aria-haspopup":u===`more`?`menu`:void 0,"aria-expanded":u===`more`?J:void 0,"aria-controls":u===`more`?`gf-menu-`+E:void 0,onClick:()=>u===`add`?le():Y(e=>!e),children:u===`add`?(0,f.jsx)(`svg`,{className:`gf-glyph gf-glyph--plus`,viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,f.jsx)(`path`,{d:`M12 4.5v15M4.5 12h15`})},G):(0,f.jsxs)(`svg`,{className:`gf-glyph gf-glyph--more`,viewBox:`0 0 30 12`,"aria-hidden":`true`,children:[(0,f.jsx)(`rect`,{x:`1`,y:`1.5`,width:`8`,height:`9`,rx:`3.4`}),(0,f.jsx)(`rect`,{x:`11`,y:`1.5`,width:`8`,height:`9`,rx:`3.4`}),(0,f.jsx)(`rect`,{x:`21`,y:`1.5`,width:`8`,height:`9`,rx:`3.4`})]})}),u===`more`?(0,f.jsx)(`div`,{ref:z,id:`gf-menu-`+E,role:`menu`,"aria-label":e+` options`,className:`gf-menu`,"data-open":J||void 0,onKeyDown:de,children:ue.map((e,t)=>(0,f.jsx)(`button`,{type:`button`,role:`menuitem`,tabIndex:J?-1:void 0,disabled:!J,className:`gf-menu-item`+(e.danger?` gf-menu-item--danger`:``),onClick:()=>{Y(!1),R.current?.focus(),e.onSelect?.()},children:e.label},e.label+t))}):null]})})]})}var te=`
/* the pointer position, -1 … 1: set on each part that follows it, never handed down to what is inside */
@property --gf-px { syntax: "<number>"; inherits: false; initial-value: 0; }
@property --gf-py { syntax: "<number>"; inherits: false; initial-value: 0; }
.gf-root {
  --gf-px: 0;
  --gf-py: 0;
  --gf-ease: cubic-bezier(.2, .8, .2, 1);
  --gf-spring: cubic-bezier(.34, 1.36, .5, 1);
  --gf-hinge: 0deg;
  --gf-lift: 42px;
  --gf-spread: 0px;
  --gf-fan: 0deg;
  --gf-stack: 15px;
  --gf-ink: #141416;
  --gf-ink-soft: rgba(20, 20, 22, .55);
  position: relative;
  display: inline-block;
  flex: none;
  vertical-align: top;
  font-family: ui-sans-serif, system-ui, -apple-system, "SF Pro Text", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
  isolation: isolate;
}
.gf-root[data-tone="dark"] { --gf-ink: #f5f5f7; --gf-ink-soft: rgba(245, 245, 247, .58); }
.gf-root:hover, .gf-root:focus-within { --gf-hinge: -11deg; --gf-lift: -34px; --gf-spread: 8px; --gf-fan: 1.4deg; --gf-stack: 10px; }
.gf-root[data-open] { --gf-hinge: -24deg; --gf-lift: -96px; --gf-spread: 40px; --gf-fan: 5deg; --gf-stack: 30px; }

.gf-stage {
  position: absolute;
  left: 0;
  top: 0;
  width: 340px;
  height: 272px;
  transform-origin: 0 0;
}
.gf-tilt {
  position: absolute;
  inset: 0;
  transform: perspective(1400px) rotateX(calc(var(--gf-py) * -3deg)) rotateY(calc(var(--gf-px) * 4deg));
  transition: transform .9s var(--gf-ease);
}

.gf-shadow {
  position: absolute;
  left: 18px;
  right: 18px;
  bottom: -6px;
  height: 60px;
  border-radius: 40px;
  background: rgba(16, 18, 24, .34);
  filter: blur(22px);
  transform: translateX(calc(var(--gf-px) * -8px));
  transition: transform .9s var(--gf-ease), opacity .9s var(--gf-ease);
}
.gf-root[data-tone="dark"] .gf-shadow { background: rgba(0, 0, 0, .62); }

.gf-back {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: linear-gradient(180deg, #f3f3f4 0%, #e3e3e6 100%);
}
.gf-root[data-tone="dark"] .gf-back { background: linear-gradient(180deg, #2a2a2e 0%, #121214 100%); }
.gf-art {
  position: absolute;
  left: -12px;
  top: -12px;
  max-width: none;
  object-fit: cover;
  transform: translate(calc(var(--gf-px) * -7px), calc(var(--gf-py) * -6px)) scale(1.02);
  transition: transform 1.1s var(--gf-ease), opacity 1.2s var(--gf-ease), filter 1.2s var(--gf-ease);
}
canvas.gf-art { opacity: 0; filter: blur(14px) saturate(.6); }
canvas.gf-art[data-ready] { opacity: 1; filter: none; }
.gf-back-sheen {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, .22) 0%, rgba(255, 255, 255, 0) 22%),
    radial-gradient(120% 80% at 80% 0%, rgba(255, 255, 255, .16), rgba(255, 255, 255, 0) 60%);
  pointer-events: none;
}

.gf-rim {
  position: absolute;
  left: 0;
  top: 0;
  max-width: none;
  overflow: visible;
  pointer-events: none;
  fill: none;
}
.gf-back-rim { width: 340px; height: 272px; }
.gf-back-rim path { stroke: rgba(255, 255, 255, .45); stroke-width: 1; }
.gf-root[data-tone="dark"] .gf-back-rim path { stroke: rgba(255, 255, 255, .16); }

/* ---- files ---------------------------------------------------------------- */
.gf-files {
  position: absolute;
  inset: 0;
  z-index: 5;
  pointer-events: none;
  /* nothing hangs out of the bottom of the pocket, however tall the stack */
  clip-path: inset(-400px -400px 10px -400px);
}
.gf-sheet-slot { display: contents; }
.gf-sheet {
  all: unset;
  box-sizing: border-box;
  position: absolute;
  left: 34px;
  top: 96px;
  width: 272px;
  height: 184px;
  border-radius: 16px;
  overflow: hidden;
  cursor: var(--press, pointer);
  pointer-events: auto;
  background: linear-gradient(180deg, #ffffff 0%, #f2f2f0 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .9),
    0 0 0 .5px rgba(0, 0, 0, .1),
    0 10px 26px -8px rgba(10, 12, 20, .28);
  transform-origin: 50% 100%;
  transform:
    translate(calc(var(--gf-jx) + var(--gf-slot) * var(--gf-spread)), calc(var(--gf-lift) + var(--gf-depth) * var(--gf-stack) * -1))
    rotate(calc(var(--gf-jr) + var(--gf-slot) * var(--gf-fan)));
  transition:
    transform .75s var(--gf-spring) calc(var(--gf-depth) * 40ms),
    box-shadow .4s var(--gf-ease),
    translate .9s var(--gf-ease),
    opacity .9s var(--gf-ease);
}
.gf-root[data-tone="dark"] .gf-sheet { background: linear-gradient(180deg, #2c2c30 0%, #1c1c1f 100%); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .14), 0 0 0 .5px rgba(255, 255, 255, .08), 0 12px 28px -8px rgba(0, 0, 0, .7); }
.gf-sheet--art { background: #1a1a1d; }
.gf-root[data-open] .gf-sheet:hover,
.gf-root[data-open] .gf-sheet:focus-visible {
  transform:
    translate(calc(var(--gf-jx) + var(--gf-slot) * var(--gf-spread)), calc(var(--gf-lift) + var(--gf-depth) * var(--gf-stack) * -1 - 18px))
    rotate(calc(var(--gf-slot) * var(--gf-fan) * .6));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .9), 0 0 0 .5px rgba(0, 0, 0, .1), 0 22px 40px -12px rgba(10, 12, 20, .42);
  transition-delay: 0s;
}
.gf-sheet:focus-visible { outline: 2px solid #4c8dff; outline-offset: 2px; }
.gf-sheet-art {
  position: absolute;
  left: 0;
  top: 0;
  width: 272px;
  height: 184px;
  max-width: none;
  object-fit: cover;
  transition: opacity .9s var(--gf-ease);
}
canvas.gf-sheet-art { opacity: 0; }
canvas.gf-sheet-art[data-ready] { opacity: 1; }
.gf-sheet--art::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(180deg, rgba(0, 0, 0, .42) 0%, rgba(0, 0, 0, 0) 34%);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .2);
  pointer-events: none;
}
.gf-sheet-head {
  position: absolute;
  left: 14px;
  right: 14px;
  top: 11px;
  z-index: 1;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  white-space: nowrap;
}
.gf-sheet-name {
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 12.5px;
  font-weight: 560;
  letter-spacing: -.005em;
  color: #18181b;
}
.gf-sheet-meta {
  flex: none;
  font-family: ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  letter-spacing: .02em;
  color: rgba(24, 24, 27, .5);
}
.gf-root[data-tone="dark"] .gf-sheet-name, .gf-sheet--art .gf-sheet-name { color: #fafafa; }
.gf-root[data-tone="dark"] .gf-sheet-meta, .gf-sheet--art .gf-sheet-meta { color: rgba(250, 250, 250, .66); }
.gf-lines {
  position: absolute;
  left: 14px;
  right: 14px;
  top: 40px;
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.gf-lines i {
  display: block;
  height: 5px;
  border-radius: 3px;
  background: rgba(24, 24, 27, .08);
}
.gf-lines i:first-child { height: 9px; margin-bottom: 4px; background: rgba(24, 24, 27, .14); }
.gf-root[data-tone="dark"] .gf-lines i { background: rgba(255, 255, 255, .08); }
.gf-root[data-tone="dark"] .gf-lines i:first-child { background: rgba(255, 255, 255, .16); }

.gf-sheet--drop { animation: gf-drop .85s var(--gf-ease) both; }
@keyframes gf-drop {
  0% { translate: 0 -190px; rotate: -9deg; opacity: 0; }
  35% { opacity: 1; }
  72% { translate: 0 10px; rotate: 1deg; }
  100% { translate: 0 0; rotate: 0deg; opacity: 1; }
}

/* ---- front glass ----------------------------------------------------------- */
.gf-front {
  position: absolute;
  left: 0;
  top: 74px;
  width: 340px;
  height: 198px;
  z-index: 10;
  overflow: clip; /* the clip-path hides the sliding highlight, but alone it would still widen the page */
  -webkit-backdrop-filter: blur(22px) saturate(1.5);
  backdrop-filter: blur(22px) saturate(1.5);
  transform-origin: 50% 100%;
  transform: perspective(760px) rotateX(var(--gf-hinge));
  transition: transform .8s var(--gf-spring), translate 1s var(--gf-ease), opacity 1s var(--gf-ease);
}
.gf-front--bump { animation: gf-bump .7s var(--gf-ease) .38s backwards; }
@keyframes gf-bump {
  0% { scale: 1; }
  35% { scale: 1.018 .975; }
  70% { scale: .996 1.006; }
  100% { scale: 1; }
}
.gf-tint {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, .16) 0%, rgba(255, 255, 255, .5) 42%, rgba(252, 252, 252, .93) 100%);
}
.gf-root[data-tone="dark"] .gf-tint {
  background: linear-gradient(180deg, rgba(18, 18, 20, .18) 0%, rgba(14, 14, 16, .62) 46%, rgba(8, 8, 10, .94) 100%);
}
/* the highlight is a fixed picture that slides under the glass's clip, so moving it repaints nothing */
.gf-spec {
  position: absolute;
  left: -90px;
  top: -140.6px;
  width: 520px;
  height: 400px;
  background: radial-gradient(260px 200px at 50% 50%, rgba(255, 255, 255, .5), rgba(255, 255, 255, 0) 70%);
  transform: translate(calc(var(--gf-px) * 156.4px), calc(var(--gf-py) * 79.2px));
  mix-blend-mode: soft-light;
  opacity: .9;
  pointer-events: none;
}
.gf-root[data-tone="dark"] .gf-spec { mix-blend-mode: screen; opacity: .16; }
.gf-front-rim { width: 340px; height: 198px; }
.gf-front-rim path { stroke-width: 2.4; transition: stroke-width .3s var(--gf-ease); }
.gf-root[data-tone="dark"] .gf-front-rim { opacity: .55; }

.gf-hit {
  all: unset;
  position: absolute;
  inset: 0;
  z-index: 1;
  cursor: var(--press, pointer);
}
.gf-hit:focus-visible ~ .gf-label .gf-title { text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 4px; }
.gf-front:has(.gf-hit:focus-visible) .gf-front-rim path { stroke-width: 5; }

.gf-label {
  position: absolute;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-width: 200px;
  pointer-events: none;
  color: var(--gf-ink);
}
.gf-root[data-place="bottom-left"] .gf-label { left: 28px; bottom: 32px; }
.gf-root[data-place="top-left"] .gf-label { left: 28px; top: 34px; }
.gf-root[data-place="top-right"] .gf-label { right: 32px; top: 52px; align-items: flex-start; }
.gf-title {
  font-size: 18px;
  font-weight: 500;
  line-height: 1.15;
  letter-spacing: -.012em;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.gf-meta {
  font-family: ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: .03em;
  color: var(--gf-ink-soft);
  white-space: nowrap;
  animation: gf-roll .5s var(--gf-ease) backwards;
}
@keyframes gf-roll {
  from { opacity: 0; translate: 0 7px; filter: blur(3px); }
  to { opacity: 1; translate: 0 0; filter: blur(0); }
}

/* ---- the key: + or ··· ------------------------------------------------------ */
.gf-key {
  all: unset;
  box-sizing: border-box;
  position: absolute;
  right: 22px;
  bottom: 22px;
  z-index: 12;
  width: 58px;
  height: 58px;
  border-radius: 18px;
  display: grid;
  place-items: center;
  cursor: var(--press, pointer);
  transition: transform .35s var(--gf-spring), box-shadow .35s var(--gf-ease), background .35s var(--gf-ease);
}
.gf-key:hover { transform: translateY(-2px); }
.gf-key:active { transform: translateY(0) scale(.93); transition-duration: .12s; }
.gf-key:focus-visible { outline: 2px solid #4c8dff; outline-offset: 3px; }
.gf-key--add {
  color: #fff;
  background: radial-gradient(120% 90% at 50% 0%, #3a3a3f 0%, #121214 55%, #050506 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .22),
    inset 0 -3px 8px rgba(0, 0, 0, .7),
    0 0 0 1px rgba(0, 0, 0, .75),
    0 14px 22px -8px rgba(0, 0, 0, .55),
    0 3px 6px -2px rgba(0, 0, 0, .35);
}
.gf-root[data-tone="dark"] .gf-key--add {
  color: #111113;
  background: radial-gradient(120% 90% at 50% 0%, #ffffff 0%, #ececee 55%, #d2d2d6 100%);
  box-shadow: inset 0 1px 0 #fff, inset 0 -3px 8px rgba(0, 0, 0, .14), 0 0 0 1px rgba(0, 0, 0, .4), 0 14px 22px -8px rgba(0, 0, 0, .7);
}
.gf-key--more {
  color: #111113;
  background: linear-gradient(180deg, rgba(255, 255, 255, .92) 0%, rgba(226, 226, 230, .82) 100%); /* no blur of its own: the glass below is already frosted */
  box-shadow:
    inset 0 1px 0 #fff,
    inset 0 -2px 4px rgba(0, 0, 0, .06),
    0 0 0 1px rgba(0, 0, 0, .16),
    0 10px 18px -8px rgba(0, 0, 0, .3);
}
.gf-root[data-tone="dark"] .gf-key--more {
  color: #f5f5f7;
  background: linear-gradient(180deg, rgba(255, 255, 255, .16) 0%, rgba(255, 255, 255, .06) 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .22), 0 0 0 1px rgba(255, 255, 255, .1), 0 10px 18px -8px rgba(0, 0, 0, .6);
}
.gf-key--more[aria-expanded="true"] { transform: scale(.96); }
.gf-glyph { display: block; max-width: none; fill: none; stroke: currentColor; stroke-linecap: round; }
.gf-glyph--plus { width: 26px; height: 26px; stroke-width: 1.6; animation: gf-turn .6s var(--gf-spring); }
.gf-glyph--more { width: 30px; height: 12px; stroke-width: 1.7; }
@keyframes gf-turn { from { rotate: -90deg; } to { rotate: 0deg; } }

/* ---- menu ------------------------------------------------------------------- */
.gf-menu {
  position: absolute;
  right: 22px;
  bottom: 90px;
  z-index: 20;
  min-width: 176px;
  padding: 6px;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  background: rgba(252, 252, 253, .72);
  -webkit-backdrop-filter: blur(24px) saturate(1.6);
  backdrop-filter: blur(24px) saturate(1.6);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .9), 0 0 0 .5px rgba(0, 0, 0, .14), 0 24px 48px -16px rgba(10, 12, 20, .4);
  transform-origin: 100% 100%;
  opacity: 0;
  visibility: hidden;
  transform: translateY(6px) scale(.94);
  transition: opacity .2s var(--gf-ease), transform .32s var(--gf-spring), visibility 0s .32s;
}
/* a closed menu must not keep a backdrop blur alive (it lets go after the fade) */
.gf-menu:not([data-open]) { -webkit-backdrop-filter: none; backdrop-filter: none; transition: opacity .2s var(--gf-ease), transform .32s var(--gf-spring), visibility 0s .32s, -webkit-backdrop-filter 0s .32s, backdrop-filter 0s .32s; }
.gf-menu[data-open] { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
.gf-root[data-tone="dark"] .gf-menu { background: rgba(30, 30, 34, .72); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .1), 0 0 0 .5px rgba(255, 255, 255, .1), 0 24px 48px -16px rgba(0, 0, 0, .8); }
.gf-menu-item {
  all: unset;
  box-sizing: border-box;
  padding: 9px 12px;
  border-radius: 10px;
  font-size: 13.5px;
  font-weight: 450;
  color: #18181b;
  cursor: var(--press, pointer);
}
.gf-root[data-tone="dark"] .gf-menu-item { color: #f4f4f5; }
.gf-menu-item:hover, .gf-menu-item:focus-visible { background: rgba(24, 24, 27, .07); }
.gf-root[data-tone="dark"] .gf-menu-item:hover, .gf-root[data-tone="dark"] .gf-menu-item:focus-visible { background: rgba(255, 255, 255, .09); }
.gf-menu-item--danger { color: #d92d20; }
.gf-root[data-tone="dark"] .gf-menu-item--danger { color: #ff6b5e; }

/* ---- entrance: the folder assembles itself ---------------------------------- */
.gf-root:not([data-entered]) .gf-back,
.gf-root:not([data-entered]) .gf-back-rim { translate: 0 22px; opacity: 0; }
.gf-root:not([data-entered]) .gf-sheet { translate: 0 -120px; opacity: 0; }
.gf-root:not([data-entered]) .gf-front { translate: 0 46px; opacity: 0; }
.gf-root:not([data-entered]) .gf-key { opacity: 0; scale: .6; }
.gf-root:not([data-entered]) .gf-shadow { opacity: 0; }
.gf-back, .gf-back-rim { transition: translate 1s var(--gf-ease), opacity .9s var(--gf-ease); }
.gf-root[data-entered] .gf-sheet { transition-delay: calc(var(--gf-depth) * 40ms), 0s, calc(.18s + var(--gf-depth) * 90ms), calc(.18s + var(--gf-depth) * 90ms); }
.gf-root[data-entered] .gf-front { transition-delay: 0s, .42s, .42s; }
.gf-key { transition: transform .35s var(--gf-spring), box-shadow .35s var(--gf-ease), opacity .6s var(--gf-ease) .7s, scale .7s var(--gf-spring) .7s; }

@media (prefers-reduced-motion: reduce) {
  .gf-root *, .gf-root *::before, .gf-root *::after {
    transition-duration: 0s !important;
    transition-delay: 0s !important;
    animation: none !important;
  }
  .gf-tilt { transform: none; }
}
`,L=40,R=e=>{let t=e>=1040?3:e>=700?2:1;return Math.max(250,Math.min(400,Math.floor((e-L*(t-1))/t)))},z=e=>parseFloat(getComputedStyle(e).width)||e.clientWidth;function B({props:e,root:t}){let n=(0,i.useRef)(null),[r,a]=(0,i.useState)(()=>R(z(t)));(0,i.useLayoutEffect)(()=>t.setAttribute(`data-mounted`,``),[t]),(0,i.useEffect)(()=>{let e=n.current;if(!e)return;let t=new ResizeObserver(()=>a(R(z(e))));return t.observe(e),()=>t.disconnect()},[]);let o=e=>()=>{window.location.href=e};return(0,f.jsxs)(`div`,{ref:n,className:`pf-island`,"data-tone":e.tone,children:[(0,f.jsx)(`div`,{className:`pf-grid`,children:e.folders.map((t,n)=>(0,f.jsxs)(`figure`,{className:`pf-item`,children:[(0,f.jsx)(I,{label:t.label,meta:t.meta,tone:e.tone,art:t.art,seed:t.seed??3+n*4,files:t.files,action:`more`,labelPlacement:t.placement??`bottom-left`,menu:[{label:`View all work`,onSelect:o(e.links.work)},{label:`Book a call`,onSelect:o(e.links.book)}],width:r,appearDelay:n*140}),t.desc?(0,f.jsx)(`figcaption`,{className:`pf-cap`,children:t.desc}):null]},t.label))}),e.hint?(0,f.jsx)(`p`,{className:`pf-hint`,children:e.hint}):null]})}function V(){document.querySelectorAll(`[data-island="projects"]:not([data-mounted])`).forEach(e=>{let t=e.querySelector(`script[type="application/json"]`);if(!t?.textContent)return;let n=JSON.parse(t.textContent);(0,a.createRoot)(e).render((0,f.jsx)(B,{props:n,root:e}))})}V();
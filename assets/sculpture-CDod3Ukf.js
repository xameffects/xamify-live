import{S as U,O as X,W as Y,b as W,c as J,V as D,d as K,D as _,B as k,F as I,e as Q,C as T}from"./three.module-RJ0udve0.js";function Z(t,n,x){const y=[],z=[],u=[],l=n*2;for(let i=0;i<=l;i++){const r=i/l,w=.24+1.72*r+.12*Math.sin(r*Math.PI),p=-.65+2.67*r,d=.01+.36*(r<.28?r/.28:(1-r)/.72);for(let m=0;m<=n;m++){const L=m/n,b=L*Math.PI*2,v=Math.cos(b);y.push(t*(w+d*v),p-.38*d*v,.42*Math.sin(r*Math.PI*1.1+t*.3)+.19*d*Math.sin(b)+.19*(1-Math.abs(v))+.13*Math.cos(x)*t),z.push(r,L);const s=i*(n+1)+m,h=s+n+1;i<l&&m<n&&u.push(s,h,s+1,h,h+1,s+1)}}const c=new k;return c.setAttribute("position",new I(y,3)),c.setAttribute("uv",new I(z,2)),c.setIndex(u),c.computeVertexNormals(),c}const $=`
varying vec3 N;varying vec2 v;
void main(){v=uv; N=normalMatrix*normal; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,q=`
varying vec3 N; varying vec2 v;
uniform vec3 enamel;uniform vec2 light; uniform float side;
void main(){
 vec3 n=normalize(N); if(n.z<0.) n=-n;
 vec3 r=reflect(vec3(0.,0.,-1.),n);
 float f=pow(1.-n.z,3.);
 float h=r.y*.78+r.x*.28+r.z*.26+light.y*.17+light.x*r.x*.26;
 float rim=abs(cos(6.283185*v.y));
 float trim=smoothstep(.83,.845,rim)-smoothstep(.955,.969,rim);
 float seam=smoothstep(.985,.999,rim);
 float band=step(.987,fract(v.x*12.+.04));
 vec3 pearl=vec3(.94,.97,.99);
 vec3 paint=mix(enamel,pearl,trim);
 paint=mix(paint,vec3(.065,.115,.16),.75*seam+.39*band);
 float diffuse=.57+.49*dot(n,normalize(vec3(-.25,.84,.64)));
 float reflection=.20*smoothstep(-.32,.19,h)+.44*smoothstep(.4,.8,h);
 float strip=.78*exp(-abs(h-.38)*32.)+.3*exp(-abs(h+.72)*23.)+.54*exp(-abs(h-.81)*60.);
 vec3 col=paint*(diffuse+.14)+reflection*(paint+.09)+strip*mix(paint,pearl,.73);
 col=mix(col,pearl,f*.91);
 col+=.19*pow(max(0.,r.z),8.);
 gl_FragColor=vec4(col,1.);
}`;function te(t,n,x,y,z){const u=matchMedia("(max-width:760px)").matches,l=n==="Ultra"||n==="High",c=matchMedia("(prefers-reduced-motion: reduce)"),i=new U,r=new X(-3.85,3.85,2.4,-2.4,.1,40);r.position.z=12;const w=new Y({canvas:t,alpha:!0,antialias:!0,powerPreference:"low-power"}),p=new D,d=new D,m={Blue:.4,Strelizia:1.55,Paradise:2.1,Monochrome:-.6,Eternity:.86}[y]||0,L=[1,-1].map((e,o)=>{const M=z[o].match(/../g)?.map(f=>Number.parseInt(f,16)/255),a=new W(Z(e,l?36:u?16:24,m),new J({vertexShader:$,fragmentShader:q,side:_,uniforms:{enamel:{value:new K(...M||[])},light:{value:p},side:{value:e}}}));return i.add(a),a}),b=[],v=[];function s(e,o,M){for(let a=0;a<e.length;a++){const f=new T(M).multiplyScalar([1,.76,.92,.58][a%4]);b.push(...e[a],...e[(a+1)%e.length],...o);for(let F=0;F<3;F++)v.push(f.r,f.g,f.b)}}for(const e of[-1,1]){const o=M=>M.map(([a,f,F])=>[a*e,f,F]);s(o([[.04,.57,.32],[.56,.39,.2],[.86,-.25,.25],[.43,-.95,.29],[.08,-1.34,.4]]),[.34*e,-.41,.84],"#faf1e7"),s(o([[.48,-.17,.65],[1.22,.29,.26],[.94,-.49,.38],[.27,-1.06,.7]]),[.69*e,-.42,.82],"#9f364c"),s(o([[.08,-.2,.9],[.62,-.09,.66],[.39,-.44,.8],[.1,-.54,.9]]),[.3*e,-.29,.94],"#62c6bc")}s([[0,1.56,.04],[.32,.08,.56],[0,-.52,1.02],[-.32,.08,.56]],[0,.32,.88],"#bc3e52"),s([[0,-.58,.94],[.23,-.76,.71],[0,-1.39,.53],[-.23,-.76,.71]],[0,-.89,.91],"#eaded7");const h=new k;h.setAttribute("position",new I(b,3)),h.setAttribute("color",new I(v,3));const P=new Q({vertexColors:!0,side:_});i.add(new W(h,P));let A=0,E=0,S=0,B=!0;const H=()=>!x||c.matches||n==="Low";function C(){i.rotation.set(.16*Math.sin(S)+p.y*.3,.13*Math.sin(S*.7)+p.x*.38,.24+Math.sin(S*.8)*.075+p.x*.09+m*.05),w.render(i,r)}function N(e){H()||!B||document.hidden||(A=requestAnimationFrame(N),!(e-E<1e3/(l?55:u||n==="Medium"?24:36))&&(S+=Math.min(70,e-E)*x*5e-6*(1+m*.2),E=e,p.lerp(d,.09),C()))}function g(){cancelAnimationFrame(A),E=performance.now(),A=requestAnimationFrame(N)}const V=new IntersectionObserver(([e])=>{B=e.isIntersecting,g()});V.observe(t);const O=()=>{const e=Math.min(t.clientWidth*Math.min(Math.max(1.28,devicePixelRatio),l?2:1.55),n==="Low"?510:u?780:l?1800:1180);w.setSize(e,e/1.604,!1),C()},R=new ResizeObserver(O);R.observe(t);const j=e=>{const o=t.getBoundingClientRect();d.set((e.clientX-o.left)/o.width*2-1,1-(e.clientY-o.top)/o.height*2)},G=()=>d.set(0,0);return t.addEventListener("pointermove",j),t.addEventListener("pointerleave",G),document.addEventListener("visibilitychange",g),c.addEventListener("change",g),O(),g(),()=>{cancelAnimationFrame(A),V.disconnect(),R.disconnect(),document.removeEventListener("visibilitychange",g),c.removeEventListener("change",g),t.removeEventListener("pointermove",j),t.removeEventListener("pointerleave",G);for(const e of L)e.geometry.dispose(),e.material.dispose();h.dispose(),P.dispose(),w.dispose()}}export{te as mount};

import React,{useEffect,useRef,useState} from 'react';
const ASSET='./assets/';
let structurePromise;
const getData=()=>structurePromise||(structurePromise=fetch(ASSET+'hero-structure.json').then(r=>{if(!r.ok)throw Error('Cannot load structure data');return r.json()}).catch(e=>{structurePromise=null;throw e}));
const atomColors={C:'#ffc66a',O:'#ff6b73',N:'#7aaaff',S:'#ffdc67',H:'#dddded'};
const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((n,x,i)=>n+x*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm=v=>Math.sqrt(dot(v,v));
function rings(d){
 const all=[];for(let j=0;j<d.vertices.length;j+=10){const l=d.vertices[j],r=d.vertices[j+5],p=l.map((n,i)=>(n+r[i])/2);all.push({l,r,p,c:d.colors[j]})}
 const parts=[];let part=[];for(const ring of all){if(part.length&&norm(sub(ring.p,part[part.length-1].p))>2.2){parts.push(part);part=[]}part.push(ring)}if(part.length)parts.push(part);
 return parts.flatMap(p=>{const reduced=p.filter((_,i)=>i%2===0||i===p.length-1);return reduced.slice(1).map((b,i)=>({a:reduced[i],b,f:i/Math.max(1,reduced.length-1)}))});
}
export function parseLocalPose(text,format){
 let atoms=[],bonds=[],serials=new Map();const lines=text.split(/\r?\n/);const add=(p,e,id)=>{if(p.every(Number.isFinite)){serials.set(id,atoms.length);atoms.push({p,e:e?.toUpperCase()||'C'})}};
 if(format==='pdb'||format==='pdbqt'){
  for(const l of lines)if(l.startsWith('ATOM  ')||l.startsWith('HETATM')){add([30,38,46].map(i=>parseFloat(l.slice(i,i+8))),l.slice(76,78).trim()||l.slice(12,16).trim()[0],parseInt(l.slice(6,11)))}
  for(const l of lines)if(l.startsWith('CONECT')){const ids=l.slice(6).trim().split(/\s+/).map(Number);for(const id of ids.slice(1)){const a=serials.get(ids[0]),b=serials.get(id);if(a!==undefined&&b!==undefined&&a<b)bonds.push([a,b])}}
 }else if(format==='sdf'||format==='mol'){
   const counts=lines[3]||'',na=parseInt(counts.slice(0,3)),nb=parseInt(counts.slice(3,6));if(!Number.isFinite(na)||na<1||na>10000)throw Error('Only V2000 SDF/MOL files are supported in lightweight mode');
   for(let i=4;i<4+na;i++){const l=lines[i]||'';add([0,10,20].map(k=>parseFloat(l.slice(k,k+10))),l.slice(31,34).trim(),i-3)}
   for(let i=4+na;i<4+na+nb;i++){const l=lines[i]||'',a=parseInt(l.slice(0,3))-1,b=parseInt(l.slice(3,6))-1;if(atoms[a]&&atoms[b])bonds.push([a,b])}
 }else if(format==='mol2'){
   let mode='';for(const l of lines){if(l.startsWith('@<TRIPOS>')){mode=l.slice(9);continue}const s=l.trim().split(/\s+/);if(mode==='ATOM'&&s.length>=6)add(s.slice(2,5).map(Number),s[5].split('.')[0],Number(s[0]));if(mode==='BOND'&&s.length>=3){const a=serials.get(Number(s[1])),b=serials.get(Number(s[2]));if(a!==undefined&&b!==undefined)bonds.push([a,b])}}
 }
 if(!atoms.length)throw Error('No readable coordinates found');
 if(atoms.length>5000)throw Error('Pose has too many atoms for lightweight rendering');
 // infer convenient display bonds only if a ligand file lacks bond records.
 if(!bonds.length&&atoms.length<=400)for(let i=0;i<atoms.length;i++)for(let j=i+1;j<atoms.length;j++){const d=norm(sub(atoms[i].p,atoms[j].p));if(d>.35&&d<1.92)bonds.push([i,j])}
 return {atoms,bonds};
}
export default function SoftwareStructure({hero=false,motion=false,spin=false,native=false,style='cartoon',theme='dark',pose=null,resetKey=0,onReady}){
 const canvas=useRef(null),data=useRef(null),settings=useRef({}),state=useRef({rx:0,ry:0,zoom:1,pointerX:0,pointerY:0,dirty:true}),[loaded,setLoaded]=useState(false);
 settings.current={motion,spin,native,style,theme,pose};
 useEffect(()=>{Object.assign(state.current,{rx:0,ry:0,zoom:1,dirty:true,pointerX:0,pointerY:0})},[resetKey]);
 useEffect(()=>{state.current.dirty=true},[motion,spin,native,style,theme,pose]);
 useEffect(()=>{
  let abort=false,frame=0,ro,io,visible=true;let cleanup=()=>{};const el=canvas.current;
  getData().then(d=>{if(abort)return;data.current=d;const seg=rings(d),ctx=el.getContext('2d',{alpha:true});if(!ctx)throw Error('Canvas unavailable');setLoaded(true);onReady?.(true);
   const st=state.current;const resize=()=>{const rect=el.getBoundingClientRect(),pr=Math.min(devicePixelRatio||1,1.5);el.width=Math.max(1,Math.round(rect.width*pr));el.height=Math.max(1,Math.round(rect.height*pr));st.dirty=true};ro=new ResizeObserver(resize);ro.observe(el);resize();
   io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)st.dirty=true});io.observe(el);
   const pointers=new Map();let previousPinch=0;
   const down=e=>{if(hero)return;el.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);el.focus({preventScroll:true});if(pointers.size===2){const [a,b]=[...pointers.values()];previousPinch=Math.hypot(a[0]-b[0],a[1]-b[1])}};
   const move=e=>{if(hero){const r=el.getBoundingClientRect();st.pointerX=(e.clientX-r.left-r.width/2)/r.width*.42;st.pointerY=(e.clientY-r.top-r.height/2)/r.height*.42;st.dirty=true;return}
    if(!pointers.has(e.pointerId))return;const a=pointers.get(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);
    if(pointers.size===2){const [q,b]=[...pointers.values()],dist=Math.hypot(q[0]-b[0],q[1]-b[1]);if(previousPinch>0)st.zoom=Math.max(.55,Math.min(3.5,st.zoom*dist/previousPinch));previousPinch=dist}else{st.ry+=(e.clientX-a[0])*.012;st.rx+=(e.clientY-a[1])*.012}st.dirty=true};
   const up=e=>{pointers.delete(e.pointerId);previousPinch=0};
   const leave=()=>{st.pointerX=0;st.pointerY=0;st.dirty=true};
   const wheel=e=>{if(hero)return;e.preventDefault();st.zoom=Math.max(.55,Math.min(3.5,st.zoom*Math.exp(-e.deltaY*.0015)));st.dirty=true};
   const key=e=>{if(hero)return;const k=e.key;if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','='].includes(k))return;e.preventDefault();if(k==='ArrowLeft')st.ry-=.15;if(k==='ArrowRight')st.ry+=.15;if(k==='ArrowUp')st.rx-=.15;if(k==='ArrowDown')st.rx+=.15;if(k==='+'||k==='=')st.zoom=Math.min(3.5,st.zoom*1.1);if(k==='-')st.zoom=Math.max(.55,st.zoom/1.1);st.dirty=true};
   for(const [ev,fn] of [['pointerdown',down],['pointermove',move],['pointerup',up],['pointercancel',up],['pointerleave',leave],['keydown',key]])el.addEventListener(ev,fn);el.addEventListener('wheel',wheel,{passive:false});cleanup=()=>{for(const [ev,fn] of [['pointerdown',down],['pointermove',move],['pointerup',up],['pointercancel',up],['pointerleave',leave],['keydown',key],['wheel',wheel]])el.removeEventListener(ev,fn)};
   let last=0,prev=0;
   function loop(now){if(abort)return;frame=requestAnimationFrame(loop);if(!visible||now-last<45)return;
    const s=settings.current,dt=prev?Math.min((now-prev)/1000,.1):0;prev=now;
    if((hero&&s.motion)||(!hero&&s.spin)){st.ry+=dt*.22;st.dirty=true}if(!st.dirty)return;st.dirty=false;last=now;
    const w=el.width,h=el.height,scale=Math.min(w,h)/(hero?53:48)*st.zoom,rx=st.rx+(hero&&s.motion?st.pointerY:0),ry=st.ry+(hero&&s.motion?st.pointerX:0),sx=Math.sin(rx),cx=Math.cos(rx),sy=Math.sin(ry),cy=Math.cos(ry);
    const rotate=p=>{const x=p[0]*cy+p[2]*sy,z=-p[0]*sy+p[2]*cy;return [x,p[1]*cx-z*sx,p[1]*sx+z*cx]};
    const screen=p=>{const q=rotate(p),f=82/(82-q[2]);return [w/2+q[0]*scale*f,h*.5-q[1]*scale*f,q[2],f]};
    ctx.clearRect(0,0,w,h);const queue=[];
    for(const {a,b,f} of seg){const ap=screen(a.p),bp=screen(b.p),al=screen(a.l),ar=screen(a.r),bl=screen(b.l),br=screen(b.r),width=norm(sub(a.l,a.r));const u=sub(rotate(a.r),rotate(a.l)),v=sub(rotate(b.p),rotate(a.p)),n=cross(u,v);const light=.6+.5*Math.abs(n[2]/Math.max(norm(n),.01));let c=a.c;
     if(s.style==='spectrum')c=[.48+.28*Math.cos(f*6.28),.54+.28*Math.cos(f*6.28-2.1),.65+.26*Math.cos(f*6.28+2.1)];
     const rgb=c.map(v=>Math.min(255,Math.round((v*.8+.15)*255*light))),color='rgb('+rgb.join(',')+')';queue.push({z:(ap[2]+bp[2])/2,draw:()=>{if(width<.85){ctx.lineCap='round';ctx.lineWidth=Math.max(2,scale*width*.9*ap[3]);ctx.strokeStyle=color;ctx.beginPath();ctx.moveTo(ap[0],ap[1]);ctx.lineTo(bp[0],bp[1]);ctx.stroke()}else{ctx.fillStyle=color;ctx.strokeStyle=color;ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(al[0],al[1]);ctx.lineTo(ar[0],ar[1]);ctx.lineTo(br[0],br[1]);ctx.lineTo(bl[0],bl[1]);ctx.closePath();ctx.fill();ctx.stroke();ctx.strokeStyle='rgba(216,247,255,.23)';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(al[0],al[1]);ctx.lineTo(bl[0],bl[1]);ctx.stroke()}}})}
    function lig(atoms,bonds,custom=false){
     const transformed=atoms.map(a=>({...a,sc:screen(custom?d.basis.map(v=>dot(sub(a.p,d.center),v)):a.p)}));const base=custom?'#ee85fc':'#ffd077';
     for(const [a,b] of bonds){if(!transformed[a]||!transformed[b])continue;const p=transformed[a].sc,q=transformed[b].sc;queue.push({z:(p[2]+q[2])/2,draw:()=>{ctx.strokeStyle=base;ctx.lineCap='round';ctx.lineWidth=Math.max(2,.30*scale*p[3]);ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke()}})}
     for(const a of transformed){const [x,y,z,f]=a.sc,r=Math.max(2,.39*scale*f);queue.push({z,draw:()=>{const c=a.e==='C'?base:(atomColors[a.e]||base);const grad=ctx.createRadialGradient(x-r*.35,y-r*.4,.05*r,x,y,r);grad.addColorStop(0,'#f8f5ff');grad.addColorStop(.35,c);grad.addColorStop(1,c+'a0');ctx.fillStyle=grad;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}})}
    }
    if(hero||s.native)lig(d.atoms,d.bonds);if(s.pose)lig(s.pose.atoms,s.pose.bonds,true);
    queue.sort((a,b)=>a.z-b.z);if(hero){for(let i=0;i<25;i++){const theta=i*2.39996+st.ry*.1,r=19+(i*13%13),p=screen([Math.cos(theta)*r,Math.sin(theta)*r,(i*7%23)-11]);ctx.fillStyle=s.theme==='dark'?'rgba(114,223,245,.35)':'rgba(14,128,151,.32)';ctx.beginPath();ctx.arc(p[0],p[1],i%4===0?1.8:1,0,Math.PI*2);ctx.fill()}}
    for(const item of queue)item.draw();
   }
   frame=requestAnimationFrame(loop);
  }).catch(()=>onReady?.(false));
  return()=>{abort=true;cancelAnimationFrame(frame);ro?.disconnect();io?.disconnect();cleanup()};
 },[]);
 return <canvas ref={canvas} className={'software-canvas '+(loaded?'loaded':'')} tabIndex={hero?-1:0} role={hero?'presentation':'img'} aria-label={hero?undefined:'Interactive rotating 6ESM molecular ribbon. Drag or use arrow keys to rotate; scroll, pinch or use plus and minus to zoom.'} />;
}

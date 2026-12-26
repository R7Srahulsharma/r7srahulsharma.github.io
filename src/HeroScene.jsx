import React,{useEffect,useRef,useState} from 'react';
import * as THREE from 'three';
import SoftwareStructure from './SoftwareStructure.jsx';
const ASSET='./assets/';
export default function HeroScene({motion,theme,onReady}){
 const mount=useRef(null),m=useRef(motion),t=useRef(theme); const [fallback,setFallback]=useState(false);
 useEffect(()=>{m.current=motion},[motion]);useEffect(()=>{t.current=theme},[theme]);
 useEffect(()=>{
  if(!mount.current)return;
  let abort=false,renderer,frame=0,observer,resize,visible=true,dispose=[],cleanupPointer=()=>{};
  const el=mount.current;
  // A low-power device retains the accurate rendered preview rather than allocating WebGL.
  if(navigator.deviceMemory&&navigator.deviceMemory<=2){setFallback(true);return}
  async function start(){
   try{
   const response=await fetch(ASSET+'hero-structure.json');if(!response.ok)throw Error('Structure data unavailable');const data=await response.json();if(abort)return;
   const mobile=window.matchMedia('(max-width: 700px)').matches;
   renderer=new THREE.WebGLRenderer({alpha:true,antialias:!mobile,powerPreference:'low-power'});
   renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,mobile?1:1.7));renderer.setClearColor(0x000000,0);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.35;
   el.appendChild(renderer.domElement);renderer.domElement.setAttribute('aria-hidden','true');
   const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(36,1,.1,200);camera.position.set(0,0,85);camera.lookAt(0,0,0);
   const group=new THREE.Group();scene.add(group);
   const geom=new THREE.BufferGeometry();geom.setAttribute('position',new THREE.Float32BufferAttribute(data.vertices.flat(),3));geom.setAttribute('color',new THREE.Float32BufferAttribute(data.colors.flat(),3));geom.setIndex(data.triangles.flat());geom.computeVertexNormals();const material=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.35,metalness:.15,side:THREE.DoubleSide});group.add(new THREE.Mesh(geom,material));dispose.push(geom,material);
   const atomColors={C:0xf9c16b,O:0xff5366,N:0x72bfff,S:0xffdc60};
   const geometry=new THREE.SphereGeometry(.46,mobile?8:14,mobile?6:10);dispose.push(geometry);
   const atomMats={};data.atoms.forEach(a=>{if(!atomMats[a.e]){atomMats[a.e]=new THREE.MeshStandardMaterial({color:atomColors[a.e]||atomColors.C,emissive:atomColors[a.e]||atomColors.C,emissiveIntensity:.16,roughness:.34});dispose.push(atomMats[a.e])}const atom=new THREE.Mesh(geometry,atomMats[a.e]);atom.position.fromArray(a.p);group.add(atom)});
   const bondmat=new THREE.MeshStandardMaterial({color:0xe4ac56,roughness:.3});dispose.push(bondmat);
   for(const [ai,bi] of data.bonds){const a=new THREE.Vector3(...data.atoms[ai].p),b=new THREE.Vector3(...data.atoms[bi].p),dir=b.clone().sub(a);const g=new THREE.CylinderGeometry(.17,.17,dir.length(),mobile?6:10);const o=new THREE.Mesh(g,bondmat);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize());group.add(o);dispose.push(g)}
   scene.add(new THREE.HemisphereLight(0xc6eaff,0x26203f,2.3));const key=new THREE.DirectionalLight(0xd7f7ff,3.0);key.position.set(5,18,35);scene.add(key);const cyan=new THREE.DirectionalLight(0x38bdf8,1.3);cyan.position.set(-25,4,9);scene.add(cyan);const violet=new THREE.DirectionalLight(0xa58bff,3.3);violet.position.set(20,-8,-12);scene.add(violet);
   const pgeo=new THREE.BufferGeometry(),count=mobile?18:65,positions=[];
   for(let i=0;i<count;i++){const phi=i*2.39996,rr=19+(i*13%15);positions.push(Math.cos(phi)*rr,Math.sin(phi)*rr,(i*7%23)-11)}
   pgeo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));const pmat=new THREE.PointsMaterial({color:0x77def8,size:mobile?.17:.24,transparent:true,opacity:.5,depthWrite:false});const particles=new THREE.Points(pgeo,pmat);scene.add(particles);dispose.push(pgeo,pmat);
   const pointer={x:0,y:0};const move=e=>{const r=el.getBoundingClientRect();pointer.x=((e.clientX-r.left)/r.width-.5)*2;pointer.y=((e.clientY-r.top)/r.height-.5)*2};const leave=()=>{pointer.x=0;pointer.y=0};el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave);cleanupPointer=()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave)};
   const size=()=>{if(abort)return;const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.position.z=camera.aspect<.92?100:85;camera.updateProjectionMatrix();renderer.render(scene,camera)};
   resize=new ResizeObserver(size);resize.observe(el);
   observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting},{rootMargin:'60px'});observer.observe(el);
   size();renderer.render(scene,camera);onReady(true);
   let last=performance.now(),angle=0,px=0,py=0,wasMotion=null;
   function animate(now){if(abort)return;frame=requestAnimationFrame(animate);const delta=Math.min((now-last)/1000,.1);last=now;
     if(!visible)return;
     if(m.current){angle+=delta*.16;px+=(pointer.x*.24-px)*.04;py+=(pointer.y*.20-py)*.04;group.rotation.set(py,angle+px,.045*Math.sin(angle));particles.rotation.y=angle*.15;renderer.render(scene,camera)}
     else if(wasMotion!==false)renderer.render(scene,camera);
     wasMotion=m.current;
   }
   frame=requestAnimationFrame(animate);
  }catch(error){console.warn('Molecular preview retained:',error.message);onReady(false);if(!abort)setFallback(true)}
 }
 start();return()=>{abort=true;cancelAnimationFrame(frame);resize?.disconnect();observer?.disconnect();cleanupPointer();dispose.forEach(o=>o.dispose());renderer?.dispose();renderer?.forceContextLoss();if(renderer?.domElement?.parentNode===el)el.removeChild(renderer.domElement);onReady(false)};
 },[onReady]);
 return <div className="three-mount" ref={mount} aria-hidden="true">{fallback&&<SoftwareStructure hero motion={motion} theme={theme} onReady={onReady}/>}</div>;
}

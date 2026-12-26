import React,{useEffect,useRef,useState} from 'react';
import SoftwareStructure,{parseLocalPose} from './SoftwareStructure.jsx';
import {RotateCcw,Play,Pause,Move,FileUp,X,Maximize2,Minimize2,Rotate3D} from 'lucide-react';
const ASSET='./assets/';
let libPromise;
function getLib(){
 if(window.$3Dmol)return Promise.resolve(window.$3Dmol);
 if(!libPromise)libPromise=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=ASSET+'3Dmol-min.js';s.async=true;s.onload=()=>window.$3Dmol?resolve(window.$3Dmol):reject(Error('Viewer library unavailable'));s.onerror=()=>{libPromise=null;reject(Error('Viewer could not load'))};document.head.appendChild(s)});
 return libPromise;
}
export default function MoleculeViewer({theme}){
 const [softPose,setSoftPose]=useState(null),[resetKey,setResetKey]=useState(0);
 const [load,setLoad]=useState(false),[state,setState]=useState('preview'),[style,setStyle]=useState('cartoon'),[native,setNative]=useState(false),[spin,setSpin]=useState(false),[pose,setPose]=useState(''),[notice,setNotice]=useState(''),[expanded,setExpanded]=useState(false);
 const mount=useRef(null),viewer=useRef(null),model=useRef(null),poseModel=useRef(null),gen=useRef(0),fileRef=useRef(null),root=useRef(null),D=useRef(null);
 useEffect(()=>{if(window.matchMedia('(min-width: 760px)').matches&&!(navigator.deviceMemory&&navigator.deviceMemory<=2))setLoad(true)},[]);
 useEffect(()=>{
  if(!load||!mount.current)return;let cancelled=false,ro;const el=mount.current;setState('loading');
  async function initialize(){
   try{
    const [lib,res]=await Promise.all([getLib(),fetch(ASSET+'6ESM.pdb')]);if(!res.ok)throw Error('PDB data unavailable');const pdb=await res.text();if(cancelled)return;D.current=lib;
    const v=lib.createViewer(el,{backgroundColor:theme==='dark'?'#0a1527':'#eaf1f8',antialias:true});if(!v)throw Error('WebGL unavailable');viewer.current=v;model.current=v.addModel(pdb,'pdb');v.setStyle({model:model.current,hetflag:false},{cartoon:{color:'#57c6df'}});v.zoomTo({model:model.current,hetflag:false});v.render();setState('ready');
    ro=new ResizeObserver(()=>{v.resize();v.render()});ro.observe(el);
   }catch(err){if(!cancelled){setState('software');setNotice('Lightweight interactive renderer is active. The full surface representation is available on WebGL-enabled devices.');console.warn(err)}}
  }
  initialize();return()=>{cancelled=true;ro?.disconnect();try{viewer.current?.spin(false);viewer.current?.clear();viewer.current?.removeAllModels();viewer.current?.render()}catch{}viewer.current=null;model.current=null;poseModel.current=null;el.replaceChildren()};
 },[load]);
 useEffect(()=>{const v=viewer.current;if(!v||state!=='ready')return;v.setBackgroundColor(theme==='dark'?'#0a1527':'#eaf1f8');v.render()},[theme,state]);
 useEffect(()=>{
  const v=viewer.current,mod=model.current;if(!v||!mod||state!=='ready')return;
  const protein={model:mod,hetflag:false},id=++gen.current;v.removeAllSurfaces();v.setStyle({model:mod},{});
  if(style==='cartoon')v.setStyle(protein,{cartoon:{color:'#39bdd3',arrows:true}});
  else if(style==='spectrum')v.setStyle(protein,{cartoon:{color:'spectrum',arrows:true}});
  else {v.setStyle(protein,{cartoon:{color:'#3cabc8',opacity:.6}});try{v.addSurface(D.current.SurfaceType.VDW,{opacity:.78,color:'#60cbdc'},protein).then(()=>{if(gen.current===id)v.render()});}catch{v.setStyle(protein,{stick:{radius:.12,colorscheme:'Jmol'}})}}
  if(native)v.setStyle({model:mod,resn:'B9Z'},{stick:{colorscheme:'orangeCarbon',radius:.22},sphere:{scale:.25}});
  if(poseModel.current)v.setStyle({model:poseModel.current},{stick:{colorscheme:'magentaCarbon',radius:.24},sphere:{scale:.24}});
  v.render();
 },[style,native,state,pose]);
 useEffect(()=>{if(viewer.current&&state==='ready')viewer.current.spin(spin?'y':false,0.7);return()=>{try{viewer.current?.spin(false)}catch{}}},[spin,state]);
 function reset(){setResetKey(k=>k+1);setSpin(false);const v=viewer.current;if(v&&model.current){setSpin(false);v.zoomTo({model:model.current,hetflag:false});v.render()} }
 async function loadPose(e){
  const f=e.target.files?.[0];if(!f)return;const v=viewer.current;if(!v&&state!=='software')return;
  const ext=f.name.split('.').pop().toLowerCase();if(!['pdb','sdf','mol2','pdbqt','mol'].includes(ext)){setNotice('Choose a PDB, PDBQT, SDF, MOL or MOL2 pose file.');return}
  if(f.size>10*1024*1024){setNotice('Choose a pose file smaller than 10 MB.');return}
  setNotice('Loading local pose…');
  try{const data=await f.text();if(state==='software'){setSoftPose(parseLocalPose(data,ext));setPose(f.name);setNotice('Local pose loaded. Coordinates must already be aligned to 6ESM. No file was uploaded or saved.');return}const n=v.addModel(data,ext==='mol'?'sdf':ext);if(!n.selectedAtoms({}).length){v.removeModel(n);throw Error('No atoms were detected')}if(poseModel.current)v.removeModel(poseModel.current);poseModel.current=n;v.setStyle({model:n},{stick:{colorscheme:'magentaCarbon',radius:.24},sphere:{scale:.24}});setPose(f.name);setNotice('Local pose loaded. Coordinates must already be aligned to 6ESM. No file was uploaded or saved.');v.render()}
  catch(err){setNotice('Could not read the pose: '+err.message)}finally{e.target.value=''}
 }
 function clearPose(){setSoftPose(null);if(poseModel.current&&viewer.current){viewer.current.removeModel(poseModel.current);poseModel.current=null;viewer.current.render()}setPose('');setNotice('')}
 const isInteractive=state==='ready'||state==='software';
 return <div ref={root} className={'molecule-viewer '+(expanded?'viewer-expanded':'')}>
 <div className="viewer-canvas">
 <div ref={mount} className={'molecule-mount '+(state==='ready'?'visible':'')}/>
 {state==='software'&&<SoftwareStructure theme={theme} motion={false} spin={spin} native={native} style={style} pose={softPose} resetKey={resetKey}/>}
 { !isInteractive&&<div className="viewer-overlay"><img src={ASSET+'protein-render.png'} alt="6ESM crystal structure preview, including crystal ligand B9Z"/><div>{state==='preview'?<button className="button primary" onClick={()=>setLoad(true)}><Rotate3D size={18}/> Load 3D viewer</button>:state==='loading'?<span className="loader-pill">Loading deposited coordinates…</span>:<span className="loader-pill">Static molecular preview</span>}</div></div>}
 {isInteractive&&<div className="viewer-tools"><button className="icon-button" title="Reset zoom" aria-label="Reset viewer" onClick={reset}><RotateCcw size={17}/></button><button className={'icon-button '+(spin?'tool-active':'')} aria-label={spin?'Stop rotation':'Rotate structure'} title={spin?'Stop rotation':'Rotate structure'} onClick={()=>setSpin(!spin)}>{spin?<Pause size={17}/>:<Play size={17}/>}</button><button className="icon-button" title={expanded?'Exit expanded view':'Expand viewer'} aria-label={expanded?'Exit expanded view':'Expand viewer'} onClick={()=>setExpanded(!expanded)}>{expanded?<Minimize2 size={17}/>:<Maximize2 size={17}/>}</button></div>}
 {isInteractive&&<span className="viewer-hint"><Move size={14}/> Drag to rotate · Scroll or pinch to zoom</span>}
 </div>
 {isInteractive&&<div className="viewer-controls"><div className="segmented" aria-label="Structure style">{[['cartoon','Cartoon'],['spectrum','Spectrum'],['surface','Surface']].filter(([value])=>state!=='software'||value!=='surface').map(([value,label])=><button key={value} aria-pressed={style===value} className={style===value?'selected':''} onClick={()=>setStyle(value)}>{label}</button>)}</div><label className="native-checkbox"><input type="checkbox" checked={native} onChange={e=>setNative(e.target.checked)}/> Crystal ligand (B9Z)</label><div className="pose-controls"><button className="pose-button" onClick={()=>fileRef.current?.click()}><FileUp size={16}/> Load local pose</button><input ref={fileRef} type="file" accept=".pdb,.pdbqt,.sdf,.mol,.mol2" onChange={loadPose} hidden/>{pose&&<button title="Remove pose" className="pose-remove" onClick={clearPose}>{pose}<X size={14}/></button>}</div><p className="viewer-clarity">No docked Curcumin-3OH pose is included. A local pose file stays in your browser.</p></div>}
 {notice&&<p role="status" className="viewer-notice">{notice}</p>}
 </div>;
}

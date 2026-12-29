import React,{useState,useEffect,useRef,lazy,Suspense} from 'react';
import {Atom,Menu,X,Sun,Moon,Download,Mail,Github,Linkedin,ExternalLink,BookOpen,GraduationCap,Award,ArrowUpRight,Network,FlaskConical,Orbit,Code2,Layers3,Microscope,Activity,RotateCcw,Play,Pause,Target,Dna,Clipboard,Check,ChevronRight,Move,ScanLine,FileUp} from 'lucide-react';
import {links,projects,skills,workflow} from './data';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

const HeroScene=lazy(()=>import('./HeroScene.jsx'));
const MoleculeViewer=lazy(()=>import('./MoleculeViewer.jsx'));
const A='./assets/';

const nav=[
 ['About','about'],
 ['Research','research'],
 ['Publication','publication'],
 ['Projects','projects'],
 ['Skills','skills'],
 ['Contact','contact']
];

const workflowIcons=[Atom,Target,FlaskConical,Activity,Layers3];
const skillIcons=[Atom,Target,Activity,Code2,ScanLine,Orbit];

function BrandEmblem(){
 return <span className="brand-mark brand-emblem">
  <img src={A+'r7s-emblem.svg'} alt="" width="46" height="46"/>
 </span>
}

function External({href,children,className='',...props}){
 return <a className={className} href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
}

function SectionHeading({eyebrow,title,desc}){
 return <div className="section-head reveal">
  <div className="eyebrow"><span className="line"/> {eyebrow}</div>
  <h2>{title}</h2>
  {desc&&<p>{desc}</p>}
 </div>
}

function Tags({items}){
 return <div className="tags">
  {items.map(t=><span className="tag" key={t}>{t}</span>)}
 </div>
}

function useInView(ref,rootMargin='200px'){
 const [seen,setSeen]=useState(false);

 useEffect(()=>{
  if(seen||!ref.current)return;

  const observer=new IntersectionObserver(e=>{
   if(e[0].isIntersecting){
    setSeen(true);
    observer.disconnect()
   }
  },{rootMargin});

  observer.observe(ref.current);

  return()=>observer.disconnect()
 },[seen,ref,rootMargin]);

 return seen
}

function App(){

 const [theme,setTheme]=useState('dark'),
       [menu,setMenu]=useState(false),
       [active,setActive]=useState(''),
       [motion,setMotion]=useState(true),
       [heroLoaded,setHeroLoaded]=useState(false),
       [workflowIndex,setWorkflowIndex]=useState(0),
       [copy,setCopy]=useState(false);

 const heroRef=useRef(null),
       viewerRef=useRef(null),
       workflowRef=useRef(null);

 const showHero=useInView(heroRef,'100px'),
       showViewer=useInView(viewerRef,'160px');

 useEffect(()=>{
  const t=localStorage.getItem('rs-theme')==='light'?'light':'dark';

  setTheme(t);
  document.documentElement.dataset.theme=t;

  const p=window.matchMedia('(prefers-reduced-motion: reduce)');
  const onChange=()=>setMotion(!p.matches);

  onChange();
  p.addEventListener('change',onChange);

  return()=>p.removeEventListener('change',onChange)
 },[]);

 const toggleTheme=()=>{
  const next=theme==='dark'?'light':'dark';

  setTheme(next);
  document.documentElement.dataset.theme=next;
  localStorage.setItem('rs-theme',next)
 };

 useEffect(()=>{
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(e=>{
    if(e.isIntersecting)setActive(e.target.id)
   })
  },{rootMargin:'-18% 0px -57% 0px'});

  nav.forEach(([,id])=>{
   const el=document.getElementById(id);
   if(el)observer.observe(el)
  });

  return()=>observer.disconnect()
 },[]);

 useEffect(()=>{
  if(!motion||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;

  gsap.registerPlugin(ScrollTrigger);

  const context=gsap.context(()=>{
   gsap.utils.toArray('.reveal').forEach(el=>{
    if(el.getBoundingClientRect().top<window.innerHeight*0.9)return;

    gsap.fromTo(
     el,
     {y:22,opacity:.15},
     {
      y:0,
      opacity:1,
      duration:.75,
      ease:'power2.out',
      scrollTrigger:{
       trigger:el,
       start:'top 96%',
       once:true
      }
     }
    )
   })
  });

  return()=>context.revert()
 },[motion]);

 useEffect(()=>{
  if(!motion)return;

  let timer;

  const observer=new IntersectionObserver(([e])=>{
   clearInterval(timer);

   if(e.isIntersecting){
    timer=setInterval(()=>setWorkflowIndex(i=>(i+1)%5),4500)
   }
  },{threshold:.25});

  if(workflowRef.current)observer.observe(workflowRef.current);

  return()=>{
   clearInterval(timer);
   observer.disconnect()
  }
 },[motion]);

 function tilt(e){
  if(!motion||!window.matchMedia('(pointer: fine)').matches)return;

  const r=e.currentTarget.getBoundingClientRect();
  const x=(e.clientX-r.left)/r.width-.5;
  const y=(e.clientY-r.top)/r.height-.5;

  e.currentTarget.style.transform=
   'perspective(950px) rotateX('+(-y*4)+'deg) rotateY('+(x*4)+'deg) translateY(-3px)'
 }

 function untilt(e){
  e.currentTarget.style.transform=''
 }

 const emailCopy=async()=>{
  try{
   await navigator.clipboard.writeText('rahulsharma552003@gmail.com');
   setCopy(true);
   setTimeout(()=>setCopy(false),2300)
  }catch{
   window.location.href=links.email
  }
 };

 return <>

 <a className="skip-link" href="#main">Skip to content</a>

 {/* ================= HEADER ================= */}

 <header className="site-header">
  <div className="header-inner">

   <a href="#top" className="brand" aria-label="Rahul Sharma - home">
    <BrandEmblem/>
    <span>Rahul<span className="brand-accent">.</span></span>
   </a>

   <nav
    id="main-navigation"
    aria-label="Main navigation"
    className={menu?'nav-links open':'nav-links'}
   >
    {nav.map(([label,id])=>
     <a
      key={id}
      onClick={()=>setMenu(false)}
      className={active===id?'active':''}
      href={'#'+id}
     >
      {label}
     </a>
    )}
   </nav>

   <div className="header-actions">

    <button
     className="icon-button"
     onClick={toggleTheme}
     aria-label={'Switch to '+(theme==='dark'?'light':'dark')+' mode'}
     title="Toggle theme"
    >
     {theme==='dark'?<Sun size={19}/>:<Moon size={19}/>}
    </button>

    <a className="small-cv" href={A+'Rahul_Sharma_CV.pdf'} download>
     <Download size={16}/> CV
    </a>

    <button
     className="icon-button mobile-menu"
     aria-expanded={menu}
     aria-controls="main-navigation"
     onClick={()=>setMenu(!menu)}
     aria-label={menu?'Close navigation':'Open navigation'}
    >
     {menu?<X/>:<Menu/>}
    </button>

   </div>
  </div>
 </header>

 <main id="main">

 {/* ================= HERO ================= */}

 <section className="hero section-wrap" id="top">

  <div className="hero-copy">

   <div className="hero-kicker">
    <span className="status-dot"/> Computational chemistry researcher
   </div>

   <div className="hero-identity">
    <h1>Rahul<br/>
     <span>Sharma<span className="period">.</span></span>
    </h1>

    <figure className="profile-portrait">
     <img
      src={A+'rahul-profile.webp'}
      alt="Professional portrait of Rahul Sharma"
      width="1254"
      height="1254"
      fetchPriority="high"
     />
    </figure>
   </div>

   <h2 className="hero-role">
    Exploring the molecular world
    <br className="desktop-break"/>
    {' '}through computation.
   </h2>

   <p>
    Computational drug discovery, molecular dynamics and
    cheminformatics — connecting electronic structure to
    biomolecular function.
   </p>

   <div className="hero-buttons">
    <a href="#research" className="button primary">
     View research
    </a>

    <a href={A+'Rahul_Sharma_CV.pdf'} download className="button secondary">
     <Download size={18}/> Download CV
    </a>
   </div>

   <div className="hero-social">

    <External href={links.github} aria-label="GitHub">
     <Github size={20}/>
    </External>

    <External href={links.linkedin} aria-label="LinkedIn">
     <Linkedin size={20}/>
    </External>

    <a aria-label="Email Rahul" href={links.email}>
     <Mail size={20}/>
    </a>

    <span className="social-divider"/>

    <span>NIT Agartala · BS–MS Chemistry, 2026</span>

   </div>
  </div>

  <div className="hero-visual" ref={heroRef}>

   <div className="hero-visual-bg">
    <span className="orbit orbit1"/>
    <span className="orbit orbit2"/>
    <span className="orbit orbit3"/>
    <div className="crosshair"/>
   </div>

   <div className="structure-label">
    <span className="status-dot"/> MOLECULAR STRUCTURE
    <span className="structure-pdb">PDB / 6ESM</span>
   </div>

   <img
    className={'hero-protein '+(heroLoaded?'faded':'')}
    src={A+'protein-render.png'}
    alt="Ribbon-style visualization of the 6ESM MMP-9 crystal structure and co-crystal ligand B9Z"
    fetchPriority="high"
   />

   {showHero&&
    <Suspense fallback={null}>
     <HeroScene
      motion={motion}
      theme={theme}
      onReady={setHeroLoaded}
     />
    </Suspense>
   }

   <div className="visual-bottom">

    <div>
     <strong>MMP-9 catalytic domain</strong>
     <span>
      Deposited structure • B9Z crystal ligand, not Curcumin-3OH docking pose
     </span>
    </div>

    <button
     className="icon-button motion-button"
     onClick={()=>setMotion(!motion)}
     title={motion?'Pause motion':'Enable motion'}
     aria-label={motion?'Pause animations':'Enable animations'}
    >
     {motion?<Pause size={17}/>:<Play size={17}/>}
    </button>

   </div>
  </div>

 </section>

 {/* ================= ACHIEVEMENTS ================= */}

 <div className="section-wrap hero-facts">

  <div>
   <Award size={23}/>
   <span>
    <strong>Best Master's Thesis Award</strong>
    <small>Department of Chemistry · 2026</small>
   </span>
  </div>

  <div>
   <BookOpen size={23}/>
   <span>
    <strong>First-author publication</strong>
    <small>Journal of the Indian Chemical Society</small>
   </span>
  </div>

  <div>
   <GraduationCap size={23}/>
   <span>
    <strong>Integrated BS–MS</strong>
    <small>National Institute of Technology Agartala</small>
   </span>
  </div>

 </div>

 {/* ================= ABOUT ================= */}

 <section className="section-wrap section" id="about">

  <SectionHeading
   eyebrow="ABOUT"
   title="A molecular perspective."
   desc="Bridging chemistry, computation and biological questions."
  />

  <div className="about-grid">

   <article className="about-story reveal">

    <p className="lead">
     I am a computational chemistry graduate with an integrated
     BS–MS degree in Chemistry from the National Institute of
     Technology Agartala, specialising in computational chemistry.
    </p>

    <p>
     My research focuses on understanding protein–ligand
     interactions and the behaviour of biomolecular systems through
     electronic structure calculations, molecular docking, molecular
     dynamics, and data-driven cheminformatics.
    </p>

    <p>
     I am interested in developing deeper expertise in QM/MM and
     multiscale modelling, enhanced sampling, and data-driven
     molecular modelling, with an emphasis on connecting structure
     and dynamics to biological function.
    </p>

    <div className="interest-chips">
     <span><Dna size={16}/> Biomolecular dynamics</span>
     <span><Orbit size={16}/> Electronic structure</span>
     <span><Network size={16}/> Drug discovery</span>
    </div>

   </article>

   <div className="about-details reveal">

    <article className="glass detail-card">

     <div className="detail-icon"><GraduationCap/></div>

     <div>
      <small>EDUCATION · 2021–2026</small>
      <h3>National Institute of Technology Agartala</h3>
      <p>
       BS–MS Dual Degree in Chemistry<br/>
       Master's specialisation: Computational Chemistry
      </p>
     </div>

    </article>

    <article className="glass detail-card award-card">

     <div className="detail-icon"><Award/></div>

     <div>
      <small>ACADEMIC HONOUR · 2026</small>
      <h3>Best Master's Thesis Award</h3>
      <p>Department of Chemistry, NIT Agartala</p>
     </div>

    </article>

    <article className="glass detail-card">

     <div className="detail-icon"><Code2/></div>

     <div>
      <small>PROFESSIONAL EXPERIENCE · 2025–2026</small>
      <h3>Subject Matter Expert – AI &amp; LLM (Chemistry)</h3>
      <p>Soul AI · Scientific accuracy and reasoning evaluation</p>
     </div>

    </article>

   </div>
  </div>

 </section>

 {/* ================= FEATURED RESEARCH ================= */}

 <section className="section research-section" id="research">

  <div className="section-wrap">

   <SectionHeading
    eyebrow="FEATURED RESEARCH"
    title="Curcumin derivatives & breast cancer"
    desc="An in silico investigation of molecular inhibitors and protein–ligand interactions."
   />

   <div className="research-grid">

    <article className="research-copy reveal">

     <span className="project-badge">
      Master’s thesis · Independent MD follow-up
     </span>

     <h3>From ligand design to molecular dynamics</h3>
     <p>
      Six curcumin derivatives were designed and investigated
      against proteins associated with breast cancer using DFT,
      docking and ADMET prediction. The top-performing derivative,
      Curcumin-3OH, was subsequently investigated in a molecular
      dynamics project with MMP-9 (PDB 6ESM).
     </p>

     <div className="research-results">

      <div>
       <div className="stat-value">
        −9.956<span> kcal/mol</span>
       </div>
       <span>Best docking score</span>
       <small>Curcumin-3OH · MMP-9 (6ESM)</small>
      </div>

      <div>
       <div className="stat-value">
        10<span> ns</span>
       </div>
       <span>Production MD</span>
       <small>Independent GROMACS project</small>
      </div>

      <div>
       <div className="stat-value">
        −37.45<span> kcal/mol</span>
       </div>
       <span>Estimated MM-PBSA ΔG</span>
       <small>Independent follow-up analysis</small>
      </div>

     </div>

     <p className="research-note">
      Computational estimates support hypothesis generation;
      they do not establish clinical efficacy.
     </p>

     <External href={links.doi} className="text-link">
      Read the published study <ExternalLink size={16}/>
     </External>

    </article>

    <div className="viewer-card glass reveal" ref={viewerRef}>

     <div className="viewer-header">

      <div>
       <div className="eyebrow micro">
        <span className="status-dot"/> INTERACTIVE STRUCTURE
       </div>
       <h3>Matrix metalloproteinase-9</h3>
      </div>

      <span className="structure-tag">6ESM</span>

     </div>

     {showViewer?
      <Suspense fallback={<ViewerPlaceholder/>}>
       <MoleculeViewer theme={theme}/>
      </Suspense>
      :
      <ViewerPlaceholder/>
     }

     <div className="viewer-footer">

      <span>RCSB PDB · X-ray diffraction · 1.10 Å</span>
      <External href={links.pdb} className="text-link">
       PDB entry <ExternalLink size={14}/>
      </External>

     </div>
    </div>
   </div>
  </div>

 </section>

 {/* ================= WORKFLOW ================= */}

 <section
  className="section-wrap section workflow-section"
  ref={workflowRef}
 >

  <SectionHeading
   eyebrow="RESEARCH WORKFLOW"
   title="An integrated computational approach."
   desc="Five complementary methods linking molecular properties to biomolecular interactions."
  />

  <div className="workflow glass reveal">

   <div
    className="workflow-steps"
    role="tablist"
    aria-label="Research workflow"
   >

    {workflow.map((w,i)=>{

     const Icon=workflowIcons[i];

     return <button
      key={w.title}
      type="button"
      role="tab"
      aria-selected={workflowIndex===i}
      aria-controls="workflow-panel"
      id={'workflow-tab-'+i}
      onClick={()=>setWorkflowIndex(i)}
      className={'workflow-step '+(workflowIndex===i?'selected':'')}
     >

      <div className="workflow-icon">
       <Icon size={25}/>
      </div>

      <strong>{w.title}</strong>
      <span>{w.sub}</span>

     </button>
    })}

    <div className="workflow-connection"/>

   </div>

   <div
    className="workflow-panel"
    id="workflow-panel"
    role="tabpanel"
    aria-labelledby={'workflow-tab-'+workflowIndex}
   >

    <div>
     <span className="eyebrow micro">
      {workflow[workflowIndex].sub}
     </span>
     <h3>{workflow[workflowIndex].title}</h3>
     <p>{workflow[workflowIndex].description}</p>
    </div>

    <span className="tool-callout">
     {workflow[workflowIndex].tools}
    </span>

   </div>
  </div>

 </section>

 {/* ================= PUBLICATION ================= */}

 <section className="section-wrap section publication" id="publication">

  <SectionHeading
   eyebrow="PUBLICATION"
   title="Peer-reviewed research."
  />

  <article className="publication-card glass reveal">

   <div className="pub-symbol">
    <BookOpen size={39} strokeWidth={1.35}/>
   </div>

   <div className="pub-content">

    <div className="pub-meta">
     <span className="project-badge">First author</span>
     <span>Research article · 2026</span>
    </div>

    <h3>
     Curcumin Derivatives as Potential Inhibitors for Breast Cancer
     Treatment: Molecular Docking, SwissADME and ProTox Analysis
    </h3>

    <p>
     <strong>Sharma, R.</strong>, Debbarma, E., &amp; Ghanta, S. (2026).
     {' '}<em>Journal of the Indian Chemical Society</em>, 103227.
    </p>

    <External href={links.doi} className="doi-link">
     doi.org/10.1016/j.jics.2026.103227
     <ExternalLink size={15}/>
    </External>

   </div>

   <External
    href={links.doi}
    className="button secondary pub-button"
   >
    View publication <ExternalLink size={17}/>
   </External>

  </article>

 </section>

 {/* ================= RESEARCH PROJECTS ================= */}

 <section className="section-wrap section" id="projects">

  <SectionHeading
   eyebrow="SELECTED PROJECTS"
   title="Research in practice."
   desc="Independent projects with reproducible computational workflows and public repositories."
  />

  <div className="project-grid">

   {projects.map((p,i)=>

    <article
     className="glass project-card reveal"
     onMouseMove={tilt}
     onMouseLeave={untilt}
     key={p.title}
    >

     <div className={'project-art '+p.graphic}>

      <ProjectArt type={p.graphic}/>

      <div className="project-art-text">
       <strong>{p.metric}</strong>
       <span>{p.detail}</span>
      </div>

     </div>

     <div className="project-body">
      <span className="project-category">{p.type}</span>
      <h3>{p.title}</h3>
      <p>{p.description}</p>

      <Tags items={p.tools}/>

      <External href={p.url} className="project-link">

       {p.linkLabel
        ? <Code2 size={17}/>
        : <Github size={17}/>
       }

       {p.linkLabel || 'View repository'}

       <ExternalLink size={15}/>

      </External>
     </div>
    </article>

   )}

  </div>

 </section>

 {/* ================= TECHNICAL SKILLS ================= */}

 <section className="section-wrap section" id="skills">

  <SectionHeading
   eyebrow="TECHNICAL TOOLKIT"
   title="Methods & scientific tools."
   desc="Technical skills grouped by research application."
  />

  <div className="skill-grid">

   {skills.map((s,i)=>{

    const Icon=skillIcons[i];

    return <article className="glass skill-card reveal" key={s.title}>

     <span className="skill-icon"><Icon size={24}/></span>
     <h3>{s.title}</h3>
     <p>{s.description}</p>

     <Tags items={s.tools}/>

    </article>
   })}

  </div>

 </section>

 {/* ================= CONTACT ================= */}

 <section className="section contact-section" id="contact">

  <div className="section-wrap contact-box glass reveal">

   <div>

    <div className="eyebrow">
     <span className="line"/> CONTACT
    </div>

    <h2>
     Let’s explore<br/>
     what molecules can do<span className="period">.</span>
    </h2>

    <p>
     Open to PhD opportunities and collaborations in computational
     chemistry, biomolecular modelling and drug discovery.
    </p>

    <a className="button primary" href={links.email}>
     <Mail size={18}/> Get in touch
    </a>

   </div>

   <div className="contact-links">

    <div className="contact-link">

     <span className="contact-icon contact-portrait">
      <img
       src={A+'rahul-profile.webp'}
       alt=""
       width="40"
       height="40"
       loading="lazy"
      />
     </span>

     <a href={links.email}>
      <span>Professional email</span>
      <strong>rahulsharma552003@gmail.com</strong>
     </a>

     <button
      className="icon-button"
      onClick={emailCopy}
      aria-label="Copy email address"
      title="Copy email address"
     >
      {copy?<Check size={18}/>:<Clipboard size={18}/>}
     </button>

    </div>

    <External href={links.github} className="contact-link">

     <span className="contact-icon"><Github size={20}/></span>

     <div>
      <span>GitHub</span>
      <strong>R7Srahulsharma</strong>
     </div>

     <ExternalLink size={17}/>

    </External>

    <External href={links.linkedin} className="contact-link">

     <span className="contact-icon"><Linkedin size={20}/></span>

     <div>
      <span>LinkedIn</span>
      <strong>Rahul Sharma</strong>
     </div>

     <ExternalLink size={17}/>

    </External>

    <External href={links.orcid} className="contact-link">

     <span className="contact-icon orcid-icon">iD</span>

     <div>
      <span>ORCID</span>
      <strong>0009-0006-7601-8647</strong>
     </div>

     <ExternalLink size={17}/>

    </External>

   </div>
  </div>

 </section>

 </main>

 {/* ================= FOOTER ================= */}

 <footer className="section-wrap footer">

  <div>
   <BrandEmblem/>
   <strong>Rahul Sharma</strong>
   <span>© 2026</span>
  </div>

  <span>Computational chemistry · Research portfolio</span>

  <a href="#top">Back to top</a>

 </footer>

 </>
}

/* ================= MOLECULAR VIEWER PLACEHOLDER ================= */

function ViewerPlaceholder(){

 return <div className="viewer-placeholder">

  <img
   src={A+'protein-render.png'}
   alt="Structure preview: MMP-9 with co-crystal B9Z ligand"
  />

  <span> Crystal structure preview </span>

 </div>
}

/* ================= PROJECT GRAPHICS ================= */

function ProjectArt({type}){

 /* R7S DockStudio custom banner */

 if(type==='dockstudio'){

  return (
   <img
    src={A+'dockstudio-banner.png'}
    alt="Conceptual protein-ligand molecular docking illustration with a docking search box"
    loading="lazy"
    style={{
     position:'absolute',
     inset:0,
     width:'100%',
     height:'100%',
     objectFit:'cover',
     objectPosition:'center',
     zIndex:0
    }}
   />
  );

 }

 /* Molecular Dynamics graphic */

 if(type==='md'){

  return (
   <div className="project-viz">
    <img
     src={A+'protein-render.png'}
     alt="6ESM structure illustration with crystallographic ligand"
    />
   </div>
  );

 }

 /* Quantum Chemistry graphic */

 if(type==='dft'){

  return (
   <div className="orbital-graphic" aria-hidden="true">
    <span/>
    <span/>
    <span/>
    <i/>
   </div>
  );

 }

 /* RDKit Cheminformatics graphic */

 return (
  <div className="network-graphic" aria-hidden="true">
   <div className="hex h1"/>
   <div className="hex h2"/>
   <div className="hex h3"/>
   <div className="hex h4"/>
   <b className="point p1"/>
   <b className="point p2"/>
   <b className="point p3"/>
   <b className="point p4"/>
  </div>
 );

}

export default App;

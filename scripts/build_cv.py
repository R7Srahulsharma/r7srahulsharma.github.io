from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate,Paragraph,Spacer,KeepTogether,PageBreak,Table,TableStyle
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.lib.enums import TA_LEFT
base=Path('public/assets')
pdfmetrics.registerFont(TTFont('Inter',str(base/'Inter_400Regular.ttf')))
pdfmetrics.registerFont(TTFont('InterBold',str(base/'Inter_700Bold.ttf')))
pdfmetrics.registerFontFamily('Inter',normal='Inter',bold='InterBold',italic='Inter',boldItalic='InterBold')
pdfmetrics.registerFont(TTFont('Space',str(base/'SpaceGrotesk_700Bold.ttf')))
navy=colors.HexColor('#11283d'); dark=colors.HexColor('#20364b'); muted=colors.HexColor('#53697d'); cyan=colors.HexColor('#087d93')
styles={
 'name':ParagraphStyle('name',fontName='Space',fontSize=26,leading=30,textColor=navy,spaceAfter=5),
 'subtitle':ParagraphStyle('subtitle',fontName='InterBold',fontSize=11,leading=15,textColor=cyan,spaceAfter=5),
 'contact':ParagraphStyle('contact',fontName='Inter',fontSize=9,leading=13,textColor=muted,spaceAfter=14),
 'section':ParagraphStyle('section',fontName='Space',fontSize=13,leading=16,textColor=cyan,spaceBefore=12,spaceAfter=6),
 'title':ParagraphStyle('title',fontName='InterBold',fontSize=10.4,leading=14,textColor=navy,spaceAfter=3),
 'sub':ParagraphStyle('sub',fontName='Inter',fontSize=9,leading=12,textColor=muted,spaceAfter=4),
 'body':ParagraphStyle('body',fontName='Inter',fontSize=9.5,leading=14,textColor=dark,spaceAfter=6),
 'bullet':ParagraphStyle('bullet',fontName='Inter',fontSize=9.3,leading=13.3,textColor=dark,leftIndent=11,firstLineIndent=-8,spaceAfter=5),
}
story=[]
def text(s,style='body'):story.append(Paragraph(s,styles[style]))
def section(s):text(s,'section')
def title(s,sub=None):text(s,'title');sub and text(sub,'sub')
def bullet(s):text('•  '+s,'bullet')
def anchor(label,url):return f'<a href="{url}" color="#087d93">{escape(label)}</a>'
def bullet_list(items):
 for x in items:bullet(x)
text('Rahul Sharma','name')
text('Computational Chemistry | Molecular Dynamics | Drug Discovery','subtitle')
text('India  •  '+anchor('rahulsharma552003@gmail.com','mailto:rahulsharma552003@gmail.com')+'<br/>'+anchor('GitHub','https://github.com/R7Srahulsharma')+'  •  '+anchor('LinkedIn','https://www.linkedin.com/in/rahul-sharma-ab014728a/')+'  •  '+anchor('ORCID: 0009-0006-7601-8647','https://orcid.org/0009-0006-7601-8647'),'contact')
section('PROFILE')
text('Computational chemist with an integrated BS-MS degree in Chemistry (NIT Agartala, 2026) and Best Master’s Thesis Award. First-author peer-reviewed research on curcumin derivatives, and independent projects in biomolecular simulations, MM-PBSA, DFT/TD-DFT and cheminformatics. Research interests include protein-ligand dynamics, quantum chemistry, free-energy methods and data-driven molecular modelling.')
section('EDUCATION')
title('National Institute of Technology Agartala, India','Integrated BS-MS Dual Degree in Chemistry | 2021-2026')
text('<b>Specialisation:</b> Computational Chemistry  •  <b>Honour:</b> Best Master’s Thesis Award (2026)<br/>Relevant areas: computational chemistry, molecular dynamics, density functional theory, medicinal chemistry and computer-aided drug discovery.')
section('PUBLICATION')
text('<b>Sharma, R.</b>, Debbarma, E., &amp; Ghanta, S. (2026). Curcumin Derivatives as Potential Inhibitors for Breast Cancer Treatment: Molecular Docking, SwissADME and ProTox Analysis. <i>Journal of the Indian Chemical Society</i>, 103227. '+anchor('DOI: 10.1016/j.jics.2026.103227','https://doi.org/10.1016/j.jics.2026.103227'))
section('RESEARCH EXPERIENCE')
title('Master’s thesis — Computational Drug Discovery','Supervisor: Dr. Susanta Ghanta | Department of Chemistry, NIT Agartala')
bullet_list(['Designed six curcumin derivatives and evaluated binding against breast cancer-associated proteins. The best candidate reached a docking score of -9.956 kcal/mol with MMP-9 (PDB 6ESM).','Conducted DFT calculations using Gaussian 16; assessed predicted pharmacokinetic and toxicity properties with SwissADME and ProTox.'])
title('Molecular Dynamics and MM-PBSA of Curcumin-3OH–6ESM', 'Independent project | '+anchor('GitHub repository','https://github.com/R7Srahulsharma/Curcumin-3OH_6ESM_Molecular-Dynamics-Simulation'))
bullet_list(['Prepared the protein-ligand complex using CHARMM-GUI and CHARMM36; performed energy minimisation, NVT/NPT equilibration and 10 ns production MD using GROMACS.','Analysed RMSD, RMSF, Rg, SASA, hydrogen bonding, distances and PCA. Estimated MM-PBSA binding free energy of approximately -37.45 kcal/mol using gmx_MMPBSA and AmberTools.'])
title('RDKit Cheminformatics of Curcumin Derivatives','Independent project | '+anchor('GitHub repository','https://github.com/R7Srahulsharma/Curcumin-RDKit-Cheminformatics-Project'))
bullet_list(['Implemented molecular standardisation, drug-likeness and structural alert analysis, 14 fingerprint types, similarity assessment, clustering and 3D conformers.'])
story.append(PageBreak())
text('Rahul Sharma','name')
text('Research portfolio | Public academic CV','subtitle')
section('SELECTED PROJECT (CONTINUED)')
title('DFT and TD-DFT Investigation of Curcumin-3OH Using ORCA','Independent project | '+anchor('GitHub repository','https://github.com/R7Srahulsharma/DFT_Investigation_of_Curcumin_3OH'))
bullet_list(['Conducted geometry optimisation and vibrational frequency analysis at the B3LYP-D3BJ/def2-SVP level.','Investigated frontier molecular orbitals, TD-DFT electronic transitions and predicted UV-Vis and IR spectra. Established a reproducible Linux-based computational workflow.'])
section('PROFESSIONAL EXPERIENCE')
title('Subject Matter Expert – AI &amp; LLM (Chemistry)','Soul AI | Remote, India | Part-time | June 2025-April 2026')
bullet_list(['Evaluated AI-model responses to chemistry problems for scientific accuracy and reasoning; performed structured assessments of complex chemistry tasks.'])
section('TECHNICAL SKILLS')
for k,v in [('Molecular dynamics','GROMACS, CHARMM36, CHARMM-GUI, minimisation, NVT/NPT, RMSD, RMSF, Rg, SASA, hydrogen bonding, PCA.'),('Quantum chemistry','Gaussian 16, ORCA, DFT, TD-DFT, optimisation and frequency analysis.'),('Docking and ADMET','AutoDock 4.2, AutoDock Vina, SwissADME, ProTox, protein-ligand interaction analysis.'),('Free-energy analysis','MM-PBSA, gmx_MMPBSA, AmberTools.'),('Programming and cheminformatics','Python, RDKit, Pandas, NumPy, Matplotlib, scikit-learn, Linux, Git and GitHub.'),('Molecular visualisation','PyMOL, VMD, UCSF Chimera, Discovery Studio, LigPlot+, Avogadro and OriginPro.')]:
 text(f'<b>{k}:</b> {v}')
section('RESEARCH INTERESTS')
text('Biomolecular dynamics and protein-ligand interactions; QM/MM and multiscale modelling of metalloenzymes; protonation and electrostatics; free-energy methods and enhanced sampling; molecular simulation with experimental data; machine learning and cheminformatics for molecular modelling.')
section('LEADERSHIP &amp; ACADEMIC SERVICE')
title('Training and Placement Coordinator','Department of Chemistry, NIT Agartala | 2024-2025')
text('Coordinated student-faculty-industry communication and supported departmental recruitment and career development activities.')
section('CERTIFICATIONS &amp; PROFESSIONAL TRAINING')
bullet('Oracle Cloud Infrastructure 2025 Certified Generative AI Professional.')
bullet('Machine Learning Engineer Associate (MLA-C01) certification preparation course.')
text('References available upon request.','sub')
def page(canvas,doc):
 w,h=A4;canvas.setFillColor(cyan);canvas.rect(0,h-5,w,5,fill=1,stroke=0)
 canvas.setStrokeColor(colors.HexColor('#d5e0e7'));canvas.line(42,34,w-42,34)
 canvas.setFont('Inter',8);canvas.setFillColor(muted);canvas.drawString(42,21,'Rahul Sharma  |  Public research CV');canvas.drawRightString(w-42,21,str(doc.page))
doc=SimpleDocTemplate(str(base/'Rahul_Sharma_CV.pdf'),pagesize=A4,leftMargin=42,rightMargin=42,topMargin=34,bottomMargin=46,title='Rahul Sharma - Research CV',author='Rahul Sharma')
doc.build(story,onFirstPage=page,onLaterPages=page)

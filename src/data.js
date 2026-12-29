export const links = {
  email: 'mailto:rahulsharma552003@gmail.com',
  github: 'https://github.com/R7Srahulsharma',
  linkedin: 'https://www.linkedin.com/in/rahul-sharma-ab014728a/',
  orcid: 'https://orcid.org/0009-0006-7601-8647',
  doi: 'https://doi.org/10.1016/j.jics.2026.103227',
  pdb: 'https://www.rcsb.org/structure/6ESM',
};

export const projects = [
  {
    type: 'Scientific research software',
    title: 'R7S DockStudio — Molecular Docking Platform',
    description: 'A locally executed computational drug discovery platform integrating receptor and ligand preparation, binding-site screening, native AutoDock Vina and AutoDock4 calculations, interactive molecular visualization, protein–ligand pose analysis and reproducible research exports. Currently available as a research alpha.',
    metric: '2 engines',
    detail: 'Native Vina + AutoDock4',
    tools: [
      'Python',
      'AutoDock Vina',
      'AutoDock4',
      'Molecular Docking'
    ],
    url: 'https://r7srahulsharma.github.io/R7S-DockStudio/',
    linkLabel: 'Visit app website',
    graphic: 'dockstudio'
  },
  {
    type: 'Molecular dynamics',
    title: 'Curcumin-3OH–6ESM molecular dynamics',
    description: 'A CHARMM36 atomistic simulation of the protein–ligand complex, including energy minimisation, NVT/NPT equilibration, 10 ns production MD, trajectory analysis, PCA and MM-PBSA.',
    metric: '10 ns',
    detail: 'Production simulation',
    tools: ['GROMACS', 'CHARMM36', 'gmx_MMPBSA'],
    url: links.github + '/Curcumin-3OH_6ESM_Molecular-Dynamics-Simulation',
    graphic: 'md'
  },
  {
    type: 'Quantum chemistry',
    title: 'DFT & TD-DFT of Curcumin-3OH',
    description: 'Electronic structure, geometry optimisation and vibrational analysis at B3LYP-D3BJ/def2-SVP, with frontier orbitals and electronic transitions investigated using ORCA.',
    metric: 'B3LYP-D3BJ',
    detail: 'def2-SVP basis set',
    tools: ['ORCA', 'DFT', 'TD-DFT'],
    url: links.github + '/DFT_Investigation_of_Curcumin_3OH',
    graphic: 'dft'
  },
  {
    type: 'Cheminformatics',
    title: 'RDKit curcumin cheminformatics',
    description: 'Molecular standardisation, drug-likeness profiling, structural alerts, fingerprint-based similarity and clustering, atom visualisation and conformer generation.',
    metric: '14',
    detail: 'Fingerprint types',
    tools: ['RDKit', 'Python', 'Pandas'],
    url: links.github + '/Curcumin-RDKit-Cheminformatics-Project',
    graphic: 'rdkit'
  }
];

export const skills = [
  {
    title: 'Quantum chemistry',
    description: 'Electronic structure & molecular properties',
    tools: ['Gaussian 16', 'ORCA', 'DFT', 'TD-DFT']
  },
  {
    title: 'Molecular modelling',
    description: 'Structure-based drug discovery',
    tools: [
      'AutoDock 4.2',
      'AutoDock Vina',
      'SwissADME',
      'ProTox',
      'LigPlot+'
    ]
  },
  {
    title: 'Biomolecular simulation',
    description: 'Dynamics & binding free energy',
    tools: [
      'GROMACS',
      'CHARMM36',
      'CHARMM-GUI',
      'gmx_MMPBSA',
      'AmberTools'
    ]
  },
  {
    title: 'Programming & data',
    description: 'Reproducible scientific workflows',
    tools: [
      'Python',
      'RDKit',
      'Pandas',
      'NumPy',
      'scikit-learn',
      'Linux',
      'Git'
    ]
  },
  {
    title: 'Visualisation',
    description: 'Structures & trajectory analysis',
    tools: [
      'PyMOL',
      'VMD',
      'UCSF Chimera',
      'Discovery Studio',
      'Matplotlib'
    ]
  },
  {
    title: 'Research directions',
    description: 'Methods I am developing',
    tools: [
      'QM/MM',
      'Enhanced sampling',
      'Metalloenzymes',
      'ML for molecular modelling'
    ]
  }
];

export const workflow = [
  {
    title: 'DFT',
    sub: 'Electronic structure',
    description: 'Optimise ligand geometries and characterise electronic properties with quantum-chemical calculations.',
    tools: 'Gaussian 16 / ORCA'
  },
  {
    title: 'Docking',
    sub: 'Binding assessment',
    description: 'Evaluate plausible binding orientations and rank compounds against breast cancer-associated protein targets.',
    tools: 'AutoDock / Vina'
  },
  {
    title: 'ADMET',
    sub: 'Drug-likeness',
    description: 'Predict pharmacokinetic properties and toxicity alerts to prioritise compounds for further study.',
    tools: 'SwissADME / ProTox'
  },
  {
    title: 'Molecular Dynamics',
    sub: 'Conformational behaviour',
    description: 'Simulate the solvated protein–ligand complex, equilibrate it and analyse trajectory-based stability and interactions.',
    tools: 'GROMACS / CHARMM36'
  },
  {
    title: 'MM-PBSA',
    sub: 'Binding free energy',
    description: 'Estimate binding free energy from the simulated ensemble using MM-PBSA post-processing.',
    tools: 'gmx_MMPBSA / AmberTools'
  }
];

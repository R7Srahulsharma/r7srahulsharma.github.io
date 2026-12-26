# Rahul Sharma | Computational Chemistry Research Portfolio

Personal academic and research portfolio showcasing my work in
computational chemistry, molecular dynamics, computational drug
discovery, quantum chemistry, and cheminformatics.

[![Portfolio](https://img.shields.io/badge/Portfolio-Live-0891B2?style=for-the-badge&logo=github)](https://r7srahulsharma.github.io/)
[![ORCID](https://img.shields.io/badge/ORCID-Research_Profile-A6CE39?style=for-the-badge&logo=orcid)](https://orcid.org/0009-0006-7601-8647)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/rahul-sharma-ab014728a/)

## Live Website

**https://r7srahulsharma.github.io/**

## About Me

Computational chemistry researcher with an Integrated BS–MS Dual
Degree in Chemistry from the National Institute of Technology
Agartala, specialising in computational chemistry.

My research interests include biomolecular simulations,
structure-based drug discovery, quantum chemistry, protein–ligand
interactions, binding free energy calculations, and data-driven
molecular modelling.

Recipient of the Best Master's Thesis Award (2026).

## Research Areas

- Computational drug discovery
- Molecular dynamics simulations
- Density functional theory (DFT and TD-DFT)
- Molecular docking and ADMET prediction
- MM-PBSA binding free energy calculations
- Cheminformatics and molecular informatics
- Machine learning for molecular modelling

## Selected Publication

Sharma, R., Debbarma, E., & Ghanta, S. (2026).

**Curcumin Derivatives as Potential Inhibitors for Breast Cancer
Treatment: Molecular Docking, SwissADME and ProTox Analysis.**

*Journal of the Indian Chemical Society*, 103227.

DOI: https://doi.org/10.1016/j.jics.2026.103227

## Website Features

- Interactive 3D protein structure visualisation
- Molecular viewer using experimentally deposited PDB data
- Research publications and computational projects
- Scientific workflow visualisation
- Downloadable academic CV
- Responsive desktop and mobile design
- Dark and light appearance modes
- Search engine optimisation (SEO)
- Reduced-motion accessibility support

## Technology Stack

| Technology | Purpose |
|------------|---------|
| React | User interface |
| Vite | Development and production build |
| Three.js | Interactive 3D molecular graphics |
| 3Dmol.js | Molecular structure visualisation |
| GSAP | Animation and transitions |
| CSS | Responsive website styling |
| GitHub Pages | Website hosting |

## Repository Structure

```text
.
├── docs/          # Production website
├── public/        # Molecular data, images and CV
├── scripts/       # Build and scientific asset utilities
├── src/           # React application and research content
├── index.html     # Homepage and SEO metadata
├── package.json   # Project configuration
└── vite.config.js # Vite configuration
```

## Local Development

Requirements: Node.js 22 or later recommended.

```bash
npm ci
npm run dev
```

## Website Maintenance

| Content | Source file |
|---------|-------------|
| Professional photograph | public/assets/rahul-profile.webp |
| Academic CV | public/assets/Rahul_Sharma_CV.pdf |
| Publications and research | src/App.jsx |
| Projects and skills | src/data.js |
| Website appearance | src/styles.css |
| SEO metadata | index.html |

To rebuild and publish website updates:

```bash
npm run pages:build
git add .
git commit -m "Update research portfolio"
git push
```

GitHub Pages serves the generated `docs/` directory from the
`main` branch.

## Scientific Visualisation and Data Attribution

The molecular structure is based on the experimentally deposited
MMP-9 structure, PDB ID: **6ESM**.

- RCSB Protein Data Bank:
  https://www.rcsb.org/structure/6ESM

The ligand B9Z shown in the hero visualisation is the deposited
crystallographic ligand, not the docked Curcumin-3OH pose.

The research viewer does not display an unpublished docking pose
unless a suitable coordinate-aligned structure is supplied.

Illustrative graphical elements are not presented as experimental
or computational research results.

## Contact

**Rahul Sharma**

Computational Chemistry Researcher

- Email: rahulsharma552003@gmail.com
- Website: https://r7srahulsharma.github.io/
- GitHub: https://github.com/R7Srahulsharma
- LinkedIn: https://www.linkedin.com/in/rahul-sharma-ab014728a/
- ORCID: https://orcid.org/0009-0006-7601-8647

---

© 2026 Rahul Sharma

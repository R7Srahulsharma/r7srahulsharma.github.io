# Rahul Sharma — Computational Chemistry Research Portfolio

This is the GitHub Pages version of the existing portfolio. It keeps the responsive React/Vite design, profile portrait, R7S emblem, Three.js hero, GSAP scroll animation, lazy-loaded 3Dmol.js viewer, public CV, and research content.

## Publish for free (no build or installation required)
1. Sign in to GitHub as R7Srahulsharma.
2. Create a **public** repository named exactly `r7srahulsharma.github.io`. If the repository already exists, review its contents before making any changes; do not overwrite an existing site by accident.
3. Extract the ZIP. Upload/commit all the extracted contents, including the `docs/` folder and `src/`, to the repository's `main` branch. Do not upload the ZIP itself. Use Git on your computer to include hidden files such as `docs/.nojekyll`.
4. In the repository, open **Settings → Pages**. Select **Deploy from a branch**, select branch **main**, folder **/docs**, then click **Save**.
5. After GitHub finishes deploying, visit https://r7srahulsharma.github.io/.

### Windows: Git Bash or PowerShell commands
Create an empty public repository first (do not initialize with a README). In the extracted folder, open Git Bash or PowerShell and run:
```sh
git init -b main
git add .
git commit -m "Publish Rahul Sharma research portfolio"
git remote add origin https://github.com/R7Srahulsharma/r7srahulsharma.github.io.git
git push -u origin main
```
Sign into GitHub only via Git Credential Manager or GitHub's official sign-in flow; never paste your password or access token into a public file. If an existing repository has files, clone and merge the changes instead of using these new-repository commands. Then enable Pages as described above.

## Edit the portfolio
You can edit all the source files in this repository.

| Change | Source location |
|---|---|
| Professional portrait | public/assets/rahul-profile.webp |
| R7S emblem and original image | public/assets/r7s-emblem.svg and public/assets/r7s-logo-original.webp |
| Public CV | public/assets/Rahul_Sharma_CV.pdf |
| Publications, about, award and research sections | src/App.jsx |
| Projects, workflow, skills and links | src/data.js |
| Appearance | src/styles.css |
| Search preview, description and social preview | index.html |
| Sitemap and robots policy | public/sitemap.xml and public/robots.txt |

After an edit, use Node.js (22 or later recommended) and run:
```sh
npm ci
npm run pages:build
git add .
git commit -m "Update research portfolio"
git push
```
The pages:build command regenerates `docs/` from the source. GitHub Pages serves `docs/`, so edits to source alone do not change the live page. For local testing use `npm run dev` or `npm run preview` after building.

## Google Search Console
The canonical URL, structured data, Open Graph, sitemap and robots settings point to https://r7srahulsharma.github.io/. Add that exact URL as a new URL-prefix property in Google Search Console, verify it, submit sitemap.xml, and request indexing of the homepage. The previously provided Google HTML verification file is included; if Google supplies a different verification file or a meta tag, update public/ or index.html, rebuild docs, and push. Indexing is not guaranteed. The existing ChatGPT-hosted portfolio is unaffected by this copy.

## Research representation
The deposited 6ESM PDB is sourced from https://files.rcsb.org/download/6ESM.pdb and credited to the original entry https://www.rcsb.org/structure/6ESM. The lightweight hero ribbon is derived from deposited backbone C-alpha coordinates and secondary-structure annotations; B9Z is the deposited crystal ligand, not Curcumin-3OH. The research viewer does not show a docked pose by default. A visitor may load a coordinate-aligned local pose file in their browser; it is never transmitted. The orbital and hexagonal motif on the quantum and RDKit project cards are illustrative, not scientific plots.

The public CV omits personal telephone, referee emails and grade values. This is a public repository: do not upload confidential CVs, identity documents, credentials or unpublished research data.

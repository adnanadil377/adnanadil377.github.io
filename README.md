# Adnan Omar — Portfolio

A monochrome pencil-outline portfolio website built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**, configured for deployment to **GitHub Pages** (`adnanomar.me`).

## Highlights

- **Monochrome sketchbook aesthetic** — cotton-paper light theme (`Paper`) and inverted charcoal theme (`Slate`) with subtle graph-paper rules, double-line drafting frames, corner ticks, and diagonal graphite cross-hatching.
- **Bespoke pencil-outline SVG schematics** for every featured project (`Qseats`, `ConAn`, `MiniGPU`, `Burner`, `Memoire`, `SuperMail`, `Latency Topology Visualizer`, `Drawing Board`).
- **Interactive filtering & specification modal** — filter projects by category (`All Work`, `Live & Web`, `AI & Full-Stack`, `Systems & Data`) and open enlarged project notes in an accessible native `<dialog>` modal.
- **Archive ledger** — clean ruled table linking to additional GitHub builds.
- **Accessible & responsive** — keyboard navigation, visible focus rings, `prefers-reduced-motion` support, and copy-email feedback.

## Local Development

```bash
npm install
npm run dev
```

## Type-Check & Build

```bash
npm run typecheck
npm run build
npm run preview
```

## Editing Content

Update your bio, links, projects, archive entries, and stack groups in `src/data/portfolio.ts`.

## Deploying to GitHub Pages

This project includes:
- `.github/workflows/deploy.yml` — builds `./dist` and deploys via GitHub Actions.
- `public/CNAME` — preserves `adnanomar.me` across deployments.
- `public/.nojekyll` — disables Jekyll processing.

To deploy to `adnanadil377/adnanadil377.github.io`:
1. Push this repository to the `main` branch of `https://github.com/adnanadil377/adnanadil377.github.io`.
2. In the repository on GitHub, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow runs automatically on every push to `main`.

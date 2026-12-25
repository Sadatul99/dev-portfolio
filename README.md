# Sadatul's Portfolio

An immersive, responsive portfolio built with React, TypeScript, Vite, Tailwind CSS, React Router, GSAP, Locomotive Scroll, Spline, and Phosphor icons.

## Run locally

```sh
npm install
npm run dev
```

## Quality checks

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

## Content and assets

- Update verified profile, skill, project, and blog copy in `src/data.ts` and `src/App.tsx`.
- The supplied illustrated avatar is at `public/images/profile.png`. Replace it with a professional photo if you want a photographic portrait.
- The supplied Spline scene loads remotely in the hero after the preloader. Its CSS orb illustration remains underneath as a fallback.
- Add the real resume at `public/documents/resume.pdf` and video at `public/videos/video-resume.mp4` before changing the current “coming soon” states into download or playback controls.
- Project artwork is deliberately CSS-generated. The supplied `project-*.png` images are branded examples for a different developer, so they are not presented as your work.
- Confirm the LinkedIn URL, education dates and exact degree title, phone number, and project-specific challenges and future plans before publishing those details.

## Deploy

Build with `npm run build`; the static production files are in `dist/`. Deploy `dist/` to a static host such as Netlify or Vercel. The included `public/_redirects` file configures Netlify to send direct project-route requests to the SPA entry point. For Vercel, select the Vite preset and use `dist` as the output directory; verify direct refreshes on `/projects/cg-savior`, `/projects/hanle`, and `/projects/portfolio` after deployment.

No deployment credentials or hosting configuration were present in the workspace, so deployment has not been performed.

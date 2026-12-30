# Asmit Mishra — Portfolio

A responsive developer portfolio built with React and Vite. The site presents the resume profile, technical skills, projects, internship, education, and contact links in an animated midnight navy design.

## Tech stack

- React and Vite
- Three.js with React Three Fiber and Drei
- Tailwind CSS
- Framer Motion
- GSAP and ScrollTrigger
- Lucide React

## Getting started

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Portfolio features

- Interactive Three.js hero scene with floating geometry
- Responsive navigation with scroll progress
- Scroll-triggered section reveals and parallax
- Magnetic links, pointer cursor effect, and project card tilt
- Resume-based skills, project descriptions, internship, and education
- Direct email, phone, GitHub, and LinkedIn links
- Downloadable resume PDF
- Reduced-motion support for section reveals

## Project structure

```text
src/
  main.jsx       React entry point
  Portfolio.jsx  Portfolio sections and interactions
  Scene.jsx      Three.js hero scene
  styles.css     Tailwind entry point and custom styling
public/
  Asmit-Mishra-Resume.pdf
```

The downloadable resume is stored in `public/Asmit-Mishra-Resume.pdf`. Replace that file to update the resume while keeping the same filename.

## Deployment base path

Vite is configured with the base path `/My_Portfolio/` in `vite.config.js`. Change the `base` value to match the deployment path if the site will be hosted somewhere else.

# vishva. Portfolio

Personal portfolio of **Vishva Patel**, MERN Stack / Full-Stack Developer at Kira Intrilogy.

A light, scroll-driven site with 3D elements: a big 3D "Hello" you fly through to reach the name, project tiles and a 3D object for each step of the journey.

## Tech

- React 19 + Vite
- Three.js with @react-three/fiber and @react-three/drei
- Tailwind CSS v4
- Motion (scroll and reveal animations)

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

## Contact form

By default the form opens the visitor's email app with the message filled in, and offers Gmail as a fallback.
To send messages through a form service instead, copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT`.

## Link previews

Set `VITE_SITE_URL` in `.env` (or in your host's settings) to the site's public address so shared links show `public/og-image.png`. On Vercel this is detected automatically.

## Editing content

All text, links, skills, projects and education live in `src/data/content.js`.

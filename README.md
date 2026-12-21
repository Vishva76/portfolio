# vishva. Portfolio

Personal portfolio of **Vishva Patel**, MERN Stack / Full-Stack Developer at Kira Intrilogy.

A light, scroll-driven site with 3D elements: a big 3D "Hello", the name assembling from letters, a logo orbit for the tech stack and a 3D object for each step of the journey.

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

By default the form opens your email app with the message filled in.
To send messages through a form service instead, copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT`.

## Editing content

All text, links, skills, projects and education live in `src/data/content.js`.

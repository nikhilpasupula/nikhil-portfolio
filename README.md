# Nikhil Pasupula — Developer Portfolio (`NP.dev`)

A dark-glassmorphic, recruiter-ready portfolio showcasing AI/ML engineering systems, AWS serverless architectures, and full-stack applications built by **Nikhil Pasupula**.

## Features

- **Dark-Glass Aesthetic:** Deep obsidian canvas with teal/indigo ambient glows, floating pill navbar, and animated code mindset card.
- **Interactive Project Showcase:** Filterable across `All`, `AI & ML`, `Cloud & Agents`, and `Full Stack`, with expandable **Case Study Modals** detailing the problem solved, architecture, benchmarks, and tech stack.
- **Bundled Resume:** One-click `View Resume` opening `public/Nikhil_Pasupula_Resume.pdf`.
- **Experience, Credentials & Coding Profiles:** Interactive internship timeline, NPTEL/Deloitte/Simplilearn/Tableau credentials, IARE academics, and coding profile links.
- **Optional Profile Photo:** Drop a photo at `public/profile.jpg` and the About section will display it automatically instead of the `NP` monogram card.

## Local Development

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```

The production static bundle is generated in `dist/`.

## Deploy & Add to LinkedIn

1. Run `npm run build`.
2. Drag and drop the `dist/` folder onto [Netlify Drop](https://app.netlify.com/drop) (or connect a GitHub repo to Netlify / Vercel).
3. Copy your live URL (e.g., `https://nikhilpasupula.netlify.app`).
4. On LinkedIn, go to your profile -> **Contact info** -> **Edit** -> **Add website** -> paste your portfolio URL!

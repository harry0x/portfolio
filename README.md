# 🌐 Portfolio: Personal Developer Website (Next.js)

A minimalist single-page portfolio built with the Next.js App Router, with dark and light themes, an experience section, project cards, a skills grid and a live GitHub activity graph.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

🌐 **Live:** https://harry0x.github.io/portfolio/

## ✨ Features

- Single-page layout: navbar, hero, experience, projects, skills, GitHub activity, contact and footer
- Dark and light mode with a theme toggle
- Experience timeline and project cards (PowerLedger, MERN chat app, e-commerce platform, EMS) with screenshots
- Skills grouped by area (languages, frontend, backend, databases, state management, integrations, tools) with brand icons
- GitHub activity heatmap and feed built from the public GitHub events API
- Contact links for LinkedIn, GitHub, email and X
- Page metadata and Open Graph tags set in the root layout
- Smooth animations with Framer Motion

## 🛠 Tech Stack

| Part | Used |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Animation and icons | Framer Motion, Lucide React, React Icons |
| Fonts | Inter and JetBrains Mono via `next/font` |
| Lint | ESLint with `eslint-config-next` |

## 📁 Project Structure

```
portfolio/
├── app/              # layout, page, global styles
├── components/       # Navbar, Hero, Experience, Projects, Skills, GithubFeed, Contact, Footer, ThemeProvider
├── lib/basePath.ts   # path prefix for public/ images
├── public/           # project screenshots and hero image
├── .github/workflows/deploy.yml   # GitHub Pages deploy
└── next.config.ts    # static export (output: "export")
```

## 🚀 Run Locally

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # static site in out/
npm run lint
```

No environment variables are required.

## 🌐 Deployment

The site is a static export (`output: "export"`). Every push to `main` builds it with `BASE_PATH=/portfolio` and deploys the `out/` folder to **GitHub Pages** through `.github/workflows/deploy.yml`.

## 👤 Developer

**Hari Krishan** ([@harry0x](https://github.com/harry0x)), Full-Stack Developer

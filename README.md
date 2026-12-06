# Harjit Narayan — Personal Portfolio

A modern editorial + cybersecurity developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## How to Edit Your Content

All portfolio copy, skills, projects, creative showcase items, education details, and contact links live in one central file:

- **`src/data/portfolioData.ts`**

### Replace Placeholder Assets
1. **Profile Photo**: Replace `public/images/harjit-profile.jpg` (or update `personal.profileImage` in `src/data/portfolioData.ts`).
2. **Project Screenshots**: Replace `public/images/project-roadvision.jpg`, `public/images/project-studyhive.jpg`, or set `image` for **StyleNest AI** and **DineDash**.
3. **GitHub / Live Links**: Set `githubUrl` and `liveUrl` on any project inside `portfolioData.projects`.
4. **Contact & Social Links**: Update `portfolioData.contact.socials` and optionally set `portfolioData.contact.formEndpoint` (e.g., Formspree or Web3Forms).

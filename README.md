# Sai Sachin M — Developer Portfolio

A modern, responsive personal developer portfolio built with **React**, **Vite**, and **SCSS**. Designed with a dark-first developer aesthetic, smooth scroll navigation, interactive project cards, and a toggleable dark/light theme.

---

## Features

- **Dark & Light Theme**: Dark mode enabled by default with persistent `localStorage` theme switching.
- **Responsive Layout**: Optimized for mobile phones, tablets, laptops, and desktop monitors without horizontal overflow.
- **Sticky Navigation**: Smooth scrolling, active section highlighting, and accessible mobile menu drawer.
- **Centralized Content Config**: Update personal details, links, skills, projects, experience, education, and resume path in a single file (`src/data/portfolioData.js`).
- **Reusable Project Cards**: Add future projects by appending objects to the `PROJECTS` array.
- **GitHub Pages Ready**: Configured with relative base path (`./`) in `vite.config.js` and `gh-pages` deployment scripts in `package.json`.

---

## Tech Stack

- **Framework**: React 18 + Vite
- **Styling**: SCSS (`sass`) with CSS custom properties
- **Icons**: `lucide-react` & `react-icons`

---

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended) and **npm**

### Installation & Local Development

1. Install project dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

   *(You can also run `npm start`.)*

3. Build for production:

   ```bash
   npm run build
   ```

4. Preview the production build locally:

   ```bash
   npm run preview
   ```

---

## Customizing Your Content

All portfolio text and links live in **`src/data/portfolioData.js`**:

1. **Profile Photo**: Place your photo in `public/images/` (e.g. `public/images/profile.jpg`) and update `PERSONAL_INFO.profileImage` to `'./images/profile.jpg'`.
2. **Email & LinkedIn**: Update `SOCIAL_LINKS.email.address` and `SOCIAL_LINKS.linkedin.url`.
3. **GitHub**: Already configured to `Saisachin7` (`https://github.com/Saisachin7`).
4. **Projects**: Update `liveUrl` and `githubUrl` for **Daily Work Log System**, or append new objects to `PROJECTS` to add more cards.
5. **Resume PDF**: Replace `public/resume/Sai_Sachin_M_Resume_Placeholder.pdf` with your actual PDF resume and update `RESUME_INFO.fileUrl` (plus set `isPlaceholder: false`).

---

## Uploading to GitHub & Deploying to GitHub Pages

### Step 1: Create a GitHub Repository

1. Sign in to GitHub (`Saisachin7`) and create a new repository (for example, `portfolio` or `Saisachin7.github.io`).
2. Initialize Git in this project folder and push your code:

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/Saisachin7/<YOUR_REPO_NAME>.git
   git push -u origin main
   ```

### Step 2: Deploy to GitHub Pages

Deploy the production build directly to GitHub Pages using `gh-pages`:

```bash
npm run deploy
```

In your repository **Settings → Pages**, make sure the source branch is set to `gh-pages` (`/` root). Your portfolio will be live at **`https://Saisachin7.github.io/`**.

### Base Path Note

`vite.config.js` defaults to `base: process.env.VITE_BASE_PATH || './'`, which ensures relative asset paths (`./images/...`, `./resume/...`, `./favicon.svg`) resolve correctly whether hosted at `https://Saisachin7.github.io/` or `https://Saisachin7.github.io/<YOUR_REPO_NAME>/`.

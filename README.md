# Nandini — Developer Portfolio

A dark, premium, responsive React portfolio built with Vite, Framer Motion and Lucide icons.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. In the terminal, run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite.

## Personalise before publishing

- Replace `public/profile-placeholder.svg` with your own photo, named `profile.jpg` (or update the image path in `src/App.jsx`).
- Add your actual resume as `public/resume.pdf`.
- Update email, LinkedIn and GitHub links in `src/App.jsx`.
- Review project descriptions and keep only claims/features you personally implemented.
- Update internship dates and details to match your certificates.

## Build

```bash
npm run build
```

The production site is generated in `dist/`.

## Deploy to Netlify

1. Push this repository to GitHub.
2. In Netlify, choose **Add new project → Import an existing project**.
3. Connect GitHub and select this repository.
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy.

Netlify can automatically redeploy whenever you push changes to the connected GitHub repository.
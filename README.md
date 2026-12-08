# Isaiah Rivera | Portfolio

Static personal site for GitHub Pages. No build step and no dependencies.

## Files

- `index.html`: home page
- `resume.html`: HTML resume with a button to download the PDF in `docs/`
- `about-me.html`, `experience.html`, `projects.html`: additional pages
- `style.css`: styling, with automatic light/dark support
- `script.js`: menu and theme behavior
- `photos/`: images used by the pages
- `docs/Isaiah Rivera Resume.pdf`: downloadable resume PDF

## Publish on GitHub Pages

1. On GitHub, create a **public** repository named exactly `isaiaharivera.github.io`.
2. Upload the site files and the `docs/` and `photos/` directories (**Add file → Upload files**), then commit to `main`.
3. Go to **Settings → Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, choose `main` and `/ (root)`, and save.
4. Wait a minute or two. The site will be live at https://isaiaharivera.github.io.

## Before you publish

- In `index.html`, replace `YOUR-LINKEDIN-HANDLE` in the LinkedIn link with your real profile path.
- Confirm you are comfortable sharing the Tesla and Rockwell details publicly.

## Optional: custom domain

Buy a domain, then add it under **Settings → Pages → Custom domain** and create the DNS records GitHub lists. Enable **Enforce HTTPS** once it verifies.

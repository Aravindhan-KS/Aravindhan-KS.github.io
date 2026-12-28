# Personal Portfolio (GitHub Pages Ready)

A lightweight, static portfolio with an interactive **Vector Field** background, a warm editorial palette (no purple AI-slop gradients), and a CV/Resume button.

## Customize Your Info
Edit `config.js`:
- Update `name`, `status`, `subtitle`, `aboutLead`, `aboutBody`, `focus`, `tools`, `email`, `socials`, and `projects`.

## Add Your CV
1. Place your PDF at `./assets/cv.pdf` (keep it under a few MB for fast loading).
2. Or update `cvUrl` and `cvLabel` in `config.js` to point to an external link.

## Deploy to GitHub Pages (Free Tier)
1. Create a **public** repository on GitHub named `<your-username>.github.io`.
2. Push this folder's contents (`index.html`, `styles.css`, `app.js`, `config.js`, `.nojekyll`, `assets/`) to the `main` branch.
3. In your repository **Settings → Pages**, set **Source** to **Deploy from a branch** (`main` / `(root)`).
4. Your site will be live at `https://<your-username>.github.io/`.

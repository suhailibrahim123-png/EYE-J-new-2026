# EYE J DIGITAL LAND SURVEY — GitHub Pages Hosting Guide

Professional Land Surveying & Civil Engineering Survey Solutions website for **EYE J DIGITAL LAND SURVEY** (`Kakkattil, Keralam 673507` · Phone/WhatsApp: `095679 19466`).

## Option 1: Fastest Upload (Zero Setup Required)

Use **`eye-j-survey-github-pages.zip`** — it already contains the compiled static website (`index.html`, `404.html`, `.nojekyll`, `robots.txt`, `sitemap.xml`, and `assets/`).

1. Create a new public repository on GitHub (for example, `eye-j-digital-land-survey`).
2. Extract **`eye-j-survey-github-pages.zip`** on your computer.
3. Click **Add file → Upload files** in your GitHub repository and drag all extracted files and the `assets/` folder into the repository root, then click **Commit changes**.
4. Open **Settings → Pages** in your GitHub repository.
5. Under **Build and deployment → Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
6. Your live website will be published within 1–2 minutes at `https://<your-username>.github.io/<repo-name>/`.

## Option 2: Editable Source Code with Automatic Deployment

Use **`eye-j-survey-github-source.zip`** if you want to edit text, phone numbers, email, or replace project photographs and have GitHub rebuild automatically:

1. Extract **`eye-j-survey-github-source.zip`** and upload/push all files (including `.github/workflows/deploy.yml`) to your GitHub repository's `main` branch.
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Every push to `main` automatically builds and deploys the live site.

### Updating Business Details or Photographs
- **Phone / WhatsApp / Address / Email**: Edit `src/config/company.ts`.
- **Gallery Photographs**: Replace or add images in `src/assets/images/` and update `src/data/gallery.ts`.
- **Local Preview**:
  ```bash
  npm install
  npm run dev
  ```

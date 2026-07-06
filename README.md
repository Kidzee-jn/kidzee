# KIDZEE Pre-School Website

A modern, playful single-page website for KIDZEE Pre-School (Jaswantnagar).

**Stack:** Plain HTML, CSS, vanilla JavaScript. No build step. No dependencies.
**Deploy target:** Cloudflare Pages (also works on Netlify, Vercel, GitHub Pages, any static host).

---

## Deploying to Cloudflare Pages (drag-and-drop)

1. Sign in to https://dash.cloudflare.com → **Pages**
2. Click **Create a project** → **Upload assets**
3. Drag the entire `kidzee-website` folder onto the upload area
4. Click **Deploy site**
5. Your site will be live at `kidzee-website.pages.dev` within ~30 seconds

To attach a custom domain:
- In your Pages project → **Custom domains** → **Set up a custom domain**

## Deploying with the Wrangler CLI

```bash
npm install -g wrangler
cd kidzee-website
wrangler pages deploy .
```

## Deploying via Git (auto-deploy on push)

1. Push this folder to a GitHub/GitLab repo
2. In Cloudflare Pages → **Create a project** → **Connect to Git**
3. Select the repo
4. Build command: *(leave empty)*
5. Build output: `/` (or `.`)
6. Click **Save and Deploy**

Every future `git push` will auto-deploy.

---

## Adding your real photos

Drop photos into the `images/` folder with these exact filenames:

| File | Recommended size | Used in |
|------|------------------|---------|
| `your-school-photo.jpg` | 1600 × 900 px (or wider) | Hero |
| `classroom1.jpg` | 800 × 800 px | Gallery (large) |
| `activity.jpg` | 800 × 800 px | Gallery |
| `playarea.jpg` | 800 × 800 px | Gallery |

JPG or WebP both work. Keep each file under ~300 KB for fast loading.

If a photo is missing, the site shows a soft gradient placeholder — no broken images.

---

## Editing content

All content lives in `index.html`. Look for `<!-- EDIT -->` comments to find the spots the school should customize:

- **About stats** (Years, Happy children, Trained teachers) — search for `<!-- EDIT: replace 10+ with actual years -->`
- **Testimonials** — search for `<!-- EDIT: replace this testimonial with a real parent's quote -->`
- **FAQ answers** — search for `<!-- EDIT: update answers to match your actual school policy if needed -->`
- **Social links** — search for `<!-- EDIT: replace href="#" with real social URLs -->`

To change colors, spacing, or fonts, edit the CSS variables at the top of `styles.css` (the `:root` block).

---

## Local development

Open `index.html` directly in a browser — no server required.

For a local server (optional, useful for testing on a phone):

```bash
cd kidzee-website
python3 -m http.server 8000
# Then open http://localhost:8000 in your browser
```

---

## File structure

```
kidzee-website/
├── index.html       # Single page, all 7 sections
├── styles.css       # Mobile-first stylesheet, design tokens, animations
├── app.js           # Menu, FAQ, scroll, observer — vanilla JS, ~2 KB
├── README.md        # This file
└── images/          # Add your photos here (filenames above)
```

---

## License

For KIDZEE Pre-School use. Modify freely.
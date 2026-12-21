# Momin School System "Teaching Methodology"

A bilingual (**English & اردو RTL**) modern teacher-training and methodology platform styled in an **Emerald Teal, Warm Gold & Soft Ivory** theme with 7 custom editorial illustrations.

## What's Inside
- **Home Dashboard** — Hero banner, Daily Teaching Tip (7 rotating tips), Teacher Development Progress ring, featured techniques, popular lessons, and educator testimonials.
- **12 Teaching Methods** — Full 8-part interactive lessons (definition, objectives, steps, classroom examples, pros/limitations, interactive practical demonstration, and when to use).
- **12 Teaching Skills** — Weak-vs-Strong contrasts, scripts, drills, Bloom's Question Escalator, Activity Timer, Glow + Grow Feedback Rewriter, 3-Zone Board Layout, and Voice Register selector.
- **Classroom Management** — 8 playbooks with realistic scenarios, Do/Don't guides, and Emergency Quick-Reset scripts.
- **Lesson Planning Studio** — All 10 lesson fields saved locally in `localStorage`, live printable preview, and `.txt` export.
- **Smart Teaching Techniques** — 20 practical classroom strategies across 10 categories with bookmarks, copy steps, and a built-in timer.
- **Student Psychology** — 7 pillars plus interactive Behavior Iceberg Explorer and Fixed vs. Growth Mindset Flipper.
- **Practice & Quiz** — 6 realistic classroom simulations and a 20-question assessment with instant feedback and performance report.
- **Teacher Resource Library** — Sample lesson plans (editable in Studio), printable worksheets, interactive checklists, observation rubric, phrase desk card, and 30-day PD guide.

---

## Deploy on GitHub Pages

### Option A — Instant Deploy (No build step required!)
This repository already includes the pre-built static website inside the **`docs/`** folder with relative asset paths (`./images/...`, `./assets/...`).

1. Create a new **Public** repository on GitHub named `momin-school-system-art-of-teaching`.
2. Push this repository (or upload all extracted files including `docs/` and `.github/`).
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Select branch **`main`** and folder **`/docs`**, then click **Save**.
6. Wait ~1–2 minutes. Your live site will appear at:  
   `https://<your-github-username>.github.io/momin-school-system-art-of-teaching/`

### Option B — Automatic Build via GitHub Actions
1. Push this repository to GitHub on branch `main`.
2. Open **Settings → Pages → Build and deployment → Source** and pick **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` automatically builds and publishes `dist/` on every push to `main`.

---

## Run Locally (Developers)
```bash
npm install
npm run dev
```

To rebuild the static `docs/` folder after making edits:
```bash
npm run build
rm -rf docs && cp -r dist docs
```

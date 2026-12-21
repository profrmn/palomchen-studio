# Palömchen Studio

A small, installable PWA — a handmade everyday creative space from **Andy** for **Palömchen**.

Daily drawing prompts (Japan / China + personal travels), a short note from Andy each day, an in-app doodle canvas, a private gallery, an **Open When…** drawer of sealed mood letters, **Gatito’s Big Adventure** picture book, and a tiny **Gatito’s Journey** hop game. Everything stays on the phone. No accounts. No backend. Works offline after the first visit. Fully bilingual (**EN / ES**).

---

## Prerequisites (beginner setup)

1. Install **Node.js 20 or newer** (this project was built with Node 22).
   - Download: [https://nodejs.org](https://nodejs.org) — pick the **LTS** version.
   - Or with a version manager: `nvm install 22`
2. Confirm it worked:

```bash
node -v   # should print v20.x or higher
npm -v    # comes with Node
```

3. Open a terminal **inside** the project folder (the one that contains `package.json`).

---

## Step 1 — Install dependencies

```bash
npm install
```

Wait until it finishes. This downloads everything into `node_modules/` (you do not upload that folder later).

---

## Step 2 — Preview on your computer

```bash
npm run dev
```

- Terminal will show a local URL, usually `http://localhost:5173/`
- Open that URL in Chrome or Safari.
- To try it on your phone while developing: phone and computer must be on the same Wi‑Fi; open the **Network** URL Vite prints (for example `http://192.168.x.x:5173`).

Stop the server with `Ctrl + C`.

---

## Step 3 — Build for the web

```bash
npm run build
```

This creates a `dist/` folder — a ready-to-host static website.

Optional: preview the production build locally:

```bash
npm run preview
```

---

## Step 4 — Deploy for free (pick one)

You only need the contents of **`dist/`** online.

### Option A — Netlify (easiest drag-and-drop)

1. Run `npm run build` on your computer.
2. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop) (sign up free if asked).
3. Drag the entire **`dist`** folder onto the page.
4. Netlify gives you a public URL. Done.

You can later connect a Git repo in the Netlify dashboard (build command `npm run build`, publish directory `dist`).

### Option B — Vercel

1. Create a free account at [https://vercel.com](https://vercel.com).
2. Install the CLI (optional) or import the project from GitHub/GitLab.
3. Framework preset: **Vite**. Build command: `npm run build`. Output: `dist`.
4. Deploy. Vercel gives you a URL like `https://your-app.vercel.app`.

CLI shortcut from the project folder:

```bash
npx vercel
```

Follow the prompts; accept the defaults for a Vite app.

### Option C — GitHub Pages (configured)

This repo deploys automatically to **https://profrmn.github.io/palomchen-studio/** via `.github/workflows/deploy.yml` on every push to `main`.

1. Merge to `main` (or run the workflow manually with **Actions → Deploy to GitHub Pages → Run workflow**).
2. In the repo **Settings → Pages**, set **Source** to **GitHub Actions** (one-time).
3. After the workflow finishes, open https://profrmn.github.io/palomchen-studio/.

Vite `base` and the PWA plugin are already set to `/palomchen-studio/`.
---

## Step 5 — Add to a phone home screen (PWA)

After the site is live on **https** (required for install):

### iPhone / iPad (Safari)

1. Open the site in **Safari** (not Chrome).
2. Tap the **Share** button.
3. Tap **Add to Home Screen**.
4. Name it (e.g. “Palömchen”) → **Add**.

### Android (Chrome)

1. Open the site in **Chrome**.
2. Tap the menu **⋮**.
3. Tap **Install app** or **Add to Home screen**.
4. Confirm.

The icon opens like an app. After the first visit, it keeps working **offline**.

---

## Features

1. **Daily prompt** — Japan/China art moods plus Gatito, Sevilla, Portugal, Bali, Germany, and travels.
2. **Daily note** — paired message from Andy (edit `src/data/notes.ts`).
3. **Living greeting** — Today’s page opens with a rotating hello (Spanish, German, Japanese, Chinese).
4. **Doodle studio** — brush sizes, palette, eraser, undo; camera/upload; save to IndexedDB; download PNG.
5. **Gallery** — drawings by date with their prompt & note; export or delete.
6. **Storybook** — *Gatito’s Big Adventure*, 15 swipeable illustrated pages (last page remembered on-device).
7. **Mini game** — *Gatito’s Journey*: hop through story places, collect yarn & treats, dodge obstacles, local high score.
8. **Delights** — Gatito mascot, streak counter, first-open welcome: *Hola, Palömchen*.

---

## Story illustrations (drop-in)

Place finished art in **`public/story/`** using these filenames (PNG preferred):

`01-cover` · `02-shanghai` · `03-village` · `04-chaos` · `05-angel` · `06-moving` · `07-germany` · `08-black-forest` · `09-sevilla` · `10-asia-standoff` · `11-truce` · `12-paparazzi` · `13-reunion` · `14-portugal` · `15-ending`

Example: `public/story/08-black-forest.png`

Also accepted: `.jpg` / `.jpeg` / `.webp`. Missing images fall back to a soft in-app placeholder. No code changes needed.

Tasteful starter placeholders are already generated. To regenerate them:

```bash
npm run story:placeholders
```

Story text lives in **`src/data/story.ts`**.

---

## Edit daily notes (easy)

All of Andy’s messages live in one file:

**[`src/data/notes.ts`](src/data/notes.ts)**

- One string per day, in the same order as the prompts.
- Rewrite any line; keep the array length in sync with prompts (or leave extras — notes cycle with `index % notes.length`).
- Mix English with Spanish endearments as you like (`mi amor`, `cariño`, `te quiero`…).

Prompts live next door:

**[`src/data/prompts.ts`](src/data/prompts.ts)**

- `{ text, hint? }` objects.
- Content is chosen **deterministically by calendar date**, so the same day always shows the same prompt + note.

After edits, run `npm run build` again and redeploy `dist/`.

---

## Privacy

Drawings, gallery, opened letters, story progress, language preference, and game high score never leave the device (IndexedDB + `localStorage`). Clearing site data deletes them — download favorite drawings first.

## Reset welcome / progress

In the browser console:

```js
localStorage.removeItem('palomchen-studio-welcome-seen')
localStorage.removeItem('palomchen-studio-story-page')
localStorage.removeItem('palomchen-studio-game-high')
localStorage.removeItem('palomchen-studio-letters-opened')
localStorage.removeItem('palomchen-studio-lang')
```

Then reload.

## Stack

Vite · React · TypeScript · IndexedDB (`idb`) · Vite PWA plugin · Canvas mini-game

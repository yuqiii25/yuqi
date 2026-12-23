# Ng Yu Qi – Portfolio

My personal portfolio site, built with Vue 3 and Vite.

## Run it locally

You need [Node.js](https://nodejs.org) 22 or later.

```bash
npm install
npm run dev
```

Open the address shown in the terminal. Double-clicking `index.html` will not work.

## Project structure

| Path | What it holds |
|---|---|
| `src/App.vue` | Page layout and switching between home and project pages |
| `src/components/` | One component per section, plus project pages and the image viewer |
| `src/data/projects.js` | Project text, links and gallery lists |
| `src/style.css` | Colours, fonts and shared styles |
| `public/img/` | Images |

## Publish with GitHub Pages

1. Upload everything in this folder to a public repository, on the `main` branch. Include the hidden `.github` folder.
2. Go to **Settings**, then **Pages**, and set **Source** to **GitHub Actions**.
3. Open the **Actions** tab. If no run started, choose **Deploy to GitHub Pages**, then **Run workflow**.

Every later commit to `main` publishes the site again.

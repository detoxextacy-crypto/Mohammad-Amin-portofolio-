# Mohammad Amin — Editable Art Portfolio

This is a complete, responsive, static portfolio website. It is designed to be edited over time without rebuilding the pages.

## Files

- `index.html` — homepage
- `collection.html` — artwork collections and category filters
- `artwork.html` — individual artwork detail page
- `about.html` — artist biography and practice
- `contact.html` — contact information
- `content.js` — **the main file you edit** for text, categories, and artwork entries
- `assets/style.css` — colours, typography, spacing and layout
- `assets/site.js` — page rendering and navigation logic
- `assets/images/` — upload your artwork photographs here

## The easiest way to edit

Open `content.js` in a text editor. Most routine changes happen there:
1. Change your name, disciplines and email under `artist`.
2. Edit the homepage statement under `homepage`.
3. Edit the biography under `about`.
4. Edit the contact message under `contact`.
5. Change category names and cover images under `categories`.
6. Add each artwork under `artworks`.

To add an artwork, copy this object into the `artworks` array in `content.js`:

```js
{
  id: "portrait-study-01",
  category: "painting",
  title: "Portrait Study",
  year: "2026",
  medium: "Oil on canvas",
  dimensions: "60 × 80 cm",
  image: "assets/images/portrait-study-01.jpg",
  alt: "Portrait in warm light",
  description: "Optional description of the work."
}
```

Use one of these category IDs: `painting`, `drawing`, `sculpture`, `stained-glass`, `jewelry`.
The `id` must be unique. The image path must match the exact filename in `assets/images/`.

## Preview locally

You can open `index.html` in a browser. If the browser blocks local scripts, run a simple local server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Free publishing and future editing with GitHub Pages

1. Create or sign in to a GitHub account.
2. Create a new public repository, for example `mohammad-amin-portfolio`.
3. Upload all files and folders from this package, keeping the folder structure.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the `main` branch and `/ (root)`, then save.
7. GitHub will publish the website and show its address.

To edit the live site later, open the repository on GitHub, select `content.js`, click the pencil/edit icon, make changes and commit them. Upload new images into `assets/images/`. GitHub Pages republishes after the changes are committed.

You can also edit locally with Visual Studio Code and upload the updated files.

## Important

- Replace `YOUR-EMAIL@example.com` before publishing.
- Replace the five SVG category placeholders with your own artwork photographs when ready.
- Do not rename the HTML or asset files unless you also update their references.
- This package does not require a paid website builder or a database.
- Google Fonts are loaded online; the site falls back to Georgia and Arial if unavailable.

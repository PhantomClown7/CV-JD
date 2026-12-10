# Saurabh Bhavsar · Role portfolios

Static site. Start at `index.html` or share a role directly:

- `art-director.html`
- `head-of-production.html`
- `studio-lead-ai-video.html`

Each page links to a single-column HTML CV and its matching downloadable PDF. All three role packages work without a build step. The Steam still is loaded from the developer's public Steam listing; the Pookie Paws reel covers are local files.

## Add a project image on GitHub

1. Prepare an image you are cleared to publish, ideally a compressed WebP or JPG. Choose the matching project key from `gallery/gallery-data.js` (for example `indus`, `prime-rush`, `whisper`, `into-the-wilds`, `barrel-barrage`, `cg-toolkit`, `match-viz`, or `pookie-paws`).
2. Upload the file under `gallery/PROJECT-KEY/`. If the folder does not exist, create it first in GitHub using **Add file → Create new file**, enter `gallery/PROJECT-KEY/.gitkeep` and commit. Open that folder, then use **Add file → Upload files**. Use lowercase letters, numbers and hyphens in filenames.
3. Edit `gallery/gallery-data.js`. Add an object inside the correct project's square brackets. Separate entries with a comma. For example, after uploading `gallery/indus/zone-color-key.webp`, the `indus` entry could read:

```js
"indus": [
  {
    "src": "gallery/indus/zone-color-key.webp",
    "alt": "Warm foreground rooftops against a cool blue landmark on the skyline",
    "caption": "Indus · zone color key. Direction: Saurabh Bhavsar. Art: credit the producing artist or team."
  }
]
```

4. Commit to `main`. Every portfolio that includes that project uses the same gallery entry. Open the page, select **Gallery**, and check the caption and full-size link. To reorder or remove images, reorder or remove entries. Source links remain available where local artwork has not yet been added. Do not upload private briefs, player data, private messages or art without publication clearance.

## Activate GitHub Pages

In **Settings → Pages → Build and deployment**, select **Deploy from a branch**, `main`, `/ (root)`, then **Save**. Wait for the Pages deployment to succeed. The expected root is `https://phantomclown7.github.io/CV-JD/`; append a role filename to share that edition. Nothing in this repository enables Pages automatically.

## Credits

Pookie Paws is Saurabh Bhavsar’s independent AI video series. Displayed audience and reel counts are an Instagram snapshot, not combined reach or YouTube metrics. Game and studio recognition belongs to the named games and studios. Chakra Petch is bundled under its SIL Open Font License (`assets/OFL.txt`).

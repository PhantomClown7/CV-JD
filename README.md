# Saurabh Bhavsar · Role portfolios

Open or share the individual role file directly:

- `art-director.html`
- `a-d-d.html` (Head of Production edition)
- `studio-lead-ai-video.html`
- `production-development-manager.html`

Each portfolio links directly to its own PDF CV. The two editions with live portfolios include their own absolute GitHub Pages URL in the contact block of both the HTML and PDF CV. There is no landing page or navigation between different roles. All four role packages work without a build step. Gallery images and previews are local files. Use the carousel arrows or swipe through the previews. **Show more** opens a scrollable gallery grouped by category. Select a thumbnail for the screen-fit viewer, use its filmstrip, side arrows or the keyboard’s ←/→ keys, and use **Close** or **Escape** to return one level.

## Add a project image on GitHub

1. Prepare an image you are cleared to publish, ideally a compressed WebP or JPG. Choose the matching project key from `gallery/gallery-data.js` (for example `indus-prime-rush`, `whisper`, `into-the-wilds`, `barrel-barrage`, `cg-toolkit`, `match-viz`, or `pookie-paws`). All four portfolios use the same Indus & Prime Rush gallery. Add or reorder images in that one entry; do not duplicate the media per role or add it to the CVs.
2. Upload the file under `gallery/PROJECT-KEY/`. If the folder does not exist, create it first in GitHub using **Add file → Create new file**, enter `gallery/PROJECT-KEY/.gitkeep` and commit. Open that folder, then use **Add file → Upload files**. Use lowercase letters, numbers and hyphens in filenames.
3. Edit `gallery/gallery-data.js`. Add an object inside the correct project's square brackets. Separate entries with a comma. For example, this image in the combined gallery has a distinct preview and full frame:

```js
"indus-prime-rush": [
  {
    "src": "gallery/indus-prime-rush/planet-gate.webp",
    "thumb": "gallery/indus-prime-rush/thumbs/planet-gate.webp",
    "alt": "Orange Indus banners and a sequence of pointed arches frame a closed gate beneath a luminous planet."
  }
]
```

4. For Indus & Prime Rush use only `src`, `thumb` and descriptive `alt` text. Its carousel, thumbnail index and viewer show no image titles, captions or category tags. Other projects retain `caption` and use `category` for grouping (defaults to `Selected work`); their `thumb` is optional. To introduce a new project, add its key to the manifest and a `<div class="gallery" data-project-gallery="your-key"></div>` inside a `.project-group` with a project heading.
5. `videogen-flows` is the shot-by-shot filmmaking tool. In main it appears on `studio-lead-ai-video.html`; the Pages-only ZAD and AI Gamedev editions also use it. Mask identifiers before generating full-frame previews. Reserve `selected-art` for finished 3D work. Use SuperGaming’s Google Play images for `maskgun` and Dropout Games’ press kit for `blyss`, with credits beside each gallery. Keep tool screenshots separate from the Pookie Paws reels and CG Toolkit image studies; the video setup screen is not a finished clip.
6. Commit to `main`. Every portfolio that includes that project uses the same gallery entry. Open the page, select **Gallery**, and check the previews and full-size viewer. To reorder or remove images, reorder or remove entries. Source links remain available where local artwork has not yet been added. Do not upload private briefs, player data, private messages or art without publication clearance.

## GitHub Pages

The website serves only [Studio Lead – AI Video](https://phantomclown7.github.io/CV-JD/studio-lead-ai-video.html) and [Head of Production](https://phantomclown7.github.io/CV-JD/a-d-d.html), with their matching HTML and PDF CVs. The latter uses [`a-d-d-cv.html`](https://phantomclown7.github.io/CV-JD/a-d-d-cv.html) and [`a-d-d-cv.pdf`](https://phantomclown7.github.io/CV-JD/a-d-d-cv.pdf). The `main` branch keeps all four source editions. Publish updates to the selected pages and their assets on `gh-pages` (`/`); never select `main` as the Pages source or merge the full source tree into `gh-pages`.

## Credits

Pookie Paws is Saurabh Bhavsar’s independent AI video series. Displayed audience and reel counts are an Instagram snapshot, not combined reach or YouTube metrics. Game and studio recognition belongs to the named games and studios. CG Toolkit includes interface crops and generated design studies. The Whisper in the Halls pre-alpha screenshots are from [FreakGang Interactive’s official gallery](https://freakganginteractive.com/with/). Chakra Petch is bundled under its SIL Open Font License (`assets/OFL.txt`).

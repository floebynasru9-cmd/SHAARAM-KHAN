# SHAARAM KHAN — Official Artist Experience

A redesigned, responsive artist website with a midnight-blue / electric-violet / neon-lime visual theme, 3D motion, the user's supplied Shaaram Khan artwork, and a Deezer artist player/catalogue.

## What is included

- `index.html` — complete website structure and page title / SEO metadata
- `styles.css` — new visual theme, responsive layouts, 3D effects, stickers and animations
- `script.js` — mobile navigation, scroll progress, reveal motion, hero tilt and working track search
- `assets/shaaram-khan-photo.webp` — the photo uploaded in the chat, enlarged for display without cropping or changing its content
- `assets/tu-yaad-aane-laga-artwork.webp` — the same supplied artwork in the featured release section
- `assets/sticker-headphones.svg`, `assets/sticker-star.svg`, `assets/sticker-note.svg` — decorative stickers
- `assets/favicon.svg` — updated SK site icon
- `extract-zip.ps1` and `extract-zip.sh` — ZIP extraction helpers

## Run locally

No npm install, framework, build command or backend is required.

1. Extract the ZIP.
2. Open a terminal in the extracted folder.
3. Run:

   ```bash
   python -m http.server 8000
   ```

4. Open `http://localhost:8000` in your browser.

You can also open `index.html` directly, although running the local server is recommended for iframe testing.

## Unzip commands

**Windows PowerShell** (run in the folder containing the ZIP):

```powershell
Expand-Archive -Path .\shaaram-khan-website.zip -DestinationPath .\shaaram-khan-website -Force
```

**Windows Command Prompt** (if 7-Zip is installed):

```cmd
"C:\Program Files\7-Zip\7z.exe" x shaaram-khan-website.zip -o shaaram-khan-website -y
```

**macOS / Linux:**

```bash
unzip -o shaaram-khan-website.zip -d shaaram-khan-website
```

Helper scripts are also included: `extract-zip.ps1` for PowerShell and `extract-zip.sh` for macOS/Linux.

## Publish to GitHub Pages

1. Create a GitHub repository.
2. Upload the **contents** of this folder to the repository root. `index.html` must be at the root level.
3. Open **Settings → Pages**.
4. Set the source to **Deploy from a branch**, choose `main` and `/ (root)`, then save.
5. Open the Pages URL shown by GitHub.

## Deezer integration

The music area includes the artist widget for `https://www.deezer.com/en/artist/195186637`, a featured link for `Tu Yaad Aane Laga`, and 13 release links listed on the artist page. The embedded player requires internet access and may be affected by browser or regional playback availability. Direct Deezer links remain available if the embed cannot load.

## Before publishing

The site uses only verified artist/music links supplied or visible on the Deezer artist page. Add an approved booking email and official social profile links when those details are available. Do not replace the artist photo with an unrelated stock image.

# Shaaram Khan — Artist Website

A responsive, single-page singer/artist portfolio with a cinematic dark theme, deeper CSS 3D vinyl artwork, floating custom sticker illustrations, scroll reveals, a mobile navigation menu, and pointer-reactive depth effects.

## Project files

- `index.html` — page content and structure
- `styles.css` — layout, responsive styling, and 3D-inspired visual effects
- `script.js` — mobile menu, scroll progress, reveal animations, and pointer interactions
- `assets/favicon.svg` — site icon
- `assets/sticker-headphones.svg`, `assets/sticker-star.svg`, `assets/sticker-note.svg` — custom decorative sticker artwork
- `assets/tu-yaad-aane-laga-artwork.webp` — artwork uploaded for “Tu Yaad Aane Laga”

## Run locally

No build tools or package installation are required.

1. Unzip the project folder.
2. Open `index.html` in a browser.
3. For a local web server, open a terminal in this folder and run:

   ```bash
   python -m http.server 8000
   ```

4. Visit `http://localhost:8000`.

## Unzip commands

**Windows PowerShell** (run from the folder containing the downloaded ZIP):

```powershell
Expand-Archive -Path .\shaaram-khan-website.zip -DestinationPath .\shaaram-khan-website -Force
```

**macOS / Linux**:

```bash
unzip -o shaaram-khan-website.zip -d shaaram-khan-website
```

The ZIP also includes helper scripts: `extract-zip.ps1` for PowerShell and `extract-zip.sh` for macOS/Linux. Run them from the folder where the ZIP is located.

## Publish with GitHub Pages

1. Create a new GitHub repository, for example `shaaram-khan-website`.
2. Upload the contents of this folder to the repository root (make sure `index.html` is at the root, not inside another nested folder).
3. Open **Settings → Pages** in the repository.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. GitHub Pages will publish the website and show its URL in the Pages settings.

## Personalize before publishing

Search in `index.html` and replace the demo details:

- `booking@example.com` with the artist's real booking/contact email.
- The Instagram, YouTube, and Spotify links with official artist profile URLs. The Deezer artist link is set to the profile supplied for Shaaram Khan.
- The biography text with approved artist biography details.
- The event message with real performance dates and venues when available. Release titles, dates, durations, and Deezer track links were populated from the supplied Deezer artist page and can be updated as new music is released.
- Update the page title and SEO description if desired.

The current copy intentionally avoids inventing real releases, venues, awards, or personal biography details. The release and event areas are marked as coming soon until official information is added.

## 3D visuals and stickers

The hero section includes a slowly rotating 3D-style vinyl record, layered orbital rings, floating headphones/star/“ON REPEAT” stickers, and pointer-responsive depth. The story, featured music, and live sections also include dimensional sticker accents and soft 3D hover motion. Motion is reduced automatically for visitors who have enabled reduced motion in their operating system.

## Notes

- Google Fonts are loaded from Google Fonts; the site uses system fallbacks if the fonts cannot load.
- The page is static HTML/CSS/JavaScript and is suitable for GitHub Pages. The music section includes an embedded Deezer artist player, a direct Deezer link for each listed release, and the uploaded “Tu Yaad Aane Laga” artwork.
- No framework, build step, API key, or backend is required.


## Deezer integration

The music section uses the supplied Deezer artist profile (`195186637`) as an embedded Deezer artist widget. It also includes direct Deezer track links for the 13 releases visible on that artist page. The uploaded image is used as the cover artwork for “Tu Yaad Aane Laga”. If the embedded Deezer player is blocked by browser settings, visitors can use the direct “Open artist profile” link and per-track links.

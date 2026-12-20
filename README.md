# Armenian wedding invitation template

Edit only `js/config.js`. Add your own files:
- `assets/music/wedding-song.mp3` (your music)
- Replace the `https://picsum.photos/...` links in config.js with your photos, e.g. `assets/images/hero.jpg`
  (hero 1600x1400, church/venue 1600x1200, gallery 1200px on the long side, JPG ~200-400 KB each)

## Run locally
VS Code → install "Live Server" → right-click `index.html` → "Open with Live Server".

## Connect Google Sheets (RSVP)
1. Create a new Google Sheet (sheets.new). Name it "Wedding RSVP".
2. Menu: Extensions → Apps Script.
3. Delete the sample code, paste all of `apps-script/Code.gs`, click Save.
4. Deploy → New deployment → gear icon → "Web app".
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click Deploy, approve the permissions (Advanced → Go to project), copy the **Web app URL**.
6. Paste it into `js/config.js` → `integrations.googleAppsScriptUrl`.
7. Test: open the URL in a browser (you should see `{"ok":true,...}`), then submit the form on your site and check the "RSVP" tab in the Sheet.
8. After you edit Code.gs later: Deploy → Manage deployments → edit → New version.

Sheets is the storage; Apps Script is the small server between your website and the sheet. The URL is public by design, so the script validates input and blocks formula injection. Never put secrets in it.

## New couple / new guest group
Copy the folder, then change in config.js: `couple`, `wedding.dateTime`, `locations`, `schedule`, `images`, `gallery`, `rsvp.invitationId`, `rsvp.maxGuests`, `music.file`. For a different guest list on the same wedding, copy the folder and change only the `rsvp` block.

## Publish
GitHub Pages: push the folder to a repo → Settings → Pages → Deploy from branch `main` / root.
Netlify: drag the folder onto app.netlify.com/drop.

## Changing the images
Everything is in `js/config.js`. Put your photo in `assets/images/` and write its path, e.g. `"assets/images/hero.jpg"` (or use an https link).
- `images.hero` - photo behind the ivory plaque (1600x1400)
- `images.strip` - wide photo under the countdown (1600x530)
- `images.rsvp` - photo behind the RSVP envelope (1600x1800)
- `backgrounds.intro / countdown / schedule / gallery / dress / footer` - optional full-section backgrounds (empty "" = default). `backgrounds.overlay` (0-1) darkens them so text stays readable.
- `gallery[]` - first photo goes in the gold oval frame, next two in the polaroid stack, the rest in the polaroid row
After saving, refresh the page (Ctrl/Cmd+Shift+R if you still see the old photo).
- `images.frame` - the gold oval frame (transparent PNG, already in `assets/images/frame.png`). Replace the file or the path to use a different frame; the photo sits behind its oval opening.
- `images.envelope` - texture/colour of the envelope (velvet photo; any burgundy texture works), `images.seal` - wax seal PNG, `images.flower` - flower PNG (both transparent)
- `backgrounds.intro` - full-screen photo behind the envelope; `backgrounds.introOverlay` controls how dark it is. Set `""` for plain burgundy.

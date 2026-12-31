# A Little World of Us ♡

A romantic, responsive anniversary card website built with HTML, CSS and vanilla JavaScript.

## Run locally
1. Extract the project folder.
2. Open it in VS Code.
3. Install the **Live Server** extension (if you do not already have it).
4. Right-click `index.html` and choose **Open with Live Server**.

You can also open `index.html` directly in a browser, but Live Server is recommended.

## Personalise the website
### Photos
Add four photos to `assets/photos/` and name them exactly:
- `memory-1.jpg`
- `memory-2.jpg`
- `memory-3.jpg`
- `memory-4.jpg`

If your images are PNG or WebP, update the matching `src` values in `index.html`.

### Text
Open `index.html` and customise:
- The hero heading and intro
- Photo captions
- Timeline dates, titles and descriptions
- The letter inside the `letterText` paragraph
- The final question and footer

### More photos
Duplicate a `.photo-card` article in the gallery and update its image path and caption.

## Deploy to Render (when ready)
1. Push the project folder to a GitHub repository.
2. In Render, choose **New + → Static Site**.
3. Connect your GitHub repository.
4. Set **Build Command** to blank (no build step is required).
5. Set **Publish Directory** to `.` (the folder containing `index.html`).
6. Click **Create Static Site**.

This is a frontend-only static website. No backend or environment variables are required.

## Personalisation added for Sourav & Riya
- Anniversary date: 1 January 2026 (days together and next anniversary countdown)
- Dreamy blush/cream/lavender visual style
- Background music toggle: add `assets/our-song.mp3`
- Secret messages and virtual gift reveal
- Playful love quiz
- Special places list in `js/script.js` (replace the sample `query` values with real place names/addresses)

The map links open Google Maps searches for the places you enter. The three current place entries are placeholders, not real locations.

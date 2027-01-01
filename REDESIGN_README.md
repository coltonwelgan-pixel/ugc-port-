# Colton Welgan — upgraded website

This is a drop-in update to the original static portfolio. The existing Creator HQ dashboard, API functions, dependencies, and Vercel rewrite are unchanged.

## Preview locally
Open the folder in Codex or a code editor. Run `python3 -m http.server 8000` in this directory and visit http://localhost:8000. Alternatively, open index.html. Vimeo requires an internet connection and may depend on the original video's privacy settings.

## Update content
- Edit `content.js` to add social URLs, brand categories, client videos, results, testimonials, or an intro video.
- The eight original organic Vimeo IDs are retained. The previous large featured video (1234298497) is omitted provisionally as the likely R&W creative. Organic classification is confirmed. Add their `brand`, `industry`, `title` and optional angle/result once confirmed. The filters then populate automatically. Leave unconfirmed labels blank.
- Add approved video files under `assets/` as optimized MP4s and optional posters, then register them in the appropriate array.
- Colton confirmed the updated 7M+ organic views; the portfolio now has 12+ brands including Promix and The Absorption Company. Update figures only when confirmed.
- The events concept is a future venture, not an announced or operating company.
- The inquiry form opens a pre-filled email in the visitor's email client; it does not claim to have submitted anything to a server.
- Add genuine testimonials to the data array to reveal the testimonials section. The intro-video slot is optional.

## Deploy
Copy these files into your existing website repository, preserving its .git folder and any deployment/environment configuration, then deploy through your existing Vercel project. Do not overwrite secrets or your private dashboard settings. The archive does not include the original Git history.

## Media
The supplied personal brand MOV has been converted into an optimized H.264/AAC MP4 for broad browser playback. All new personal imagery is supplied by Colton. Local font licenses are included in assets/fonts. Existing partner logos, case-study screenshots and eight organic Vimeo embeds have been retained.

# Uzi — Youssef Mohamed, Director of Photography

Portfolio website: music videos, commercials, short films and live concerts.

## Pages
- `index.html` — Home (featured video, latest work, about teaser)
- `work.html` — All projects with filters
- `about.html` — Bio and what I shoot
- `contact.html` — WhatsApp, Instagram and booking form

## Editing projects
All projects live in one list at the top of `js/site.js` (the `P` array), in display order.
Each entry uses `yt` (YouTube video id), `pl` (YouTube playlist id) or `ig` (Instagram path like `reel/ABC123`).
Add `img:"images/work/file.jpg"` to show your own still on a card (needed for Instagram projects, since Instagram thumbnails can't be loaded by other sites).
Categories (`c`): `mv` music video, `ad` commercial, `film` short film, `live` concert.

Styles are in `css/style.css`. Plain HTML/CSS/JS — no build step; works on GitHub Pages as-is.

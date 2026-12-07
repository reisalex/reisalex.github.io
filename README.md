# alexcampreis.com

Plain HTML/CSS personal site. No build step: GitHub Pages serves the repo
as-is, and `CNAME` points it at alexcampreis.com.

## Preview locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Layout

- `index.html` - the whole site (intro, Posts, Research, footer socials)
- `assets/style.css` - styles; light/dark colors are CSS variables at top
- `assets/main.js` - light/dark toggle (saved in localStorage)
- `assets/headshot.jpg` - 480px headshot

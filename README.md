# Le Wagon Barcelona — Demo Day screensaver

A static full-screen page shown on the demo screen between presentations.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

then go to http://localhost:8000.

## Controls

- **F** or **double-click**: toggle fullscreen
- The cursor hides after 2 seconds of inactivity

## Files

- `assets/background.mp4` — background video (1080p, 30 fps, no audio), darkened by an overlay in `style.css`
- `assets/lewagon-logo-white.svg` — Le Wagon logo with white wordmark for the dark background
- Brand font CircularStd is loaded from lewagon.com; falls back to Inter (Google Fonts) when offline

# IPL Auction Premium

A clone-style IPL auction web app with improved premium UI/UX and a generated 320-player list.

## Features
- 320-player pool (search + role filter)
- Real-time bidding and selling controls
- Team budget tracking
- Sold player and spend summary
- GitHub Pages deployment workflow

## Run locally

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Deploy to GitHub + domain
1. Push this repository to GitHub.
2. GitHub Actions will deploy to GitHub Pages from `.github/workflows/deploy.yml`.
3. In repository **Settings → Pages**, set your custom domain (`iplauctiongame.com`).
4. Point your DNS records to GitHub Pages.

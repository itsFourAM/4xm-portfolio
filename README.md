# 4xm.dev — personal portfolio

Static React + Vite + Tailwind portfolio, designed to be self-hosted on Ubuntu
Server with Nginx, published through a Cloudflare Tunnel (no port forwarding).

## Editing content

Almost everything on the site — name, links, projects, skills, coursework,
resume entries — lives in **one file**:

```
src/data/content.js
```

Search that file for `[Your Name]`, `[Your Email]`, `[GitHub URL]`,
`[LinkedIn URL]`, `[Resume PDF Link]`, `[Graduation Term]`, and `[Start]`
and replace them with real values. Components read from this file, so you
rarely need to touch JSX to update content.

To change the accent color, edit the `signal` block in `tailwind.config.js`
(and the stroke color in `public/favicon.svg` to match).

## Local development

Requires Node.js 18+.

```bash
npm install
npm run dev        # dev server at http://localhost:5173
```

## Production build

```bash
npm run build      # outputs static files to dist/
npm run preview    # optional: serve the built dist/ locally to verify
```

The build is fully static — no backend, no database, no external API calls.
Fonts are bundled locally, so the site makes zero third-party requests.

## Deploying to Nginx (Ubuntu)

### One-time server setup

```bash
sudo apt update && sudo apt install -y nginx rsync
sudo mkdir -p /var/www/4xm
```

Create the site config at `/etc/nginx/sites-available/4xm`:

```nginx
server {
    # Cloudflare Tunnel connects to this port locally; nothing is exposed
    # to the internet directly, so plain HTTP on localhost is fine here.
    listen 80;
    server_name 4xm.dev www.4xm.dev;

    root /var/www/4xm;
    index index.html;

    # Single-page app: always fall back to index.html
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Long cache for hashed build assets
    location /assets/ {
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    # Basic hardening headers
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "DENY" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
}
```

Enable it:

```bash
sudo ln -s /etc/nginx/sites-available/4xm /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

### Publishing a build

From the project root on the server:

```bash
chmod +x deploy.sh   # first time only
./deploy.sh
```

Or manually:

```bash
npm run build
sudo rsync -a --delete dist/ /var/www/4xm/
sudo systemctl reload nginx
```

### Cloudflare Tunnel

Point your tunnel's public hostname (`4xm.dev`) at the local Nginx service:

```yaml
# ~/.cloudflared/config.yml
ingress:
  - hostname: 4xm.dev
    service: http://localhost:80
  - service: http_status:404
```

TLS terminates at Cloudflare's edge; the tunnel is outbound-only, so no
router ports are forwarded and UFW can stay locked down (SSH from LAN only,
if you like — the tunnel doesn't need any inbound rules).

## Migration notes

The Vite config uses a relative `base`, so the same `dist/` output works
unchanged after migrating to a dedicated physical server or even a new
domain — just update DNS/tunnel config and rerun `deploy.sh`. The domain
only appears as *content* in `src/data/content.js`, not in build config.

## Project structure

```
├── public/favicon.svg        # terminal-prompt mark
├── src/
│   ├── data/content.js       # ← all copy and data lives here
│   ├── components/           # Navbar, Hero, About, Experience, Projects,
│   │                         #  Coursework, Skills, Contact, Footer,
│   │                         #  SectionHeader (shell-prompt headers)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css             # palette helpers, terminal cursor, focus styles
├── deploy.sh                 # build + rsync to /var/www/4xm + reload Nginx
├── tailwind.config.js        # "4am" palette (edit `signal` to re-accent)
└── vite.config.js
```

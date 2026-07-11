# 4xm.dev — Personal Portfolio

A static, single-page portfolio built with **React + Vite + Tailwind CSS**, designed to be **self-hosted** on an Ubuntu server behind **Nginx** and exposed publicly through a **Cloudflare Tunnel**. No backend, no database, no login — everything ships as static files in `dist/`.

---

## 1. Customize your content

Almost everything lives in **one file**:

```
src/data/content.js
```

Replace the `[PLACEHOLDER]` values (name, email, GitHub, LinkedIn, dates) and edit the copy, projects, skills, and coursework arrays. The components read straight from this file, so you rarely need to touch the JSX.

Other quick edits:

- **Résumé PDF** — drop your file at `public/resume.pdf` (the link in `content.js` points there by default).
- **Page title / meta / favicon** — `index.html` and `public/favicon.svg`.
- **Colors & fonts** — `tailwind.config.js` (the `colors` and `fontFamily` blocks).

---

## 2. Install and run locally

Requires **Node.js 18+** (`node -v` to check).

```bash
# install dependencies
npm install

# start the dev server (hot reload)
npm run dev
```

Open the URL Vite prints (default `http://localhost:5173`). Because `host: true` is set in `vite.config.js`, you can also reach it from another machine on your LAN at `http://<vm-ip>:5173` while developing on the VM.

---

## 3. Build for production

```bash
npm run build
```

This outputs the finished static site to `dist/`. To sanity-check the production build locally before deploying:

```bash
npm run preview
```

---

## 4. Deploy to Nginx on Ubuntu

Target directory: `/var/www/4xm`

```bash
# one-time: create the web root
sudo mkdir -p /var/www/4xm

# copy the build output (run from the project folder after `npm run build`)
sudo cp -r dist/* /var/www/4xm/

# set sane ownership/permissions
sudo chown -R www-data:www-data /var/www/4xm
sudo find /var/www/4xm -type d -exec chmod 755 {} \;
sudo find /var/www/4xm -type f -exec chmod 644 {} \;
```

Create an Nginx server block at `/etc/nginx/sites-available/4xm`:

```nginx
server {
    listen 80;
    server_name 4xm.dev www.4xm.dev;   # change if your domain changes

    root /var/www/4xm;
    index index.html;

    # SPA fallback — always serve index.html for unknown routes
    location / {
        try_files $uri $uri/ /index.html;
    }

    # cache the fingerprinted assets aggressively; never cache index.html
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    location = /index.html {
        add_header Cache-Control "no-cache";
    }

    # a few basic hardening headers
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
}
```

Enable it and reload:

```bash
sudo ln -s /etc/nginx/sites-available/4xm /etc/nginx/sites-enabled/
sudo nginx -t          # test config
sudo systemctl reload nginx
```

> Because Nginx already serves TLS through Cloudflare, this block listens on plain `:80` locally and lets the tunnel handle HTTPS at the edge. If you later expose Nginx directly, add a `listen 443 ssl;` block with your certs.

---

## 5. Cloudflare Tunnel (public access, no port forwarding)

If `cloudflared` is already installed and authenticated, point a tunnel at the local Nginx:

```bash
# create a tunnel (once)
cloudflared tunnel create 4xm

# route your hostname to it
cloudflared tunnel route dns 4xm 4xm.dev
```

Example `~/.cloudflared/config.yml`:

```yaml
tunnel: 4xm
credentials-file: /home/<user>/.cloudflared/<tunnel-id>.json

ingress:
  - hostname: 4xm.dev
    service: http://localhost:80
  - service: http_status:404
```

Run it as a service so it survives reboots:

```bash
sudo cloudflared service install
sudo systemctl enable --now cloudflared
```

No router ports are opened — Cloudflare handles ingress and TLS.

---

## 6. Redeploy after changes

```bash
git pull                       # if you version this repo
npm install                    # only if dependencies changed
npm run build
sudo rm -rf /var/www/4xm/*
sudo cp -r dist/* /var/www/4xm/
sudo chown -R www-data:www-data /var/www/4xm
```

A small `deploy.sh` wrapping those last lines is a handy next step.

---

## Migrating to a dedicated server later

The frontend is fully portable — nothing is hard-coded to a specific host, and `base: './'` in `vite.config.js` keeps asset paths relative. To move to new hardware: copy the repo, `npm install && npm run build`, deploy `dist/` to `/var/www/4xm`, and re-create the Nginx block + tunnel. If the **domain** changes, update `server_name` in Nginx, the tunnel hostname, and the display values in `index.html` / `src/data/content.js`.

---

## Project structure

```
4xm-portfolio/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   ├── favicon.svg
│   └── resume.pdf        ← add your own
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── content.js     ← edit everything here
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Experience.jsx
        ├── Projects.jsx
        ├── Skills.jsx
        ├── Coursework.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        └── ui/
            └── Section.jsx
```

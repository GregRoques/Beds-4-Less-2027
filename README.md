# Beds 4 Less

> Company website for [nolabeds.com](https://www.nolabeds.com) — a family-owned mattress retailer serving New Orleans, Kenner, Metairie, and Jefferson Parish.

## Tech Stack

| Layer     | Technologies                                                        |
| --------- | ------------------------------------------------------------------- |
| Frontend  | React 19, TypeScript, React Router 7, Vite 6, Bootstrap 5, Tailwind 4 |
| Backend   | Node.js, TypeScript, Express 4, Nodemailer (Gmail), Helmet, Morgan  |
| Testing   | Vitest and Testing Library (frontend), Node test runner (backend)   |
| SEO       | Pre-rendered HTML, JSON-LD, Open Graph, generated sitemap           |
| Analytics | Google Analytics (gtag.js)                                          |

Tailwind classes use the `tw:` prefix so they never clash with Bootstrap.

## Project Structure

```
b4l/
├── index.html           # HTML template
├── public/              # Images, icons, robots.txt, .htaccess
├── scripts/prerender.mjs # Writes one HTML file per page, plus sitemap.xml
├── src/
│   ├── config/          # Business details, store hours, page titles and descriptions
│   ├── content/         # Page copy and customer reviews
│   ├── components/      # Shared UI
│   ├── hooks/
│   ├── pages/           # One file per page, loaded on demand
│   ├── styles/
│   ├── tests/
│   └── utils/
├── backend/
│   ├── src/
│   │   ├── routes/      # Contact form endpoint
│   │   └── index.ts     # Entry point
│   ├── build/           # Built website (generated)
│   └── dist/            # Compiled server (generated)
├── docs/                # README images
└── reference/           # Apache config and old images
```

### Common edits

| To change                      | Edit                      |
| ------------------------------ | ------------------------- |
| Phone, address, hours, video   | `src/config/business.ts`  |
| Page titles and descriptions   | `src/config/routes.ts`    |
| Page copy                      | `src/content/`            |
| Customer reviews               | `src/content/reviews.ts`  |

## Routes

| Path       | Page             | Description                                  |
| ---------- | ---------------- | -------------------------------------------- |
| `/`        | Home             | Store tour video, financing, a random review |
| `/about`   | Our Products     | Product information                          |
| `/shop`    | Shopping Guide   | Mattress shopping tips                       |
| `/sos`     | Science of Sleep | Sleep facts and advice                       |
| `/contact` | Contact          | Contact form, hours, map                     |
| `/review`  | Review           | Unlinked page for customers to leave reviews |

### Backend API

| Method | Endpoint         | Description                                                        |
| ------ | ---------------- | ------------------------------------------------------------------ |
| POST   | `/personaldata`  | Emails a contact form message                                      |
| GET    | `/health`        | Health check                                                       |

## Getting Started

Requires Node.js 22+ and npm 10+.

```bash
npm install
cp .env.example .env.local   # then fill in VITE_GA_ID
cd backend && npm install
cp .env.example .env   # only if backend/.env does not exist, then fill it in
```

Run each of these in its own terminal:

```bash
npm start                    # website: http://localhost:3000
cd backend && npm run dev    # API: http://localhost:2000
```

## Scripts

| Command             | Project root                                | `backend/`                 |
| ------------------- | ------------------------------------------- | -------------------------- |
| `npm start`         | Development server                          | Runs the compiled server   |
| `npm run dev`       | Same as `npm start`                         | Development server         |
| `npm run build`     | Builds the website into `backend/build`     | Compiles into `dist`       |
| `npm test`          | Runs tests                                  | Runs tests                 |
| `npm run typecheck` | Checks types                                | —                          |

## Environment Variables

### Website (`.env.local` in the project root)

| Variable     | Description                                        |
| ------------ | -------------------------------------------------- |
| `VITE_GA_ID` | Google Analytics ID. The build stops if it is missing. |

Git ignores this file, so the ID stays out of the repository. It is still visible in the live site's HTML, as Google Analytics requires.

### Backend (`backend/.env`)

| Variable             | Description                                              |
| -------------------- | -------------------------------------------------------- |
| `PORT`               | Server port (default `2000`)                             |
| `NODE_ENV`           | `development` or `production`                            |
| `CORS_ORIGIN`        | Allowed origin (default `http://localhost:3000`)         |
| `GMAIL_USER`         | Gmail address that sends email                           |
| `GMAIL_APP_PASSWORD` | Gmail App Password                                       |
| `EMAIL_TO`           | Receives contact form messages                           |

### Gmail App Password

1. Turn on 2-Step Verification for the Google account.
2. Create a password at https://myaccount.google.com/apppasswords.
3. Use that 16-character password, not the normal Gmail password.

## Deployment

Build on your own computer and upload the result, so the server never has to build anything.

1. Run `npm run build` in the project root, then again in `backend/`.
2. Upload `backend/build`, `backend/dist`, `backend/package.json` and `backend/package-lock.json` to `/var/www/backend`. Keep the server's own `.env`, with `CORS_ORIGIN=https://www.nolabeds.com`.
3. On the server, run these commands. Node.js 22 is in `/opt/node22`; the system `node` is version 18. The `chmod` lets Apache read every uploaded file.

   ```bash
   cd /var/www/backend
   chmod -R u=rwX,go=rX build
   PATH=/opt/node22/bin:$PATH npm ci --omit=dev
   sudo systemctl restart b4l-backend
   ```

4. New server only: install Node.js 22 in `/opt/node22`, then install `reference/b4l-backend.service` with systemd, which runs the backend and restarts it after a crash or reboot.
5. New server only: make sure the HTTPS Apache site has the `/personaldata` block from `reference/htaccess and config files.txt`. Enable the modules `rewrite`, `headers`, `deflate`, `proxy` and `proxy_http`, then reload Apache.

The build copies `public/.htaccess` into `backend/build`. It handles clean URLs, redirecting unknown addresses to the homepage, caching and compression.

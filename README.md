# Beds 4 Less

> Company website for [nolabeds.com](https://www.nolabeds.com) — a family-owned mattress retailer serving New Orleans, Kenner, Metairie, and Jefferson Parish.

## Preview of the previous design

[![desktop and mobile video](/docs/readMe/1.png)](https://youtu.be/lECg73mmMkA)

![review page](/docs/readMe/review.jpg)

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
│   │   ├── facebook/    # Daily feed refresh and token renewal
│   │   ├── routes/      # Contact form and Facebook feed endpoints
│   │   └── index.ts     # Entry point
│   ├── build/           # Built website (generated)
│   ├── dist/            # Compiled server (generated)
│   └── data/            # Saved Facebook token and posts (generated, private)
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
| `/contact` | Contact          | Contact form, hours, map, Facebook posts     |
| `/review`  | Review           | Unlinked page for customers to leave reviews |

### Backend API

| Method | Endpoint         | Description                                                        |
| ------ | ---------------- | ------------------------------------------------------------------ |
| POST   | `/personaldata`  | Emails a contact form message                                      |
| GET    | `/facebook-feed` | Saved Facebook posts as JSON, or `204` when there is nothing to show |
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
| `ALERT_EMAIL`        | Receives token alerts (default `greg@gregroques.com`)    |
| `META_APP_ID`        | Meta app ID                                              |
| `META_APP_SECRET`    | Meta app secret                                          |
| `META_PAGE_ID`       | Facebook Page ID                                         |
| `META_ACCESS_TOKEN`  | System user access token                                 |
| `META_GRAPH_VERSION` | Graph API version (default `v27.0`)                      |

### Gmail App Password

1. Turn on 2-Step Verification for the Google account.
2. Create a password at https://myaccount.google.com/apppasswords.
3. Use that 16-character password, not the normal Gmail password.

## Facebook Feed

The feed is off, and the widget hidden, until all four required `META_` values are set.

### Setup

Meta changes its menus often, so names may differ slightly.

1. Create a developer account at https://developers.facebook.com and create a Business app.
2. In Meta Business settings, make sure the business portfolio owns both the Beds 4 Less Page and the app.
3. Add a system user, and assign it the Page and the app.
4. Generate a token for that system user and app, with a **60-day** expiry and these permissions: `pages_show_list`, `pages_read_engagement`, `pages_read_user_content`.
5. Add the app ID, app secret, Page ID and token to `backend/.env`, then restart the backend.

### How it works

- The server calls Meta at most once a day and saves the result in `backend/data`. Visitors only ever get the saved copy.
- It checks the token's real expiry date daily and renews it when fewer than 30 days remain.
- If renewal fails or the token is invalid, it emails `ALERT_EMAIL` with the error and tries again the next day. A token that is still valid stays in use.
- Posts are hidden if they have not been refreshed for 7 days, because Facebook's image links expire.
- To replace a token, update `META_ACCESS_TOKEN` and restart the backend.

`backend/data` holds a live token. Keep it private, and make sure the server process can write to it.

## Deployment

Build on your own computer and upload the result, so the server never has to build anything.

1. Run `npm run build` in the project root, then again in `backend/`.
2. Upload `backend/build`, `backend/dist`, `backend/package.json` and `backend/package-lock.json` to `/var/www/BFL/backend`. Keep the server's own `.env` and `data/`.
3. On the server (Node.js 22+), run `npm ci --omit=dev` in `/var/www/BFL/backend`.
4. Run `dist/index.js` with the process manager, using `backend/` as its working directory so that `.env` is found.
5. First time only: add the `/facebook-feed` proxy block from `reference/htaccess and config files.txt` to the Apache site, including the HTTPS one Certbot created. Enable the modules `rewrite`, `headers`, `deflate`, `proxy` and `proxy_http`, then reload Apache.

The build copies `public/.htaccess` into `backend/build`. It handles clean URLs, the 404 page, caching and compression.

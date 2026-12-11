# Iconic Landmark Ltd. — Website (Next.js, static export)

The Iconic Landmark Ltd. website built with **Next.js 16**, **React 19** and **Tailwind CSS 4**.
It is exported as **plain static files** (HTML, CSS, JS, images). There is **no server, no database
and no API**, so it runs on any normal web host, including cPanel.

## Pages

| Address | Page |
| --- | --- |
| `/` (`index.html`) | Home, destinations, 5-step booking form, guest portal |
| `/property-coxsbazar` | Bayview Resort, Cox's Bazar |
| `/property-sylhet` | Grand Valley Tea Resort, Sylhet |
| `/property-krishibari` | Krishibari Eco-Resort, Gazipur |
| `/property-dhaka` | Royal Enclave, Dhaka |
| `/admin` | Staff dashboard (sample data, password lock) |
| `/report` | Portfolio and revenue report |
| `404.html` | "Page not found" page |

## Project layout

| Path | What it is |
| --- | --- |
| `app/` | Next.js routes. Each `page.tsx` sets the page title, description and share tags |
| `content/*.html` | The markup and small scripts of each page (edit text and layout here) |
| `content/pages.json` | Page titles, descriptions and page classes |
| `app/globals.css` | Tailwind theme: brand colours (forest, gold, ivory) and fonts |
| `public/js/site-config.js` | **WhatsApp number and reservations email for bookings** |
| `public/js/lucide.min.js` | Icon library (Lucide 1.88.0) |
| `public/images/` | Logo, favicons, app icons, share picture |
| `public/site.webmanifest` | Phone "Add to Home Screen" settings |
| `public/.htaccess` | HTTPS, clean addresses, security headers, compression, caching, 404 page |
| `site.config.ts` | Your live web address (for share previews) |

Fonts (Cormorant Garamond, Plus Jakarta Sans) are bundled with the site, so nothing loads from Google.

## How bookings work without a server

The guest fills in the booking form. The last step opens **WhatsApp** or **email** with every detail
already written, and the guest presses Send. No payment is taken on the website. Set your number in
`public/js/site-config.js`:

```js
whatsappNumber: '8801XXXXXXXXX',   // digits only, with 880
reservationsEmail: 'reservations@yourdomain.com'
```

## Build

Needs Node.js 20.9 or newer.

```sh
npm install
npm run build      # writes the finished website to out/
npm run preview    # open it at http://localhost:3000 to check
npm run zip        # makes iconic-landmark-cpanel.zip from out/
```

`npm run dev` also works for editing, but in dev mode open pages without `.html`
(for example `/admin`).

## Upload to cPanel

1. Run `npm run build` (or use the ready zip).
2. cPanel → File Manager → `public_html` → upload **everything inside `out/`**
   (or upload the zip and choose Extract). Turn on "Show Hidden Files" so `.htaccess` is included.
3. Turn on SSL: cPanel → SSL/TLS Status → Run AutoSSL.

The site must be at the root of the domain (for example `https://yourdomain.com/`), not in a sub-folder.

### Automatic upload from GitHub

`.github/workflows/deploy-cpanel.yml` builds the site and uploads `out/` to cPanel over FTP
every time `main` changes. Set it up once in the GitHub repo → **Settings → Secrets and variables
→ Actions → New repository secret**:

| Secret | Example |
| --- | --- |
| `FTP_SERVER` | `ftp.yourdomain.com` |
| `FTP_USERNAME` | `deploy@yourdomain.com` (cPanel → FTP Accounts) |
| `FTP_PASSWORD` | that FTP account's password |
| `FTP_SERVER_DIR` (optional) | `public_html/` (default). Use `./` if the FTP account opens inside `public_html` |
| `FTP_PROTOCOL` (optional) | `ftps` (default) or `ftp` if your host has no FTPS |

Until `FTP_SERVER` is set, the workflow only builds the site. Run it by hand from the **Actions** tab.

## Admin login

`/admin` has a simple lock that stores only SHA-256 fingerprints of `username:password`.
To change a password, open the browser console on any page and run:

```js
(async (u, p) => { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(u.toLowerCase() + ':' + p)); console.log([...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('')); })('admin', 'YOUR-NEW-PASSWORD')
```

Put the printed code in `content/admin.html` (`AUTH_USERS`, field `hash`) and build again.
This is a lock for a static site, not server security: keep real guest and payment data out of it.

## Share previews

Set `url` in `site.config.ts` to your live address (for example `https://www.iconiclandmark.com`)
and build again. Then WhatsApp and Facebook show `public/images/og-image.jpg` when the site is shared.

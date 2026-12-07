# Iconic Landmark Ltd. — Static Website

The website for Iconic Landmark Ltd. as plain HTML, CSS and JavaScript files.
There is **no server code, no database and no API**. It runs on any normal web host,
including cPanel `public_html`.

## What is inside

| File | What it is |
| --- | --- |
| `index.html` | Home page, destinations, 5-step booking form, guest portal |
| `property-coxsbazar.html` | Bayview Resort, Cox's Bazar |
| `property-sylhet.html` | Grand Valley Tea Resort, Sylhet |
| `property-krishibari.html` | Krishibari Eco-Resort, Gazipur |
| `property-dhaka.html` | Royal Enclave, Dhaka |
| `admin.html` | Staff dashboard (sample data, password lock) |
| `report.html` | Portfolio and revenue report |
| `js/site-config.js` | **Your WhatsApp number and reservations email** |
| `js/lucide.min.js` | Icon library (bundled, no outside download) |
| `images/`, `favicon.ico` | Logos and icons |
| `404.html` | Friendly "page not found" page |
| `robots.txt` | Keeps search engines away from `admin.html` |
| `.htaccess` | HTTPS redirect, security headers, compression, caching, 404 page |

## How bookings work without a server

1. The guest fills in the booking form (dates, room, name, phone, email, payment choice).
2. The last step shows **Send on WhatsApp** and **Send by Email** buttons.
   They open WhatsApp or the guest's email app with every booking detail already written.
3. The guest presses Send. The request reaches your reservations team.
4. Your team confirms availability and sends payment details. **No payment is taken on the website.**

The guest portal (top menu) shows the last request sent from that same phone or computer,
and lets the guest send a bank deposit slip number the same way.

## First setup (do this once)

Open `js/site-config.js` and set:

```js
whatsappNumber: '8801XXXXXXXXX',               // digits only, with 880, no + or spaces
reservationsEmail: 'reservations@yourdomain.com'
```

If `whatsappNumber` is empty, WhatsApp opens and the guest picks the chat themselves.

## Upload to cPanel

1. cPanel → **File Manager** → open `public_html`.
2. Upload every file and folder from this repository **except** `README.md` and `.nojekyll`
   (or download the repo as a ZIP, upload it, and choose **Extract**).
3. Make sure hidden files are shown (Settings → "Show Hidden Files") so `.htaccess` is uploaded too.
4. Turn on free SSL: cPanel → **SSL/TLS Status** → Run AutoSSL. The `.htaccess` sends everyone to `https://`.

## Admin dashboard login

`admin.html` has a simple lock. The page stores only a fingerprint (SHA-256) of each
username + password, never the password itself.

Usernames: `admin`, `admin@iconiclandmark.com`, `reservations@iconiclandmark.com`,
`finance@iconiclandmark.com`, `concierge@iconiclandmark.com`.
The password is the same one used in the original project. **This repository is public, so change the password before going live.**

### Change the admin password

1. Open any page of the site in Chrome, press `F12`, click **Console**.
2. Paste this, with your username and new password, and press Enter:
   ```js
   (async (u, p) => { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(u.toLowerCase() + ':' + p)); console.log([...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('')); })('admin', 'YOUR-NEW-PASSWORD')
   ```
3. Copy the long code it prints. In `admin.html`, find that username in `AUTH_USERS` and
   replace its `hash: '...'` value with the new code. Upload `admin.html` again.

**Important:** a static site cannot have real server security. The lock hides the dashboard
from normal visitors, but the dashboard only shows sample numbers. Do not put real guest,
payment or staff data into these files.

## Things that are still sample content

- Admin dashboard numbers, bookings, KYC and leads are demo data.
- Property photos load from Unsplash (stock photos). Replace them with your own photos when ready.
- Bank account details in the guest portal (`index.html`) must be checked and set to your real account.
- Page styling loads Tailwind CSS from `cdn.tailwindcss.com`, so visitors need internet access to that site.

## Free live preview (optional)

GitHub can host this site for free:
1. In this repository, open **Settings → Pages**.
2. Under "Branch", choose `main` and `/ (root)`, then click **Save**.
3. After about a minute the site is live at
   https://masumbillahmusa.github.io/iconic-landmark-static/

# SERC Website Prototype (standalone)

Interactive prototype prepared by Sirrom Studios for SERC's 2026 website RFP.
Content marked "Demo" or "Illustrative" is placeholder content, not live SERC data.

## What's in this folder

| Path | What it is |
|---|---|
| `index.html` | The full prototype: homepage, Resource Centre, Community Workshops and Staff CMS |
| `design-system.html` | The design system board |
| `dc-runtime.js` | Small runtime that renders the prototype's components with React |
| `vendor/` | React 18 production builds (no CDN needed) |
| `img/`, `assets/` | Photography, logos and topic icons |
| `vercel.json` | Clean URLs, caching and `noindex` headers so the prototype stays out of search engines |

There is no build step. It's plain static files.

## Deploy to Vercel

**Option A: Vercel CLI (fastest)**

```bash
npm i -g vercel
cd serc-prototype
vercel          # first run: log in, accept the defaults, creates a preview URL
vercel --prod   # publishes to your production URL
```

When the CLI asks about settings, accept the defaults: no framework, no build command, output directory `.` (this folder).

**Option B: GitHub + Vercel dashboard**

1. Create a new GitHub repository and push the contents of this folder to it.
2. In Vercel, choose **Add New → Project**, import the repository.
3. Framework preset: **Other**. Leave build command and output directory empty.
4. Click **Deploy**. Every future push redeploys automatically.

**Optional: password protection.** For an RFP review link, turn on
**Settings → Deployment Protection** in the Vercel project. Password protection is available on Vercel's paid plans.

## Preview locally

```bash
cd serc-prototype
python3 -m http.server 8080   # then open http://localhost:8080
```

Opening `index.html` directly from your file system also works in most browsers.

## Notes

- Fonts load from Google Fonts (Barlow Condensed and Figtree).
- Nothing is sent or stored: the workshop request form and the Staff CMS run entirely in the browser and reset on reload.
- To update the prototype later, edit the design canvas, then rebuild this folder (ask Claude to re-export it).

# Resume & Bio-data Website — Sharanagouda Biradar

**Live site:** https://sharanagoudabiradar.github.io/

Programming Assignment 1: a multi-page website containing a resume and bio-data,
built with HTML, CSS, JavaScript and jQuery, hosted on GitHub Pages.

## Pages
| File | Content |
|------|---------|
| `index.html` | Home: hero with photo, typing effect, animated stats, about, areas of interest |
| `resume.html` | Objective, education timeline, tabbed animated skill bars, projects, experience, certifications, achievements, print/PDF button |
| `biodata.html` | Personal, family, contact, education and language tables, declaration with auto date |
| `contact.html` | Contact details with copy buttons, contact form with jQuery validation |
| `css/style.css` | All styling: dark/light theme, responsive layout, animations, print styles |
| `js/main.js` | jQuery interactions |

## HTML elements used
`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `h1`–`h4`, `p`, `ul/ol/li`,
`table/caption/thead/tbody/tr/th/td`, `img`, `a`, `form`, `input`, `select`, `textarea`, `button`, inline `svg`.

## jQuery / JavaScript features
1. Active menu link and mobile hamburger menu (`toggleClass`)
2. Dark/light theme toggle saved in `localStorage`
3. Navbar shrink on scroll and back-to-top button (`fadeIn`, `fadeOut`, `animate`)
4. Typing animation of roles on the home page
5. Scroll-reveal animations and animated number counters (`$.animate` with `step`)
6. Animated skill bars and skill category tabs (`css`, `fadeIn`)
7. "Show features" toggle on project cards (`slideToggle`)
8. Print / Save as PDF for resume and bio-data
9. Copy email/phone to clipboard with a toast message
10. Contact form validation with regular expressions, live character counter and success message (`slideDown`)

## Folder structure
```
resume-website/
├── index.html          Home page
├── resume.html         Resume page
├── biodata.html        Bio-data page
├── contact.html        Contact page
├── css/
│   └── style.css       All styles
├── js/
│   └── main.js         jQuery interactions
├── images/
│   └── profile.jpg     Profile photo
├── .vscode/
│   └── extensions.json Recommends the Live Server extension
└── README.md
```

This is a static website: there is no backend, no build step, no `npm install`, and no
environment variables (so there is no `.env` file). jQuery 3.7.1 and the Google Fonts are
loaded from the internet, so keep your laptop online while viewing the site.

## Run locally in VS Code
1. Extract the ZIP file (right-click → **Extract All…**).
2. Open VS Code → **File → Open Folder…** → select the extracted `resume-website` folder.
3. VS Code will suggest installing the recommended extension **Live Server** (by Ritwick Dey).
   Click **Install**. Or open the Extensions panel (`Ctrl+Shift+X`), search "Live Server" and install it.
4. In the Explorer, right-click `index.html` → **Open with Live Server**
   (or click **Go Live** in the bottom-right status bar).
5. The site opens at `http://127.0.0.1:5500/index.html`. Edits you save reload the page automatically.

No VS Code? Just double-click `index.html` to open it in Chrome or Edge.

## Host on GitHub Pages
1. Sign in at https://github.com and click **New repository**. Name it `resume` (or `<your-username>.github.io` for a root URL). Keep it **Public**.
2. On the new repo page click **uploading an existing file**, drag in *everything inside this folder* (`index.html`, `resume.html`, `biodata.html`, `contact.html`, `css`, `js`, `images`, `README.md`) and click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. Wait 1–2 minutes and refresh. The live link appears at the top: `https://<your-username>.github.io/resume/`.

Using Git instead of the upload page:
```
git init
git add .
git commit -m "Resume and bio-data website"
git branch -M main
git remote add origin https://github.com/<your-username>/resume.git
git push -u origin main
```

## Still to fill in
- GitHub and LinkedIn links: replace `href="#"` on the `todo-link` icons in `index.html` and `contact.html`
- Bio-data: date of birth, age, blood group, parents' names (`biodata.html`, look for "To be updated")

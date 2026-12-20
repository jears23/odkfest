# ODK-FEST website

Website of ODK-FEST ("Overdreven Kitsch"), a two-day kitsch theme festival in Maasmechelen (Meeswijk), Belgium.
Live at **https://www.odkfest.be**. All visitor-facing text is in **Dutch** (Flemish): enthusiastic, short, no hashtags or emoji spam.
This repo is **public**: never commit contracts, fees, sponsor amounts or dossiers, volunteer data, private phone numbers, passwords or tokens.
Git keeps everything, so a removed file is still public.

## How the site works

A static site with plain HTML, CSS and vanilla JS. There is no build step, framework or package manager (node and python are not installed on this PC).

| File | Role |
|---|---|
| `content.js` | **All content** in one global `SITE` object: dates, theme, artists, news, previous editions, atmosphere photos, location, partners, FAQ, house rules. The comments in it document every field. Most changes only touch this file. |
| `app.js` | Renders each page from `SITE` according to `<body data-page="...">`, and fills the shared header and footer. Rarely needs changes. |
| `style.css` | All styling. Fonts: Shrikhand (headings) and Outfit. Colours: pink `#ff0080` (dark mode `#c8006a`), gold `#ffd600`, deep `#3a0a20`. Uses `light-dark()`. |
| `index.html` | Home page. Hero (the tagline is hard-coded here), latest news, about text, atmosphere grid, previous editions. |
| `artiesten.html`, `locatie.html`, `partners.html`, `faq.html` | Other pages. Each is mostly an empty shell filled by `app.js`. |
| `img/` | `logo-*.png` (yellow monogram from the social media profile picture; there is no vector original), `artiest-*.jpg` (720×720), `sfeer-1..8.jpg` (atmosphere photos, 1600px wide), icons. |
| `CNAME` | `www.odkfest.be`, the custom domain for GitHub Pages. Do not remove it. |

How the content fits together:
- **Home news** merges three sources: artists grouped by their `aangekondigd` date, partners with `aangekondigd`, and `nieuws` items. They are sorted newest first, and the top 4 are shown (one row on a laptop).
- **`thema`** is the 2027 theme name, "The final chapter". It is a theme, **not** a farewell or last edition, so never word it as one. If it is empty, the label is hidden.
- **`sfeer`** is the order of the atmosphere grid on the home page:
  - Item 1 is shown large and item 8 is wide.
  - On mobile, only the first 5 are shown.
  - The user prefers crowd and atmosphere shots over posed small groups.
  - Photos come from the newest edition's Facebook albums.
- **`edities`** lists previous editions, newest first, with links to the aftermovie and Facebook albums.
- **The location** is not announced yet (`locatie.bekend: false`).
- **Tickets:** `ticketUrl` is empty until tickets go on sale.
- **Sponsor dossier:** do not put one online (`sponsordossierUrl` stays empty). The partners page asks for one by email instead.

## Hosting and deploy

- **Repo:** GitHub `jears23/odkfest`, served by GitHub Pages (legacy build from `main` /). Pushing to `main` deploys the site in about 1 minute. HTTPS is enforced.
- **Domain:** `odkfest.be` is registered at easyhost, which also runs the DNS. It renews automatically every November.
  - The root domain has A records to the 4 GitHub Pages IPs (185.199.108–111.153).
  - `www` is a CNAME to `jears23.github.io`.
  - The root domain and the old github.io URL both redirect to `https://www.odkfest.be`.
- **Email runs on Google Workspace.** In DNS, **never touch the MX records, the `google-site-verification` TXT record, or the mailprotect/ftp records**. Only change web records, and record the current values before you change anything.
- **The old Google Site is unpublished.** The easyhost webhosting package is being terminated and is not used.
- **Commits:**
  - The git identity is set per repo (jears23 with a GitHub noreply address). Never use the user's personal email.
  - Write the commit message to a file without a BOM and use `git commit -F`.
  - End the message with the Co-Authored-By line.
- **`gh` CLI:** `"C:\Program Files\GitHub CLI\gh.exe"`, already logged in.
- **Jekyll** doesn't serve dot-folders, so `.claude/` is not public on the site. It is still visible in the public repo, though.

## Checking changes

Render locally with headless Chrome. It renders in dark mode.

```powershell
$s = "<scratchpad>"
Start-Process -Wait "C:\Program Files\Google\Chrome\Application\chrome.exe" -ArgumentList "--headless=new","--disable-gpu","--no-first-run","--hide-scrollbars","--user-data-dir=$s\chrome","--window-size=1280,3200","--virtual-time-budget=8000","--screenshot=$s\home.png","file:///<repo>/index.html"
```

- For mobile, use width 520.
- After pushing, wait about 60 seconds, then check the live site with `curl.exe` and a cache-busting `?x=random` query.
- PowerShell's `Invoke-WebRequest` sometimes drops HTTPS connections to GitHub Pages. Use `curl.exe` instead.

## Images

- There is no node or python, so use PowerShell System.Drawing:
  - `.claude/skills/social-sync/resize.ps1 -src <file> -out img/<name>.jpg` resizes to at most 1600px, JPEG quality 78.
  - `.claude/skills/social-sync/crop.ps1 -src -out -x -y -w -h`. For a 1080×1440 Instagram line-up poster, the artist photo crop is `-x 180 -y 270 -w 720 -h 720`.
- Getting photos from Facebook or Instagram goes through **Claude in Chrome**, in the user's own logged-in Chrome:
  - Open the photo page, take the largest `document.images` entry (Facebook originals are 2048px), then fetch it into a blob and click an `<a download>`. Files land in `%USERPROFILE%\Downloads`.
  - Automatic downloads are allowed for instagram.com, cdninstagram.com and facebook.com. If only the first of several downloads arrives, that Chrome setting is the cause.
  - On a Facebook album grid, number the thumbnails, or build a contact sheet overlay in the page, then screenshot to choose photos.
  - The javascript_tool refuses output containing URLs with query strings. Keep URLs in page variables, or output only IDs such as `fbid`.
- **Do not** use scrapers, unofficial APIs or third-party mirrors. Auto mode blocks them, and they must not be worked around. If Chrome isn't available, ask the user to paste the text or images.

## Updating from social media

Most festival news is posted first on Instagram (`@odk_fest`) and on Facebook (page `profile.php?id=100090534021722`). The **`/social-sync` skill** (`.claude/skills/social-sync/`) handles this:
1. Read new posts via Chrome.
2. Merge posts that appear on both platforms.
3. Map them to `content.js` fields.
4. **Show a proposal and wait for approval.**
5. Apply, check, commit, push and verify.

`state.json` tracks which posts are done. Artist intros are written from the artist's own Instagram, Facebook or website, never copied booking emails. Photos are always downloaded for the site.

## Working with this user

- They do all logins themselves (easyhost, Facebook, Instagram, GitHub). Never ask for or handle passwords.
- Ask before creating external accounts or resources.
- They give short feedback in English. The site content stays Dutch.
- Old Drive material (2026 FAQ, house rules, old photos, sponsor dossiers) is in `%USERPROFILE%\Downloads\odk-drive`. It is kept **outside** the repo on purpose.

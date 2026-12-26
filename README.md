# 0xDEAD: Код смерті — Promo Site

Static promo website for the book *0xDEAD: Код смерті*. Plain HTML/CSS/JS,
no build step, no backend, no server-side state — every interactive piece
(terminal, map, dossier, archive) renders straight from the data files in
`assets/js/`.

## Running locally

No build step is required. Either:

- Open `index.html` directly in a browser, **or**
- Serve the folder with any static server for a nicer dev loop, e.g.:
  ```bash
  python3 -m http.server 8000
  # then visit http://localhost:8000
  ```

## Deploying

This is a static site — deploy by uploading the repo contents as-is to any
static host:

- **GitHub Pages**: already enabled on this repo, auto-deploying on every
  push — live at https://adrianasozanska.github.io/0XDEAD/
- **Netlify / Vercel**: point a new static site at this repo, no build
  command needed, publish directory = repo root
- Any other static host / CDN / plain web server

### SEO

`index.html` (the `canonical`/`og:*`/`twitter:*` tags), `robots.txt`, and
`sitemap.xml` all point at the live GitHub Pages URL above. If the site
ever moves to a different URL (its own domain, a different host), update
all three to match.

## Project structure

```
index.html                   Single-page site (sections linked by anchor)
assets/css/style.css          All styling (cyberpunk theme, CSS variables)
assets/js/main.js             Nav, hero rain effect, terminal, archive
                               evidence viewer
assets/js/archive-data.js     Evidence entries for the "Класифікований архів"
                               cold-storage section
assets/js/dossier-data.js     Police dossier entries on the syndicate cell
assets/js/map-data.js         Cities + street pins for the terminal "map" command
assets/js/game-data.js        Files/hints/endings for the terminal "game" mini-game
assets/img/                   Placeholder cover art + favicon (SVG)
```

## Editing content

- **Author bio / hero tagline / terminal section lede**: edit the text
  directly in `index.html` — all current copy is lorem ipsum placeholder.
  The "Термінал" section is the site's flagship — it's meant to sell the
  book's vibe through the interactive terminal, so give its lede real
  personality when the time comes rather than treating it as filler.
- **Classified Archive** (`// 03 — archive/`): a police evidence cold
  storage, not a puzzle — every file is viewable immediately, in any
  order, with no unlock code or progress tracking. Edit the
  `ARCHIVE_FILES` array in `assets/js/archive-data.js`: each entry has a
  `tag` (e.g. "ДОК. №003"), `label`, `icon` (emoji shown on its grid
  tile), and a `type` that picks which bespoke document template
  `renderArchiveDoc()` in `assets/js/main.js` builds for it —
  `"notice"` (Interpol-style RED NOTICE), `"mugshot"` (booking
  protocol), `"chat"` (Telegram-like log), `"news"` (a news-site
  clipping, styled with a light "paper" background instead of the dark
  theme, to read like a captured screenshot), `"firewall"` (a FortiGate
  traffic log — scrolls horizontally on its own, see `.firewall__log`)
  and `"redacted"` (reuses the dossier's black-bar `.redaction` treatment
  for a file with nothing recoverable on it). Each type's actual content
  lives in a same-named field on the entry (`notice`, `mugshot`, `chat`,
  `news`, `firewall`) — see the shape of the existing entries for each
  field's exact keys. The modal itself (open/close/prev-next/FLIP
  animation) is a straight duplicate of the dossier modal's, under
  `archive-modal__*` / `openArchive()` etc.
- **Syndicate dossier entries**: edit the `DOSSIER_FILES` array in
  `assets/js/dossier-data.js`. Each entry has a `statusClass` of `active`,
  `deceased`, or `redacted` (redacted entries render as a blacked-out file
  with no `notes` shown, for characters the police know exist but have no
  data on) — the card's status badge and stamp follow this automatically.
  A `deceased` entry's photo also gets a stamp overlay (currently reads
  "ПОМЕР" — see `.dossier-modal__photo--deceased::after` in style.css).
  An entry with `photo` (currently vadym, anton, mark) shows that image in
  the modal's photo slot instead of the plain gradient placeholder.
- **Dossier network diagram**: the section renders as a node/connection-
  line diagram (a police investigation board, not a plain grid) driven by
  `DOSSIER_NETWORK` in the same file — `nodes` gives each `DOSSIER_FILES`
  entry (matched by `id`) a percent `x`/`y` position, `edges` draws a line
  between two node ids (`confirmed: false` renders it dashed/dimmer —
  currently used for every line touching Аліса, since her link to the
  group isn't confirmed by police), and
  `ghosts` draws small non-interactive "інша група" stub nodes — each has
  a `from` (a real node id) it's dashed-linked to, representing another
  group that person also has a hand in (currently two off Куратор, one off
  Марк). This reuses the same fixed-100×100-viewBox + percent-positioned-
  HTML pattern as the terminal map (see `fitMapView()` in `assets/js/main.js`) — the SVG lines
  and the folder cards scale together regardless of the stage's pixel
  size. On narrow viewports the diagram scrolls horizontally instead of
  crushing the layout (`.dossier-net` in `assets/css/style.css`).
- **Book cover**: the hero shows the real cover art
  (`assets/img/cover_final.jpeg`). To swap it for a newer revision,
  replace the file and update the `<img>`'s `width`/`height`
  attributes in the hero section of `index.html` to match its real pixel
  dimensions (avoids layout shift).
- **Marketplace links** (`// 05 — access_request.sh` / "Де купити"): five
  live retailers — Ranok (`#buyRanokLink`), Yakaboo (`#buyYakabooLink`),
  BookChef (`#buyBookchefLink`), Книгарня Є (`#buyBookyeLink`), and Megogo
  Books (`#buyMbooksLink`) — each pointing straight at the book's own
  product page on that store, not a general author/search page. Each
  icon is that retailer's real favicon where it could be fetched
  (`assets/img/retailer-*.png`, 20×20); Yakaboo and Megogo Books block
  automated requests (Cloudflare), so those two get a generated green
  letter-badge instead. Each link's click is tracked separately
  (`trackEvent("buy_link_click", { retailer })` in `main.js`, keyed off
  the same ids) so you can tell which retailer visitors actually use.
  When a new marketplace goes live, add a plain
  `<a class="btn btn--ghost" href="...">` with its own id next to the
  others in `index.html` (`.buy-links` centers however many are there),
  then add that `[id, retailer]` pair to the array in `main.js` so its
  clicks get tracked the same way. The publisher (READBERRY) is credited
  just below the buttons, linking to its
  Instagram, and a Goodreads link (`#goodreadsLink`) sits right below
  that — reviews/shelf, not a retailer, so it's kept out of `.buy-links`
  and tracked under its own `goodreads_click` event instead of
  `buy_link_click`.
- **Real author photo**: currently `assets/img/Автор_new.webp`, layered by
  `.author__portrait-frame`'s `background` (`center top / cover`, cropped
  to the 3:4 frame) — drop in a new file and update that `url()` to swap
  it. Until the referenced file exists the browser just skips that layer
  and the gradient shows through instead of a broken-image icon.
- **Terminal commands**: edit `TERMINAL_COMMANDS` in `assets/js/main.js`.
  Listed in `help`: `game`, `map`. `sudo`, `ls -a`, `cat <file>`,
  `matrix`, and `case` are undocumented easter eggs (not listed in
  `help`, on purpose — part of the fun is finding them).
- **`sudo` easter egg**: typing `sudo` switches the input to a masked
  password prompt (`terminalInput.type = "password"`, prompt text changes
  to "Password:"). The password lives in `SUDO_PASSWORD` in `main.js`
  (not spelled out here on purpose — it's meant to be discovered, and
  this README is public). Three wrong attempts locks it out with a joke refusal
  ("Permission denied. Nice try."); the right one sets `sudoAuthenticated`,
  switches the live prompt to `root@0xdead:~#` for the rest of the visit,
  and suggests `ls -a`. Once authenticated, `ls -a` also lists two oddly
  named files, and `cat <filename>` prints their contents — both the
  filenames and the file contents (in Ukrainian, framed as found notes)
  are set in `SUDO_FILES` in `main.js`.
- **`matrix` easter egg**: overlays a falling-code animation on top of the
  terminal's existing scrollback for a few seconds (via `runMatrixEffect()`)
  without touching it, then removes itself.
- **`case` easter egg ("Нічний виклик")**: opens a standalone, click-only
  cold-case mini-mystery in its own modal (`#nightcallModal`) — no
  connection to the dossier/AZ-5 story, so it's safe for someone who
  hasn't read the book. Click two evidence tiles to try linking them;
  `CASE_FILE.connections` in `assets/js/case-data.js` lists the required
  pairs (order doesn't matter) and the SVG line only gets drawn between
  tiles that form one of those pairs. Once every pair is found, the
  three `CASE_FILE.suspects` appear; picking the one with `correct: true`
  closes the case, picking a wrong one just shows that suspect's
  `verdict` and lets the visitor try again — no lockout, no hints
  system, deliberately simpler than the `game` command. State
  (`nightcallState`) isn't reset between opens, same as `game`. A second,
  book-gated mystery (unlocked by a word from a specific page, extending
  a scene already in the book) is planned but not built yet.
- **`game` mini-game ("investigate")**: a documented command (listed in
  `help`), unlike the easter eggs above. Typing `game` starts a three-stage
  investigation with its own sub-commands (`evidence`, `open <file>`,
  `connect <code1> <code2>`, `decrypt <file> <code>`, `hint`, `game-help`)
  — these take priority over the normal terminal commands only while
  `gameState.active` is true, and everything else (help, clear, sudo, ...)
  still falls through normally, so the game never traps a visitor. All
  content — file text, the two solution commands, per-stage hints
  (unlimited uses; `gameState.hintsUsed` just tracks a running total shown
  in the ending stats), and the ending message —
  lives in `assets/js/game-data.js`; the engine (`main.js`) only holds the
  state machine and dispatch. A file only appears in `evidence`/`open`
  once its id is added to `gameState.unlockedFiles`; nothing about locked
  files is shown ahead of time.
- **Terminal `map` command**: typing `map` in the terminal opens a
  fullscreen map modal with an outline of Ukraine (traced from real
  boundary data, simplified for a clean vector look — see
  `UKRAINE_OUTLINE` and `COUNTRY_ASPECT` in `assets/js/main.js`) with pins
  for Тернопіль, Вінниця, Київ, and Харків, positioned from real
  coordinates. The `fitMapView()` helper keeps the shape and its pins from
  being stretched: it sizes `.map-view` to the outline's real aspect ratio
  before laying out anything inside it, so the outline and the percentage-
  positioned pins always agree regardless of the modal's actual pixel
  dimensions — reuse this pattern for any future real-geography shape.

  Clicking a city pin zooms in. Київ drills into its **real administrative
  districts** (райони) — see `KYIV_DISTRICTS` in `assets/js/map-data.js`,
  also traced from real boundary data. Вінниця and Тернопіль drill into
  their **real municipal boundary** with the placeholder sector grid
  clipped to that real shape — neither city has real internal
  administrative districts to trace (Вінниця abolished its three raions in
  2016, Тернопіль never had any), so unlike Kyiv this is a real outline
  with a generic interior, not real interior boundaries. Both outlines were
  traced directly from reference contour images: `assets/img/Тернопіль.jpeg`
  (a filled shape on a checkerboard/white background — thresholded,
  boundary-traced, simplified) and `assets/img/Вінниця.jpeg` (a real map
  screenshot with a red boundary line on a transparent-flattened-to-
  checkerboard background — the checkerboard was detected and flood-filled
  from the image edges to isolate the interior, then boundary-traced and
  simplified the same way; those two source images aren't kept in the
  repo, only the already-traced outline/pin data). Вінниця's pin (вулиця
  Монастирська, 41) sits at the exact black dot marker from that same
  reference image. Харків still
  shows the plain placeholder sector grid (`unavailable`, see below) until
  it gets the same real-outline treatment. Clicking a location pin opens a
  small popup anchored above the pin with an image ("Фото буде додано"
  placeholder until a `photo` path is set on that street entry in
  map-data.js — currently vinnytsia-1, ternopil-1, and ternopil-2 have
  one), the street name, and
  an address line — for all eleven current pins (Київ's eight, Вінниця's
  one, Тернопіль's two) that line is repurposed as an in-story label (e.g.
  "Житло Аліси", "Відділок поліції", "Розділ 0x32") rather than a literal
  postal address.

  Edit `assets/js/map-data.js` to change cities or locations:
  - Each city has `x`/`y` — percentage position (0-100) on the country map.
  - A city with `unavailable: true` shows `errorMessage` instead of
    drilling in (currently used for Харків, standing in for data still
    being prepared) — set it back to normal by removing `unavailable`/
    `errorMessage` and filling in its `streets` array once ready.
  - A city with `realDistricts: true` (currently only Київ) uses
    `KYIV_DISTRICTS` for its backdrop instead of the placeholder grid.
  - A city with `outline` (an SVG path string) + `outlineAspect` (currently
    Вінниця and Тернопіль) draws that real boundary and clips the
    placeholder sector grid to it — see `pathToClipPolygon()` in
    `assets/js/main.js`, which turns the same polyline points used for the
    SVG path into a CSS `clip-path: polygon(...)`.
  - Each city's `streets` array has its own `x`/`y` — percentage position
    (0-100) within that city's zoomed view — plus `name` and `address`
    shown in the popup. All pins across all four cities are now real
    addresses positioned as accurately as each city's own view allows.
    Precise in-district placement (and the real photos for the popups) can
    be refined further once provided.

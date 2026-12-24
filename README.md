# Priyanka Sonawane — Portfolio (Phase 1)

A self-contained redesign built with **only the existing content and links** from `priyankasonawane.framer.website`, restructured for clarity, working links, and accessible semantics. Phase 2 will enrich and rewrite the content.

## Files
- `index.html` — all sections, copy, and links
- `styles.css` — warm editorial design system, responsive + reduced-motion support
- `script.js` — scroll progress, gentle reveals, project filters
- `fonts.css` + `fonts/` — self-hosted Fraunces, DM Sans, Caveat (no external font requests)
- `assets/` — your 10 images copied from the live Framer site

## Preview locally
Open `index.html` in any browser, or run `python -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Publish free on GitHub Pages (easiest, no CLI)
1. Create a new **public** repository on GitHub named `priyankasonawane.github.io` (or any name).
2. Click **Add file → Upload files** and upload `index.html`, `styles.css`, `script.js`, `fonts.css`, plus the `assets` and `fonts` folders (drag the folders in).
3. **Commit changes**.
4. Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch → main / (root) → Save**.
5. Your site goes live at `https://priyankasonawane.github.io/` in ~1 minute. You can later point your own domain there.

To edit copy later, click any file on GitHub → pencil icon → edit → commit. No build step, no dependencies.

## Framer option
If you prefer editing visually in Framer, this design can be rebuilt there section by section using the same tokens:
- Canvas `#F7F3EC`, ink `#1C1B19`, accent `#A8462F`, line `#D9D2C6`, dark band `#1C1B19`
- Display: Fraunces (500, italic accent), Body: DM Sans (17px / 1.65), handwritten note: Caveat
- Max content width 1180px, 3-column work grid (2 at ≤1000px, 1 at ≤760px)
- Sections: Hero → At a glance → Why work with me → Work (9 cards + filters) → About → When I'm not designing → Experience → Get in touch → Footer

You can also embed this static site inside a Framer page via an embed/code component, but publishing the folder directly on GitHub Pages is simpler and faster.

## What was fixed vs. the live Framer site
- All 9 homepage project cards now point to their **correct individual Behance projects** (previously all pointed to NutriVision AI)
- `mailto:sonawane,priya2003@gmail.com` → `mailto:sonawane.priya2003@gmail.com`
- "Start a project" now scrolls to the working contact section
- Removed the template leftover hero line about "strategic brand identities"
- Fixed filter typos (`lllustration`, `visual deisgn`)
- Removed forced lowercase text; proper heading hierarchy (1 H1, 6 H2), alt text on all images, visible focus states, reduced-motion support
- All 9 Framer project pages linked alongside the Behance links; all 9 projects visible without "Load More"

## Instagram illustration gallery (shown in the Illustration filter)
- Added 12 artworks from [@shuhaxrt](https://www.instagram.com/shuhaxrt) (`assets/illustrations/ig-01.jpg` … `ig-12.jpg`, 640×640, 26–77 KB each, original files)
- Selecting the **Illustration** filter shows the Illustrations project card plus a 4-column (3-column tablet, 2-column mobile) square gallery
- Clicking any artwork opens a built-in **full-screen lightbox** (no redirect to Instagram): dark overlay with the artwork, caption, `01 / 12` counter, previous/next arrows, close button, keyboard support (← → Esc Tab), touch swipe, and scroll lock
- The lightbox includes an optional "View on Instagram ↗" link for the original post
- Images have descriptive alt text; gallery is hidden under All / UI UX / Visual / Graphic filters to keep Selected Projects tidy
- Verified at 320 / 390 / 768 / 1024 / 1440px: no horizontal overflow, 0 broken images, 0 console errors

## Image framing & responsive pass (audited at 320 / 390 / 768 / 1024 / 1440px)
- All project mockups now sit in a uniform **3:2** frame with centered cropping (no more cut-off edges on the 16:9 and 3:2 artwork)
- Square Procreate illustration (`illustration.png`) is shown **whole** with `object-fit: contain` / white card background in Work, and `mix-blend-mode: multiply` in "When I'm not designing" so its white background melts into the cream paper
- About section no longer forces the wide NutriVision mockup into a tall portrait crop; it uses a natural 3:2 frame
- Hero portrait now uses its natural 747:724 ratio (no cropping), with corrected alt text describing the actual photo
- Mobile header compacted from 151px to 100px: wordmark + compact "Resume ↗" pill on one row, nav links on the next; full "Download resume" label returns on desktop
- Contact email button wraps safely on narrow screens; filter chips wrap into rows; no horizontal overflow at any width from 320px to 1440px
- Verified: 0 broken images, 0 elements outside the viewport, no horizontal scroll, 1 / 2 / 3-column work grid at mobile / tablet / desktop

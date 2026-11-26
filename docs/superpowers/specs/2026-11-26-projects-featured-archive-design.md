# Projects section: featured + archive

Date: 2026-11-26 · Status: approved (option A from the mockups, bitmap effect off)

## Why
The Projects section was one numbered accordion of 16 rows of equal weight. Flagship work
(VolleySkills, VC Belair) looked the same as small experiments, the 01–16 numbers implied an
order that didn't exist, screenshots were hidden until hover or click, and every new project made
the list longer.

## Goals
- The most important work leads with large screenshots.
- Adding a project costs one compact row.
- Visitors can narrow the list by kind of project.
- Keep the site's look: dark bitmap theme, Archivo + Doto, accent `#ff5c33`, the accordion rows
  and the cursor-following preview.

## Non-goals
- No dithered or bitmap treatment on screenshots (tried in the mockup; full colour reads better).
- No case-study pages or new routes.
- No build step or framework. The site stays static HTML, CSS and vanilla JS.

## Approaches considered
- **A. Featured + archive (chosen).** Four large tiles, then a compact filterable archive.
- B. Split index: a list grouped by year with a sticky preview pane. Smallest change, but it is
  still one long list and nothing is featured.
- C. Contact sheet: a grid of dithered prints. Most distinctive, but names get small, every
  project weighs the same, and each screenshot has to survive dithering.

## Design
- **Featured:** VolleySkills, VC Belair, Soak and Radar Politico, in a 12-column grid with spans
  of 7/5 then 5/7. Each tile is one link to the live project: the screenshot (all the same height
  per row), the name in Doto, the year, the category, and one sentence.
- **Archive:** the existing `.pi` accordion rows, kept as they are, with these changes:
  - The year replaces the 01–16 number, in a column after the stack.
  - Names step down from `--fs-d4` to `--fs-title`, so the archive is denser than the tiles.
  - All 16 projects are in the list. The four featured rows are hidden while "All" is selected.
- **Filters:** All, Products, Simulations & art, Experiments, Data, Volleyball. Each row's
  groups are in `data-groups`, and a project can belong to more than one group. A filter searches
  all 16 projects, so featured ones also show as rows. Featured tiles that don't match fade back.
  The archive heading takes the filter's name and shows a match count. The filter buttons are
  revealed by JS, so without JS the page shows the tiles and the 12 archive rows.
- **Order:** newest first, by year (read from each repo's commit dates).
- **Phones:** tiles stack full width at 16:10. Archive rows show name, category, year and a
  thumbnail, as today.

## Left to the builder
Exact spacing tokens, filter button styling within the site's existing tokens, and the reveal
stagger for the tiles.

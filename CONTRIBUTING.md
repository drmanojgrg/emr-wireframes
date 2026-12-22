# Adding a workflow

1. Make a folder: `wireframes/<workflow-name>/` (lowercase, hyphens).
2. Copy `templates/blank.html` into it once per screen. Name the files in order: `00-process-map.html`, `01-...html`, `02-...html`.
3. Start with a process map: every step, its owner, its target time.
4. Fill each screen with the kit's pieces (`panel`, `grid`, `btn`, `check`, `steps`, `phone`). Keep the top bar's back and next links working.
5. Add the workflow to `catalog.js` so it shows on the home page.
6. Open `index.html` and click through every screen before you commit.

## Before you commit

- [ ] No real patient names, dates of birth, record numbers or photos
- [ ] Sample data is labeled "Sample"
- [ ] No vendor screenshots, logos or copied screen layouts
- [ ] Each screen names its owner, target time and measure
- [ ] Screens work at phone width (narrow the browser window to check)

## Style

- Plain words a busy clinician reads in a glance.
- One main action per screen, in red.
- Nothing hidden behind hover. Buttons at least 44 px tall.

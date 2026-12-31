<p align="center">
  <img src="screenshots/hero-banner.svg" alt="R Exercises Field Guide" width="100%" />
</p>

# R Exercises Field Guide (`Dummy.R_Programming`)

Eighteen standalone R coursework scripts with bug fixes, plain-English explanations, SVG chart previews, and a zero-dependency interactive browser guide.

**Type:** Mini project (R coursework + static HTML/CSS/JS guide)

![R Exercises Field Guide desktop view with salesdata.r SVG bar chart](screenshots/after-salesdata-1440.png)

<details>
<summary>More screenshots (dark mode and mobile)</summary>

| Dark mode (1440px) | Mobile (375px) |
| --- | --- |
| ![Dark mode](screenshots/after-dark-1440.png) | ![Mobile](screenshots/after-mobile-375.png) |

</details>

## What it does

Turns a flat folder of 18 loose college R scripts (several with runtime bugs and inconsistent filenames) into a browsable, searchable learning guide while keeping every original `.r` file intact under its original filename.

## Features

- **Bug fixes in 4 scripts + non-interactive improvement in 1**:
  - `ls.str.r`: fixed case-sensitivity error (`Class()` → `class()`) and added sample workspace objects.
  - `salesdata.r`: transposed matrix (`t(sales_data)`) so `names.arg = products` (length 3) and `legend = seasons` (length 6) align cleanly in `barplot()`.
  - `weight loss.r`: defined labeled sample baseline weights `before`, added a length check, and collapsed output formatting.
  - `divby 5 and 2.r`: replaced vectorized `&` with scalar `&&` and included each number `n` in the printed line.
  - `readline.r`: added fallback demo values when `readline()` returns empty strings in non-interactive `Rscript` mode.
- **Interactive R Field Guide (`index.html`)**: Search (`/`) and filter by category or `Bug Fixed`, copy R code with one click, navigate with `←` / `→` keys, toggle light/dark mode, and track reviewed exercises (`localStorage`).
- **Inline SVG bar-chart previews**: Renders accurate previews for `new project.r`, `forrest.r`, and `salesdata.r` directly from their R vectors/matrices.

## Tech used

- R (base graphics and core language; no external R packages required)
- Plain HTML5, CSS3, and vanilla JavaScript (zero build step, zero runtime dependencies)

## Project structure

```text
index.html        Interactive R Exercises Field Guide shell and metadata
styles.css        Responsive light/dark academic notebook styles (375px–1440px)
app.js            Search, category filters, SVG chart renderer, copy button, localStorage progress
exercises.js      Exercise metadata and verbatim source text loaded from the 18 .r files
favicon.svg       Custom SVG bar-chart favicon
*.r               18 standalone R scripts (original filenames preserved)
screenshots/      Verified screenshots at 1440px (light/dark) and 375px
```

## How to run it

### Option 1 — Browse the Field Guide in your browser

```bash
git clone https://github.com/SnvvSuchandraEtti/Dummy.R_Programming.git
cd Dummy.R_Programming
```

Open `index.html` directly in any modern browser, or serve it locally:

```bash
npx --yes serve .
```

### Option 2 — Execute individual R scripts

With R installed locally:

```bash
Rscript "salesdata.r"
Rscript "weight loss.r"
```

## What was improved

| Area | Original (`original-before-upgrade`) | Upgraded |
| --- | --- | --- |
| Code correctness | `ls.str.r`, `salesdata.r`, and `weight loss.r` failed on execution; `divby 5 and 2.r` used `&` without showing `n` | Fixed bugs with clear header comments explaining each change |
| Usability | 18 unindexed `.r` files with no guide or comments | Searchable HTML/JS Field Guide with SVG chart previews, copy buttons, keyboard nav, and review checklist |
| Documentation | Short README with encoding artifacts (`Â·`) | Full README, custom favicon, screenshots, and honest verification notes |

The original unmodified files remain recoverable via Git tag `original-before-upgrade`.

## Known limitations

- `Rscript` was not installed on the verification machine used for this upgrade, so non-plot console outputs shown in the guide are labeled as analytical traces derived from the code rather than captured R output. Please run `Rscript` locally to confirm execution.
- Original filenames with spaces/typos (`Cummilative sum.r`, `forrest.r`, `hello bro.r`) were intentionally kept intact so history and links are not broken.

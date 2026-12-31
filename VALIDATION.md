# Validation report

Built and checked on December 30, 2026 using Ruby 3.3.5, Bundler 4.0.6,
the upstream al-folio v1 dependency pins, ImageMagick, Jekyll, and Chromium.

| Check                                              | Result                                                                                            |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `bundle install`                                   | Passed                                                                                            |
| `JEKYLL_ENV=production bundle exec jekyll build`   | Passed; 54 responsive images generated                                                            |
| `npm ci` and `npm run lint:prettier`               | Passed                                                                                            |
| `bundle exec al-folio upgrade audit --no-fail`     | Passed, zero blocking findings                                                                    |
| `bundle exec al-folio upgrade overrides audit`     | One acknowledged local stylesheet entry point override                                            |
| All eight primary routes                           | Rendered successfully                                                                             |
| Internal page, stylesheet, script, and image links | No missing local files in primary routes                                                          |
| Bibliography                                       | 15 records; filter "SAINT-ACC" narrows 15 records to 1 and resets to 15                           |
| Display widths                                     | Desktop 1440 px, mobile 390 px, tablet 650 px; no horizontal document overflow on checked layouts |
| Navigation                                         | Mobile and tablet hamburger menu opens and navigates to Research                                  |
| Dark mode                                          | Switches and persists after reload                                                                |
| Rendered images                                    | No broken visible local images in checked pages                                                   |

Preview screenshots of the rendered site are available in `docs/site-preview/`.
Browser checks used a local HTTP server with off-site network requests blocked;
external font files, private services and every external publication/social link
were not independently validated. The notebook-rendering plugin emitted an
optional-dependency warning because Jupyter was not installed in the test
environment (this site does not use notebook posts). The GitHub Actions
deployment workflow is provided but has not been run in your GitHub repository.

## Publication abstract disclosure update

- Rebuilt the site in production mode and confirmed the local bibliography layout and stylesheet overrides are acknowledged; no blocking upgrade audit findings.
- Verified all 15 publication controls open and close their own panels, update the More/Less labels and `aria-expanded`, and allow independent expanded panels.
- Verified keyboard activation (Enter and Space), all three selected-paper controls on the home page, dark mode persistence, and mobile layout without horizontal overflow.
- Confirmed the existing BibTeX disclosure and publication search still work (15 records → 1 → 15).
- Verified formatting with `npm run lint:prettier`. Updated screenshots in `docs/site-preview/` include open desktop and mobile abstract panels.
- Eight records contain PDF-derived original abstracts, three have clearly labeled source-linked summaries, and four have clearly labeled overviews in place of unavailable original abstracts.

## Newest/Oldest sort and link-color update

- Confirmed all five year groups (2027, 2026, 2025, 2023, 2021) are shown in descending order by default and ascending order when Oldest is selected. The original order within each year is maintained.
- Tested both direction changes with keyboard input, an active search, and open abstract and BibTeX panels. Verified all 15 records remain present after resetting search.
- Checked the distinct cobalt abstract, teal resource, and violet BibTeX colors in light and dark modes; normal text/background combinations exceed a 4.5:1 contrast ratio.
- Verified desktop and 390px mobile layouts, dark mode, search toolbar wrapping, and no horizontal overflow. Refreshed the site preview screenshots and added both sort directions.
- Production Jekyll build and Prettier checks passed. Upgrade audit found zero blocking findings.

## Research page venue update

- Confirmed all ten selected papers across four research areas show their conference or journal and year using the existing bibliography records.
- Three under-review manuscripts and the accepted CCNC paper have explicit and distinct status labels.
- Verified each of the ten research links filters the Publications page to exactly its matching paper. The full 15-record bibliography is unchanged, and sorting and abstract controls still work on a filtered result.
- Checked desktop and 390px mobile layouts in light and dark modes, with no horizontal overflow. Updated the research preview screenshots.
- Production Jekyll build and Prettier check passed; the upgrade audit reported zero blocking findings.

## Compact news and deep orange stone colors

- Confirmed the homepage displays six newest announcements and the **Older news** link opens the full 28-announcement archive. The full archive does not display a redundant Older news button.
- Measured the date-to-announcement horizontal gap at 17px on desktop and 11px on 390px mobile. Reduced news row padding and checked the full archive for horizontal overflow.
- Checked visible text links across all eight primary routes. The unified light-mode accent is `#A84318` and dark-mode accent is `#F4AC80`; filled controls and venue badges use contrasting text. Verified both themes and publication action colors.
- Confirmed newest/oldest sorting, expandable abstracts, and BibTeX still work. Updated desktop and mobile screenshot previews to reflect the new palette.
- Production Jekyll build and Prettier checks passed; all three local overrides are acknowledged and the upgrade audit reported zero blocking findings.

## Restore original colors; move social icons to navbar

- Restored the previous cobalt/teal/violet button palette, navy venue badges, and blue/neutral navigation accents from the verified earlier source archive. Ordinary content and footer text links use deep orange stone (`#A84318` light; `#F4AC80` dark). Heading styling and buttons remain distinct.
- Verified all six configured social and academic links are visible in the navbar on all eight primary routes. Confirmed destinations and accessible names match the existing profile configuration. The homepage does not duplicate the icon group at the bottom.
- Confirmed all six icon glyphs render with locally bundled fonts while external requests are blocked. Original font files and license notices are included.
- Checked navbar layout and navigation at 1280, 1024, 1000, 999, 800, 650, 390, and 320px widths; verified the menu collapses cleanly below 1000px and all icons remain visible, without horizontal overflow.
- Confirmed the light/dark theme, previous publication color coding, Newest/Oldest sorting, abstract and BibTeX controls, compact news section, six current announcements, and full 28-item archive.
- Updated the site preview screenshots. Production Jekyll build and Prettier checks passed; all five local overrides are acknowledged and the upgrade audit reported zero blocking findings.

## Author emphasis update

- Verified the homepage's three selected papers and all fifteen publication records each emphasize only Lokesh Das, using bold deep orange stone in light mode and the corresponding accessible terracotta in dark mode.
- Myounggyu Won and all other coauthors are plain neutral text in the rendered bibliography. Removed the hyperlink styling from Dr. Won's name in the biography as well; source bibliography names and ordering are unchanged.
- Verified the previous publication sort and abstract controls, desktop and 390px mobile layouts, updated screenshots, successful production build and Prettier check, and zero blocking upgrade-audit findings.

## Profile contact layout update

- Verified the address and academic profile links are separated by a two-pixel vertical accent divider. Google Scholar and Faculty Profile retain their original destinations and stack on the right.
- Checked layouts at 1440, 1024, 768, 650, 575, 390, and 320px widths without horizontal overflow. Narrow mobile layouts stack the contact information above the right-aligned links; dark-mode divider and link colors remain legible.
- Confirmed the six navbar icons and compact news layout remain intact. Refreshed desktop, mobile, and dark-mode home previews.
- Production Jekyll build and Prettier checks passed; local overrides and upgrade audit verified.

## AIMS Lab alumni section

- Added the Alumni section after current Ph.D. students and before the lab office and prospective student information; existing faculty and student profiles remain unchanged.
- Verified the empty state and the data-driven alumni row layout using two temporary test records, including optional graduation, employment, research, photo, and website fields and an initial-only fallback. Test records are excluded from the delivered site.
- Checked desktop, tablet, 390px and 320px mobile layouts, and dark mode. Saved the actual (empty alumni list) page previews.
- Production Jekyll build and Prettier checks passed; upgrade audit verified.

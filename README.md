# Lokesh Das — Academic Website

A personalized **al-folio v1** academic website built with Jekyll. It is configured for
[https://lokesh-c-das.github.io/](https://lokesh-c-das.github.io/) and preserves
al-folio's native dark mode, responsive navigation, BibTeX publications, publication
search, news collection, responsive images, social links and online CV rendering.

## Preview screenshots

Open the rendered desktop, mobile, dark-mode, research and publications screenshots in `docs/site-preview/`. See `VALIDATION.md` for the test results.

## Preview locally

With Ruby 3.3.5 (or a compatible recent Ruby), Bundler, Git, Node.js, and ImageMagick installed:

```sh
gem install bundler -v 4.0.6
bundle install
bundle exec jekyll serve --livereload
```

Open **http://localhost:4000**. On Windows or macOS, Docker is an alternative:

```sh
docker compose up --build
```

Open **http://localhost:8080**. See `docs/INSTALL.md` for upstream installation options.

## Deploy on GitHub Pages

1. Back up your existing GitHub repository. Extract this ZIP and place the contents
   of the `lokesh-academic-al-folio` folder in the repository root (not in a nested folder).
2. Keep `url: https://lokesh-c-das.github.io` and `baseurl: ""` in `_config.yml`
   for the existing personal website. For a different project repository,
   change both settings as appropriate.
3. In the repository's **Settings → Pages**, select **GitHub Actions** as the Source.
4. Commit and push to the main branch, or manually launch **Build and deploy academic
   website** from the Actions tab. The included workflow builds Jekyll (including
   its plugins) and publishes the generated website.
5. Inspect the Actions logs and visit the deployed URL. The workflow does not run
   until you push or trigger it; this archive has not been deployed to your site.

Use either the included GitHub Actions workflow or your existing deployment workflow,
not both. Do not commit `_site/`, `.bundle/`, or local dependencies.

## Update your website

| Content                                        | File                                                          |
| ---------------------------------------------- | ------------------------------------------------------------- |
| Identity, site URL, site-wide feature flags    | `_config.yml`                                                 |
| Home, biography, contact and recruitment       | `_pages/about.md`                                             |
| Research areas                                 | `_pages/research.md`                                          |
| Publication records, previews, selected papers | `_bibliography/papers.bib`, `assets/img/publication_preview/` |
| Student profiles                               | `_pages/aimslab.md`, `assets/img/phd_students/`               |
| Alumni profiles                                | `_data/alumni.yml`                                            |
| Teaching                                       | `_pages/teaching.md`                                          |
| Service                                        | `_pages/service.md`                                           |
| Academic CV                                    | `_data/cv.yml`, `_pages/cv.md`                                |
| News announcements                             | `_news/`                                                      |
| Academic and social profiles                   | `_data/socials.yml`                                           |
| Site-specific styling                          | `_sass/_academic.scss`, `assets/css/main.scss`                |

For a new announcement, copy a file in `_news`, change the date and body. For
a publication, add a BibTeX record and a thumbnail when available. Set
`selected = {true}` for a paper to appear on the home page. Add a real PDF CV
if desired and configure the `cv_pdf` property in `_pages/cv.md`.

## Content sources and review

The source content is migrated from your public academic website and its GitHub
repository (retrieved December 30, 2026). The WSU faculty directory confirms your
office, title, Ph.D. year, and email address. No demo biography, example CV, or
unrelated template posts are published. The online CV is an editable summary of
the academic information available on your sites; it is not represented as your
official full CV.

- The current website lists Parasa Chad joining in August 2025 but contains no
  detailed profile or photo; this version lists the confirmed student status only.
- The CCNC paper is grouped under 2027 to match the conference year in the
  acceptance announcement (accepted in 2026).
- Under-review status is preserved from the existing website; confirm any status
  changes before publishing. The duplicated PALCAS DOI was removed from the
  unrelated drone-inspection entry. Missing DOIs are not invented.
- The one-student recruitment announcement is retained; please review before
  publishing in case availability has changed.
- Three existing papers are marked as selected on the home page.
- The site's chrome uses the earlier navy/cobalt, teal, and violet palette, with deep orange stone for ordinary content links and a
  dark-mode counterpart. The styling is a local customization of al-folio's
  stylesheet, rather than a fork of its plugin runtime.

## Credits

Based on [al-folio](https://github.com/alshedivat/al-folio), MIT-licensed; the
upstream license and dependency pins are included. The migrated profile text,
photographs and publication imagery belong to their respective original owners.

### Expandable publication abstracts

Every publication has an **Abstract · More** button; click it again (**Abstract · Less**) to collapse the panel. The same controls appear with selected publications on the home page. The controls are keyboard-accessible and work in both themes.

Edit `_bibliography/papers.bib` to update the text. Eight entries use abstracts extracted from the existing paper PDFs (with PDF line breaks and word hyphenation normalized). Three preprints have source-linked, paraphrased summaries. Four records have explicitly labeled publication overviews because an original abstract was not available. To add an official abstract, set the `abstract` field and remove `abstract_kind` and `abstract_source` if they are no longer applicable. Records without an `abstract` field do not show the button.

The local `_layouts/bib.liquid` override preserves the al-folio bibliography layout while adding the expandable control; its override is acknowledged in `.al-folio-overrides.yml`.

### Publication ordering and link colors

The Publications page defaults to **Newest** first. Use **Oldest** to reverse the year groups and **Newest** to restore descending year order; papers within the same year retain their original order. Sorting works alongside the bibliography search and does not reset expanded abstracts. The selectors are enabled by the lightweight script `assets/js/publication-sort.js`.

Ordinary text links use deep orange stone, while publication buttons retain their earlier cobalt (abstract), teal (resources), and violet (BibTeX) accents. Non-link research status labels retain their separate semantic colors. The light/dark color tokens and publication-toolbar styling live in `_sass/_academic.scss`.

### Research page publication venues

The four research cards display their selected publications individually, with conference or journal names, bibliography years, and explicit review/acceptance status when applicable. Each paper link opens the corresponding search result on the Publications page.

Edit `_data/research.yml` to update the themes, featured papers, or venue labels. Keep venue names, years, and review/acceptance status aligned with `_bibliography/papers.bib`.

### Compact news and deep orange stone accent

The news table uses a content-width date column and compact row padding. The homepage displays six latest announcements and an **Older news** link to the complete news archive whenever additional items exist. Change the homepage news count in `_pages/about.md` and the rendering in the acknowledged `_includes/news.liquid` override.

The deep orange stone accent is `#A84318` in light mode and a lighter terracotta `#F4AC80` in dark mode for contrast. Only ordinary content/footer text links follow this palette. The navbar, venue badges, buttons, and publication actions retain the earlier colors. Color tokens live in `_sass/_academic.scss` and venue badge colors in `_data/venues.yml`.

### Navbar social icons

The left-aligned navigation group displays all six configured social/academic links from `_data/socials.yml` on every page: email, Google Scholar, GitHub, LinkedIn, ResearchGate, and faculty profile. The icons were moved from the homepage body (the contact note remains). The homepage has the icon group at the far left; other desktop pages retain the name to its left. On narrow screens, the icons take priority and the name is hidden to keep them alongside the hamburger menu.

The header and about layout overrides are acknowledged for future al-folio upgrades. Local copies of the original icon fonts are bundled in `assets/fonts/navbar/` with license notices, so the six icons do not require external font downloads.

### Publication author emphasis

The bibliography layout highlights only the site owner, as matched by `scholar.first_name` and `scholar.last_name` in `_config.yml`. Lokesh Das is displayed in bold deep orange stone; other authors are rendered in regular, neutral text without profile links. Bibliographic author names and ordering remain unchanged.

### Profile contact layout

Below the homepage portrait, the address and academic links form two columns separated by a vertical blue divider; Google Scholar and Faculty Profile are stacked on the right, with the email on a full-width line. On mobile the links remain right-aligned with their divider but wrap below the contact details to maintain readability. The profile markup lives in `_pages/about.md` and styles in `_sass/_academic.scss`.

## AIMS Lab alumni

The Alumni section appears below the Ph.D. student listings. Add records to
`_data/alumni.yml` using the commented examples. Replace the empty list (`[]`)
with your verified alumni list. Each entry requires a name and can also include
degree, graduation year, current position, research description, profile URL,
initials, and a local image path (for example, `/assets/img/alumni/name.jpg`).
If a photo is omitted, the existing initials placeholder style is used. No names
are displayed until real alumni details are added.

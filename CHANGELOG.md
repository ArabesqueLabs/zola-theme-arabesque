# Changelog

The format follows [Keep a Changelog](https://keepachangelog.com).

## [Unreleased]

## [0.2.0] - 2026-12-05

Pages made of blocks: landing pages, contact pages and résumés, and the
sections they're made of. Menus with groups, footnotes with a way back,
and better tags for search engines and link previews.

### Added

- **Landing pages** (`landing.html`): a hero, then **blocks** listed in
  front matter under `[[extra.blocks]]`, shown in that order. The home
  page takes blocks too; without any, it's as before.
- **Blocks**: `content`, `latest`, `features`, `logos`, `stats`, `steps`,
  `testimonials`, `team`, `pricing` (with a monthly and yearly switch that
  works without a script), `timeline`, `facts`, `skills`, `offices` (with
  a map from OpenStreetMap that loads only when it's asked for), `form`,
  `faq` and `cta`. Each takes an eyebrow, a title, a lede and an id.
- **Contact pages** (`contact.html`) and **résumés** (`resume.html`): a
  heading with a photo or initials, a status, actions, links and a PDF,
  then blocks. A résumé prints without the site's header and footer.
- **Forms**, sent where `[extra.forms]` says: a form service, Netlify
  Forms, or a page. With the script, they're checked when they're sent,
  with the errors listed at the top and beside each field; without it,
  the browser checks them. A form with nowhere to send stops the build.
- **Menu groups**: a menu item with `items` in place of a `url` opens its
  links, each with an optional description, in a popover; folded, its
  name sits over them.
- **Footnotes with a way back** to where they're cited, numbered when a
  note is cited more than once: with `bottom_footnotes = true` (now in
  the install instructions), or by the script for Zola's inline footnotes.
- A `timeline` component, for Markdown.
- `robots = "noindex"` (or any robots value) under a page's or a
  section's `[extra]` (#8). A page marked `noindex`, and a section's
  numbered pages, are left out of the sitemap.
- `rel="me"` links for the profiles in `extra.social.same_as`, so a
  profile that links back can show the site as verified (#7).
- A local social image's width and height in the tags, and one wider
  than 1200 pixels scaled down to that width (#9).
- `tel:` links wherever the theme takes an address.
- The guide: Landing pages, and Contact and résumé pages, with
  screenshots throughout, in English and Arabic.
- `scripts/screenshots.mjs`, which takes the demo's screenshots and
  prints the demo résumé's PDF.

### Changed

- A page's social `image` is beside it only when the page is a folder
  with its images (`post/index.md`, or a section's `_index.md`); otherwise
  it's a path in static/, for its address and its file alike (#14).
- A page's social image that isn't there gives way to the site's
  `extra.social.image`; if that isn't there either, there's no image
  rather than a link to nothing (#9, #13).
- `rel="me"` links stay with `extra.social.enabled = false` (#11).
- Images in figures have a hairline border, so a dark screenshot keeps
  its edge on a dark page.
- The theme has its own `sitemap.xml`: Zola's, without the pages marked
  `noindex`.
- The README is shorter, and leaves the settings to the guide.

### Fixed

- The README's logo and links, which didn't work in Zola's theme gallery.
- A relative social image on a page that isn't a folder linked to one
  file and was sized from another (#14).

### Upgrading

- The theme's words gained these keys. If your site has its own
  `[extra.i18n.<lang>]` for a language the theme doesn't have, add them:
  `monthly`, `yearly`, `billing`, `per_month`, `per_year`, `recommended`,
  `optional`, `send`, `form_problem`, `form_error`, `form_required`,
  `form_choose`, `form_email`, `map_show`, `map_open`, `map_title`,
  `resume_pdf`, `office_hours`, `phone`, `email`, `footnote_back` and
  `footnote_back_n`.
- For footnotes at the foot of the page, add `bottom_footnotes = true`
  under `[markdown]` in your `config.toml`.
- If your site has its own `templates/sitemap.xml`, it's used in place of
  the theme's, as before.

Thanks to [Max Maass](https://github.com/malexmave) for `rel="me"`,
`robots` and the social image sizes (#7, #8, #9).

## [0.1.1] - 2026-11-03

### Fixed

- The demo's pages that had no Arabic translation have one.
- The README shows the theme's logo.

## [0.1.0] - 2026-10-26

The first version, for Zola 0.23.

### Added

- Templates for a whole site: a home page with a hero on the drawn
  pattern; sections that list their pages, as dated articles or a list,
  paginated; pages with "On this page", breadcrumbs, terms and the pages
  either side; projects as cards (`projects.html`, `project.html`); tags;
  an archive by year; search over Zola's index, in English and Arabic;
  and a page for when something isn't found.
- Bidirectional from the start: each language at its own address, linked
  to its translations; right-to-left languages mirrored with logical
  properties, and numbers, code and the pattern left as they are.
- Light and dark, following the reader's system, with a button that
  cycles through system, light and dark, remembered without a flash.
- The Arabesque design system's components, as their specs say, and
  nineteen components for Markdown: notices, disclosures, quotes, code
  and commands, stats, steps, buttons, badges, keys, figures, calls to
  action, galleries, separators, Mermaid diagrams, and YouTube, PDF, Gist
  and Instagram embeds.
- Code coloured in the design system's syntax colours, light and dark.
- Tags for link previews (Open Graph, X's cards) and for search engines
  (schema.org).
- A demo site and a guide, in English and Arabic.

[Unreleased]: https://github.com/ArabesqueLabs/zola-theme-arabesque/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/ArabesqueLabs/zola-theme-arabesque/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/ArabesqueLabs/zola-theme-arabesque/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/ArabesqueLabs/zola-theme-arabesque/releases/tag/v0.1.0

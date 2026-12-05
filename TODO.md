# TODO

What to add to the theme, in order. Everything here is optional: a site
uses a template by naming it in front matter, a block by listing it, a
component by writing it, and a site-wide feature by setting its key under
`[extra]` (off by default). Scripts load only on pages that use them.

Each item needs English and Arabic demo content, right-to-left checks, and
a section in the docs. When a feature shows in the guide, add a capture for
it to `scripts/screenshots.mjs`, and retake them all with
`node scripts/screenshots.mjs`: a change to the header or footer shows in
every screenshot.

## How pages are built

Landing pages, and the page types below, are built from **blocks** listed
in front matter, in order, rather than from components in Markdown: people
fill in named fields, and never write template syntax.

```toml
+++
title = "Souk"
template = "landing.html"

[extra.hero]                # as the home page's hero
title = "Run your shop in both languages"

[[extra.blocks]]
type = "features"
title = "Why Souk"
items = [{ icon = "language", title = "Bilingual", text = "Right to left, and left to right." }]

[[extra.blocks]]
type = "content"            # the Markdown below the +++ goes here
+++
```

- Every block takes `eyebrow`, `title`, `lede` and `id` (to link to it).
- Text fields take Markdown.
- One template per page type; what it shows depends on what's filled in
  (a personal contact page and a company's are the same template).
- The components that suit running text (testimonials, pricing…) are also
  offered as components, for ordinary pages and posts.

## Phase 1: landing pages

- [x] The home page's hero as a partial, shared by the home page and landing pages
- [x] `landing.html`: a hero and blocks, for a page or a section
- [x] Blocks on the home page too (`[[extra.blocks]]` in `content/_index.md`)
- [x] Blocks: `content`, `latest`, `features`, `logos`, `testimonials`,
      `stats`, `steps`, `faq`, `cta`
- [ ] Blocks: `split` (picture beside text), `cards` (a grid of links)
- [x] `pricing` block, with the monthly/yearly switch (`al-segmented`) and a
      featured plan (`al-ribbon`)
- [x] `team` block: people cards (`al-avatar`)
- [ ] FAQPage structured data for the `faq` block
- [ ] `testimonials` as a component too, for ordinary pages and posts (and
      `pricing`, once it's a block)
- [x] Docs page for blocks (`docs/landing.md`), and a demo landing page (`landing.md`)
- [x] Link the demo landing page from somewhere (the Examples menu)

## Phase 2: base parts the page types share

- [x] `timeline` component and block (`al-timeline`)
- [x] Forms: an `[extra.forms]` service (Formspree, Netlify, Basin…), and a
      form block with the system's fields and `validate.js`
- [ ] Newsletter form block, and `[extra.newsletter]` for the footer
- [x] Sub-menus in the main menu: groups, as popovers (`al-menu`)
- [ ] A link on a group's own name, to an overview page (for now, put it
      first in the group's links)
- [ ] Announcement bar, from `[extra.announcement]` (`al-announcement`)
- [ ] Tabs component (`al-tabs`, `tabs.js`)

## Phase 3: page types

- [x] Contact page: ways to reach you, status, booking link, offices with
      hours and a map that loads on click, a form, company details
- [x] Résumé: experience, education, skills, languages, link to a PDF
- [ ] Team page, and a careers section with JobPosting structured data
- [ ] Talks and events: upcoming and past, slides and video
- [ ] Changelog, with its own feed
- [ ] Link-in-bio page
- [ ] Publications (authors, venue, DOI, BibTeX)
- [ ] Legal page: last updated, table of contents
- [ ] Author pages for the blog
- [ ] Case studies: a variant of projects with client and results

## Later

- [ ] Now and Uses pages
- [ ] Course outline, event agenda, sponsors
- [ ] Press kit, roadmap, integrations directory
- [ ] Coming-soon page (`al-construction`)
- [ ] `examples/` starter content per kind of site: personal, company,
      product; each a whole site with its own config.toml and content/, and
      `themes/arabesque` a link to the repository's root
- [ ] Build the examples in CI, into `/examples/<name>/` beside the main
      demo, in the same GitHub Pages deployment
- [ ] A Showcase page in the demo and the README: each example, with a
      screenshot and a link

## Done outside the phases

- [x] Screenshots in the guide and the posts, taken by `scripts/screenshots.mjs`
- [x] Footnotes with a link back to where they're cited (`bottom_footnotes`,
      or the script with Zola's inline footnotes)
- [x] The README in Zola's theme gallery: absolute links and images, new
      screenshots and `screenshot.png`, and a shorter README that leaves the
      settings to the guide

Left out on purpose: sliders, carousels, parallax, particles, custom
cursors, pop-ups on load, shops and booking engines.

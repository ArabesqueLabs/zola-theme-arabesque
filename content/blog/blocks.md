+++
title = "Pages made of blocks"
description = "Landing pages, contact pages and résumés, written as a list of sections in front matter: fields to fill in, and no template code."
date = 2026-10-08
[taxonomies]
tags = ["templates", "blocks"]
+++

A post or a page of the guide needs nothing but Markdown. A landing page needs more: a row of features, a set of prices, the people behind it. So do a contact page and a résumé. The theme now builds all three from **blocks**: sections of a page, listed in its front matter, shown in the order they're listed.

## Fields, not template code

Each block is a table with a `type`, and fields to fill in:

```toml
[[extra.blocks]]
type = "features"
title = "Why Souk"
items = [
  { icon = "language", title = "In two languages", text = "Right to left included." },
  { icon = "check", title = "Checkout by link", text = "From the provider you already use." },
]
```

The theme could have offered these as components, written in the Markdown, as its notices and quotes are. But a set of features written that way is a list of titles beside a list of texts, matched up by position, and one item out of place moves every one after it. A block keeps each item's fields together, under their names. Moving a section is moving its table; leaving one out is not writing it. Text fields take Markdown, and a block of type `content` puts the page's own Markdown wherever it's listed.

## A landing page

{{ <figure src="/screenshots/landing.webp" alt="The example landing page: a hero on the pattern, a row of shop names, then four features, each with an icon, a title and a line." caption="The [landing page](@/landing.md): a hero, then blocks." width={1200} height={1100} /> }}

`landing.html` is a hero, as the home page's, then blocks: features, logos, figures, steps, testimonials, a team, pricing, questions and a call to action. The home page takes blocks too. The [example](@/landing.md) is a shop that doesn't exist, with all of them.

{{ <figure src="/screenshots/pricing.webp" alt="Three plans side by side: Starter at $9 a month, Pro at $29 marked Recommended, and Markets with Let's talk; a Monthly and Yearly switch above them." caption="The `pricing` block." width={1200} height={613} /> }}

Its prices switch between monthly and yearly without a script: the switch is two radio buttons, and CSS shows the prices that go with the one that's chosen. The plan to choose is marked, and its button is the main one. People without a photo get their initials, each on a different tint.

## One contact page, for a person or a company

{{ <figure src="/screenshots/contact.webp" alt="The contact page: its heading with a status, Replying within a working day, and a Book a call button; then Ways to reach us, as rows of a label and a link; then the start of a form." caption="The [contact page](@/contact.md)." width={1200} height={1300} /> }}

`contact.html` is a plain heading (a status, such as "Replying within a working day", and an action, such as a booking link) and then blocks. A person's might be just a list of ways to reach them. A company's adds its offices, each with its address and hours, and a map that loads from OpenStreetMap only when someone asks for it, and its registered details. It's the same template: what it shows depends on what's filled in. The [example](@/contact.md) is the company's kind.

## A résumé that prints

{{ <figure src="/screenshots/resume.webp" alt="A résumé: initials in a circle beside the name, a line about her, a status, a Download as PDF button and three links; a summary; then Experience, as a timeline." caption="The [résumé](@/resume/index.md)." width={1200} height={1500} /> }}

`resume.html` has the same heading, with a photo or initials and a PDF to download, then blocks: a summary, experience and education along a timeline, skills in groups, languages. On paper, it leaves out the site's header, footer and buttons, and keeps each job on one page. The [example](@/resume/index.md)'s PDF is the page, printed from the browser.

## Where to start

[Landing pages](@/docs/landing.md) in the guide lists every block and what it takes, and [Contact and résumé pages](@/docs/pages.md) covers the other two templates. Each example's front matter is a starting point: copy it, and change the fields.

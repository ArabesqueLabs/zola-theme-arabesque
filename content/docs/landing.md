+++
title = "Landing pages"
description = "A hero, then sections in the order you list them: features, logos, figures, steps, testimonials, a team, pricing, questions and a call to action."
weight = 6
+++

A landing page is a hero, as the home page's, then **blocks**: sections of the page, listed in its front matter, shown in that order. You fill in their fields; there's no template code to write. See [an example](@/landing.md), and [its source](https://github.com/ArabesqueLabs/zola-theme-arabesque/blob/main/content/landing.md).

{{ <figure src="/screenshots/landing.webp" alt="The example landing page: a hero on the pattern, a row of shop names, then four features, each with an icon, a title and a line." caption="The [example](@/landing.md): a hero, then the `logos` and `features` blocks." width={1200} height={1100} /> }}

```toml
+++
title = "Souk"
description = "The hero's lede, when it has none of its own."
template = "landing.html"

[extra.hero]
eyebrow = "For small shops"
title = "Run a small shop without a platform"
actions = [
  { name = "See how it works", url = "#how" },   # the first is the main one
  { name = "Questions", url = "#faq" },
]

[[extra.blocks]]
type = "features"
title = "Why Souk"
items = [
  { icon = "file", title = "Products in Markdown", text = "One file each." },
]

[[extra.blocks]]
type = "content"   # the Markdown below the +++ goes here
+++

Ordinary Markdown.
```

`landing.html` works for a page or a section (`_index.md`). `[extra.hero]` takes the same keys as the home page's hero, and `pattern = false` for one without the pattern. With no blocks, the page's Markdown follows the hero.

The home page takes blocks too: list them in `content/_index.md`, and they replace its usual content and latest posts (add `content` and `latest` blocks to keep those).

## What every block takes

```toml
[[extra.blocks]]
type = "steps"
id = "how"                 # to link to it: #how
eyebrow = "How it works"   # a few words above the title
title = "Three steps"
lede = "A sentence under the title, in *Markdown*."
```

All four are optional. Every text field takes Markdown. A type the theme doesn't know is skipped, so a typo hides a block rather than breaking the build.

## The blocks

| Type | What it shows | Its items |
|---|---|---|
| `content` | The page's Markdown, or the block's own `text` | none |
| `latest` | The latest pages of a section | `section = "blog/_index.md"`, `count = 5` |
| `features` | What it does, as many to a row as fit | `icon` or `image`, `title`, `text`, `url` |
| `logos` | Who uses it, in one colour | `name`, `image`, `url` (with no image, the name) |
| `stats` | Two to four figures | `value`, `label`, `note` |
| `steps` | Numbered stages | `title`, `text` |
| `testimonials` | What people said | `text`, `name`, `role`, `image` |
| `faq` | Questions, their answers folded away | `question`, `answer` |
| `cta` | A call to action, on the pattern | `actions = [{ name, url }]` |
| `pricing` | Plans, with a monthly and yearly switch | `name`, `description`, `monthly` and `yearly` (or `price`, with `per`), `features`, `action = { name, url }`, `featured`, `ribbon`; and `yearly_note` on the block |
| `team` | People, a card each | `name`, `role`, `text`, `image` (or `initials`, `tint`), `links = [{ name, url }]` |
| `timeline` | What happened, in order, along a line | `time`, `title`, `place`, `text`, `current` |
| `facts` | Labels and values, in rows | `label`, `value`, `url` |
| `skills` | Groups of tags | `name`, `items = ["…"]` |
| `offices` | Places to visit, with a map on request | `name`, `address`, `hours`, `phone`, `email`, `map = { lat, lon, zoom }` |
| `form` | A form, sent to a form service | `fields`; see [Contact and résumé pages](@/docs/pages.md#forms) |

An `icon` is one of the design system's: `arrow`, `board`, `calendar`, `check`, `copy`, `edit`, `external`, `file`, `info`, `language`, `mail`, `search`, `settings`, and others in `static/arabesque/icons.svg`. For any other, give an `image` instead.

### Pricing and team

{{ <figure src="/screenshots/pricing.webp" alt="Three plans side by side: Starter at $9 a month, Pro at $29 marked Recommended, and Markets with Let's talk; a Monthly and Yearly switch above them." caption="The `pricing` block, monthly." width={1200} height={613} /> }}

A plan with both a `monthly` and a `yearly` price gets the switch above the plans; it works without a script. A plan with one `price` ("Free", "Let's talk") shows it in both. The `featured` plan is marked "Recommended", or with its own `ribbon`, and its button is the main one.

```toml
[[extra.blocks]]
type = "pricing"
yearly_note = "Two months free"
items = [
  { name = "Starter", monthly = "$9", yearly = "$90", features = ["One shop"], action = { name = "Start", url = "/signup/" } },
  { name = "Pro", monthly = "$29", yearly = "$290", featured = true, features = ["Five shops"], action = { name = "Start", url = "/signup/" } },
  { name = "Markets", price = "Let's talk", action = { name = "Get in touch", url = "@/contact.md" } },
]
```

{{ <figure src="/screenshots/team.webp" alt="Three people, each with their initials in a coloured circle, their name, their role in the accent, and a line about them." caption="The `team` block, with initials in place of photos." width={1200} height={373} /> }}

Someone without a photo gets their initials, on one of the design system's tints, in turn.

Items are a list of tables. For many items, or long ones, the other TOML form reads more easily:

```toml
[[extra.blocks]]
type = "testimonials"
title = "What people say"

[[extra.blocks.items]]
text = "We stopped paying for features we never used."
name = "Huda Mansour"
role = "Nakhla dates"

[[extra.blocks.items]]
text = "The Arabic pages read as well as the English ones."
name = "Omar Khatib"
role = "Zellij tiles"
```

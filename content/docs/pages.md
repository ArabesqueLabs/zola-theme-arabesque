+++
title = "Contact and résumé pages"
description = "Two templates made of blocks under a plain heading: a contact page, for a person or a company, and a résumé that prints. And forms, sent to a form service."
weight = 7
+++

`contact.html` and `resume.html` are pages made of [blocks](@/docs/landing.md), as a landing page is, under a plain heading in place of the hero. What a page shows depends on what you fill in: a person's contact page and a company's are the same template.

## The heading

Both take these, under `[extra]`, all optional:

```toml
[extra]
image = "me.jpg"          # a photo: beside the page if it's a folder, else in static/
initials = "LH"           # with no photo, in a circle (tint = "teal", "blue", …)
status = { text = "Open to work", tone = "success" }   # success, warning, danger or info
actions = [{ name = "Book a call", url = "https://cal.com/you" }]   # the first is the main one
links = [
  { name = "you@example.com", url = "mailto:you@example.com", icon = "mail" },
  { name = "GitHub", url = "https://github.com/you", icon = "github" },
]
pdf = "you.pdf"           # a "Download as PDF" button
```

The page's `title` and `description` are its heading and its lede.

## A contact page

{{ <figure src="/screenshots/contact.webp" alt="The contact page: its heading with a status, Replying within a working day, and a Book a call button; then Ways to reach us, as rows of a label and a link; then the start of a form." caption="The [example](@/contact.md): a heading, `facts`, then a `form`." width={1200} height={1300} /> }}

```toml
+++
title = "Contact Souk"
description = "We reply within a working day."
template = "contact.html"

[extra]
status = { text = "Replying within a working day", tone = "success" }

[[extra.blocks]]
type = "facts"            # ways to reach you
title = "Ways to reach us"
items = [
  { label = "Email", value = "hello@souk.example", url = "mailto:hello@souk.example" },
  { label = "Phone", value = "+20 2 2555 0100", url = "tel:+20225550100" },
]

[[extra.blocks]]
type = "form"
title = "Write to us"
fields = [
  { name = "name", label = "Your name" },
  { name = "email", label = "Email address", type = "email" },
  { name = "message", label = "Message", type = "textarea" },
]

[[extra.blocks]]
type = "offices"
title = "Where we are"
items = [
  { name = "Cairo", address = """
      12 Talaat Harb Street
      Cairo 11511, Egypt""", hours = "Sunday to Thursday, 9 to 5", map = { lat = 30.0478, lon = 31.2400 } },
]
+++
```

For a person, leave out the offices, and perhaps the form: a `facts` block of ways to reach you, a status, and a link to book a call are often enough. For a company, add another `facts` block with its registered details. The [example](@/contact.md) has all of these.

{{ <figure src="/screenshots/offices.webp" alt="Two office cards, Cairo and London: each an address, opening hours, and a phone number or an email; Cairo's map shown, London's with a Show the map button and a link to OpenStreetMap." caption="The `offices` block, Cairo's map shown." width={1200} height={868} /> }}

An office's map isn't loaded with the page. Its card links to OpenStreetMap, and, with the script, has a button that shows the map in the page, from OpenStreetMap, only when someone asks for it.

## Forms

A form block sends what people write where `[extra.forms]` says, in `config.toml`: a form service's address, which emails it to you, or a page of your own.

```toml
[extra.forms]
action = "https://formspree.io/f/abcdwxyz"   # Formspree, Basin, Getform…
method = "post"
honeypot = "_gotcha"   # a hidden field that bots fill in, so the service can tell
```

For Netlify Forms, set `netlify = true` and `honeypot = "bot-field"`, with no action. A block can name its own `action`, for a form that goes somewhere else. With neither, the build stops and says which page's form has nowhere to send.

Each field takes a `name` (what the service receives), a `label`, and:

| Key | Does |
|---|---|
| `type` | `text` (the default), `email`, `tel`, `url`, `number`, `textarea`, `select` or `checkbox` |
| `optional` | `true` for a field that can be left empty; its label says "(optional)" |
| `hint` | A line under the label, to help |
| `options` | A `select`'s choices |
| `error` | The message when it's left empty, in place of "Enter …" |
| `autocomplete` | What the browser can fill in; `email`, `tel` and `url` fields, and a field named `name`, have theirs already |

`hidden = { _subject = "From the contact page" }` on the block sends fields as they are, and `submit` names its button.

{{ <figure src="/screenshots/form-errors.webp" alt="The form sent empty: a box at the top, There is a problem, listing four errors as links; each field outlined in red, with its error above it." caption="Sent empty: the errors at the top, and beside each field." width={1200} height={1145} /> }}

With the script, a form is checked when it's sent, as GOV.UK's forms are: every mistake is listed at the top, each a link to its field, and said again beside the field. Without it, the browser checks the needed fields itself.

## A résumé

{{ <figure src="/screenshots/resume.webp" alt="A résumé: initials in a circle beside the name, a line about her, a status, a Download as PDF button and three links; a summary; then Experience, as a timeline." caption="The [example](@/resume/index.md)." width={1200} height={1500} /> }}

```toml
+++
title = "Lina Haddad"
description = "Designer in Cairo."
template = "resume.html"

[extra]
initials = "LH"
pdf = "lina-haddad.pdf"
links = [{ name = "lina@example.com", url = "mailto:lina@example.com", icon = "mail" }]

[[extra.blocks]]
type = "content"          # a summary: the Markdown below the +++

[[extra.blocks]]
type = "timeline"
title = "Experience"
items = [
  { time = "2022 to now", title = "Lead designer", place = "Souk, Cairo", current = true, text = "What you did, and what came of it." },
]

[[extra.blocks]]
type = "skills"
title = "Skills"
items = [{ name = "Design", items = ["Interfaces", "Design systems"] }]

[[extra.blocks]]
type = "facts"
title = "Languages"
items = [{ label = "Arabic", value = "First language" }, { label = "English", value = "Fluent" }]
+++
```

A résumé prints without the site's header, footer and buttons, and keeps each job on one page. To make its PDF, print it from the browser to a PDF, and put the file beside the page. The [example](@/resume/index.md)'s PDF is the page, printed.

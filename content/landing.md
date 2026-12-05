+++
title = "Souk"
description = "A shop as a static site: products in Markdown, a basket in the browser, and checkout by a payment link."
template = "landing.html"

# A made-up product, to show the landing page template: a hero, then
# blocks, in the order they're listed here. See templates/landing.html.

[extra.hero]
eyebrow = "A landing page, as an example"
title = "Run a small shop without a platform"
actions = [
  { name = "See how it works", url = "#how" },
  { name = "Questions", url = "#faq" },
]

[[extra.blocks]]
type = "logos"
lede = "Shops that sell this way:"
items = [
  { name = "Nakhla" },
  { name = "Qahwa & Co" },
  { name = "Zellij" },
  { name = "Bayt" },
]

[[extra.blocks]]
type = "features"
eyebrow = "Why Souk"
title = "Everything a small shop needs, and nothing more"
items = [
  { icon = "file", title = "Products in Markdown", text = "One file each, with its price and pictures." },
  { icon = "language", title = "In two languages", text = "English and Arabic, right to left included." },
  { icon = "check", title = "Checkout by link", text = "Payment pages from the provider you already use." },
  { icon = "settings", title = "Nothing to run", text = "A static site: no server, no database, no updates." },
]

[[extra.blocks]]
type = "stats"
items = [
  { value = "3 s", label = "To build", note = "for a hundred products" },
  { value = "0", label = "Servers" },
  { value = "2", label = "Languages", note = "more with one table each" },
]

[[extra.blocks]]
type = "steps"
id = "how"
eyebrow = "How it works"
title = "From folder to shop in three steps"
items = [
  { title = "Write", text = "Add a product as a Markdown file in `content/products/`." },
  { title = "Link", text = "Paste its payment link from your provider." },
  { title = "Publish", text = "Build, and put the site anywhere that serves files." },
]

[[extra.blocks]]
type = "content"

[[extra.blocks]]
type = "testimonials"
eyebrow = "What people say"
title = "Small shops, fewer chores"
items = [
  { text = "We stopped paying for features we never used. The shop is just files now.", name = "Huda Mansour", role = "Nakhla dates" },
  { text = "The Arabic pages read as well as the English ones, which no platform gave us.", name = "Omar Khatib", role = "Zellij tiles" },
  { text = "I update prices from my phone, in a text file. That's the whole admin.", name = "Sara Nouri", role = "Qahwa & Co" },
]

[[extra.blocks]]
type = "team"
eyebrow = "Who makes it"
title = "Meet the team"
items = [
  { name = "Huda Mansour", role = "Founder", text = "Started Souk to sell her family's dates." },
  { name = "Omar Khatib", role = "Engineer", text = "Keeps the shops fast, in both directions." },
  { name = "Sara Nouri", role = "Design", text = "Draws the pages, and the pattern behind them." },
]

[[extra.blocks]]
type = "pricing"
id = "pricing"
eyebrow = "Pricing"
title = "Pay for the shops you run"
yearly_note = "Two months free"
items = [
  { name = "Starter", description = "For one shop", monthly = "$9", yearly = "$90", features = ["One shop", "Both languages", "Payment links"], action = { name = "Start with Starter", url = "#faq" } },
  { name = "Pro", description = "For a small business", monthly = "$29", yearly = "$290", featured = true, features = ["Five shops", "Your own domains", "Help by email"], action = { name = "Start with Pro", url = "#faq" } },
  { name = "Markets", description = "For a group of shops", price = "Let's talk", features = ["As many shops as you need", "A call to set up"], action = { name = "Get in touch", url = "@/contact.md" } },
]

[[extra.blocks]]
type = "faq"
id = "faq"
title = "Questions"
items = [
  { question = "Do I need to know how to code?", answer = "No more than writing Markdown. The template does the rest." },
  { question = "Where does the money go?", answer = "Straight to your payment provider. Souk never sees it." },
  { question = "Can I sell in one language only?", answer = "Yes. Leave out the other language's files, and its link disappears." },
]

[[extra.blocks]]
type = "cta"
title = "Open your shop this weekend"
lede = "Souk is an example; the template is real. Make your own landing page from it."
actions = [
  { name = "Read the landing page source", url = "https://github.com/ArabesqueLabs/zola-theme-arabesque/blob/main/content/landing.md" },
  { name = "See the projects", url = "@/projects/_index.md" },
]
+++

## A word from the shopkeeper

This part is ordinary Markdown, below the front matter. A block of type `content` puts it where it's listed among the others: here, between the steps and what people say.

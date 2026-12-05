+++
title = "Lina Haddad"
description = "Designer in Cairo. I design interfaces that read as well in Arabic as in English, and the systems behind them."
template = "resume.html"

# A made-up person's résumé, to show the résumé template: a heading, then
# blocks. It prints without the site around it; the PDF beside it is this
# page, printed. See templates/resume.html.

[extra]
initials = "LH"
tint = "teal"
status = { text = "Open to new work from March", tone = "success" }
pdf = "lina-haddad.pdf"
links = [
  { name = "lina@example.com", url = "mailto:lina@example.com", icon = "mail" },
  { name = "GitHub", url = "https://github.com/ArabesqueLabs", icon = "github" },
  { name = "Cairo, Egypt", url = "https://www.openstreetmap.org/#map=12/30.0444/31.2357", icon = "external" },
]

[[extra.blocks]]
type = "content"

[[extra.blocks]]
type = "timeline"
title = "Experience"
items = [
  { time = "2022 to now", title = "Lead designer", place = "Souk, Cairo", current = true, text = "Lead the design of a shop platform in Arabic and English, and its design system: 40 components, every one tested right to left." },
  { time = "2018 to 2022", title = "Product designer", place = "Example Ltd, London", text = "Designed the checkout used by 200 shops, and halved the time it takes to pay." },
  { time = "2016 to 2018", title = "Designer", place = "A studio, Beirut", text = "Websites and identities for cultural organisations." },
]

[[extra.blocks]]
type = "timeline"
title = "Education"
items = [
  { time = "2012 to 2016", title = "BA in Visual Communication", place = "American University of Beirut" },
]

[[extra.blocks]]
type = "skills"
title = "Skills"
items = [
  { name = "Design", items = ["Interfaces", "Design systems", "Arabic and Latin type", "Accessibility"] },
  { name = "Making", items = ["HTML", "CSS", "Figma", "Zola"] },
]

[[extra.blocks]]
type = "facts"
title = "Languages"
items = [
  { label = "Arabic", value = "First language" },
  { label = "English", value = "Fluent" },
  { label = "French", value = "Conversational" },
]
+++

I've spent ten years making things for people who read in both directions. I like the parts of design no one sees: the spacing that makes Arabic and English sit together, the tokens behind a dark mode, the error message that says how to fix it.

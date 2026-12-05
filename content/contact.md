+++
title = "Contact Souk"
description = "Questions about a shop, an order, or what Souk could do for yours. We reply within a working day."
template = "contact.html"

# A made-up company's contact page, to show the contact template: a
# heading with a status and an action, then blocks. A person's would leave
# out the offices and the company's details. See templates/contact.html.

[extra]
status = { text = "Replying within a working day", tone = "success" }
actions = [{ name = "Book a call", url = "#form" }]

[[extra.blocks]]
type = "facts"
title = "Ways to reach us"
items = [
  { label = "Email", value = "hello@souk.example", url = "mailto:hello@souk.example" },
  { label = "Phone", value = "+20 2 2555 0100", url = "tel:+20225550100" },
  { label = "Press", value = "press@souk.example", url = "mailto:press@souk.example" },
  { label = "Elsewhere", value = "[GitHub](https://github.com/ArabesqueLabs) · [Mastodon](https://example.social/@souk)" },
]

[[extra.blocks]]
type = "form"
id = "form"
title = "Write to us"
lede = "Tell us what it's about, and we'll pass it to the right person."
fields = [
  { name = "name", label = "Your name", error = "Enter your name" },
  { name = "email", label = "Email address", type = "email", hint = "We'll only use it to reply.", error = "Enter your email address" },
  { name = "topic", label = "What it's about", type = "select", options = ["A question", "An order", "A new shop", "Something else"], error = "Select what your message is about" },
  { name = "message", label = "Message", type = "textarea", error = "Enter your message" },
  { name = "phone", label = "Phone number", type = "tel", optional = true },
]

[[extra.blocks]]
type = "offices"
title = "Where we are"
items = [
  { name = "Cairo", address = """
      12 Talaat Harb Street
      Downtown, Cairo 11511
      Egypt""", hours = "Sunday to Thursday, 9 to 5", phone = "+20 2 2555 0100", map = { lat = 30.0478, lon = 31.2400 } },
  { name = "London", address = """
      3 Clerkenwell Green
      London EC1R 0DE
      United Kingdom""", hours = "Monday to Friday, 9 to 5", email = "london@souk.example", map = { lat = 51.5237, lon = -0.1057 } },
]

[[extra.blocks]]
type = "facts"
title = "The company"
items = [
  { label = "Name", value = "Souk Ltd (an example)" },
  { label = "Company number", value = "00000000" },
  { label = "VAT number", value = "GB 000 0000 00" },
]
+++

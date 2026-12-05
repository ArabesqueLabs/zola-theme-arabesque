+++
title = "تواصل مع «سوق»"
description = "أسئلة عن متجر، أو طلب، أو ما يمكن أن يقدّمه «سوق» لمتجرك. نردّ خلال يوم عمل."
template = "contact.html"

[extra]
status = { text = "نردّ خلال يوم عمل", tone = "success" }
actions = [{ name = "احجز مكالمة", url = "#form" }]

[[extra.blocks]]
type = "facts"
title = "طرق التواصل معنا"
items = [
  { label = "البريد الإلكتروني", value = "hello@souk.example", url = "mailto:hello@souk.example" },
  { label = "الهاتف", value = "+20 2 2555 0100", url = "tel:+20225550100" },
  { label = "الصحافة", value = "press@souk.example", url = "mailto:press@souk.example" },
  { label = "في أماكن أخرى", value = "[GitHub](https://github.com/ArabesqueLabs) · [Mastodon](https://example.social/@souk)" },
]

[[extra.blocks]]
type = "form"
id = "form"
title = "اكتب لنا"
lede = "أخبرنا عمّ تكتب، وسنوصله إلى الشخص المناسب."
fields = [
  { name = "name", label = "اسمك", error = "أدخل اسمك" },
  { name = "email", label = "البريد الإلكتروني", type = "email", hint = "لن نستخدمه إلا للرد.", error = "أدخل بريدك الإلكتروني" },
  { name = "topic", label = "الموضوع", type = "select", options = ["سؤال", "طلب", "متجر جديد", "أمر آخر"], error = "اختر موضوع رسالتك" },
  { name = "message", label = "الرسالة", type = "textarea", error = "أدخل رسالتك" },
  { name = "phone", label = "رقم الهاتف", type = "tel", optional = true },
]

[[extra.blocks]]
type = "offices"
title = "أين نحن"
items = [
  { name = "القاهرة", address = """
      12 شارع طلعت حرب
      وسط البلد، القاهرة 11511
      مصر""", hours = "من الأحد إلى الخميس، 9 إلى 5", phone = "+20 2 2555 0100", map = { lat = 30.0478, lon = 31.2400 } },
  { name = "لندن", address = """
      3 Clerkenwell Green
      London EC1R 0DE
      المملكة المتحدة""", hours = "من الاثنين إلى الجمعة، 9 إلى 5", email = "london@souk.example", map = { lat = 51.5237, lon = -0.1057 } },
]

[[extra.blocks]]
type = "facts"
title = "الشركة"
items = [
  { label = "الاسم", value = "Souk Ltd (مثال)" },
  { label = "رقم الشركة", value = "00000000" },
  { label = "الرقم الضريبي", value = "GB 000 0000 00" },
]
+++

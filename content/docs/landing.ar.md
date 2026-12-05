+++
title = "صفحات الهبوط"
description = "واجهة، ثم أقسام بالترتيب الذي تذكرها به: الميزات، والشعارات، والأرقام، والخطوات، والشهادات، والفريق، والأسعار، والأسئلة، ودعوة إلى إجراء."
weight = 6
+++

صفحة الهبوط واجهةٌ كواجهة الصفحة الرئيسية، ثم **كتل**: أقسام من الصفحة تُذكر في بياناتها الأمامية، وتظهر بالترتيب نفسه. تملأ حقولها فقط، دون أي شيفرة قوالب. شاهد [مثالًا](@/landing.ar.md)، و[مصدره](https://github.com/ArabesqueLabs/zola-theme-arabesque/blob/main/content/landing.ar.md).

{{ <figure src="/screenshots/landing-ar.webp" alt="صفحة الهبوط المثال: واجهة على النقش، وصف من أسماء المتاجر، ثم أربع ميزات، لكل منها أيقونة وعنوان وسطر." caption="[المثال](@/landing.ar.md): واجهة، ثم كتلتا `logos` و`features`." width={1200} height={1100} /> }}

```toml
+++
title = "سوق"
description = "مقدمة الواجهة، إن لم تكن لها مقدمة خاصة."
template = "landing.html"

[extra.hero]
eyebrow = "للمتاجر الصغيرة"
title = "أدِر متجرًا صغيرًا بلا منصّة"
actions = [
  { name = "كيف يعمل", url = "#how" },   # الأول هو الرئيسي
  { name = "أسئلة", url = "#faq" },
]

[[extra.blocks]]
type = "features"
title = "لماذا سوق"
items = [
  { icon = "file", title = "المنتجات بصيغة Markdown", text = "ملف لكل منتج." },
]

[[extra.blocks]]
type = "content"   # هنا يُوضع الـ Markdown الذي تحت +++
+++

Markdown عادي.
```

يصلح `landing.html` لصفحة أو لقسم (`_index.md`). ويأخذ `[extra.hero]` مفاتيح واجهة الصفحة الرئيسية نفسها، و`pattern = false` لواجهة بلا نقش. وإن لم تكن هناك كتل، فإن Markdown الصفحة يلي الواجهة.

والصفحة الرئيسية تأخذ الكتل كذلك: اذكرها في `content/_index.md`، فتحلّ محل محتواها المعتاد وآخر المقالات (أضف كتلتي `content` و`latest` للإبقاء عليهما).

## ما تأخذه كل كتلة

```toml
[[extra.blocks]]
type = "steps"
id = "how"                 # للربط بها: #how
eyebrow = "كيف يعمل"       # كلمات قليلة فوق العنوان
title = "ثلاث خطوات"
lede = "جملة تحت العنوان، بصيغة *Markdown*."
```

الأربعة كلها اختيارية. وكل حقل نصي يقبل Markdown. والنوع الذي لا يعرفه القالب يُتخطّى، فالخطأ الإملائي يُخفي الكتلة ولا يُعطّل البناء.

## الكتل

| النوع | ما تعرضه | عناصرها |
|---|---|---|
| `content` | Markdown الصفحة، أو `text` الخاص بالكتلة | لا شيء |
| `latest` | آخر صفحات قسم | `section = "blog/_index.md"`، `count = 5` |
| `features` | ما يفعله، بقدر ما يتّسع الصف | `icon` أو `image`، `title`، `text`، `url` |
| `logos` | من يستخدمه، بلون واحد | `name`، `image`، `url` (بلا صورة: الاسم) |
| `stats` | من رقمين إلى أربعة | `value`، `label`، `note` |
| `steps` | مراحل مرقّمة | `title`، `text` |
| `testimonials` | ما قاله الناس | `text`، `name`، `role`، `image` |
| `faq` | أسئلة، وأجوبتها مطويّة | `question`، `answer` |
| `cta` | دعوة إلى إجراء، على النقش | `actions = [{ name, url }]` |
| `pricing` | خطط، مع مفتاح بين الشهري والسنوي | `name`، `description`، `monthly` و`yearly` (أو `price`، مع `per`)، `features`، `action = { name, url }`، `featured`، `ribbon`؛ و`yearly_note` على الكتلة |
| `team` | أشخاص، بطاقة لكل منهم | `name`، `role`، `text`، `image` (أو `initials`، `tint`)، `links = [{ name, url }]` |
| `timeline` | ما حدث، بالترتيب، على خط | `time`، `title`، `place`، `text`، `current` |
| `facts` | تسميات وقيم، في صفوف | `label`، `value`، `url` |
| `skills` | مجموعات من الوسوم | `name`، `items = ["…"]` |
| `offices` | أماكن للزيارة، مع خريطة عند الطلب | `name`، `address`، `hours`، `phone`، `email`، `map = { lat, lon, zoom }` |
| `form` | نموذج، يُرسل إلى خدمة نماذج | `fields`؛ انظر [صفحات التواصل والسيرة الذاتية](@/docs/pages.ar.md#forms) |

الـ `icon` واحدة من أيقونات نظام التصميم: `arrow`، `board`، `calendar`، `check`، `copy`، `edit`، `external`، `file`، `info`، `language`، `mail`، `search`، `settings`، وغيرها في `static/arabesque/icons.svg`. ولغيرها، استخدم `image`.

### التسعير والفريق

{{ <figure src="/screenshots/pricing-yearly-ar.webp" alt="ثلاث خطط جنبًا إلى جنب، والمفتاح على «سنويًا»: البداية بـ 90 $ في السنة، والمحترف بـ 290 $ وعليه «موصى به»، والأسواق بـ«لنتحدّث»." caption="كتلة `pricing`، والأسعار السنوية." width={1200} height={771} /> }}

الخطة التي لها سعر `monthly` وسعر `yearly` معًا تحصل على المفتاح فوق الخطط؛ ويعمل دون نص برمجي. والخطة ذات السعر الواحد `price` («مجانًا»، «لنتحدّث») تعرضه في الحالتين. وتُميَّز الخطة `featured` بـ«موصى به»، أو بشريطها `ribbon`، ويكون زرّها هو الرئيسي.

```toml
[[extra.blocks]]
type = "pricing"
yearly_note = "شهران مجانًا"
items = [
  { name = "البداية", monthly = "9 $", yearly = "90 $", features = ["متجر واحد"], action = { name = "ابدأ", url = "/signup/" } },
  { name = "المحترف", monthly = "29 $", yearly = "290 $", featured = true, features = ["خمسة متاجر"], action = { name = "ابدأ", url = "/signup/" } },
  { name = "الأسواق", price = "لنتحدّث", action = { name = "تواصل معنا", url = "@/contact.md" } },
]
```

{{ <figure src="/screenshots/team-ar.webp" alt="ثلاثة أشخاص، لكل منهم الأحرف الأولى من اسمه في دائرة ملوّنة، واسمه، ودوره بلون التمييز، وسطر عنه." caption="كتلة `team`، بالأحرف الأولى مكان الصور." width={1200} height={417} /> }}

ومن لا صورة له يحصل على الأحرف الأولى من اسمه، على إحدى درجات ألوان نظام التصميم، بالتناوب.

العناصر قائمة من الجداول. وللعناصر الكثيرة أو الطويلة، فالصيغة الأخرى في TOML أسهل قراءة:

```toml
[[extra.blocks]]
type = "testimonials"
title = "ماذا يقول الناس"

[[extra.blocks.items]]
text = "توقّفنا عن الدفع مقابل ميزات لم نستخدمها قط."
name = "هدى منصور"
role = "تمور نخلة"

[[extra.blocks.items]]
text = "الصفحات العربية تُقرأ بجودة الإنجليزية."
name = "عمر الخطيب"
role = "بلاط زليج"
```

+++
title = "صفحات التواصل والسيرة الذاتية"
description = "قالبان مصنوعان من الكتل تحت ترويسة بسيطة: صفحة تواصل، لشخص أو لشركة، وسيرة ذاتية تُطبع. ونماذج، تُرسل إلى خدمة نماذج."
weight = 7
+++

`contact.html` و`resume.html` صفحتان مصنوعتان من [الكتل](@/docs/landing.ar.md)، كصفحة الهبوط، تحت ترويسة بسيطة مكان الواجهة. وما تعرضه الصفحة يتبع ما تملؤه: صفحة تواصل الشخص وصفحة تواصل الشركة هما القالب نفسه.

## الترويسة

يأخذ كلاهما هذه، تحت `[extra]`، وكلها اختيارية:

```toml
[extra]
image = "me.jpg"          # صورة: بجانب الصفحة إن كانت مجلّدًا، وإلا في static/
initials = "ل ح"          # دون صورة، في دائرة (tint = "teal"، "blue"، …)
status = { text = "متاح للعمل", tone = "success" }   # success أو warning أو danger أو info
actions = [{ name = "احجز مكالمة", url = "https://cal.com/you" }]   # الأول هو الرئيسي
links = [
  { name = "you@example.com", url = "mailto:you@example.com", icon = "mail" },
  { name = "GitHub", url = "https://github.com/you", icon = "github" },
]
pdf = "you.pdf"           # زر «نزّل بصيغة PDF»
```

و`title` الصفحة و`description` هما عنوانها ومقدمتها.

## صفحة تواصل

{{ <figure src="/screenshots/contact-ar.webp" alt="صفحة التواصل: ترويستها بحالة، «نردّ خلال يوم عمل»، وزر «احجز مكالمة»؛ ثم «طرق التواصل معنا» صفوفًا من تسمية ورابط؛ ثم بداية نموذج." caption="[المثال](@/contact.ar.md): ترويسة، ثم `facts`، ثم `form`." width={1200} height={1300} /> }}

```toml
+++
title = "تواصل مع «سوق»"
description = "نردّ خلال يوم عمل."
template = "contact.html"

[extra]
status = { text = "نردّ خلال يوم عمل", tone = "success" }

[[extra.blocks]]
type = "facts"            # طرق التواصل
title = "طرق التواصل معنا"
items = [
  { label = "البريد الإلكتروني", value = "hello@souk.example", url = "mailto:hello@souk.example" },
  { label = "الهاتف", value = "+20 2 2555 0100", url = "tel:+20225550100" },
]

[[extra.blocks]]
type = "form"
title = "اكتب لنا"
fields = [
  { name = "name", label = "اسمك" },
  { name = "email", label = "البريد الإلكتروني", type = "email" },
  { name = "message", label = "الرسالة", type = "textarea" },
]

[[extra.blocks]]
type = "offices"
title = "أين نحن"
items = [
  { name = "القاهرة", address = """
      12 شارع طلعت حرب
      القاهرة 11511، مصر""", hours = "من الأحد إلى الخميس، 9 إلى 5", map = { lat = 30.0478, lon = 31.2400 } },
]
+++
```

وللشخص، احذف المكاتب، وربما النموذج: كتلة `facts` بطرق التواصل، وحالة، ورابط لحجز مكالمة، كثيرًا ما تكفي. وللشركة، أضف كتلة `facts` أخرى ببياناتها المسجّلة. وفي [المثال](@/contact.ar.md) كل ذلك.

{{ <figure src="/screenshots/offices-ar.webp" alt="بطاقتا مكتبين، القاهرة ولندن: لكل منهما عنوان، وساعات عمل، ورقم هاتف أو بريد؛ وخريطة القاهرة معروضة، وفي بطاقة لندن زر «اعرض الخريطة» ورابط إلى OpenStreetMap." caption="كتلة `offices`، وخريطة القاهرة معروضة." width={1200} height={938} /> }}

لا تُحمَّل خريطة المكتب مع الصفحة. فبطاقته تربط إلى OpenStreetMap، ومع النص البرمجي، فيها زر يعرض الخريطة في الصفحة، من OpenStreetMap، حين يطلبها أحد فقط.

## النماذج {#forms}

ترسل كتلة النموذج ما يكتبه الناس إلى حيث يقول `[extra.forms]` في `config.toml`: عنوان خدمة نماذج، ترسله إليك بالبريد، أو صفحة من موقعك.

```toml
[extra.forms]
action = "https://formspree.io/f/abcdwxyz"   # Formspree أو Basin أو Getform…
method = "post"
honeypot = "_gotcha"   # حقل مخفي تملؤه الروبوتات، فتميّزها الخدمة
```

ولـ Netlify Forms، اضبط `netlify = true` و`honeypot = "bot-field"`، دون `action`. ويمكن للكتلة أن تسمّي `action` خاصًا بها، لنموذج يذهب إلى مكان آخر. وإن لم يكن هذا ولا ذاك، يتوقف البناء ويذكر أي صفحة فيها نموذج لا وجهة له.

يأخذ كل حقل `name` (ما تستلمه الخدمة)، و`label`، و:

| المفتاح | وظيفته |
|---|---|
| `type` | `text` (الافتراضي)، `email`، `tel`، `url`، `number`، `textarea`، `select` أو `checkbox` |
| `optional` | `true` لحقل يمكن تركه فارغًا؛ وتقول تسميته «(اختياري)» |
| `hint` | سطر تحت التسمية، للمساعدة |
| `options` | خيارات `select` |
| `error` | الرسالة حين يُترك فارغًا، مكان «أدخل …» |
| `autocomplete` | ما يستطيع المتصفح ملأه؛ ولحقول `email` و`tel` و`url`، وللحقل المسمّى `name`، قيمها مسبقًا |

و`hidden = { _subject = "من صفحة التواصل" }` على الكتلة يرسل حقولًا كما هي، و`submit` يسمّي زرّها.

{{ <figure src="/screenshots/form-errors-ar.webp" alt="النموذج مُرسلًا فارغًا: صندوق في الأعلى، «هناك مشكلة»، يذكر أربعة أخطاء روابطَ؛ وكل حقل محاط بالأحمر، وخطؤه فوقه." caption="مُرسلًا فارغًا: الأخطاء في الأعلى، وبجانب كل حقل." width={1200} height={1303} /> }}

مع النص البرمجي، يُفحص النموذج حين يُرسل، كما تُفحص نماذج GOV.UK: يُذكر كل خطأ في الأعلى، رابطًا إلى حقله، ويُذكر ثانية بجانب الحقل. ودونه، يفحص المتصفح الحقول المطلوبة بنفسه.

## سيرة ذاتية

{{ <figure src="/screenshots/resume-ar.webp" alt="سيرة ذاتية: الأحرف الأولى في دائرة بجانب الاسم، وسطر عنها، وحالة، وزر «نزّل بصيغة PDF» وثلاثة روابط؛ ثم ملخّص؛ ثم «الخبرة» خطًا زمنيًا." caption="[المثال](@/resume/index.ar.md)." width={1200} height={1500} /> }}

```toml
+++
title = "لينا حداد"
description = "مصمّمة في القاهرة."
template = "resume.html"

[extra]
initials = "ل ح"
pdf = "lina-haddad-ar.pdf"
links = [{ name = "lina@example.com", url = "mailto:lina@example.com", icon = "mail" }]

[[extra.blocks]]
type = "content"          # ملخّص: الـ Markdown تحت +++

[[extra.blocks]]
type = "timeline"
title = "الخبرة"
items = [
  { time = "2022 حتى الآن", title = "مصمّمة رئيسية", place = "سوق، القاهرة", current = true, text = "ما فعلتِه، وما نتج عنه." },
]

[[extra.blocks]]
type = "skills"
title = "المهارات"
items = [{ name = "التصميم", items = ["الواجهات", "أنظمة التصميم"] }]

[[extra.blocks]]
type = "facts"
title = "اللغات"
items = [{ label = "العربية", value = "اللغة الأم" }, { label = "الإنجليزية", value = "بطلاقة" }]
+++
```

تُطبع السيرة الذاتية دون ترويسة الموقع وتذييله وأزراره، وتُبقي كل وظيفة في صفحة واحدة. ولصنع ملفها بصيغة PDF، اطبعها من المتصفح إلى PDF، وضع الملف بجانب الصفحة. وملف PDF [للمثال](@/resume/index.ar.md) هو الصفحة، مطبوعة.

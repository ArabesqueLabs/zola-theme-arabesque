+++
title = "سوق"
description = "متجر على هيئة موقع ثابت: المنتجات بصيغة Markdown، والسلّة في المتصفح، والدفع عبر رابط."
template = "landing.html"

[extra.hero]
eyebrow = "صفحة هبوط، على سبيل المثال"
title = "أدِر متجرًا صغيرًا بلا منصّة"
actions = [
  { name = "كيف يعمل", url = "#how" },
  { name = "أسئلة", url = "#faq" },
]

[[extra.blocks]]
type = "logos"
lede = "متاجر تبيع بهذه الطريقة:"
items = [
  { name = "نخلة" },
  { name = "قهوة وشركاه" },
  { name = "زليج" },
  { name = "بيت" },
]

[[extra.blocks]]
type = "features"
eyebrow = "لماذا سوق"
title = "كل ما يحتاجه متجر صغير، ولا شيء أكثر"
items = [
  { icon = "file", title = "المنتجات بصيغة Markdown", text = "ملف لكل منتج، فيه سعره وصوره." },
  { icon = "language", title = "بلغتين", text = "العربية والإنجليزية، ومن اليمين إلى اليسار كذلك." },
  { icon = "check", title = "الدفع عبر رابط", text = "صفحات دفع من المزوّد الذي تستخدمه أصلًا." },
  { icon = "settings", title = "لا شيء لتشغّله", text = "موقع ثابت: لا خادم، ولا قاعدة بيانات، ولا تحديثات." },
]

[[extra.blocks]]
type = "stats"
items = [
  { value = "3 ث", label = "للبناء", note = "لمئة منتج" },
  { value = "0", label = "خوادم" },
  { value = "2", label = "لغتان", note = "والمزيد بجدول لكل لغة" },
]

[[extra.blocks]]
type = "steps"
id = "how"
eyebrow = "كيف يعمل"
title = "من مجلّد إلى متجر في ثلاث خطوات"
items = [
  { title = "اكتب", text = "أضف المنتج ملفَّ Markdown في `content/products/`." },
  { title = "اربط", text = "الصق رابط الدفع الخاص به من مزوّدك." },
  { title = "انشر", text = "ابنِ الموقع، وضعه في أي مكان يقدّم الملفات." },
]

[[extra.blocks]]
type = "content"

[[extra.blocks]]
type = "testimonials"
eyebrow = "ماذا يقول الناس"
title = "متاجر صغيرة، وأعباء أقل"
items = [
  { text = "توقّفنا عن الدفع مقابل ميزات لم نستخدمها قط. صار المتجر مجرّد ملفات.", name = "هدى منصور", role = "تمور نخلة" },
  { text = "الصفحات العربية تُقرأ بجودة الإنجليزية، وهذا ما لم تمنحنا إياه أي منصّة.", name = "عمر الخطيب", role = "بلاط زليج" },
  { text = "أحدّث الأسعار من هاتفي، في ملف نصي. هذه هي الإدارة كلها.", name = "سارة نوري", role = "قهوة وشركاه" },
]

[[extra.blocks]]
type = "team"
eyebrow = "من يصنعه"
title = "تعرّف على الفريق"
items = [
  { name = "هدى منصور", role = "المؤسِّسة", text = "أسّست «سوق» لتبيع تمور عائلتها." },
  { name = "عمر الخطيب", role = "مهندس", text = "يُبقي المتاجر سريعة، في الاتجاهين." },
  { name = "سارة نوري", role = "التصميم", text = "ترسم الصفحات، والنقش خلفها." },
]

[[extra.blocks]]
type = "pricing"
id = "pricing"
eyebrow = "الأسعار"
title = "ادفع مقابل المتاجر التي تديرها"
yearly_note = "شهران مجانًا"
items = [
  { name = "البداية", description = "لمتجر واحد", monthly = "9 $", yearly = "90 $", features = ["متجر واحد", "باللغتين", "روابط الدفع"], action = { name = "ابدأ بالبداية", url = "#faq" } },
  { name = "المحترف", description = "لعمل صغير", monthly = "29 $", yearly = "290 $", featured = true, features = ["خمسة متاجر", "نطاقاتك الخاصة", "مساعدة بالبريد"], action = { name = "ابدأ بالمحترف", url = "#faq" } },
  { name = "الأسواق", description = "لمجموعة متاجر", price = "لنتحدّث", features = ["متاجر بقدر ما تحتاج", "مكالمة للإعداد"], action = { name = "تواصل معنا", url = "@/contact.md" } },
]

[[extra.blocks]]
type = "faq"
id = "faq"
title = "أسئلة"
items = [
  { question = "هل أحتاج إلى معرفة البرمجة؟", answer = "ليس أكثر من كتابة Markdown. القالب يتكفّل بالباقي." },
  { question = "إلى أين يذهب المال؟", answer = "إلى مزوّد الدفع مباشرة. لا يراه «سوق» أبدًا." },
  { question = "هل أستطيع البيع بلغة واحدة فقط؟", answer = "نعم. احذف ملفات اللغة الأخرى، فيختفي رابطها." },
]

[[extra.blocks]]
type = "cta"
title = "افتح متجرك في عطلة هذا الأسبوع"
lede = "«سوق» مثال، أما القالب فحقيقي. اصنع منه صفحة الهبوط الخاصة بك."
actions = [
  { name = "اقرأ مصدر صفحة الهبوط", url = "https://github.com/ArabesqueLabs/zola-theme-arabesque/blob/main/content/landing.ar.md" },
  { name = "شاهد المشاريع", url = "@/projects/_index.md" },
]
+++

## كلمة من صاحب المتجر

هذا الجزء Markdown عادي، تحت الترويسة. الكتلة من نوع `content` تضعه حيث تُذكر بين الكتل الأخرى: هنا، بين الخطوات وما يقوله الناس.

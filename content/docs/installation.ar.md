+++
title = "التثبيت"
description = "أضف القالب إلى موقع Zola، وشاهده يعمل في دقيقة."
weight = 1
+++

يحتاج القالب إلى Zola بالإصدار 0.23 أو أحدث. وكل ما يستخدمه غير ذلك موجود فيه: أوراق أنماط نظام التصميم، وخطوطه، وأدواته.

## أضف القالب

في مجلد موقعك، أضف القالب وحدةً فرعية في Git، لتحدّثه متى شئت:

{{ <command text="git submodule add https://github.com/ArabesqueLabs/zola-theme-arabesque.git themes/arabesque" /> }}

ولتبقى على إصدار بعينه بدل ما في الفرع الرئيسي للقالب، انتقل إلى وسمه:

{{ <command text="git -C themes/arabesque checkout v0.2.0" /> }}

ويذكر [سجلّ التغييرات](https://github.com/ArabesqueLabs/zola-theme-arabesque/blob/main/CHANGELOG.md) ما تغيّر في كل إصدار، وما تفعله حين تنتقل إليه.

أو نزّله إلى `themes/arabesque`. ثم سمِّه في ملف `config.toml`:

{% <code caption="config.toml"> %}
```toml
theme = "arabesque"

[markdown]
bottom_footnotes = true

[markdown.highlighting]
light_theme = "arabesque-light"
dark_theme = "arabesque-dark"
extra_themes = ["themes/arabesque/highlighting/arabesque-light.json", "themes/arabesque/highlighting/arabesque-dark.json"]
add_color_scheme = false
```
{% </code> %}

يجمع `bottom_footnotes` الحواشي في أسفل الصفحة، ولكل منها رابط يعود إلى حيث ذُكرت؛ ودونه، يضيف نص القالب البرمجي هذه الروابط. (وإن كان في `config.toml` جدول `[markdown]` أصلًا، فأضف السطر إليه.) ويلوّن الجزء الأخير الشيفرة بألوان نظام التصميم، في المظهرين الفاتح والداكن، كما يختار زر المظهر (ويترك `add_color_scheme = false` ذلك للقالب). ودونه، يلوّن نص القالب البرمجي بنفسه اللغات التي يعرفها (HTML وCSS وJavaScript وJSON والصدفة).

## شاهده يعمل

{{ <command text="zola serve" /> }}

{{ <figure src="/screenshots/home-light-ar.webp" alt="الصفحة الرئيسية للعرض التجريبي: الترويسة، والواجهة على النقش بعنوان ومقدمة وروابط، وآخر المقالات تحتها." caption="ما يعرضه `zola serve`: الواجهة، ثم آخر المقالات." width={1200} height={750} /> }}

افتح العنوان الذي يطبعه. تعرض الصفحة الرئيسية ملف `content/_index.md` مع الواجهة، ثم أحدث المقالات من `content/blog/`. وبعد ذلك أضف قائمة وتذييلًا ولغة ثانية: راجع [الإعداد](@/docs/configuration.ar.md).

{% <notice kind="success" title="جرّب العرض التوضيحي أولًا"> %}
مستودع القالب هو هذا الموقع نفسه. انسخه وشغّل `zola serve` فيه لترى كل القوالب، بالعربية والإنجليزية.
{% </notice> %}

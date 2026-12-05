+++
title = "Installation"
description = "Add the theme to a Zola site, and see it working in a minute."
weight = 1
+++

The theme needs Zola 0.23 or later. Everything else it uses is in the theme: the design system's CSS, its fonts and its helpers.

## Add the theme

In your site's directory, add the theme as a Git submodule, so you can update it when you choose:

{{ <command text="git submodule add https://github.com/ArabesqueLabs/zola-theme-arabesque.git themes/arabesque" /> }}

To stay on a version rather than whatever the theme's main branch has, check out its tag:

{{ <command text="git -C themes/arabesque checkout v0.2.0" /> }}

The [changelog](https://github.com/ArabesqueLabs/zola-theme-arabesque/blob/main/CHANGELOG.md) says what changed in each version, and what to do when you move to it.

Or download it into `themes/arabesque`. Then name it in your `config.toml`:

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

`bottom_footnotes` gathers footnotes at the foot of the page, each with a link back to where it's cited; without it, the theme's script adds those links. (If your `config.toml` has a `[markdown]` table already, add the line to it.) The last part colours code with the design system's syntax roles, in light and dark, as the theme button says (`add_color_scheme = false` leaves that to the theme). Without it, the theme's script colours the languages it knows (HTML, CSS, JavaScript, JSON and the shell) itself.

## See it working

{{ <command text="zola serve" /> }}

{{ <figure src="/screenshots/home-light.webp" alt="The demo's home page: the header, the hero on the pattern with a title, a lede and links, and the latest posts below." caption="What `zola serve` shows: the hero, then the latest posts." width={1200} height={750} /> }}

Open the address it prints. The home page shows your `content/_index.md` with the hero, then the latest posts from `content/blog/`. Add a menu, a footer and a second language next: see [Configuration](@/docs/configuration.md).

{% <notice kind="success" title="Try the demo first"> %}
The theme's repository is this site. Clone it and run `zola serve` in it to see every template, in English and Arabic.
{% </notice> %}

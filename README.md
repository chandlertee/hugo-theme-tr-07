# TR-07

A Hugo theme that looks like a red and silver pocket cassette player. Posts are numbered tracks on side A and side B, and the tape winds from one reel to the other as you read.

![The demo's home page: a red player with a silver edge and a pill-shaped tape window, above two numbered track lists](images/screenshot.png)

I started it in February 2025 and finished it in December 2026. The name is made up.

## Features

- **Track lists.** The home page lists your latest posts as numbered tracks, one section per side. A site with one section gets both sides.
- **A tape window that shows your place.** On a desktop, it sits beside each post and winds as you scroll.
- **Light and dark.** Follows the reader's system. A switch in the header picks Auto, Dark or Light and remembers it, with no flash on load.
- **Hardware in the header, plain page for reading.** Body text is 18px Helvetica in a 630px column.
- **Contents list, heading links, related posts, older and newer links, pagination, RSS, 404.**
- **Code** with highlighting, line numbers and a copy button.
- **GitHub-style alerts,** which can fold.
- **Series** that list in order and say which track each post is.
- **SEO basics.** Descriptions, canonical URLs, per-page `noindex`, and Hugo's Open Graph, Twitter card and schema templates. Google Analytics if you set an ID.
- **Accessible.** Works by keyboard and without JavaScript, respects reduced motion and Windows high contrast, and prints clean.
- **Translatable.** All the interface text is in `i18n/`, and sites with more than one language get a switcher.

## Install

Needs Hugo 0.146.0 or later. The standard edition is enough.

As a Git submodule:

```sh
git submodule add https://github.com/chandlertee/hugo-theme-tr-07.git themes/hugo-theme-tr-07
```

Then in `hugo.toml`:

```toml
theme = "hugo-theme-tr-07"
```

Or as a Hugo module (needs Go). Run `hugo mod init github.com/you/site` once, then add:

```toml
[module]
  [[module.imports]]
    path = "github.com/chandlertee/hugo-theme-tr-07"
```

## Configure

These are the defaults, except for the example text and menus:

```toml
[params]
  description = "Shown on the home page, and used as its meta description."
  mainSections = ["posts"]
  favicon = "favicon.svg"      # path under static/

[params.tr07]
  tagline = "Top left of the home page"
  sides = []                   # sections on the home page; empty uses mainSections
  tracks = 8                   # tracks per side
  toc = true                   # contents list beside each post
  headingAnchors = true        # a # link after each heading
  related = true               # up to three related posts under each post
  prevNext = true              # older and newer links under each post
  dateFormat = "Jan 2, 2006"   # any Go time layout

[[menus.main]]                 # the buttons in the header
  name = "Posts"
  pageRef = "/posts"
  weight = 10

[[menus.social]]               # links in the footer, with rel="me"
  name = "GitHub"
  url = "https://github.com/you"
  weight = 10
```

For a longer introduction on the home page, write it in `content/_index.md`. It replaces the description there.

### Front matter

| Key | Does |
| --- | --- |
| `description` | Shown under the title in lists, and used as the meta description. |
| `toc` | `false` to hide the contents list. It needs at least two headings. |
| `related` | `false` to hide related posts. |
| `prevNext` | `false` to hide the older and newer links. |
| `coverAlt` | Alt text for the cover: a page bundle image with `cover` or `feature` in its name. |
| `images` | Share images, if there's no cover. |
| `lastmod` | Shown as "updated" when it's a later day than `date`. |
| `noindex` | `true` to ask search engines to skip the page. |

### Series

```toml
capitalizeListTitles = false   # keep names as you typed them

[taxonomies]
  tag = "tags"
  series = "series"
```

Any taxonomy you add shows up under each post. One called `series` also lists its posts oldest first and numbers them.

### Colors and fonts

Every color, font and width is a CSS variable at the top of [`assets/css/tr-07.css`](assets/css/tr-07.css). Override them in `assets/css/custom.css` in your site. For a blue player:

```css
:root {
  --red: light-dark(#1d4f91, #173f74);
  --red-2: light-dark(#123765, #0f2b50);
  --link: light-dark(#1a4a8a, #8fbcff);
}
```

The colors use `light-dark()`, which browsers have supported since May 2024.

For scripts or anything else, create `layouts/_partials/extend-head.html` or `extend-footer.html` in your site.

## Run the demo

```sh
cd exampleSite
hugo server --themesDir ../..
```

The theme's folder has to be named `hugo-theme-tr-07`.

## Credits

- Radio Stars and NK57 Monospace by Raymond Larabie, CC0. See [`assets/fonts/LICENSE.md`](assets/fonts/LICENSE.md).
- The demo photo is one of my own film scans.

## License

MIT

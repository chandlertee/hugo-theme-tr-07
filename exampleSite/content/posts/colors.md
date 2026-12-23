+++
title = "Repaint it"
description = "Change the colors, the fonts and the width of the page."
date = 2026-12-19T09:00:00-06:00
tags = ["setup", "design"]
series = ["Setting up TR-07"]
+++

Every color is a CSS variable. Make a file at `assets/css/custom.css` in your site and the theme loads it after its own.

## A blue one

```css
:root {
  --red: light-dark(#1d4f91, #173f74);
  --red-2: light-dark(#123765, #0f2b50);
  --link: light-dark(#1a4a8a, #8fbcff);
}
```

The first color in each pair is for light mode and the second is for dark.

## Fonts and width

```css
:root {
  --sans: Charter, Georgia, serif;
  --column: 680px;
}
```

## Your own scripts

Create `layouts/_partials/extend-head.html` or `layouts/_partials/extend-footer.html` in your site. The theme puts them at the end of `<head>` and `<body>`.

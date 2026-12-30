+++
title = "Repaint it"
description = "Change the colors, the fonts and the width of the page."
date = 2026-12-19T09:00:00-06:00
tags = ["setup", "design"]
series = ["Setting up TR-07"]
+++

Every color is a CSS variable. Make a file at `assets/css/custom.css` in your site and the theme loads it after its own.

## An amber tube

```css
:root {
  --glow: #ffb84d;
  --tube: #120a02;
  --tube-2: #40290a;
  --code-mute: #c2935a;
  --code-key: #ffe0a8;
  --code-string: #fff3dc;
}
```

That changes the tube and the code blocks.

## Different plastic

```css
:root {
  --case: light-dark(#d9dcdf, #3a3d41);
  --case-2: light-dark(#a9aeb3, #232529);
  --bg: light-dark(#c3c7cb, #17181a);
}
```

That one is silver. `light-dark()` takes the light mode color first and the dark mode color second.

## Fonts and width

```css
:root {
  --sans: Charter, Georgia, serif;
  --column: 720px;
}
```

## Your own scripts

Create `layouts/_partials/extend-head.html` or `layouts/_partials/extend-footer.html` in your site. The theme puts them at the end of `<head>` and `<body>`.

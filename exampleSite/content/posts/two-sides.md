+++
title = "Side A and side B"
description = "Choose what goes on each side of the home page."
date = 2026-12-18T09:00:00-06:00
tags = ["setup"]
series = ["Setting up TR-07"]
+++

The home page is a tape with a track list on each side. This demo has posts on side A and notes on side B.

## Pick your sides

By default the sides are your site's `mainSections`, in order. To use something else, name the sections:

```toml
[params.tr07]
  sides = ["posts", "notes"]
  tracks = 8
```

`tracks` is how many show up on each side. When a section has more than that, a link to the rest appears under the list.

## Only have posts?

One section still gets both sides. The newest half goes on side A, the rest on side B, and the numbers carry on across.

## More than two

Name three or four sections and you get sides C and D, the way a double album would.

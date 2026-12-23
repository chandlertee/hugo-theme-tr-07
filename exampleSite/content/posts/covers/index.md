+++
title = "Photos and covers"
description = "Put a photo above a post, or in the middle of one."
date = 2026-12-22T09:00:00-06:00
tags = ["writing", "photos"]
coverAlt = "A panoramic film frame of a building with EASTEND signage and cars parked in front"
+++

Put an image with `cover` or `feature` in its name next to a post's `index.md` and it shows up above the post. Hugo's share cards pick it up too. Describe it with `coverAlt` in the front matter.

The one above is one of my film scans, sprocket holes and all.

## In the middle of a post

Use plain Markdown, or Hugo's `figure` shortcode when you want a caption:

{{< figure src="images/east-end.jpg" alt="The same film frame, with frame numbers along the edge" caption="Fuji 200, with the film edge left in." >}}

Images from the post's folder or from `assets/` get their width and height set, so the page doesn't jump while they load.

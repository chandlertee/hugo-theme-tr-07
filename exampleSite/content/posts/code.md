+++
title = "Code on the tube"
description = "Highlighting, line numbers and a copy button."
date = 2026-12-20T09:00:00-06:00
tags = ["writing"]
+++

Code goes on the green tube in both modes. Each block shows its language and has a copy button.

## Highlighting

```go
package main

import "fmt"

// Side is one side of a tape.
type Side struct {
	Letter string
	Tracks []string
}

func main() {
	a := Side{Letter: "A", Tracks: []string{"Cassette futurism", "Load the tape"}}
	for i, t := range a.Tracks {
		fmt.Printf("%s%d %s\n", a.Letter, i+1, t)
	}
}
```

## Line numbers and marked lines

```js {linenos=true, hl_lines=[2]}
// A reel's area, not its radius, grows evenly as tape winds on.
const radius = (from, to, p) => Math.sqrt(from ** 2 + (to ** 2 - from ** 2) * p);
```

The copy button leaves the line numbers behind.

## Inline

Set `linenos` in the fence, or use `markup.highlight` in your site config to turn numbers on everywhere.

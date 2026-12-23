+++
title = "Load the tape"
description = "Install TR-07 as a submodule or a Hugo module."
date = 2026-12-17T09:00:00-06:00
tags = ["setup"]
series = ["Setting up TR-07"]
+++

You need Hugo 0.146.0 or later. The standard edition is enough.

## As a submodule

```sh
git submodule add https://github.com/chandlertee/hugo-theme-tr-07.git themes/hugo-theme-tr-07
```

Then point your site at it:

```toml
theme = "hugo-theme-tr-07"
```

## As a Hugo module

This one needs Go installed. Run `hugo mod init` once with your site's address, then add the theme:

```toml
[module]
  [[module.imports]]
    path = "github.com/chandlertee/hugo-theme-tr-07"
```

## Press play

```sh
hugo server
```

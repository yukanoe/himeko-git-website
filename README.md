<img src="images/emblem.svg" alt="" width="96" height="96">

# HimekoGit website

The homepage of [HimekoGit](https://github.com/yukanoe/himeko-git), served by GitHub Pages at
<https://himekogit.yukanoe.org>.

Plain HTML and CSS with no build step: `index.html`, `style.css`, and `download.js`, which points
the main Download button at the visitor's system. The download links use
`releases/latest/download/<file>`, so a new release needs no change here.

Preview it locally:

```sh
python -m http.server 8000
```

## Setup

1. DNS: a `CNAME` record `himekogit` → `yukanoe.github.io`.
2. Verify `himekogit.yukanoe.org` under the organization's Settings › Pages, so no other account can
   take the domain.
3. In this repository: Settings › Pages › Deploy from a branch, `main`, `/ (root)`. The `CNAME`
   file sets the custom domain; turn on **Enforce HTTPS** once the certificate is ready.

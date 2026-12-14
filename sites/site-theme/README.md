# Arxila site theme

The [Hugo](https://gohugo.io) theme of the websites of Arxila OSS projects (such as <https://aiplam.arxila.io>), so
that they look like [arxila.io](https://arxila.io) and like each other: its colors, type and boxes, with what
documentation pages need besides (a header, a menu of pages, a table of contents, code, tables, alerts, diagrams).

It is made for sites that **present the Markdown documentation of a repository**: the repository keeps every page,
readable on GitHub as it is, and the site only presents it. So the theme reads plain Markdown, as GitHub does: no
front matter, relative links between `.md` files, GitHub's heading anchors, alerts and Mermaid diagrams.

## Using it

It is a Hugo module, `arxila.io/site-theme` (this folder of `arxila/arxila-org`). In a site's `hugo.toml`:

```toml
[module]
[[module.imports]]
path = "arxila.io/site-theme"
```

Then `hugo mod get arxila.io/site-theme@latest` pins it in the site's `go.mod` and `go.sum`. Hugo modules need Go
(1.25 or later, as the module path leads to a folder of a repository) besides Hugo (`min` in [`hugo.toml`](hugo.toml)).
A new version is taken with `hugo mod get -u arxila.io/site-theme`: nothing changes in a site until then.

To work on the theme and a site together, without releasing the theme, point the site at a local clone:

```bash
HUGO_MODULE_REPLACEMENTS="arxila.io/site-theme -> /path/to/arxila-org/sites/site-theme" hugo server
```

## Parameters

| Parameter | What it is |
|---|---|
| `title` | the project's name, in the header and in page titles |
| `params.tagline` | added to the home page's title (`aiplam: <tagline>`) |
| `params.description` | the description of pages that have no paragraph to take it from |
| `params.version` | the version the site documents, shown next to the name (set it from the release tag) |
| `params.logo` | the project's logo, shown at 32 pixels high in the header (a path under `static/`) |
| `params.favicon`, `params.faviconSVG`, `params.appleTouchIcon` | the icons (paths under `static/`) |
| `params.card` | the link preview image of pages without their own (see "Link previews") |
| `params.footer` | a line of Markdown in the footer (license, author) |
| `params.lang` | the page language (default `en`) |
| `params.repository.url` | the repository's GitHub URL: the GitHub link of the header, and links to its files |
| `params.repository.ref` | the tag or branch the site presents, for links to files (default `main`) |
| `params.repository.dir` | the repository's checkout, relative to the site (for the "This page in the repository" links) |
| `params.repository.assets` | where the repository's files are mounted in `assets` (default `_repository`) |

Menus:

- `main`: the links of the header, besides GitHub. An entry is marked as current on its page and the pages below it
  (the deepest one: a recipe marks "Cookbook", not "Docs").
- `docs`: the menu of pages at the left of documentation pages, with children (`parent`).

## Mounting a repository

The content folder must **mirror the repository**: its files at the same paths, so that links between them work as
on GitHub. Each `README.md` is its folder's page (`_index.md`). For a repository with `docs/` and `SECURITY.md`:

```toml
[[module.mounts]]
source = "content"                  # the site's own pages (its home page), as by default
target = "content"
[[module.mounts]]
source = "../project/docs"
target = "content/docs"
files = ["! **README.md"]
[[module.mounts]]
source = "../project/docs/README.md"
target = "content/docs/_index.md"
[[module.mounts]]
source = "../project/SECURITY.md"
target = "content/security.md"
[[module.mounts]]
source = "../project"               # every file, for links and images to files that are not pages
target = "assets/_repository"
```

Giving any mount of a kind replaces Hugo's default one for that kind: hence the `content` mount above. URLs can still
differ from the files' paths, with `permalinks` (for example `/:sections[1:]/:contentbasename/`, so that
`docs/cookbook/x.md` is `/cookbook/x/`). [`exampleSite/hugo.toml`](exampleSite/hugo.toml) does all of it.

## What the theme does with the Markdown

- **Titles**: the text of a page's first `#` heading; else its title (front matter, or the one Hugo gives sections).
- **Descriptions** (meta description, link previews): its front matter `description`; else its first paragraph, as
  text. A longer one than 200 characters is cut after its last full sentence within them (else at 200, with "…").
- **Links**: a relative link is resolved against the folder of the page's file, as GitHub does:
  - to a page (a `.md` file, or a `README.md` for its folder's page): that page's URL; an anchor must exist there;
  - to any other file or folder of the repository: its GitHub URL at `params.repository.ref`;
  - to nothing: the build fails, naming the page and the link.

  Absolute URLs, site paths (`/...`) and anchors of the same page are kept as they are.
- **Images** given by a relative path are published from the repository's files; a missing one fails the build.
- **Headings** get GitHub's ids (`autoHeadingIDType = "github"`), so anchors work on both, and a `#` link on hover.
- **Alerts** (`> [!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]`) are shown as GitHub shows them.
- **Code** is highlighted at build time (no JavaScript), with a Copy button, by the theme's code block hook (whatever
  the site's `markup.highlight` says: Hugo does not apply a theme's `markup` settings to the sites using it).
  Commands are shown in a terminal window: `bash`, `sh`, `shell`, `zsh` and `console` blocks in the style of macOS,
  `powershell` blocks in the style of Windows Terminal, and `text` blocks that start with a `$ ` prompt (commands with
  their output) as a shell session, whose Copy button copies the commands only. In a shell session, long lines wrap,
  as a terminal wraps them, and the rest of a wrapped line is indented.
- **Diagrams** can mark parts of their labels with `<b>` (titles), `<code>` (paths and names) and `<i>` (notes).
- **Mermaid** blocks are drawn in the browser (see "Mermaid"); without JavaScript, their source shows as text. A
  diagram shrinks to fit the column down to 70% of its size, so that its labels stay readable; a wider one scrolls
  sideways, and starts scrolled to its middle.
- Raw HTML in Markdown is left out (Hugo's default): GitHub would not show most of it either. A site that wants a
  richer home page than Markdown gives can have its own `layouts/home.html`.
- **Home page**: with block attributes enabled (`[markup.goldmark.parser.attribute] block = true` in the site's
  `hugo.toml`), a home page that starts with its `# title`, a paragraph marked `{.lead}` (or several) and, optionally, a
  paragraph of links marked `{.actions}` (shown as buttons, the first one highlighted) gets them in a hero box; a
  title `name: description` shows the name in the accent colour, and bold text in the leads (a term they introduce)
  is shown in the colour of the card titles. Sections
  (`## ...`) get larger orange titles, and lists marked `{.cards}` are shown as cards, whose first bold text is the
  title; four cards are laid out two by two.

## Link previews

Every page has Open Graph and Twitter card tags: title (the home page's: the site's title and `params.tagline`),
description, URL, and an image when there is one: the site's `static/cards/<page path>.png`
(`static/cards/cookbook/monorepo.png` for `/cookbook/monorepo/`, `static/cards/index.png` for the home page), else
`params.card`. 1200 × 630 pixels. The image's size is read from the file (`og:image:width`, `og:image:height`, so
that it shows large the first time a link is shared), and its description (`og:image:alt`, `twitter:image:alt`) is
the page's title on its own card, the site's on `params.card`. Pages but the 404 page also let search engines show
large images from them (`robots`: `max-image-preview:large`).

## Mermaid

Pages with a `mermaid` block load the theme's copy of Mermaid (`static/site-theme/mermaid/`: `mermaid.min.js` of
the npm package `mermaid` 12.4.1, 5.8 MB, SHA-256 `9b5293fd4b93ee841010d1089147c585d2a29a7f9605070d2a0d8d3c32f90820`,
and its `LICENSE`) and draw their diagrams with the theme's colors. Other pages load nothing for it. To update it:
download the package's archive from the npm registry, check it against the registry's `dist.integrity`, and copy
`package/dist/mermaid.min.js` and `package/LICENSE` here; then update this paragraph. The diagrams' source should hold no colors or `%%{init}%%`
directives, so that GitHub draws them in its own light or dark theme.

## Privacy

Nothing is loaded from other hosts: no fonts, scripts, images or analytics, and no cookies. A
`Content-Security-Policy` meta tag (`default-src 'self'`) keeps it so: anything from another host that a template or
page adds by mistake is blocked by the browser.

## Developing

[`exampleSite/`](exampleSite) shows every element, with a made-up repository in `exampleSite/repo/`. From the root of
`arxila-org`:

```bash
hugo server --source sites/site-theme/exampleSite
hugo --panicOnWarning --source sites/site-theme/exampleSite --destination /tmp/site-theme-example   # as CI does
```

CI (`.github/workflows/site-theme.yml`) builds it on every change to `sites/`.

Versions are annotated tags with this folder as a prefix, as Go requires for a module in a folder of a repository:
`sites/site-theme/v1.0.0`. Go's module proxy may not see a new tag at once: `hugo mod get` in a site then keeps the
previous version without an error, so check that it prints `upgraded ... => vX.Y.Z`, and run it again later if not.

Every file starts with the Apache License header, as the rest of Arxila's. Mermaid is distributed under the MIT
License (`static/site-theme/mermaid/LICENSE`).

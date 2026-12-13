# Guide

This page holds every element the theme styles, as plain Markdown that GitHub reads too: it has no front matter, so
the site takes its title from the heading above, and its description from this paragraph.

## Links

- To another page: [the cookbook](cookbook/README.md), [a recipe](cookbook/a-recipe.md#steps).
- To a heading of this page: [Code](#code); of another page: [Verifying downloads](../SECURITY.md#verifying-downloads).
- To repository files that are not pages: [a file](../testdata/sample/notes.txt), [a folder](../testdata/sample/).
- To another site: [arxila.io](https://arxila.io).

## Code

Inline `code`, and a block:

```bash
example init . --agent claude      # a comment
example add acme ../acme-playbook
```

```yaml
name: default
targets:
  skills: [.claude/skills, .agents/skills]
```

```text
acme-playbook/
├── skills/
│   └── acme-review/        a skill
└── rules/
```

## Diagrams

```mermaid
flowchart LR
  playbook["playbook folder"] -- "links" --> managed["managed folder"]
  agent["agent"] -- "reads" --> managed
```

## Tables

| Command | What changes | Links created |
|---|---|---|
| `add` | a playbook is registered | its artifacts |
| `remove` | a playbook is unregistered | none |

## Alerts and quotes

> [!NOTE]
> A note, as GitHub shows it.

> [!WARNING]
> A warning.

> A plain quote.

## Images

![The Arxila symbol](images/symbol.svg)

### A third level

Text under a third-level heading, which the table of contents shows too.

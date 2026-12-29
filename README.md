# Acviss Design System

A clean, scalable design system: design tokens, icons, React components, web
components and a documentation site. Designed in Figma, built in code.

Docs: https://roghith002.github.io/acviss-design-system/docs/

## Packages

| Package           | Purpose                                                        |
| ----------------- | -------------------------------------------------------------- |
| `@acviss/tokens` | Colour, typography, spacing, radius, elevation and grid tokens |
| `@acviss/icons`  | Icon components wrapping Phosphor Icons                        |
| `@acviss/react`  | React components                                               |
| `@acviss/web`    | Web components (Lit) for Vue, Angular and plain HTML. Beta     |

The documentation site lives in `apps/site`.

## For AI coding tools

The docs publish plain-text files that AI tools can read: `llms.txt`, `llms-full.txt` and
`components.json`. [DESIGN.md](DESIGN.md) describes how Acviss looks and behaves in one file. See https://roghith002.github.io/acviss-design-system/docs/get-started/ai-ready/

## Principles

Clarity, consistency, scalability and efficiency.

## Development

Requires Node 20+ and pnpm 9.

```bash
pnpm install
pnpm build
pnpm test
```

## Licence and legal

Acviss is source-available, not open source. Read the [licence](LICENSE), the
[third-party notices](THIRD-PARTY-NOTICES.md) and the [contributing guide](CONTRIBUTING.md). The
full legal documents are in the [`legal`](legal) folder and on the website.

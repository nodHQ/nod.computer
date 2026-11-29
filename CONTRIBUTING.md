# Contributing

Use [GitHub Issues](https://github.com/nodHQ/nod.computer/issues) for bugs and suggestions.
Include the page, the browser and screen size, and what you expected to happen.
Follow [Security](SECURITY.md) for vulnerabilities.

## Develop

Fork and clone the repository, install [Bun](https://bun.sh) 1.4.4, then run:

```sh
bun install --frozen-lockfile
bun run dev
```

The site runs at [localhost:3000](http://localhost:3000).
This repository uses a recent Next.js with breaking changes, so read the matching guide in `node_modules/next/dist/docs/` before changing Next.js code.

## Checks

```sh
bun run check
bun run build
```

`bun run check` runs ESLint and TypeScript.
Husky installs a pre-commit hook during `bun install` that runs `bun run check`.
CI runs the same commands on every push and pull request.

## Copy and design

Every line of copy on the site is approved by nod before it ships.
Copy changes are welcome as suggestions in an issue or pull request, and may be reworded before merging.

- Plain verbs and claims that can be checked.
- No em dashes, no rhetorical questions, and no hype words such as "seamless" or "next-gen".
- No gradients, glassmorphism or templated sections.
- Motion uses CSS transitions on `transform` and `opacity` and stops under `prefers-reduced-motion`.

## Pull requests

- Explain the visible change and how you tested it.
- Check the affected pages at desktop and mobile widths, with the system set to light and to dark, and with keyboard navigation.
- Keep client JavaScript to what the change needs.

Contributions to the code are accepted under the [MIT License](LICENSE).
The nod name, mark and film are not open for reuse.

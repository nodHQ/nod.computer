<p align="center">
  <img src="app/icon.svg" width="88" height="88" alt="The nod mark: a circle cut by one oblique band" />
</p>

<h1 align="center">nod.computer</h1>

<p align="center">Software beyond the default.</p>

<p align="center">
  <a href="#about">About</a> ·
  <a href="#develop">Develop</a> ·
  <a href="CONTRIBUTING.md">Contributing</a> ·
  <a href="SECURITY.md">Security</a>
</p>

<p align="center">
  <a href="https://nod.computer"><img src="public/film/poster.jpg" width="720" alt="A still from the nod film: a boy coding at a monitor" /></a>
</p>

## About

This is the source of [nod.computer](https://nod.computer), the home of nod.
nod makes tools for people who build with AI agents.
Most of it is open source.

The site says what nod is in one screen, plays the nod film, and links to each product's own site.
It is a Next.js app with almost no client JavaScript, deployed on Vercel.

## Develop

Install [Bun](https://bun.sh) 1.4.4, then from the repository root:

```sh
bun install --frozen-lockfile
bun run dev
```

Open [localhost:3000](http://localhost:3000).
The site needs no environment variables or services.

Before opening a pull request, run:

```sh
bun run check
bun run build
```

`bun run check` runs ESLint and TypeScript.

## Layout

| Path | Contents |
|---|---|
| `app/` | Routes: home, privacy, terms, icon and Open Graph image |
| `components/` | Brand mark, home sections, site shell and UI pieces |
| `content/` | Site copy, links and the product list |
| `lib/styles.ts` | Shared class names |
| `public/film/` | The nod film and its poster |

Products live in `content/products.ts`.
Adding a product changes data, not layout.

## Deploy

Vercel builds every push to `main`.
Import the repository in Vercel; it detects Next.js and needs no settings.

## License

The code is licensed under the [MIT License](LICENSE).

The nod name, the nod mark and the nod film are not covered by that license.
The film uses footage under the [Pexels License](https://www.pexels.com/license/), which does not allow redistributing it on its own.

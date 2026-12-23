# Design System Starter Kit

[![ci](https://github.com/nkane/design-system-starter-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/nkane/design-system-starter-kit/actions/workflows/ci.yml)

A small React design system built with Storybook, Tailwind CSS and class-variance-authority. Every story doubles as a browser test, and accessibility violations fail the build.

## What's in it

| | |
|---|---|
| **Tokens** | A palette layer and a semantic layer in `src/index.css`. Components only use semantic tokens, so a theme only remaps those. Light and dark themes are included. |
| **Button** | `primary`, `secondary`, `ghost` and `danger` variants; `sm`, `md` and `lg` sizes; leading and trailing icons; a loading state that disables the button and sets `aria-busy` |
| **Badge** | `neutral`, `accent`, `success`, `warning` and `danger` tones; soft or outline; an optional status dot |

More components are tracked in the [issues](https://github.com/nkane/design-system-starter-kit/issues).

## Usage

```tsx
import { Badge, Button } from "./src";
import { Plus } from "lucide-react";

<Button leadingIcon={<Plus className="size-4" />}>New project</Button>
<Button variant="secondary" loading>Saving</Button>
<Badge tone="success" dot>Online</Badge>
```

Switch themes by setting `data-theme="dark"` on any element. Everything inside it uses the dark values.

## Development

Requires Node 20+.

```sh
npm install
npx playwright install chromium   # browser for the story tests
npm run storybook                 # http://localhost:6006
```

| Command | |
|---|---|
| `npm test` | Run every story as a test in headless Chromium: interactions and axe accessibility checks |
| `npm run typecheck` | TypeScript |
| `npm run lint` | oxlint |
| `npm run build-storybook` | Static Storybook in `storybook-static/` |

## How testing works

[Storybook's Vitest addon](https://storybook.js.org/docs/writing-tests/integrations/vitest-addon) turns each story into a test that renders in a real browser:

- **Rendering:** every story must render without errors.
- **Interactions:** stories with a `play` function check behavior. For example, a loading or disabled button must ignore clicks, Enter and Space must activate a focused button, and a `type="submit"` button must submit its form.
- **Accessibility:** `a11y: { test: 'error' }` in `.storybook/preview.tsx` runs axe on every story, in both themes. Any violation, such as low contrast or a button without an accessible name, fails the test.

## Layout

```
src/index.css             tokens and themes
src/components/<name>/    component, variants, stories
src/docs/                 documentation pages
.storybook/               Storybook config, theme toolbar, a11y settings
```

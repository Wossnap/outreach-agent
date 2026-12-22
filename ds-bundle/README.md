# Building with the Outreach Agent design system

Navy authority on warm cream. One gold mark per page. Sentence case everywhere. No shadows, no gradients, no icons, no emoji, no green/yellow/red.

## Setup

No provider or wrapper is needed. Every component is a plain styled element; the stylesheet (`styles.css`, which imports `_ds_bundle.css`) carries the tokens and the fonts (Public Sans, Source Serif 4, JetBrains Mono, loaded from Google Fonts). The page body should be `bg-page text-ink font-sans antialiased`. Dark mode is `class="dark"` on `<html>`: every semantic token swaps to the navy ground automatically, so never write `dark:` variants.

## Styling idiom: semantic Tailwind utilities

Layout glue is Tailwind. Colours are ONLY these semantic names (each is a CSS variable, light and dark):

| family | classes | use |
| --- | --- | --- |
| page ground | `bg-page` | the body |
| surfaces | `bg-surface` (cards, inputs, nav), `bg-band` (inset panels, hover rows, chips) | |
| text | `text-ink`, `text-ink-dim` (captions, labels) | |
| lines | `border-rule`, `divide-rule` (hairlines), `border-rule-strong` (inputs, ghost buttons) | |
| brand | `bg-brand text-brand-ink` (selected, primary), `hover:bg-brand-hover`, `text-brand` (action links), `border-brand`, `ring-brand` | |
| status | `text-warn border-warn bg-warn`, `text-danger border-danger bg-danger` | only for meaning, never decoration |
| the one gold mark | `text-accent` | the Wordmark's period already uses it; do not add another |

Fixed brand tokens for surfaces that stay navy in both modes: `bg-navy bg-navy-deep bg-navy-raised text-navy-ink text-navy-ink-dim border-navy-rule`, e.g. a code block is `bg-navy-deep text-navy-ink font-mono text-xs rounded-md p-3`.

Type: page title `font-display text-2xl font-semibold tracking-tight text-ink`; card title `text-base font-semibold text-ink`; small labels, table headers and stat captions `text-xs font-semibold uppercase tracking-label text-ink-dim`; body is default; `font-mono` only for real code, keys, ids and commands.

Shape and motion: cards `rounded-card` (10px), buttons/inputs `rounded-md` (6px), pills `rounded-full`, `transition` is 240ms with the brand easing by default. Spacing on the 8px scale: `p-3 p-4 p-5 p-6 p-8`, `gap-1 gap-2 gap-3 gap-4 gap-6`, `space-y-6` between cards.

Status colours are never chosen by hue: use `<Pill tone="good|warn|danger|neutral">` for badges and `bg-brand` / `bg-warn` / `bg-danger` / `bg-rule-strong` for bars.

## Where the truth lives

Read `styles.css` and `_ds_bundle.css` for every token and utility, and each `components/<group>/<Name>/<Name>.prompt.md` for how that component is used in the app.

## Page skeleton

```tsx
<div className="min-h-screen bg-page">
  <nav className="bg-surface border-b border-rule">
    <div className="max-w-7xl mx-auto px-6 flex items-center gap-8 h-16">
      <Wordmark className="text-xl" />
      <NavLink href="/approvals" className="h-16" badge={3}>Approvals</NavLink>
      <NavLink href="/leads" className="h-16" active>Leads</NavLink>
    </div>
  </nav>
  <main className="max-w-7xl mx-auto px-6 py-12 space-y-6">
    <div className="flex items-center justify-between">
      <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">Leads <span className="text-sm font-sans font-normal text-ink-dim">6</span></h2>
      <Button size="sm" variant="secondary">Filters</Button>
    </div>
    <div className="grid grid-cols-3 gap-4">
      <StatTile label="Sent" value="197" sub="emails delivered to Gmail" />
    </div>
    <Card title="Leads" padding="none">
      <table className="min-w-full divide-y divide-rule text-sm">
        <thead><tr><th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-label text-ink-dim">Email</th></tr></thead>
        <tbody className="divide-y divide-rule text-ink"><tr className="hover:bg-band transition"><td className="px-4 py-3">priya@example.com <Pill tone="good">Valid</Pill></td></tr></tbody>
      </table>
    </Card>
  </main>
</div>
```

# OutreachAgentDS (outreach-agent-design-system@0.1.0)

This design system is the published outreach-agent-design-system React library, bundled as a single
browser global. All 12 components are the real upstream code.

## Where things are

- `_ds_bundle.js` — the whole-DS bundle at the project root; loads every component to `window.OutreachAgentDS`. First line is a `/* @ds-bundle: … */` metadata header.
- `styles.css` — the single stylesheet entry: it `@import`s the tokens, fonts, and component styles (`_ds_bundle.css`). Link this one file.
- `components/<group>/<Name>/<Name>.prompt.md` (example JSX + variants), `<Name>.d.ts` (types), `<Name>.html` (variant grid).
- `tokens/*.css` — CSS custom properties, names verbatim from upstream.
- `fonts/` — `@font-face` files + `fonts.css` (when the package ships fonts).

For a specific component, `read_file("components/<group>/<Name>/<Name>.prompt.md")`.

## Loading

Add these two lines to your page once (React must be on the page first):

```html
<link rel="stylesheet" href="styles.css">
<script src="_ds_bundle.js"></script>
```

Components are then available at `window.OutreachAgentDS.*`. Mount into a dedicated child node (e.g. `<div id="ds-root">`), not the host page's own React root, so the two trees don't collide:

```jsx
const { Banner } = window.OutreachAgentDS;
ReactDOM.createRoot(document.getElementById('ds-root')).render(<Banner />);
```

## Tokens

74 CSS custom properties from outreach-agent-design-system. Names are
preserved verbatim from upstream. They are declared inside `_ds_bundle.css` (this DS ships one compiled stylesheet rather than separate token files).

- **color** (9): `--tw-border-spacing-x`, `--tw-border-spacing-y`, `--tw-ring-offset-color`, …
- **spacing** (3): `--tw-ring-inset`, `--tw-space-x-reverse`, `--tw-space-y-reverse`
- **shadow** (4): `--tw-ring-offset-shadow`, `--tw-ring-shadow`, `--tw-shadow`, …
- **other** (58): `--tw-translate-x`, `--tw-translate-y`, `--tw-rotate`, …

## Components

### layout
- `Banner` — A flash or callout panel on the sand band. Copy is plain sentences no icons, no emoji.
- `Card` — A white card on cream: 10px radius, 1px hairline, never a shadow.
- `StatTile` — A dashboard stat: caps label, 3xl number, muted footnote, on a Card.

### actions
- `Button` — Sentence-case button, 6px radius, 240ms motion. Buttons are never uppercase.

### forms
- `InputError` — Validation messages under a field, in brick.
- `InputLabel` — Field label: small, medium weight, ink. Sits directly above its input with mt-1 on the input.
- `Select` — Native select styled like TextInput. Pass option children.
- `TextInput` — Text, email, password, date or search input on a white surface with a taupe border and navy focus ring.

### navigation
- `NavLink` — Top-bar navigation link. Sits in a 64px-tall bar on a white surface with a hairline under it.
- `SegmentedToggle` — A row of mutually exclusive choices, e.g. a date window. The selected one is solid navy.

### status
- `Pill` — A status pill: uppercase 11px label with +8 tracking, full radius. Also used for tags and count badges.

### brand
- `Wordmark` — The wordmark is the logo: lowercase serif with the trailing period in gold.

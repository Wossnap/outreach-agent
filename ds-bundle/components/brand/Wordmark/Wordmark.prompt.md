Wordmark from outreach-agent-design-system. Use via `window.OutreachAgentDS.Wordmark` (bundle loaded from the root `_ds_bundle.js`).

The wordmark is the logo: the app name in lowercase Source Serif 4, with the trailing period in gold. That period is the one gold element allowed on a page, so nothing else on the page uses `text-accent`.

Use `className` for size only: `text-xl` in the top bar, `text-3xl` above a login card, `text-5xl` on a landing page.

```tsx
<Wordmark className="text-xl" />
```

## Props

```ts
interface WordmarkProps {
  /** The brand name, rendered lowercase. Defaults to the app name. */
  name?: string;
  /** Sets the size, e.g. `text-xl` in the nav, `text-5xl` on a landing page. */
  className?: string;
}
```

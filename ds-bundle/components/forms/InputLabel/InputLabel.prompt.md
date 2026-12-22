InputLabel from outreach-agent-design-system. Use via `window.OutreachAgentDS.InputLabel` (bundle loaded from the root `_ds_bundle.js`).

The label above a field: small, medium weight, ink. Always pass `htmlFor`. A checkbox label is a plain `<label className="flex items-center gap-2 text-sm text-ink-dim">` wrapping the box instead.

```tsx
<InputLabel htmlFor="company">Company</InputLabel>
```

## Props

```ts
interface InputLabelProps {
  className?: string;
  id?: string;
  style?: CSSProperties;
  children?: React.ReactNode;
}
```

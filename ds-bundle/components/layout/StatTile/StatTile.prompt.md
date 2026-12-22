StatTile from outreach-agent-design-system. Use via `window.OutreachAgentDS.StatTile` (bundle loaded from the root `_ds_bundle.js`).

A dashboard number: uppercase caps label, 3xl figure, one muted footnote. Lay them out in a `grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4`. Use an em dash for "nothing yet", never a zero that lies.

```tsx
<StatTile label="Replied" value="14" sub="7.1% of sent" />
```

## Props

```ts
interface StatTileProps {
  /** Uppercase caption above the number, e.g. "Sent". */
  label: string;
  /** The big number, already formatted. */
  value: React.ReactNode;
  /** One line of muted context under it, e.g. "12.5% of sent". */
  sub?: React.ReactNode;
  className?: string;
}
```

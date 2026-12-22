Select from outreach-agent-design-system. Use via `window.OutreachAgentDS.Select` (bundle loaded from the root `_ds_bundle.js`).

A native `<select>` styled like `TextInput`. Pass `<option>` children; the first option is usually "Any" or "All".

```tsx
<Select defaultValue="">
    <option value="">Any</option>
    <option value="yes">Suppressed only</option>
    <option value="no">Not suppressed</option>
</Select>
```

## Props

```ts
interface SelectProps {
  className?: string;
  id?: string;
  style?: CSSProperties;
  children?: React.ReactNode;
}
```

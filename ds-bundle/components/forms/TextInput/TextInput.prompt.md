TextInput from outreach-agent-design-system. Use via `window.OutreachAgentDS.TextInput` (bundle loaded from the root `_ds_bundle.js`).

Any `<input>` type on a white surface with a taupe border and a navy focus ring. Put an `InputLabel` above it and give the input `mt-1 w-full`. Placeholders are muted ink. Validation messages go in an `InputError` underneath.

```tsx
<div>
    <InputLabel htmlFor="email">Email</InputLabel>
    <TextInput id="email" type="email" className="mt-1 w-full" placeholder="Type to search…" />
</div>
```

## Props

```ts
interface TextInputProps {
  className?: string;
  id?: string;
  style?: CSSProperties;
  children?: React.ReactNode;
}
```

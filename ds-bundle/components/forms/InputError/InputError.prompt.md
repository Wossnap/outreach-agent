InputError from outreach-agent-design-system. Use via `window.OutreachAgentDS.InputError` (bundle loaded from the root `_ds_bundle.js`).

Validation messages under a field, in brick. Pass one string or an array; it renders nothing when empty, so it can always be present.

```tsx
<InputError className="mt-2" messages={errors.email} />
```

## Props

```ts
interface InputErrorProps {
  /** One message or several; nothing renders when empty. */
  messages?: string | string[];
  className?: string;
}
```

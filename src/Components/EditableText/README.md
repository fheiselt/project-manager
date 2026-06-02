# EditableText

An inline-editable text field. Renders as a `<span>` at rest; clicking it swaps to an `<input>`. Commits on blur or Enter.

## Props

| Prop | Type | Required | Description |
|---|---|---|---|
| `value` | `string` | Yes | Current text value |
| `onChange` | `(value: string) => void` | Yes | Called when editing is committed |
| `onClick` | `(e: MouseEvent) => void` | No | Intercept the click before editing starts (e.g. `e.stopPropagation()`) |
| `placeholder` | `string` | No | Shown when `value` is empty; styled with `.editable-placeholder` |

## Usage

```jsx
import EditableText from './EditableText';

<EditableText
  value={group.name}
  onChange={(name) => updateGroup(group.id, { name })}
/>
```

## Behaviour

- Clicking anywhere on the span enters edit mode.
- Pressing **Enter** or clicking away commits the value and calls `onChange`.
- Pressing **Escape** does not cancel — focus blur will still commit.
- The `onClick` prop fires *before* edit mode is entered, allowing a parent to stop propagation without losing the edit-on-click behaviour.

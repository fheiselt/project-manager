# EditableNumber

An inline-editable numeric field. Renders as a `<span>` at rest; clicking it swaps to a number `<input>`. Commits on blur or Enter, parsing the value as a float (defaults to `0` on invalid input).

## Props

| Prop | Type | Required | Description |
|---|---|---|---|
| `value` | `number` | Yes | Current numeric value |
| `onChange` | `(value: number) => void` | Yes | Called with `parseFloat(input) \|\| 0` when editing is committed |

## Usage

```jsx
import EditableNumber from './EditableNumber';

<EditableNumber
  value={expense.count}
  onChange={(count) => updateExpense(expense.id, { count })}
/>
```

## Behaviour

- The input is `type="number"` with a fixed width of 80 px.
- Invalid or empty input resolves to `0`.
- Pressing **Enter** or clicking away commits the value.

# ExpensePicker

A modal that lets the user pick a saved expense template to add to a group, or choose to create a custom one from scratch.

Built on top of [`Picker`](../Picker/README.md).

## Props

| Prop | Type | Required | Description |
|---|---|---|---|
| `savedExpenses` | `SavedExpense[]` | Yes | List of saved expense templates to display |
| `onSelect` | `(template: SavedExpense \| null) => void` | Yes | Called with the chosen template, or `null` for a custom expense |
| `onClose` | `() => void` | Yes | Called when the modal is dismissed without selection |

### `SavedExpense` shape

```ts
{
  id: string;
  desc: string;
  cost: number;
  multiplier: number;
}
```

## Usage

```jsx
import ExpensePicker from './ExpensePicker';

{showPicker && (
  <ExpensePicker
    savedExpenses={savedExpenses}
    onSelect={(template) => {
      setShowPicker(false);
      addExpense(groupId, template); // null → blank new row
    }}
    onClose={() => setShowPicker(false)}
  />
)}
```

## Behaviour

- If `savedExpenses` is empty the list section is hidden and only the "Custom expense" option appears.
- Selecting a saved template pre-fills `desc`, `cost`, and `multiplier` on the new expense row (count defaults to `1`).
- Selecting "+ Custom expense" passes `null` to `onSelect`, creating a blank row.

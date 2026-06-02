# SavedExpensesPage

Manage reusable expense templates. Templates appear in the [`ExpensePicker`](../../Components/ExpensePicker/README.md) modal when adding an expense to a group.

## Props

| Prop | Type | Required | Description |
|---|---|---|---|
| `savedExpenses` | `SavedExpense[]` | Yes | Current list of saved templates |
| `onAdd` | `() => void` | Yes | Create a new blank template |
| `onUpdate` | `(id: string, updates: Partial<SavedExpense>) => void` | Yes | Save a field change |
| `onDelete` | `(id: string) => void` | Yes | Remove a template |

### `SavedExpense` shape

```ts
{
  id: string;
  desc: string;       // Description shown in the picker
  cost: number;       // Default unit cost
  multiplier: number; // Default item multiplier
}
```

## Usage

```jsx
import SavedExpensesPage from './SavedExpenses';

<SavedExpensesPage
  savedExpenses={data.savedExpenses}
  onAdd={addSavedExpense}
  onUpdate={updateSavedExpense}
  onDelete={deleteSavedExpense}
/>
```

## Behaviour

- All three fields (description, default cost, default multiplier) are editable inline.
- Deleting a template does not affect expense rows that were already created from it.
- Templates are not linked to existing expense rows — they are copy-on-use only.

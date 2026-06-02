# SavedGroupsPage

Manage reusable group templates. Templates appear in the [`GroupPicker`](../../Components/GroupPicker/README.md) modal when adding a group to a project.

## Props

| Prop | Type | Required | Description |
|---|---|---|---|
| `savedGroups` | `SavedGroup[]` | Yes | Current list of saved group templates |
| `savedExpenses` | `SavedExpense[]` | Yes | Used to populate the ExpensePicker inside each expanded group |
| `onAdd` | `() => void` | Yes | Create a new blank group template |
| `onUpdate` | `(id: string, updates: Partial<SavedGroup>) => void` | Yes | Save a top-level field change |
| `onDelete` | `(id: string) => void` | Yes | Remove a group template |
| `onAddExpense` | `(groupId: string, template: SavedExpense \| null) => void` | Yes | Add a default expense to a template |
| `onUpdateExpense` | `(groupId: string, expenseId: string, updates) => void` | Yes | Edit a default expense |
| `onDeleteExpense` | `(groupId: string, expenseId: string) => void` | Yes | Remove a default expense |

## Usage

```jsx
import SavedGroupsPage from './SavedGroups';

<SavedGroupsPage
  savedGroups={data.savedGroups}
  savedExpenses={data.savedExpenses}
  onAdd={addSavedGroup}
  onUpdate={updateSavedGroup}
  onDelete={deleteSavedGroup}
  onAddExpense={addExpenseToSavedGroup}
  onUpdateExpense={updateExpenseInSavedGroup}
  onDeleteExpense={deleteExpenseFromSavedGroup}
/>
```

## Behaviour

- Each group row has an expand toggle (▼/▲) showing the count of default expenses.
- Expanding a group reveals an inline expense table and a "+ Add" button.
- **Add project employees** checkbox — when checked (`includeProjectEmployees: true`), using this template to add a group to a project will:
  1. Auto-populate expense rows for all currently assigned project employees.
  2. Set the group's 👥 toggle ON so future employee additions also create rows automatically.
- Default expenses inside a template are copy-on-use; editing them does not affect groups already created from this template.

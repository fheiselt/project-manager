# GroupSection

A self-contained expense group card. Displays the group header (name, 👥 toggle, multiplier, delete), an inline-editable expense table, and a footer with "+ Add Expense" and the group subtotal.

## Props

| Prop | Type | Required | Description |
|---|---|---|---|
| `group` | `Group` | Yes | The group object to render |
| `savedExpenses` | `SavedExpense[]` | Yes | Passed to `ExpensePicker` when "+ Add Expense" is clicked |
| `onUpdate` | `(updates: Partial<Group>) => void` | Yes | Update a top-level group field (name, multiplier, includeProjectEmployees) |
| `onDelete` | `() => void` | Yes | Delete this group |
| `onAddExpense` | `(template: SavedExpense \| null) => void` | Yes | Add an expense row |
| `onUpdateExpense` | `(expenseId: string, updates) => void` | Yes | Edit an expense row field |
| `onDeleteExpense` | `(expenseId: string) => void` | Yes | Delete an expense row |
| `onToggleIncludeEmployees` | `(enabled: boolean) => void` | Yes | Toggle auto-sync for project employees |
| `groupTotal` | `(group: Group) => number` | Yes | Total calculation function supplied by the parent |

### `Group` shape

```ts
{
  id: string;
  name: string;
  multiplier: number;
  includeProjectEmployees: boolean;
  expenses: Expense[];
}
```

### `Expense` shape

```ts
{
  id: string;
  empId?: string;     // Set for auto-generated employee rows
  desc: string;
  count: number;
  cost: number;
  multiplier: number;
}
```

## Usage

```jsx
import GroupSection from './GroupSection';

<GroupSection
  group={g}
  savedExpenses={savedExpenses}
  onUpdate={(updates) => updateGroup(g.id, updates)}
  onDelete={() => deleteGroup(g.id)}
  onAddExpense={(template) => addExpense(g.id, template)}
  onUpdateExpense={(eid, updates) => updateExpense(g.id, eid, updates)}
  onDeleteExpense={(eid) => deleteExpense(g.id, eid)}
  onToggleIncludeEmployees={(enabled) => toggleGroupIncludeEmployees(g.id, enabled)}
  groupTotal={groupTotal}
/>
```

## Column formulas

| Column | Formula |
|---|---|
| LINE TOTAL | `count × unitCost × itemMultiplier × groupMultiplier` |
| Subtotal | `sum(LINE TOTAL for all rows)` |

## 👥 Auto-sync toggle

- When turned **ON**, all project employees not already in the group are immediately added as expense rows (tagged with `empId`).
- When the project gains a new employee later, every group with this flag ON receives a new row automatically.
- Turning the flag **OFF** does not remove existing employee rows.

## Behaviour

- "+ Add Expense" opens `ExpensePicker` if saved templates exist, otherwise creates a blank row directly.
- The expense table scrolls horizontally on narrow screens (`.table-scroll` wrapper).

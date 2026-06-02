# ProjectDetailView

The main project view. Shows the project title (editable), an action bar, the employee assignment section, and all expense groups expanded inline — no drill-down navigation required.

## Props

| Prop | Type | Required | Description |
|---|---|---|---|
| `project` | `Project` | Yes | The selected project object |
| `savedExpenses` | `SavedExpense[]` | Yes | Passed down to `ExpensePicker` inside each group |
| `savedGroups` | `SavedGroup[]` | Yes | Used to populate `GroupPicker` |
| `onAddGroup` | `(template: SavedGroup \| null) => void` | Yes | Add a group from a template or blank |
| `onUpdateGroup` | `(id: string, updates) => void` | Yes | Update a group field |
| `onDeleteGroup` | `(id: string) => void` | Yes | Remove a group |
| `onAddExpense` | `(groupId: string, template \| null) => void` | Yes | Add an expense row to a group |
| `onUpdateExpense` | `(groupId: string, expenseId: string, updates) => void` | Yes | Edit an expense row |
| `onDeleteExpense` | `(groupId: string, expenseId: string) => void` | Yes | Remove an expense row |
| `onUpdateName` | `(name: string) => void` | Yes | Rename the project |
| `onExport` | `() => void` | Yes | Trigger Excel export |
| `groupTotal` | `(group: Group) => number` | Yes | Compute a group's total (passed to each `GroupSection`) |
| `projectTotal` | `(project: Project) => number` | Yes | Compute the full project total for the header |
| `allEmployees` | `Employee[]` | Yes | Full employee list for the employees section |
| `onAddEmployee` | `(employeeId: string) => void` | Yes | Assign an employee to the project |
| `onRemoveEmployee` | `(employeeId: string) => void` | Yes | Unassign an employee |
| `onToggleGroupIncludeEmployees` | `(groupId: string, enabled: boolean) => void` | Yes | Toggle the 👥 auto-sync flag on a group |

## Layout

```
┌─────────────────────────────────────────┐
│  Project Title (editable)               │
├─────────────────────────────────────────┤
│  + Add Group │ ↓ Export  │ Project Total│
├─────────────────────────────────────────┤
│  Employees section                      │
├─────────────────────────────────────────┤
│  GroupSection (group 1)                 │
│  GroupSection (group 2)                 │
│  ...                                    │
└─────────────────────────────────────────┘
```

## Child components

- [`ProjectEmployeesSection`](../../Components/ProjectEmployeesSection/README.md)
- [`GroupSection`](./GroupSection/README.md)
- [`GroupPicker`](../../Components/GroupPicker/README.md) — shown as a modal when "+ Add Group" is clicked and saved templates exist

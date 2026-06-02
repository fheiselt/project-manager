# EmployeesPage

Full employee management screen. Shows active employees in one table and deactivated (soft-deleted) employees in a second table below.

## Props

| Prop | Type | Required | Description |
|---|---|---|---|
| `employees` | `Employee[]` | Yes | Full list of all employees (active + inactive) |
| `onAdd` | `() => void` | Yes | Create a new blank employee |
| `onUpdate` | `(id: string, updates: Partial<Employee>) => void` | Yes | Save a field change |
| `onDeactivate` | `(id: string) => void` | Yes | Soft-delete (sets `inactive: true`) |
| `onReactivate` | `(id: string) => void` | Yes | Restore a deactivated employee |
| `onPermanentDelete` | `(id: string) => void` | Yes | Hard-delete and remove from all projects |

## Usage

```jsx
import EmployeesPage from './Employees';

<EmployeesPage
  employees={data.employees}
  onAdd={addEmployee}
  onUpdate={updateEmployee}
  onDeactivate={deleteEmployee}
  onReactivate={reactivateEmployee}
  onPermanentDelete={permanentlyDeleteEmployee}
/>
```

## Behaviour

- All fields (name, title, pay rate, pay type) are editable inline via [`EmployeeRow`](../../Components/EmployeeRow/README.md).
- Deactivating an employee sets `inactive: true` and moves them to the lower table; they are excluded from project employee dropdowns but their existing expense rows are preserved.
- Permanently deleting an employee removes them from `data.employees` and scrubs their ID from every project's `employees` array.
- Inactive employees are rendered at reduced opacity using the `.inactive-table` CSS class.

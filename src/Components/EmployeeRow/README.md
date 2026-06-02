# EmployeeRow

A single `<tr>` for the employees table. Renders the employee's name, title, pay rate, and pay type as inline-editable fields, with a caller-supplied action button in the last cell.

## Props

| Prop | Type | Required | Description |
|---|---|---|---|
| `e` | `Employee` | Yes | The employee record to display |
| `onUpdate` | `(id: string, updates: Partial<Employee>) => void` | Yes | Called whenever an inline field is changed |
| `actionButton` | `ReactNode` | Yes | Button(s) rendered in the final cell (e.g. deactivate or restore+delete) |

### `Employee` shape

```ts
{
  id: string;
  name: string;
  title: string;
  payRate: number;
  payType: 'hourly' | 'daily' | 'weekly' | 'flat';
  inactive: boolean;
}
```

## Usage

```jsx
import EmployeeRow from './EmployeeRow';

<table>
  <tbody>
    <EmployeeRow
      e={employee}
      onUpdate={updateEmployee}
      actionButton={
        <button onClick={() => deactivate(employee.id)}>✕</button>
      }
    />
  </tbody>
</table>
```

## Behaviour

- Name and title use [`EditableText`](../EditableText/README.md); pay rate uses [`EditableNumber`](../EditableNumber/README.md).
- The pay type column renders a `<select>` with the four options defined in `PAY_TYPES` from `utils.js` (`hourly`, `daily`, `weekly`, `flat`).
- This component renders only the `<tr>` — it must be placed inside a `<tbody>` inside a `<table>`.

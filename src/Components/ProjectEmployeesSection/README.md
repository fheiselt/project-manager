# ProjectEmployeesSection

A card that sits at the top of a project view, showing which employees are assigned to the project and providing a dropdown to add more.

## Props

| Prop | Type | Required | Description |
|---|---|---|---|
| `projectEmployeeIds` | `string[]` | Yes | IDs of employees currently assigned to the project |
| `allEmployees` | `Employee[]` | Yes | Full employee list (used to resolve names and filter the available dropdown) |
| `onAdd` | `(employeeId: string) => void` | Yes | Called when an employee is selected from the dropdown |
| `onRemove` | `(employeeId: string) => void` | Yes | Called when the ✕ button next to an employee is clicked |

## Usage

```jsx
import ProjectEmployeesSection from './ProjectEmployeesSection';

<ProjectEmployeesSection
  projectEmployeeIds={project.employees}
  allEmployees={data.employees}
  onAdd={addEmployeeToProject}
  onRemove={removeEmployeeFromProject}
/>
```

## Behaviour

- The "+ Add Employee" button only appears when there are active, unassigned employees available.
- Clicking the button opens a dropdown listing those employees with their title shown as secondary text.
- Clicking outside the dropdown closes it (mousedown listener on `document`).
- Inactive employees are excluded from the dropdown.
- Removing an employee from the project does **not** delete their existing expense rows in groups — those must be removed manually.
- Adding an employee triggers `onAdd`, which in `App.jsx` also auto-inserts expense rows into any group with `includeProjectEmployees: true`.

## Related

- [`GroupSection`](../../Pages/ProjectDetail/GroupSection/README.md) — the 👥 toggle controls whether a group participates in auto-sync.

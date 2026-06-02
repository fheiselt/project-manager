# GroupPicker

A modal that lets the user pick a saved group template to add to a project, or choose to create a custom blank group.

Built on top of [`Picker`](../Picker/README.md).

## Props

| Prop | Type | Required | Description |
|---|---|---|---|
| `savedGroups` | `SavedGroup[]` | Yes | List of saved group templates to display |
| `onSelect` | `(template: SavedGroup \| null) => void` | Yes | Called with the chosen template, or `null` for a custom group |
| `onClose` | `() => void` | Yes | Called when the modal is dismissed without selection |

### `SavedGroup` shape

```ts
{
  id: string;
  name: string;
  multiplier: number;
  includeProjectEmployees: boolean;
  expenses: SavedExpense[];
}
```

## Usage

```jsx
import GroupPicker from './GroupPicker';

{showGroupPicker && (
  <GroupPicker
    savedGroups={savedGroups}
    onSelect={(template) => {
      setShowGroupPicker(false);
      addGroup(template); // null → blank new group
    }}
    onClose={() => setShowGroupPicker(false)}
  />
)}
```

## Behaviour

- Each saved group item shows the group name, its multiplier, and expense count.
- If `savedGroups` is empty only the "+ Custom group" option is shown.
- When a template with `includeProjectEmployees: true` is selected, the caller's `addGroup` handler will auto-populate expense rows for all employees currently assigned to the project, and the group's 👥 toggle will be set ON.

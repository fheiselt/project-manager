# Picker

A base modal overlay shell with a title bar and close button. Used as the wrapper for `ExpensePicker` and `GroupPicker`.

## Props

| Prop | Type | Required | Description |
|---|---|---|---|
| `title` | `string` | Yes | Text shown in the modal header |
| `onClose` | `() => void` | Yes | Called when the overlay backdrop or ✕ button is clicked |
| `children` | `ReactNode` | Yes | Content rendered inside the modal body |

## Usage

```jsx
import Picker from './Picker';

<Picker title="Choose an item" onClose={() => setOpen(false)}>
  <div className="picker-item" onClick={handleSelect}>Option A</div>
</Picker>
```

## Behaviour

- Clicking the semi-transparent backdrop calls `onClose`.
- Clicking inside the modal card stops propagation so the modal stays open.
- Scroll is not locked on the body — add `overflow: hidden` to `body` in a parent if needed.

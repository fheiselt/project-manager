import { useState, useEffect } from 'react';

export default function EditableNumber({ value, onChange }) {
  const [editing, setEditing] = useState(false);
  const [val, setVal] = useState(value);

  useEffect(() => setVal(value), [value]);

  if (!editing) {
    return <span className="editable" onClick={() => setEditing(true)}>{value}</span>;
  }
  return (
    <input
      autoFocus
      type="number"
      value={val}
      onChange={(e) => setVal(e.target.value)}
      onBlur={() => { setEditing(false); onChange(parseFloat(val) || 0); }}
      onKeyDown={(e) => { if (e.key === 'Enter') { setEditing(false); onChange(parseFloat(val) || 0); } }}
      onClick={(e) => e.stopPropagation()}
      style={{ width: '80px' }}
    />
  );
}

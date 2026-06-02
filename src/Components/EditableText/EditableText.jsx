import { useState, useEffect } from 'react';

export default function EditableText({ value, onChange, onClick, placeholder }) {
  const [editing, setEditing] = useState(false);
  const [val, setVal] = useState(value);

  useEffect(() => setVal(value), [value]);

  if (!editing) {
    return (
      <span
        className={`editable${!value && placeholder ? ' editable-placeholder' : ''}`}
        onClick={(e) => { if (onClick) onClick(e); setEditing(true); }}
      >
        {value || placeholder || ''}
      </span>
    );
  }
  return (
    <input
      autoFocus
      value={val}
      placeholder={placeholder}
      onChange={(e) => setVal(e.target.value)}
      onBlur={() => { setEditing(false); onChange(val); }}
      onKeyDown={(e) => { if (e.key === 'Enter') { setEditing(false); onChange(val); } }}
      onClick={(e) => e.stopPropagation()}
    />
  );
}

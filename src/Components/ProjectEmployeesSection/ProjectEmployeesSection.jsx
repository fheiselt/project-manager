import { useState, useEffect, useRef } from 'react';
import { payLabel } from '../../utils';

export default function ProjectEmployeesSection({ projectEmployeeIds, allEmployees, onAdd, onRemove }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const assigned = projectEmployeeIds
    .map((id) => allEmployees.find((e) => e.id === id))
    .filter(Boolean);
  const available = allEmployees.filter((e) => !e.inactive && !projectEmployeeIds.includes(e.id));

  return (
    <div className="group-section emp-section">
      <div className="group-section-header">
        <span style={{ fontWeight: 600, fontSize: '1rem', color: '#1a2332' }}>Employees</span>
        <div className="group-header-right" ref={ref} style={{ position: 'relative' }}>
          {available.length > 0 && (
            <button className="btn-add-group" onClick={() => setOpen((o) => !o)}>
              + Add Employee
            </button>
          )}
          {open && (
            <div className="dropdown" style={{ top: 'calc(100% + 6px)', minWidth: '200px' }}>
              {available.map((e) => (
                <div key={e.id} className="dropdown-item" onClick={() => { onAdd(e.id); setOpen(false); }}>
                  <span>{e.name}</span>
                  {e.title && <span className="dropdown-meta">{e.title}</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {assigned.length === 0 ? (
        <p className="empty-inline">No employees assigned. Add one to use them in expense groups.</p>
      ) : (
        <div>
          {assigned.map((e) => (
            <div key={e.id} className="emp-row">
              <div className="employee-info">
                <span className="employee-name">{e.name}</span>
                {e.title && <span className="employee-title">{e.title}</span>}
              </div>
              <div className="employee-row-right">
                <span className="employee-pay">{payLabel(e)}</span>
                <button className="btn-delete" onClick={() => onRemove(e.id)}>✕</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

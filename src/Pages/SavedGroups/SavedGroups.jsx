import { useState } from 'react';
import EditableText from '../../Components/EditableText/EditableText';
import EditableNumber from '../../Components/EditableNumber/EditableNumber';
import ExpensePicker from '../../Components/ExpensePicker/ExpensePicker';

export default function SavedGroupsPage({ savedGroups, savedExpenses, onAdd, onUpdate, onDelete, onAddExpense, onUpdateExpense, onDeleteExpense }) {
  const [expandedId, setExpandedId] = useState(null);
  const [showExpensePicker, setShowExpensePicker] = useState(false);

  const toggle = (id) => setExpandedId((prev) => (prev === id ? null : id));

  return (
    <div className="list-view">
      <div className="list-header">
        <h2>Saved Groups</h2>
        <button onClick={onAdd}>+ Add Template</button>
      </div>
      {savedGroups.length === 0 && <p className="empty">No saved groups yet.</p>}
      {savedGroups.map((g) => (
        <div key={g.id}>
          <div className="list-item">
            <div className="item-main">
              <EditableText value={g.name} onChange={(name) => onUpdate(g.id, { name })} />
              <div className="item-meta">
                <label>
                  Multiplier:&nbsp;
                  <EditableNumber value={g.multiplier} onChange={(multiplier) => onUpdate(g.id, { multiplier })} />
                </label>
                <label className="checkbox-label" onClick={(e) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={g.includeProjectEmployees || false}
                    onChange={(ev) => onUpdate(g.id, { includeProjectEmployees: ev.target.checked })}
                  />
                  Add project employees
                </label>
                <button className="btn-text" onClick={() => toggle(g.id)}>
                  {g.expenses.length} expense{g.expenses.length !== 1 ? 's' : ''}&nbsp;{expandedId === g.id ? '▲' : '▼'}
                </button>
              </div>
            </div>
            <button className="btn-delete" onClick={() => { if (expandedId === g.id) setExpandedId(null); onDelete(g.id); }}>✕</button>
          </div>

          {expandedId === g.id && (
            <div className="saved-group-body">
              <div className="saved-group-body-header">
                <span>Default expenses</span>
                <button onClick={() => savedExpenses.length > 0 ? setShowExpensePicker(true) : onAddExpense(g.id, null)}>
                  + Add
                </button>
              </div>
              {g.expenses.length === 0
                ? <p className="empty" style={{ padding: '0.6rem 1.25rem' }}>No default expenses.</p>
                : (
                  <div className="table-scroll">
                    <table className="expense-table">
                      <thead>
                        <tr><th>Description</th><th>Count</th><th>Cost</th><th>Mult.</th><th></th></tr>
                      </thead>
                      <tbody>
                        {g.expenses.map((e) => (
                          <tr key={e.id}>
                            <td><EditableText value={e.desc} onChange={(desc) => onUpdateExpense(g.id, e.id, { desc })} /></td>
                            <td><EditableNumber value={e.count} onChange={(count) => onUpdateExpense(g.id, e.id, { count })} /></td>
                            <td><EditableNumber value={e.cost} onChange={(cost) => onUpdateExpense(g.id, e.id, { cost })} /></td>
                            <td><EditableNumber value={e.multiplier} onChange={(multiplier) => onUpdateExpense(g.id, e.id, { multiplier })} /></td>
                            <td><button className="btn-delete" onClick={() => onDeleteExpense(g.id, e.id)}>✕</button></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )
              }
              {showExpensePicker && (
                <ExpensePicker
                  savedExpenses={savedExpenses}
                  onSelect={(template) => { setShowExpensePicker(false); onAddExpense(g.id, template); }}
                  onClose={() => setShowExpensePicker(false)}
                />
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

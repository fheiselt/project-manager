import { useState } from 'react';
import EditableText from '../../../Components/EditableText/EditableText';
import EditableNumber from '../../../Components/EditableNumber/EditableNumber';
import ExpensePicker from '../../../Components/ExpensePicker/ExpensePicker';
import { fmt } from '../../../utils';

export default function GroupSection({ group, savedExpenses, onUpdate, onDelete, onAddExpense, onUpdateExpense, onDeleteExpense, onToggleIncludeEmployees, groupTotal }) {
  const [showPicker, setShowPicker] = useState(false);

  return (
    <div className="group-section">
      <div className="group-section-header">
        <EditableText value={group.name} onChange={(name) => onUpdate({ name })} />
        <div className="group-header-right">
          <label
            className={`group-emp-toggle${group.includeProjectEmployees ? ' active' : ''}`}
            title="Auto-add project employees to this group"
          >
            <input
              type="checkbox"
              checked={group.includeProjectEmployees || false}
              onChange={(e) => onToggleIncludeEmployees(e.target.checked)}
            />
            <span>👥</span>
          </label>
          <span className="group-mult-label">Group ×</span>
          <EditableNumber value={group.multiplier} onChange={(multiplier) => onUpdate({ multiplier })} />
          <button className="btn-delete-group" onClick={onDelete} title="Delete group">🗑</button>
        </div>
      </div>

      <div className="table-scroll">
      <table className="expense-table">
        <thead>
          <tr>
            <th>DESCRIPTION</th>
            <th>COUNT</th>
            <th>UNIT COST</th>
            <th>ITEM ×</th>
            <th>LINE TOTAL</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {group.expenses.map((e) => (
            <tr key={e.id}>
              <td><EditableText value={e.desc} onChange={(desc) => onUpdateExpense(e.id, { desc })} /></td>
              <td><EditableNumber value={e.count} onChange={(count) => onUpdateExpense(e.id, { count })} /></td>
              <td><EditableNumber value={e.cost} onChange={(cost) => onUpdateExpense(e.id, { cost })} /></td>
              <td className="mult-cell"><EditableNumber value={e.multiplier} onChange={(multiplier) => onUpdateExpense(e.id, { multiplier })} /></td>
              <td>{fmt(e.count * e.cost * e.multiplier * group.multiplier)}</td>
              <td><button className="btn-delete" onClick={() => onDeleteExpense(e.id)}>✕</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>

      {group.expenses.length === 0 && <p className="empty-inline">No expenses yet.</p>}

      <div className="group-section-footer">
        <button
          className="btn-add-expense"
          onClick={() => savedExpenses.length > 0 ? setShowPicker(true) : onAddExpense(null)}
        >
          + Add Expense
        </button>
        <div className="group-subtotal">
          Subtotal: <span className="subtotal-amount">{fmt(groupTotal(group))}</span>
        </div>
      </div>

      {showPicker && (
        <ExpensePicker
          savedExpenses={savedExpenses}
          onSelect={(template) => { setShowPicker(false); onAddExpense(template); }}
          onClose={() => setShowPicker(false)}
        />
      )}
    </div>
  );
}

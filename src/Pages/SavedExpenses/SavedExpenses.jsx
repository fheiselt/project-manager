import EditableText from '../../Components/EditableText/EditableText';
import EditableNumber from '../../Components/EditableNumber/EditableNumber';

export default function SavedExpensesPage({ savedExpenses, onAdd, onUpdate, onDelete }) {
  return (
    <div className="list-view">
      <div className="list-header">
        <h2>Saved Expenses</h2>
        <button onClick={onAdd}>+ Add Template</button>
      </div>
      {savedExpenses.length === 0 && <p className="empty">No saved expenses yet.</p>}
      {savedExpenses.length > 0 && (
        <div className="table-scroll">
          <table className="expense-table">
            <thead>
              <tr><th>Description</th><th>Default Cost</th><th>Default Mult.</th><th></th></tr>
            </thead>
            <tbody>
              {savedExpenses.map((s) => (
                <tr key={s.id}>
                  <td><EditableText value={s.desc} onChange={(desc) => onUpdate(s.id, { desc })} /></td>
                  <td><EditableNumber value={s.cost} onChange={(cost) => onUpdate(s.id, { cost })} /></td>
                  <td><EditableNumber value={s.multiplier} onChange={(multiplier) => onUpdate(s.id, { multiplier })} /></td>
                  <td><button className="btn-delete" onClick={() => onDelete(s.id)}>✕</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

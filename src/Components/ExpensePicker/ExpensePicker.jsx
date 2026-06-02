import Picker from '../Picker/Picker';
import { fmt } from '../../utils';

export default function ExpensePicker({ savedExpenses, onSelect, onClose }) {
  return (
    <Picker title="Add Expense" onClose={onClose}>
      {savedExpenses.length > 0 && (
        <>
          <p className="modal-label">Saved expenses</p>
          {savedExpenses.map((s) => (
            <div key={s.id} className="picker-item" onClick={() => onSelect(s)}>
              <span>{s.desc}</span>
              <span className="item-total">{fmt(s.cost)} each</span>
            </div>
          ))}
          <div className="modal-divider" />
        </>
      )}
      <div className="picker-item" onClick={() => onSelect(null)}>
        <span>+ Custom expense</span>
      </div>
    </Picker>
  );
}

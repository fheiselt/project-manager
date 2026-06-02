import Picker from '../Picker/Picker';

export default function GroupPicker({ savedGroups, onSelect, onClose }) {
  return (
    <Picker title="Add Group" onClose={onClose}>
      {savedGroups.length > 0 && (
        <>
          <p className="modal-label">Saved groups</p>
          {savedGroups.map((g) => (
            <div key={g.id} className="picker-item" onClick={() => onSelect(g)}>
              <span>{g.name}</span>
              <span className="picker-meta">
                ×{g.multiplier} · {g.expenses.length} expense{g.expenses.length !== 1 ? 's' : ''}
              </span>
            </div>
          ))}
          <div className="modal-divider" />
        </>
      )}
      <div className="picker-item" onClick={() => onSelect(null)}>
        <span>+ Custom group</span>
      </div>
    </Picker>
  );
}

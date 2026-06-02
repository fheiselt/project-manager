import EmployeeRow from '../../Components/EmployeeRow/EmployeeRow';

export default function EmployeesPage({ employees, onAdd, onUpdate, onDeactivate, onReactivate, onPermanentDelete }) {
  const active = employees.filter((e) => !e.inactive);
  const inactive = employees.filter((e) => e.inactive);

  const tableHead = (
    <thead>
      <tr><th>Name</th><th>Title / Role</th><th>Pay Rate</th><th>Pay Type</th><th></th></tr>
    </thead>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="list-view">
        <div className="list-header">
          <h2>Employees</h2>
          <button onClick={onAdd}>+ Add Employee</button>
        </div>
        {active.length === 0 && <p className="empty">No active employees.</p>}
        {active.length > 0 && (
          <div className="table-scroll">
            <table className="expense-table">
              {tableHead}
              <tbody>
                {active.map((e) => (
                  <EmployeeRow
                    key={e.id}
                    e={e}
                    onUpdate={onUpdate}
                    actionButton={
                      <button className="btn-delete" title="Deactivate" onClick={() => onDeactivate(e.id)}>✕</button>
                    }
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {inactive.length > 0 && (
        <div className="list-view">
          <div className="list-header">
            <h3 style={{ color: '#999' }}>Inactive Employees</h3>
          </div>
          <div className="table-scroll">
            <table className="expense-table inactive-table">
              {tableHead}
              <tbody>
                {inactive.map((e) => (
                  <EmployeeRow
                    key={e.id}
                    e={e}
                    onUpdate={onUpdate}
                    actionButton={
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button className="btn-reactivate" onClick={() => onReactivate(e.id)}>Restore</button>
                        <button className="btn-delete" title="Delete permanently" onClick={() => onPermanentDelete(e.id)}>✕</button>
                      </div>
                    }
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

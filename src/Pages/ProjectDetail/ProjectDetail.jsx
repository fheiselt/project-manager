import { useState } from 'react';
import EditableText from '../../Components/EditableText/EditableText';
import GroupSection from './GroupSection/GroupSection';
import GroupPicker from '../../Components/GroupPicker/GroupPicker';
import ProjectEmployeesSection from '../../Components/ProjectEmployeesSection/ProjectEmployeesSection';
import { fmt } from '../../utils';

export default function ProjectDetailView({
  project,
  savedExpenses,
  savedGroups,
  onAddGroup,
  onUpdateGroup,
  onDeleteGroup,
  onAddExpense,
  onUpdateExpense,
  onDeleteExpense,
  onUpdateName,
  onExport,
  groupTotal,
  projectTotal,
  allEmployees,
  onAddEmployee,
  onRemoveEmployee,
  onToggleGroupIncludeEmployees,
}) {
  const [showGroupPicker, setShowGroupPicker] = useState(false);

  return (
    <div className="project-detail">
      <div className="project-detail-top">
        <h1 className="project-detail-title">
          <EditableText value={project.name} onChange={onUpdateName} />
        </h1>
      </div>

      <div className="project-actions-bar">
        <button
          className="btn-add-group"
          onClick={() => savedGroups.length > 0 ? setShowGroupPicker(true) : onAddGroup(null)}
        >
          + Add Group
        </button>
        <button className="btn-export-excel" onClick={onExport}>
          ↓ Export to Excel
        </button>
        <div className="project-total-box">
          Project Total: <span className="project-total-amount">{fmt(projectTotal(project))}</span>
        </div>
      </div>

      <ProjectEmployeesSection
        projectEmployeeIds={project.employees || []}
        allEmployees={allEmployees}
        onAdd={onAddEmployee}
        onRemove={onRemoveEmployee}
      />

      {project.groups.length === 0 && (
        <div className="welcome-state">No groups yet. Click "+ Add Group" to create one.</div>
      )}

      {project.groups.map((g) => (
        <GroupSection
          key={g.id}
          group={g}
          savedExpenses={savedExpenses}
          onUpdate={(updates) => onUpdateGroup(g.id, updates)}
          onDelete={() => onDeleteGroup(g.id)}
          onAddExpense={(template) => onAddExpense(g.id, template)}
          onUpdateExpense={(eid, updates) => onUpdateExpense(g.id, eid, updates)}
          onDeleteExpense={(eid) => onDeleteExpense(g.id, eid)}
          onToggleIncludeEmployees={(enabled) => onToggleGroupIncludeEmployees(g.id, enabled)}
          groupTotal={groupTotal}
        />
      ))}

      {showGroupPicker && (
        <GroupPicker
          savedGroups={savedGroups}
          onSelect={(template) => { setShowGroupPicker(false); onAddGroup(template); }}
          onClose={() => setShowGroupPicker(false)}
        />
      )}
    </div>
  );
}

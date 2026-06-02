import { useState, useEffect, useCallback } from 'react';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase';
import './App.css';

import { genId } from './utils';
import { exportProject } from './Functions/ExportProject/ExportProject';
import { LoginPage, EmployeesPage, SavedExpensesPage, SavedGroupsPage, ProjectDetailView } from './Pages';

export default function App() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [data, setData] = useState({ projects: [], employees: [], savedExpenses: [], savedGroups: [] });
  const [tab, setTab] = useState('projects');
  const [projectId, setProjectId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthLoading(false);
      if (!u) setProjectId(null);
    });
  }, []);

  useEffect(() => {
    if (!user) return;
    return onSnapshot(doc(db, 'users', user.uid), (snap) => {
      if (snap.exists()) {
        const d = snap.data();
        setData({
          projects: (d.projects || []).map((p) => ({ employees: [], ...p })),
          employees: d.employees || [],
          savedExpenses: d.savedExpenses || [],
          savedGroups: d.savedGroups || [],
        });
      } else {
        setData({ projects: [], employees: [], savedExpenses: [], savedGroups: [] });
      }
    });
  }, [user]);

  const save = useCallback((newData) => {
    if (!user) return;
    setDoc(doc(db, 'users', user.uid), newData);
  }, [user]);

  if (authLoading) return <div className="loading">Loading...</div>;
  if (!user) return <LoginPage />;

  const project = data.projects.find((p) => p.id === projectId);

  const projectTotal = (p) =>
    p.groups.reduce((sum, g) => sum + g.expenses.reduce((s, e) => s + e.count * e.cost * e.multiplier, 0) * g.multiplier, 0);

  const groupTotal = (g) =>
    g.expenses.reduce((s, e) => s + e.count * e.cost * e.multiplier, 0) * g.multiplier;

  // -- Projects --
  const addProject = () =>
    save({ ...data, projects: [...data.projects, { id: genId(), name: 'New Project', employees: [], groups: [] }] });

  const updateProject = (id, updates) =>
    save({ ...data, projects: data.projects.map((p) => p.id === id ? { ...p, ...updates } : p) });

  const deleteProject = (id) => {
    if (projectId === id) setProjectId(null);
    save({ ...data, projects: data.projects.filter((p) => p.id !== id) });
  };

  // -- Project employees --
  const addEmployeeToProject = (eid) => {
    const emp = data.employees.find((e) => e.id === eid);
    const updatedGroups = project.groups.map((g) => {
      if (!g.includeProjectEmployees) return g;
      if (g.expenses.some((e) => e.empId === eid)) return g;
      return {
        ...g,
        expenses: [...g.expenses, {
          id: genId(), empId: eid, desc: emp.name, count: 0, cost: emp.payRate || 0, multiplier: 1,
        }],
      };
    });
    save({ ...data, projects: data.projects.map((p) => p.id === projectId
      ? { ...project, employees: [...(project.employees || []), eid], groups: updatedGroups }
      : p) });
  };

  const removeEmployeeFromProject = (eid) =>
    updateProject(projectId, { employees: (project.employees || []).filter((id) => id !== eid) });

  // -- Groups --
  const addGroup = (template) => {
    let expenses = template ? template.expenses.map((e) => ({ ...e, id: genId() })) : [];
    if (template?.includeProjectEmployees) {
      const projectEmps = (project.employees || [])
        .map((id) => data.employees.find((e) => e.id === id))
        .filter((e) => e && !e.inactive);
      expenses = [...expenses, ...projectEmps.map((emp) => ({
        id: genId(), empId: emp.id, desc: emp.name, count: 0, cost: emp.payRate || 0, multiplier: 1,
      }))];
    }
    const newGroup = template
      ? { id: genId(), name: template.name, multiplier: template.multiplier,
          includeProjectEmployees: template.includeProjectEmployees || false, expenses }
      : { id: genId(), name: 'New Group', multiplier: 1, expenses: [] };
    updateProject(projectId, { groups: [...project.groups, newGroup] });
  };

  const updateGroup = (gid, updates) =>
    updateProject(projectId, { groups: project.groups.map((g) => g.id === gid ? { ...g, ...updates } : g) });

  const deleteGroup = (gid) =>
    updateProject(projectId, { groups: project.groups.filter((g) => g.id !== gid) });

  const toggleGroupIncludeEmployees = (gid, enabled) => {
    const grp = project.groups.find((g) => g.id === gid);
    let expenses = grp.expenses;
    if (enabled) {
      const projectEmps = (project.employees || [])
        .map((id) => data.employees.find((e) => e.id === id))
        .filter((e) => e && !e.inactive);
      const newRows = projectEmps
        .filter((emp) => !grp.expenses.some((e) => e.empId === emp.id))
        .map((emp) => ({ id: genId(), empId: emp.id, desc: emp.name, count: 0, cost: emp.payRate || 0, multiplier: 1 }));
      expenses = [...grp.expenses, ...newRows];
    }
    updateGroup(gid, { includeProjectEmployees: enabled, expenses });
  };

  // -- Expenses --
  const addExpense = (gid, template) => {
    const grp = project.groups.find((g) => g.id === gid);
    const newExpense = template
      ? { id: genId(), desc: template.desc, count: 1, cost: template.cost, multiplier: template.multiplier }
      : { id: genId(), desc: 'New Expense', count: 1, cost: 0, multiplier: 1 };
    updateGroup(gid, { expenses: [...grp.expenses, newExpense] });
  };

  const updateExpense = (gid, eid, updates) => {
    const grp = project.groups.find((g) => g.id === gid);
    updateGroup(gid, { expenses: grp.expenses.map((e) => e.id === eid ? { ...e, ...updates } : e) });
  };

  const deleteExpense = (gid, eid) => {
    const grp = project.groups.find((g) => g.id === gid);
    updateGroup(gid, { expenses: grp.expenses.filter((e) => e.id !== eid) });
  };

  // -- Employees --
  const addEmployee = () =>
    save({ ...data, employees: [...data.employees, { id: genId(), name: 'New Employee', title: '', payRate: 0, payType: 'hourly', inactive: false }] });

  const updateEmployee = (id, updates) =>
    save({ ...data, employees: data.employees.map((e) => e.id === id ? { ...e, ...updates } : e) });

  const deleteEmployee = (id) =>
    save({ ...data, employees: data.employees.map((e) => e.id === id ? { ...e, inactive: true } : e) });

  const reactivateEmployee = (id) =>
    save({ ...data, employees: data.employees.map((e) => e.id === id ? { ...e, inactive: false } : e) });

  const permanentlyDeleteEmployee = (id) => {
    const projects = data.projects.map((p) => ({ ...p, employees: (p.employees || []).filter((eid) => eid !== id) }));
    save({ ...data, employees: data.employees.filter((e) => e.id !== id), projects });
  };

  // -- Saved expenses --
  const addSavedExpense = () =>
    save({ ...data, savedExpenses: [...data.savedExpenses, { id: genId(), desc: 'New Template', cost: 0, multiplier: 1 }] });

  const updateSavedExpense = (id, updates) =>
    save({ ...data, savedExpenses: data.savedExpenses.map((s) => s.id === id ? { ...s, ...updates } : s) });

  const deleteSavedExpense = (id) =>
    save({ ...data, savedExpenses: data.savedExpenses.filter((s) => s.id !== id) });

  // -- Saved groups --
  const addSavedGroup = () =>
    save({ ...data, savedGroups: [...data.savedGroups, { id: genId(), name: 'New Group Template', multiplier: 1, expenses: [] }] });

  const updateSavedGroup = (id, updates) =>
    save({ ...data, savedGroups: data.savedGroups.map((g) => g.id === id ? { ...g, ...updates } : g) });

  const deleteSavedGroup = (id) =>
    save({ ...data, savedGroups: data.savedGroups.filter((g) => g.id !== id) });

  const addExpenseToSavedGroup = (gid, template) => {
    const sg = data.savedGroups.find((g) => g.id === gid);
    const newExp = template
      ? { id: genId(), desc: template.desc, count: 1, cost: template.cost, multiplier: template.multiplier }
      : { id: genId(), desc: 'New Expense', count: 1, cost: 0, multiplier: 1 };
    updateSavedGroup(gid, { expenses: [...sg.expenses, newExp] });
  };

  const updateExpenseInSavedGroup = (gid, eid, updates) => {
    const sg = data.savedGroups.find((g) => g.id === gid);
    updateSavedGroup(gid, { expenses: sg.expenses.map((e) => e.id === eid ? { ...e, ...updates } : e) });
  };

  const deleteExpenseFromSavedGroup = (gid, eid) => {
    const sg = data.savedGroups.find((g) => g.id === gid);
    updateSavedGroup(gid, { expenses: sg.expenses.filter((e) => e.id !== eid) });
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="app">
      {sidebarOpen && <div className="sidebar-overlay" onClick={closeSidebar} />}

      <aside className={`sidebar${sidebarOpen ? ' sidebar-open' : ''}`}>
        <div className="sidebar-section">
          <div className="sidebar-label">PROJECTS</div>
          {data.projects.map((p) => (
            <div
              key={p.id}
              className={`sidebar-item${projectId === p.id && tab === 'projects' ? ' active' : ''}`}
              onClick={() => { setProjectId(p.id); setTab('projects'); closeSidebar(); }}
            >
              <span className="sidebar-item-name">{p.name}</span>
              <button
                className="sidebar-item-delete"
                title="Delete project"
                onClick={(e) => { e.stopPropagation(); deleteProject(p.id); }}
              >✕</button>
            </div>
          ))}
          {data.projects.length === 0 && <div className="sidebar-empty">No projects yet</div>}
        </div>

        <div className="sidebar-section">
          <div className="sidebar-label">MANAGE</div>
          {[['employees', 'Employees'], ['savedExpenses', 'Saved Expenses'], ['savedGroups', 'Saved Groups']].map(([key, label]) => (
            <div
              key={key}
              className={`sidebar-item${tab === key ? ' active' : ''}`}
              onClick={() => { setTab(key); setProjectId(null); closeSidebar(); }}
            >
              {label}
            </div>
          ))}
        </div>

        <div className="sidebar-footer">
          <button className="sidebar-new-btn" onClick={addProject}>+ New Project</button>
        </div>
      </aside>

      <div className="main-wrapper">
        <header className="app-header">
          <button className="hamburger" onClick={() => setSidebarOpen((o) => !o)} aria-label="Toggle menu">
            ☰
          </button>
          <div className="user-info">
            {user.photoURL && <img src={user.photoURL} alt="" className="avatar" />}
            <span>{user.displayName || user.email}</span>
            <button onClick={() => signOut(auth)}>Sign Out</button>
          </div>
        </header>

        <main className="app-main">
          {tab === 'projects' && !projectId && (
            <div className="welcome-state">
              <p>Select a project from the sidebar, or click "+ New Project" to get started.</p>
            </div>
          )}

          {tab === 'projects' && projectId && project && (
            <ProjectDetailView
              project={project}
              savedExpenses={data.savedExpenses}
              savedGroups={data.savedGroups}
              onAddGroup={addGroup}
              onUpdateGroup={updateGroup}
              onDeleteGroup={deleteGroup}
              onAddExpense={addExpense}
              onUpdateExpense={updateExpense}
              onDeleteExpense={deleteExpense}
              onUpdateName={(name) => updateProject(projectId, { name })}
              onExport={() => exportProject(project)}
              groupTotal={groupTotal}
              projectTotal={projectTotal}
              allEmployees={data.employees}
              onAddEmployee={addEmployeeToProject}
              onRemoveEmployee={removeEmployeeFromProject}
              onToggleGroupIncludeEmployees={toggleGroupIncludeEmployees}
            />
          )}

          {tab === 'employees' && (
            <EmployeesPage
              employees={data.employees}
              onAdd={addEmployee}
              onUpdate={updateEmployee}
              onDeactivate={deleteEmployee}
              onReactivate={reactivateEmployee}
              onPermanentDelete={permanentlyDeleteEmployee}
            />
          )}

          {tab === 'savedExpenses' && (
            <SavedExpensesPage
              savedExpenses={data.savedExpenses}
              onAdd={addSavedExpense}
              onUpdate={updateSavedExpense}
              onDelete={deleteSavedExpense}
            />
          )}

          {tab === 'savedGroups' && (
            <SavedGroupsPage
              savedGroups={data.savedGroups}
              savedExpenses={data.savedExpenses}
              onAdd={addSavedGroup}
              onUpdate={updateSavedGroup}
              onDelete={deleteSavedGroup}
              onAddExpense={addExpenseToSavedGroup}
              onUpdateExpense={updateExpenseInSavedGroup}
              onDeleteExpense={deleteExpenseFromSavedGroup}
            />
          )}
        </main>
      </div>
    </div>
  );
}

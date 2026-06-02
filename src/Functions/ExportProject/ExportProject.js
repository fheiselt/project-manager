import * as XLSX from 'xlsx';

export const exportProject = (project) => {
  const groupTotal = (g) =>
    g.expenses.reduce((s, e) => s + e.count * e.cost * e.multiplier, 0) * g.multiplier;

  const wb = XLSX.utils.book_new();

  const summaryRows = [
    [project.name],
    [],
    ['Group', 'Multiplier', 'Total'],
    ...project.groups.map((g) => [g.name, g.multiplier, groupTotal(g)]),
    [],
    ['Project Total', '', project.groups.reduce((s, g) => s + groupTotal(g), 0)],
  ];
  const summary = XLSX.utils.aoa_to_sheet(summaryRows);
  summary['!cols'] = [{ wch: 30 }, { wch: 12 }, { wch: 14 }];
  XLSX.utils.book_append_sheet(wb, summary, 'Summary');

  const usedNames = new Set(['Summary']);
  project.groups.forEach((g) => {
    const rows = [
      [g.name],
      ['Multiplier:', g.multiplier],
      [],
      ['Description', 'Count', 'Unit Cost', 'Item Mult.', 'Line Total'],
      ...g.expenses.map((e) => [
        e.desc, e.count, e.cost, e.multiplier,
        e.count * e.cost * e.multiplier * g.multiplier,
      ]),
      [],
      ['Group Total', '', '', '', groupTotal(g)],
    ];
    const sheet = XLSX.utils.aoa_to_sheet(rows);
    sheet['!cols'] = [{ wch: 28 }, { wch: 8 }, { wch: 10 }, { wch: 10 }, { wch: 12 }];
    let name = g.name.substring(0, 31).replace(/[\\/*?[\]:]/g, '') || 'Group';
    let suffix = 2;
    while (usedNames.has(name)) name = name.substring(0, 28) + ' ' + suffix++;
    usedNames.add(name);
    XLSX.utils.book_append_sheet(wb, sheet, name);
  });

  XLSX.writeFile(wb, `${project.name.replace(/[\\/*?[\]:]/g, '')}.xlsx`);
};

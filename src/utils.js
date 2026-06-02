export const genId = () => Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
export const fmt = (n) => '$' + Number(n).toFixed(2);

export const PAY_TYPES = [
  { value: 'hourly', label: 'Hourly', suffix: '/hr' },
  { value: 'daily',  label: 'Daily',  suffix: '/day' },
  { value: 'weekly', label: 'Weekly', suffix: '/wk' },
  { value: 'flat',   label: 'Flat',   suffix: '' },
];

export const payLabel = (emp) => {
  const type = PAY_TYPES.find((t) => t.value === (emp.payType || 'hourly'));
  return `${fmt(emp.payRate || 0)}${type?.suffix ?? ''}`;
};

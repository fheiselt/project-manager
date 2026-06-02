import EditableText from '../EditableText/EditableText';
import EditableNumber from '../EditableNumber/EditableNumber';
import { PAY_TYPES } from '../../utils';

export default function EmployeeRow({ e, onUpdate, actionButton }) {
  return (
    <tr>
      <td><EditableText value={e.name} onChange={(name) => onUpdate(e.id, { name })} /></td>
      <td><EditableText value={e.title || ''} placeholder="—" onChange={(title) => onUpdate(e.id, { title })} /></td>
      <td><EditableNumber value={e.payRate || 0} onChange={(payRate) => onUpdate(e.id, { payRate })} /></td>
      <td>
        <select
          className="select-inline"
          value={e.payType || 'hourly'}
          onChange={(ev) => onUpdate(e.id, { payType: ev.target.value })}
        >
          {PAY_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </td>
      <td>{actionButton}</td>
    </tr>
  );
}

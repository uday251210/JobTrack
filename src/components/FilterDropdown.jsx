import { ChevronDown } from 'lucide-react';

export default function FilterDropdown({ value, onChange, options, label }) {
  return (
    <label className="select-field">
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
      <ChevronDown size={15} />
    </label>
  );
}

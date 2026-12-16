import { Search, X } from 'lucide-react';

export default function SearchBar({ value, onChange }) {
  return (
    <label className="search-field">
      <Search size={17} />
      <input
        type="search"
        aria-label="Search company or role"
        placeholder="Search company or role..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && <button className="search-clear" onClick={() => onChange('')} aria-label="Clear search"><X size={15} /></button>}
    </label>
  );
}

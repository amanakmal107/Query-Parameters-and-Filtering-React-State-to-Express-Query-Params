export default function SortDropdown({ value, onChange }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} className="sort-dropdown">
      <option value="newest">Newest First</option>
      <option value="oldest">Oldest First</option>
      <option value="title">Title (A-Z)</option>
    </select>
  );
}

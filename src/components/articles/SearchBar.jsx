import { Search, X } from 'lucide-react';

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search by printer model (e.g. PIXMA G3010), error code (e.g. 5100), or issue...',
}) {
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(value);
  };

  return (
    <form className="search-box" onSubmit={handleFormSubmit} role="search">
      <div className="search-input-wrap">
        <Search size={20} aria-hidden="true" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label="Search printer guides and troubleshooting articles"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear search query"
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
          >
            <X size={18} />
          </button>
        )}
      </div>
      <button type="submit" className="btn btn-primary">
        Search Guides
      </button>
    </form>
  );
}

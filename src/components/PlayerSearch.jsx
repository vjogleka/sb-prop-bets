import { useState } from 'react';

export default function PlayerSearch({ onSearch, onClear }) {
  const [query, setQuery] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    if (value.trim()) {
      onSearch(value.trim().toLowerCase());
    } else {
      onClear();
    }
  };

  const handleClear = () => {
    setQuery('');
    onClear();
  };

  return (
    <div className="relative px-5 mb-2">
      <div className="absolute inset-y-0 left-8 flex items-center pointer-events-none">
        <svg className="w-4 h-4 text-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Search players"
        className="w-full pl-9 pr-9 py-2.5 bg-bg-secondary rounded-lg text-sm text-text-primary placeholder-text-tertiary outline-none focus:ring-2 focus:ring-text-primary/10 transition-shadow"
      />
      {query && (
        <button
          onClick={handleClear}
          className="absolute inset-y-0 right-8 flex items-center text-text-tertiary"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}

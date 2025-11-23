'use client';

import { useState } from 'react';

const FILTERS = ['All', 'Kitchen', 'Bathroom', 'Full-home'];

export function ProjectFilters() {
  const [active, setActive] = useState('All');

  return (
    <div className="flex flex-wrap gap-3">
      {FILTERS.map((filter) => (
        <button
          key={filter}
          onClick={() => setActive(filter)}
          className={`rounded-full border px-5 py-2 text-sm ${
            active === filter ? 'border-brand-400 text-brand-100' : 'border-ink-800 text-ink-300'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

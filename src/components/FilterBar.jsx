import { LayoutGrid, List } from 'lucide-react';

const filters = ['Latest', 'Most Used', 'Storage Size', 'Date Added'];

export default function FilterBar() {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap gap-2">
        {filters.map((filter, index) => (
          <button
            key={filter}
            type="button"
            className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
              index === 0
                ? 'bg-blue-600 text-white'
                : 'bg-[#1b2433] text-slate-300 hover:bg-[#243044] hover:text-slate-100'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="inline-flex rounded-xl bg-[#1b2433] p-1">
        <button type="button" className="rounded-lg bg-[#283853] px-3 py-1.5 text-xs text-slate-100">
          <span className="flex items-center gap-1.5">
            <LayoutGrid size={14} /> Grid
          </span>
        </button>
        <button type="button" className="rounded-lg px-3 py-1.5 text-xs text-slate-400 hover:text-slate-200">
          <span className="flex items-center gap-1.5">
            <List size={14} /> List
          </span>
        </button>
      </div>
    </div>
  );
}

import { Clock3, Gamepad2, Grid2x2, RefreshCw, Sparkles, Wrench } from 'lucide-react';

const categories = [
  { key: 'all', label: 'All Apps', icon: Grid2x2 },
  { key: 'Productivity', label: 'Productivity', icon: Sparkles },
  { key: 'Tools', label: 'Tools', icon: Wrench },
  { key: 'Games', label: 'Games', icon: Gamepad2 }
];

function NavItem({ item, active, onClick }) {
  const Icon = item.icon;
  return (
    <button
      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors ${
        active ? 'bg-[#0f2661] text-blue-400' : 'text-slate-300 hover:bg-[#1a2130] hover:text-slate-100'
      }`}
      type="button"
      onClick={() => onClick(item.key)}
    >
      <span className="flex items-center gap-2.5">
        <Icon size={16} />
        {item.label}
      </span>
      {item.badge && (
        <span className="rounded-full bg-blue-600 px-2 py-0.5 text-xs font-semibold text-white">{item.badge}</span>
      )}
    </button>
  );
}

export default function Sidebar({ activeFilter, onFilterChange, onAddNew, updatesCount }) {
  const systemLinks = [
    { key: 'recent', label: 'Recent', icon: Clock3 },
    { key: 'updates', label: 'Updates', icon: RefreshCw, badge: String(updatesCount || 0) }
  ];

  return (
    <aside className="hidden h-screen w-[250px] shrink-0 flex-col border-r border-[#1f2937] bg-[#0d1320] p-3 lg:flex">
      <div className="mb-8 flex items-center gap-3 rounded-xl px-2 py-2">
        <div className="grid h-8 w-8 place-items-center rounded-lg bg-blue-600">
          <Grid2x2 size={16} className="text-white" />
        </div>
        <p className="text-xl font-semibold text-white">AppVault</p>
      </div>

      <div className="space-y-2">
        <p className="px-3 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">Categories</p>
        {categories.map((item) => (
          <NavItem
            key={item.key}
            item={item}
            active={activeFilter === item.key}
            onClick={onFilterChange}
          />
        ))}
      </div>

      <div className="mt-8 space-y-2">
        <p className="px-3 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">System</p>
        {systemLinks.map((item) => (
          <NavItem
            key={item.key}
            item={item}
            active={activeFilter === item.key}
            onClick={onFilterChange}
          />
        ))}
      </div>

      <div className="mt-auto pt-4">
        <button
          type="button"
          onClick={onAddNew}
          className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-500"
        >
          + Add New App
        </button>
      </div>
    </aside>
  );
}

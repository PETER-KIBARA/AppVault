import { Bell, Search, Settings } from 'lucide-react';

export default function Header({ query, onQueryChange }) {
  return (
    <header className="sticky top-0 z-20 border-b border-[#1f2937] bg-[#0B0E14]/90 px-4 py-4 backdrop-blur md:px-8">
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <div className="mx-auto flex max-w-3xl items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
            <Search size={18} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search apps, tools, or collections..."
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
            />
          </div>
        </div>

        <button type="button" className="grid h-9 w-9 place-items-center rounded-xl text-slate-300 hover:bg-[#1a2130]">
          <Bell size={17} />
        </button>
        <button type="button" className="grid h-9 w-9 place-items-center rounded-xl text-slate-300 hover:bg-[#1a2130]">
          <Settings size={17} />
        </button>

        <div className="hidden items-center gap-3 rounded-xl border border-white/10 bg-[#121826] px-3 py-1.5 md:flex">
          <div className="text-right">
            <p className="text-sm font-medium text-slate-100">Peter Kibara</p>
            <p className="text-xs text-slate-500">owner</p>
          </div>
          <div className="h-8 w-8 rounded-full bg-[url('https://peterkibara.web.app/assets/img/profile/peter.png')] bg-cover bg-center" />
        </div>
      </div>
    </header>
  );
}

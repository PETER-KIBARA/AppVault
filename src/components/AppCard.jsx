import { CircleDot, Star } from 'lucide-react';

export default function AppCard({ app }) {
  const Icon = app.icon;

  return (
    <article className="relative rounded-2xl border border-[#253046] bg-[#161B22] p-4">
      {app.updateAvailable && (
        <span className="absolute right-4 top-3 rounded-full bg-orange-500/20 px-2 py-0.5 text-[10px] font-bold tracking-wide text-orange-500">
          UPDATE
        </span>
      )}

      <div className="mb-6 flex items-start justify-between">
        <div className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${app.iconBg}`}>
          <Icon size={18} className="text-white" />
        </div>
        <button type="button" className="text-slate-500 transition hover:text-blue-500">
          <Star size={16} fill={app.favorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      <h3 className="text-xl font-semibold text-white">{app.name}</h3>
      <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
        <CircleDot size={10} />
        <span>{app.version}</span>
        {app.channel && <span>• {app.channel}</span>}
        {app.updateAvailable && (
          <span className="text-orange-500">• New {app.newVersion}</span>
        )}
      </div>

      <button
        type="button"
        className={`mt-6 w-full rounded-xl py-2.5 text-sm font-semibold transition ${
          app.action === 'Update' ? 'bg-blue-600 text-white hover:bg-blue-500' : 'bg-[#17346c] text-blue-300 hover:bg-[#1f488f]'
        }`}
      >
        {app.action}
      </button>
    </article>
  );
}

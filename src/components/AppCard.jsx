import { CircleDot, Code2, Database, Download, FileText, Gamepad2, MessageSquare, Music2, Palette, Star, Video } from 'lucide-react';

const iconMap = {
  code: Code2,
  file: FileText,
  palette: Palette,
  message: MessageSquare,
  music: Music2,
  database: Database,
  video: Video,
  gamepad: Gamepad2
};

export default function AppCard({ app, onDownload, onToggleFavorite }) {
  const Icon = iconMap[app.icon] || Code2;

  return (
    <article className="relative rounded-2xl border border-[#253046] bg-[#161B22] p-4 transition duration-200 hover:scale-[1.015]">
      {app.screenshotUrl && (
        <img
          src={app.screenshotUrl}
          alt={`${app.name} screenshot`}
          className="mb-4 h-36 w-full rounded-xl object-cover"
          loading="lazy"
        />
      )}

      <div className="mb-6 flex items-start justify-between">
        <div className={`grid h-11 w-11 place-items-center rounded-xl ${app.iconColor}`}>
          <Icon size={18} className="text-white" />
        </div>
        <button
          type="button"
          onClick={() => onToggleFavorite(app.id)}
          className="text-slate-500 transition hover:text-blue-500"
        >
          <Star size={16} fill={app.isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      <h3 className="text-xl font-semibold text-white">{app.name}</h3>
      {app.description && (
        <p className="mt-1 line-clamp-2 text-xs text-slate-400">{app.description}</p>
      )}
      <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
        <CircleDot size={10} />
        <span>v{app.version}</span>
        <span>• {app.category}</span>
        {app.downloads > 0 && <span>• {app.downloads} downloads</span>}
      </div>

      <button
        type="button"
        onClick={() => onDownload(app)}
        className="mt-6 w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
      >
        <span className="flex items-center justify-center gap-2">
          <Download size={16} /> Download APK
        </span>
      </button>
    </article>
  );
}

import AppCard from './AppCard';

export default function AppGrid({ apps, onDownload, onToggleFavorite, viewMode }) {
  return (
    <section
      className={
        viewMode === 'list'
          ? 'grid grid-cols-1 gap-4'
          : 'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4'
      }
    >
      {apps.length === 0 ? (
        <div className="col-span-full rounded-2xl border border-[#253046] bg-[#161B22] p-10 text-center text-slate-400">
          No apps found. Upload an APK and screenshot to publish the first app.
        </div>
      ) : (
        apps.map((app) => (
          <AppCard
            key={app.id}
            app={app}
            onDownload={onDownload}
            onToggleFavorite={onToggleFavorite}
          />
        ))
      )}
    </section>
  );
}

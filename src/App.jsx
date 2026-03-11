import AppCard from './components/AppCard';
import FilterBar from './components/FilterBar';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import { apps } from './data/apps';

export default function App() {
  return (
    <div className="h-screen overflow-hidden bg-[#0B0E14] text-white">
      <div className="flex h-full">
        <Sidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <Header />

          <main className="flex-1 overflow-y-auto px-4 pb-8 pt-6 md:px-8">
            <section className="mb-7">
              <h1 className="text-4xl font-bold text-white">All Apps</h1>
              <p className="mt-2 text-slate-400">Manage and launch your personal collection of 24 apps.</p>
            </section>

            <FilterBar />

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {apps.map((app) => (
                <AppCard key={app.id} app={app} />
              ))}
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}

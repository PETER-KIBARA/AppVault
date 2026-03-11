import { LayoutGrid, List } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { addDoc, collection, doc, increment, onSnapshot, orderBy, query, serverTimestamp, updateDoc } from 'firebase/firestore';
import AddAppModal from './components/AddAppModal';
import AppGrid from './components/AppGrid';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import { db, isFirebaseConfigured } from './lib/firebase';

const LOCAL_APPS_KEY = 'appvault_local_apps';

const iconColorsByCategory = {
  Productivity: 'bg-blue-500',
  Tools: 'bg-orange-500',
  Games: 'bg-indigo-500'
};

function loadLocalApps() {
  try {
    const parsed = JSON.parse(localStorage.getItem(LOCAL_APPS_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [apps, setApps] = useState(loadLocalApps);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState('Latest');
  const [viewMode, setViewMode] = useState('grid');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [toast, setToast] = useState('');

  useEffect(() => {
    localStorage.setItem(LOCAL_APPS_KEY, JSON.stringify(apps));
  }, [apps]);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setToast('Cloud DB not configured. Using local save mode.');
      setIsLoading(false);
      return undefined;
    }

    const appsQuery = query(collection(db, 'apps'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(
      appsQuery,
      (snapshot) => {
        const nextApps = snapshot.docs.map((snapshotDoc) => ({
          id: snapshotDoc.id,
          ...snapshotDoc.data(),
          installedAt: snapshotDoc.data().createdAt?.toMillis?.() || Date.now()
        }));
        setApps(nextApps);
        setIsLoading(false);
      },
      (error) => {
        console.error('[AppVault] Firestore listener error:', error);
        const msg = error?.code === 'permission-denied'
          ? 'Cloud sync denied. New apps will be saved locally on this device.'
          : error?.code === 'not-found'
          ? 'Cloud database not found. New apps will be saved locally.'
          : error?.message
          ? `Cloud read failed: ${error.message}. Using local mode.`
          : 'Cloud read failed. Using local mode.';
        setToast(msg);
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = setTimeout(() => setToast(''), 1800);
    return () => clearTimeout(timeout);
  }, [toast]);

  const filteredApps = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    let nextApps = [...apps];

    if (activeFilter === 'recent') {
      nextApps = nextApps.sort((a, b) => b.installedAt - a.installedAt);
    } else if (activeFilter === 'updates') {
      nextApps = nextApps.filter((app) => app.status === 'update_available');
    } else if (activeFilter !== 'all') {
      nextApps = nextApps.filter((app) => app.category === activeFilter);
    }

    if (query) {
      nextApps = nextApps.filter(
        (app) => app.name.toLowerCase().includes(query) || app.category.toLowerCase().includes(query)
      );
    }

    if (sortBy === 'Most Used') {
      nextApps = nextApps.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'Storage Size') {
      nextApps = nextApps.sort((a, b) => b.name.length - a.name.length);
    } else if (sortBy === 'Date Added') {
      nextApps = nextApps.sort((a, b) => a.installedAt - b.installedAt);
    } else {
      nextApps = nextApps.sort((a, b) => b.installedAt - a.installedAt);
    }

    return nextApps;
  }, [apps, activeFilter, searchQuery, sortBy]);

  const handleAddApp = async ({ name, category, version, apkUrl, screenshotUrl, description }) => {
    const localApp = {
      id: `local-${Date.now()}`,
      name,
      category,
      version,
      description: description || '',
      status: 'installed',
      iconColor: iconColorsByCategory[category] || 'bg-blue-500',
      icon: category === 'Games' ? 'gamepad' : category === 'Tools' ? 'database' : 'code',
      isFavorite: false,
      apkUrl,
      screenshotUrl,
      downloads: 0,
      installedAt: Date.now()
    };

    if (!isFirebaseConfigured) {
      setApps((prev) => [localApp, ...prev]);
      setIsModalOpen(false);
      setToast(`${name} saved locally on this device.`);
      return;
    }

    setIsSaving(true);
    try {
      await addDoc(collection(db, 'apps'), {
        name,
        category,
        version,
        description: description || '',
        status: 'installed',
        iconColor: iconColorsByCategory[category] || 'bg-blue-500',
        icon: category === 'Games' ? 'gamepad' : category === 'Tools' ? 'database' : 'code',
        isFavorite: false,
        apkUrl,
        screenshotUrl,
        downloads: 0,
        createdAt: serverTimestamp()
      });

      setToast(`${name} saved to AppVault.`);
      setIsModalOpen(false);
    } catch (err) {
      console.error('[AppVault] Firestore save error:', err);
      setApps((prev) => [localApp, ...prev]);
      setIsModalOpen(false);
      const msg = err?.code === 'permission-denied'
        ? `${name} saved locally. Cloud write was denied.`
        : err?.code === 'not-found'
        ? `${name} saved locally. Cloud database was not found.`
        : err?.message
        ? `${name} saved locally. Cloud error: ${err.message}`
        : `${name} saved locally.`;
      setToast(msg);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDownload = async (app) => {
    window.open(app.apkUrl, '_blank', 'noopener,noreferrer');
    if (String(app.id).startsWith('local-')) {
      setApps((prev) => prev.map((item) => (item.id === app.id ? { ...item, downloads: (item.downloads || 0) + 1 } : item)));
      return;
    }
    if (!isFirebaseConfigured) return;
    try {
      await updateDoc(doc(db, 'apps', app.id), { downloads: increment(1) });
    } catch {
      setToast('Download started, but failed to update download count.');
    }
  };

  const handleToggleFavorite = async (id) => {
    const selectedApp = apps.find((app) => app.id === id);
    if (!selectedApp) return;
    if (String(id).startsWith('local-') || !isFirebaseConfigured) {
      setApps((prev) => prev.map((app) => (app.id === id ? { ...app, isFavorite: !app.isFavorite } : app)));
      return;
    }
    try {
      await updateDoc(doc(db, 'apps', id), { isFavorite: !selectedApp.isFavorite });
    } catch {
      setToast('Could not update favorite status.');
    }
  };

  const sortFilters = ['Latest', 'Most Used', 'Storage Size', 'Date Added'];
  const updatesCount = apps.filter((app) => app.status === 'update_available').length;

  return (
    <div className="h-screen overflow-hidden bg-[#0B0E14] text-white">
      {toast && (
        <div className="fixed right-4 top-4 z-[60] rounded-xl border border-[#2a3b57] bg-[#121a29] px-4 py-2 text-sm text-slate-100 shadow-lg">
          {toast}
        </div>
      )}

      <div className="flex h-full">
        <Sidebar
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onAddNew={() => setIsModalOpen(true)}
          updatesCount={updatesCount}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <Header query={searchQuery} onQueryChange={setSearchQuery} />

          <main className="flex-1 overflow-y-auto px-4 pb-8 pt-6 md:px-8">
            <section className="mb-7">
              <h1 className="text-4xl font-bold text-white">All Apps</h1>
              <p className="mt-2 text-slate-400">Paste a GitHub Release link to publish your APK for everyone to download.</p>
            </section>

            {!isFirebaseConfigured && (
              <div className="mb-4 rounded-xl border border-amber-600/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-300">
                Cloud sync is unavailable. New apps are saved locally on this device.
              </div>
            )}

            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {sortFilters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setSortBy(filter)}
                    className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                      sortBy === filter
                        ? 'bg-blue-600 text-white hover:brightness-110'
                        : 'bg-[#1b2433] text-slate-300 hover:bg-[#243044] hover:text-slate-100'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <div className="inline-flex rounded-xl bg-[#1b2433] p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`rounded-lg px-3 py-1.5 text-xs ${
                    viewMode === 'grid' ? 'bg-[#283853] text-slate-100' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <LayoutGrid size={14} /> Grid
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`rounded-lg px-3 py-1.5 text-xs ${
                    viewMode === 'list' ? 'bg-[#283853] text-slate-100' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <List size={14} /> List
                  </span>
                </button>
              </div>
            </div>

            {isLoading ? (
              <div className="rounded-2xl border border-[#253046] bg-[#161B22] p-8 text-center text-slate-400">Loading apps...</div>
            ) : (
              <AppGrid
                apps={filteredApps}
                onDownload={handleDownload}
                onToggleFavorite={handleToggleFavorite}
                viewMode={viewMode}
              />
            )}
          </main>
        </div>
      </div>

      <AddAppModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddApp}
        isSaving={isSaving}
      />
    </div>
  );
}

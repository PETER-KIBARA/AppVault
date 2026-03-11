import { Github, ImageIcon, Loader2, Save, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const defaultForm = {
  name: '',
  category: 'Productivity',
  version: '',
  description: '',
  apkUrl: '',
  screenshotUrl: ''
};

function Field({ label, children, hint }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-300">{label}</label>
      {children}
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

function isValidUrl(value) {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

export default function AddAppModal({ isOpen, onClose, onSubmit, isSaving }) {
  const [form, setForm] = useState(defaultForm);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setForm(defaultForm);
      setError('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const set = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim()) return setError('App name is required.');
    if (!form.version.trim()) return setError('Version is required.');
    if (!form.apkUrl.trim()) return setError('APK download URL is required.');
    if (!isValidUrl(form.apkUrl)) return setError('APK URL is not a valid URL.');
    if (form.screenshotUrl && !isValidUrl(form.screenshotUrl))
      return setError('Screenshot URL is not a valid URL.');

    setError('');
    onSubmit({
      name: form.name.trim(),
      category: form.category,
      version: form.version.trim(),
      description: form.description.trim(),
      apkUrl: form.apkUrl.trim(),
      screenshotUrl: form.screenshotUrl.trim()
    });
  };

  const handleClose = () => {
    if (isSaving) return;
    onClose();
  };

  const inputCls =
    'w-full rounded-xl border border-[#2b3648] bg-[#0F1421] px-3 py-2.5 text-sm text-white outline-none transition focus:border-blue-500 placeholder:text-slate-600';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-lg rounded-2xl border border-[#253046] bg-[#161B22] p-5 my-auto">

        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">Publish App to Vault</h2>
            <p className="mt-0.5 text-xs text-slate-500">Metadata is stored in Firestore. Files live on GitHub.</p>
          </div>
          <button type="button" onClick={handleClose} className="rounded-lg p-1.5 text-slate-400 transition hover:bg-[#1f2937] hover:text-white">
            <X size={18} />
          </button>
        </div>

        {/* GitHub tip banner */}
        <div className="mb-5 flex gap-3 rounded-xl border border-blue-900/60 bg-blue-950/40 p-3">
          <Github size={18} className="mt-0.5 shrink-0 text-blue-400" />
          <div className="text-xs text-slate-300 leading-relaxed">
            <span className="font-semibold text-blue-300">How to get a free APK link: </span>
            Go to your GitHub repo → <strong>Releases</strong> → Create a new release → attach the <code className="rounded bg-[#0f1421] px-1 py-0.5 text-blue-300">.apk</code> file → right-click the uploaded file and <em>Copy link</em>. Paste it below.
          </div>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Row: name + version */}
          <div className="grid grid-cols-2 gap-3">
            <Field label="App Name">
              <input value={form.name} onChange={set('name')} className={inputCls} placeholder="My APP" />
            </Field>
            <Field label="Version">
              <input value={form.version} onChange={set('version')} className={inputCls} placeholder="1.0.0" />
            </Field>
          </div>

          <Field label="Category">
            <select value={form.category} onChange={set('category')} className={inputCls}>
              <option>Productivity</option>
              <option>Tools</option>
              <option>Games</option>
            </select>
          </Field>

          <Field label="Description" hint="Optional — shown on the app card.">
            <textarea
              value={form.description}
              onChange={set('description')}
              rows={2}
              className={`${inputCls} resize-none`}
              placeholder="What does this app do?"
            />
          </Field>

          <Field
            label={<span className="flex items-center gap-1.5"><Github size={13} /> APK Download URL <span className="text-red-400">*</span></span>}
            hint="Paste GitHub Release asset link, Google Drive share URL, or any direct .apk link."
          >
            <input
              value={form.apkUrl}
              onChange={set('apkUrl')}
              className={inputCls}
              placeholder="https://github.com/you/repo/releases/download/v1.0/app.apk"
            />
          </Field>

          <Field
            label={<span className="flex items-center gap-1.5"><ImageIcon size={13} /> Screenshot URL</span>}
            hint="Optional — any direct image URL (PNG, JPG, WebP). Used as the card preview."
          >
            <input
              value={form.screenshotUrl}
              onChange={set('screenshotUrl')}
              className={inputCls}
              placeholder="https://i.imgur.com/yourscreenshot.png"
            />
            {form.screenshotUrl && isValidUrl(form.screenshotUrl) && (
              <img
                src={form.screenshotUrl}
                alt="preview"
                className="mt-2 h-28 w-full rounded-lg object-cover"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            )}
          </Field>

          {error && <p className="rounded-lg bg-red-900/30 px-3 py-2 text-sm text-red-400">{error}</p>}

          <div className="flex justify-end gap-2 pt-1">
            <button type="button" onClick={handleClose} disabled={isSaving}
              className="rounded-xl bg-[#1f2937] px-4 py-2 text-sm font-medium text-slate-300 transition hover:brightness-110 disabled:opacity-50">
              Cancel
            </button>
            <button type="submit" disabled={isSaving}
              className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-50">
              <span className="flex items-center gap-2">
                {isSaving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
                {isSaving ? 'Saving...' : 'Save to Vault'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

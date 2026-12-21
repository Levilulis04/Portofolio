import { Lock } from 'lucide-react';
import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import OwnerStudio from './components/OwnerStudio';
import PortfolioModal from './components/PortfolioModal';
import PublicView from './components/PublicView';
import {
  DEFAULT_EXPERIENCES,
  DEFAULT_PORTFOLIO_ITEMS,
  DEFAULT_PROFILE,
} from './data/defaultPortfolio';
import {
  KEYS,
  clearAllFileRecords,
  deleteFileRecord,
  getAllFileRecords,
  loadJSON,
  saveFileRecord,
  saveJSON,
} from './utils/storage';

export default function App() {
  const [mode, setMode] = useState('public'); // 'public' | 'owner'
  const [profile, setProfile] = useState(() =>
    loadJSON(KEYS.PROFILE, DEFAULT_PROFILE)
  );
  const [items, setItems] = useState(() =>
    loadJSON(KEYS.ITEMS, DEFAULT_PORTFOLIO_ITEMS)
  );
  const [experiences, setExperiences] = useState(() =>
    loadJSON(KEYS.EXPERIENCES, DEFAULT_EXPERIENCES)
  );
  const [ownerPin, setOwnerPin] = useState(() => loadJSON(KEYS.PIN, ''));
  const [isUnlocked, setIsUnlocked] = useState(true);
  const [pinPromptOpen, setPinPromptOpen] = useState(false);
  const [pinAttempt, setPinAttempt] = useState('');
  const [pinError, setPinError] = useState('');

  const [filesMap, setFilesMap] = useState({});
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    getAllFileRecords()
      .then((map) => setFilesMap(map))
      .catch((err) => console.error('Failed to load IndexedDB files:', err));
  }, []);

  useEffect(() => {
    saveJSON(KEYS.PROFILE, profile);
  }, [profile]);

  useEffect(() => {
    saveJSON(KEYS.ITEMS, items);
  }, [items]);

  useEffect(() => {
    saveJSON(KEYS.EXPERIENCES, experiences);
  }, [experiences]);

  useEffect(() => {
    saveJSON(KEYS.PIN, ownerPin);
    if (!ownerPin) setIsUnlocked(true);
  }, [ownerPin]);

  const handleChangeMode = (targetMode) => {
    if (targetMode === 'owner' && ownerPin && !isUnlocked) {
      setPinAttempt('');
      setPinError('');
      setPinPromptOpen(true);
      return;
    }
    setMode(targetMode);
  };

  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (pinAttempt === ownerPin) {
      setIsUnlocked(true);
      setPinPromptOpen(false);
      setMode('owner');
    } else {
      setPinError('PIN salah. Silakan coba lagi.');
    }
  };

  const handleSaveFile = async (id, file) => {
    const rec = await saveFileRecord(id, file);
    setFilesMap((prev) => ({ ...prev, [id]: rec }));
    return rec;
  };

  const handleDeleteFile = async (id) => {
    await deleteFileRecord(id);
    setFilesMap((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const handleSaveItem = (payload) => {
    setItems((prev) => {
      const exists = prev.some((it) => it.id === payload.id);
      if (exists) {
        return prev.map((it) =>
          it.id === payload.id ? { ...it, ...payload } : it
        );
      }
      return [payload, ...prev];
    });
  };

  const handleDeleteItem = async (id, fileId) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
    if (fileId) {
      await handleDeleteFile(fileId);
    }
  };

  const handleToggleFeatured = (id) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, featured: !it.featured } : it
      )
    );
  };

  const handleExportBackup = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      profile,
      items,
      experiences,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portfolio-backup-${profile.name.toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleResetDefaults = async () => {
    await clearAllFileRecords();
    setFilesMap({});
    setProfile(DEFAULT_PROFILE);
    setItems(DEFAULT_PORTFOLIO_ITEMS);
    setExperiences(DEFAULT_EXPERIENCES);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar
        mode={mode}
        onChangeMode={handleChangeMode}
        ownerLocked={Boolean(ownerPin) && !isUnlocked}
        profileName={profile.name}
        initials={profile.initials}
      />

      {mode === 'public' ? (
        <PublicView
          profile={profile}
          items={items}
          experiences={experiences}
          filesMap={filesMap}
          onSelectPortfolioItem={setSelectedItem}
          onOpenOwnerStudio={() => handleChangeMode('owner')}
        />
      ) : (
        <OwnerStudio
          profile={profile}
          items={items}
          experiences={experiences}
          filesMap={filesMap}
          ownerPin={ownerPin}
          onUpdateProfile={setProfile}
          onSaveItem={handleSaveItem}
          onDeleteItem={handleDeleteItem}
          onToggleFeatured={handleToggleFeatured}
          onSaveFile={handleSaveFile}
          onDeleteFile={handleDeleteFile}
          onUpdateExperiences={setExperiences}
          onUpdatePin={(newPin) => {
            setOwnerPin(newPin);
            if (!newPin) setIsUnlocked(true);
          }}
          onExportBackup={handleExportBackup}
          onResetDefaults={handleResetDefaults}
          onPreviewItem={setSelectedItem}
          onSwitchToPublic={() => setMode('public')}
        />
      )}

      {/* Portfolio Detail / PDF / Image Modal */}
      <PortfolioModal
        item={selectedItem}
        fileRecord={selectedItem?.fileId ? filesMap[selectedItem.fileId] : null}
        filesMap={filesMap}
        onClose={() => setSelectedItem(null)}
      />

      {/* PIN Modal if Owner Studio is Locked */}
      {pinPromptOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setPinPromptOpen(false)}
        >
          <form
            onSubmit={handlePinSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="rounded-xl bg-slate-900 p-2 text-white">
                <Lock className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Owner Studio Terkunci
                </h3>
                <p className="text-xs text-slate-500">
                  Masukkan PIN untuk mengelola portfolio
                </p>
              </div>
            </div>

            <input
              type="password"
              autoFocus
              value={pinAttempt}
              onChange={(e) => setPinAttempt(e.target.value)}
              placeholder="Masukkan PIN..."
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
            {pinError && <p className="text-xs font-medium text-rose-600">{pinError}</p>}

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPinPromptOpen(false)}
                className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                Buka Studio
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

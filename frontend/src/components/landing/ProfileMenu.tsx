import { useEffect, useState } from 'react';
import { useDisplayName } from '../../hooks/useDisplayName';
import { useBio } from '../../hooks/useBio';
import { useTheme } from '../../hooks/useTheme';
import { firstLetter } from '../../lib/format';
import {
  currentPermission,
  getNotificationPreference,
  notificationsSupported,
  requestNotificationPermission,
  setNotificationPreference,
} from '../../lib/notifications';

interface ProfileMenuProps {
  open: boolean;
  onClose: () => void;
}

export default function ProfileMenu({ open, onClose }: ProfileMenuProps) {
  const { displayName, setDisplayName } = useDisplayName();
  const { bio, setBio } = useBio();
  const { theme, toggleTheme } = useTheme();

  const [nameDraft, setNameDraft] = useState(displayName ?? '');
  const [bioDraft, setBioDraft] = useState(bio);
  const [notifyEnabled, setNotifyEnabled] = useState(() => getNotificationPreference());
  const [permission, setPermission] = useState(() => currentPermission());
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (open) {
      setNameDraft(displayName ?? '');
      setBioDraft(bio);
      setSaved(false);
    }
    // Only re-sync drafts when the popup opens — not on every displayName/bio
    // change while it's open, which would otherwise fight with handleSave's
    // own state updates (the two hooks now broadcast changes to every mounted
    // instance, including this one).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  const toggleNotifications = async () => {
    if (!notifyEnabled && permission === 'default') {
      const result = await requestNotificationPermission();
      setPermission(result);
      if (result !== 'granted') return;
    }
    const next = !notifyEnabled;
    setNotifyEnabled(next);
    setNotificationPreference(next);
  };

  const handleSave = () => {
    if (nameDraft.trim()) setDisplayName(nameDraft);
    setBio(bioDraft);
    setSaved(true);
    window.setTimeout(() => {
      setSaved(false);
      onClose();
    }, 700);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm px-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="glass-card w-full max-w-md p-6 sm:p-7 animate-pop-in max-h-[90vh] overflow-y-auto scrollbar-thin"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-full bg-gradient-to-br from-brand-500 to-fuchsia-600 flex items-center justify-center text-white font-bold shadow-md shadow-brand-500/30">
              {firstLetter(nameDraft || 'You')}
            </span>
            <div>
              <p className="font-display font-bold leading-tight">Your Profile</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Stored only in this browser</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-500/10 transition"
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="space-y-5">
          <div>
            <label htmlFor="profile-name" className="block text-sm font-medium mb-1.5 text-slate-600 dark:text-slate-300">
              Name
            </label>
            <input
              id="profile-name"
              value={nameDraft}
              onChange={(e) => setNameDraft(e.target.value)}
              placeholder="e.g. Arjun"
              maxLength={30}
              className="w-full rounded-xl px-4 py-2.5 bg-white/70 dark:bg-slate-800/70 border border-slate-200
                dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm placeholder:text-slate-400"
            />
          </div>

          <div>
            <label htmlFor="profile-bio" className="block text-sm font-medium mb-1.5 text-slate-600 dark:text-slate-300">
              Bio / Description
            </label>
            <textarea
              id="profile-bio"
              value={bioDraft}
              onChange={(e) => setBioDraft(e.target.value)}
              placeholder="A short line about you..."
              maxLength={140}
              rows={3}
              className="w-full rounded-xl px-4 py-2.5 bg-white/70 dark:bg-slate-800/70 border border-slate-200
                dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm placeholder:text-slate-400 resize-none"
            />
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Theme</span>
            <div className="flex items-center rounded-full bg-slate-200/70 dark:bg-slate-800/70 p-1 gap-1">
              <button
                onClick={() => theme !== 'light' && toggleTheme()}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                  theme === 'light' ? 'bg-white shadow text-slate-800' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                ☀️ Light
              </button>
              <button
                onClick={() => theme !== 'dark' && toggleTheme()}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                  theme === 'dark' ? 'bg-slate-700 shadow text-white' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                🌙 Dark
              </button>
            </div>
          </div>

          {notificationsSupported() && (
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">Notifications</p>
                <p className="text-xs text-slate-400">New messages and files while you're away</p>
              </div>
              <button
                onClick={toggleNotifications}
                role="switch"
                aria-checked={notifyEnabled && permission === 'granted'}
                className={`w-10 h-6 rounded-full relative transition shrink-0 ${
                  notifyEnabled && permission === 'granted' ? 'bg-brand-500' : 'bg-slate-300 dark:bg-slate-600'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    notifyEnabled && permission === 'granted' ? 'translate-x-[18px]' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          )}

          <button
            onClick={handleSave}
            className="w-full rounded-xl py-3 font-semibold text-white bg-gradient-to-r from-brand-500
              to-brand-700 hover:from-brand-600 hover:to-brand-800 active:scale-[0.98] transition
              shadow-lg shadow-brand-500/30"
          >
            {saved ? 'Saved ✓' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
}

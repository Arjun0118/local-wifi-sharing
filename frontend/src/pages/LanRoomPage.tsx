import { useState } from 'react';
import { Link } from 'react-router-dom';
import NameGate from '../components/NameGate';
import ConnectionBadge from '../components/ConnectionBadge';
import OnlineUsers from '../components/OnlineUsers';
import ThemeToggle from '../components/ThemeToggle';
import QRPanel from '../components/QRPanel';
import ToastStack from '../components/ToastStack';
import SharedTextArea from '../components/SharedTextArea';
import MessageBoard from '../components/MessageBoard';
import ConfirmModal from '../components/ConfirmModal';
import FabClearBoard from '../components/FabClearBoard';
import NotificationSettingsButton from '../components/NotificationSettingsButton';
import NotificationPermissionBanner from '../components/NotificationPermissionBanner';
import AdSlot from '../components/ads/AdSlot';
import { useDisplayName } from '../hooks/useDisplayName';
import { useTheme } from '../hooks/useTheme';
import { useRoom } from '../hooks/useRoom';
import { useFileUploads } from '../hooks/useFileUploads';
import SEO from '../components/SEO';
import { ROUTES_META } from '../lib/routeMeta';

export default function LanRoomPage() {
  const { displayName, setDisplayName } = useDisplayName();
  const { theme, toggleTheme } = useTheme();
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const {
    status,
    users,
    messages,
    files,
    sharedText,
    typingUsers,
    toasts,
    selfId,
    roomId,
    updateSharedText,
    sendMessage,
    editMessage,
    deleteMessage,
    reactToMessage,
    togglePinMessage,
    deleteFile,
    startTyping,
    stopTyping,
    clearBoard,
    pushToast,
  } = useRoom(displayName);

  const { uploads, uploadFiles, cancelUpload, dismissUpload } = useFileUploads({
    roomId,
    selfId,
    displayName,
    onError: (message) => pushToast(message, 'error'),
    onSuccess: (message) => pushToast(message, 'info'),
  });

  if (!displayName) {
    return <NameGate onSubmit={setDisplayName} />;
  }

  const typingNames = Object.values(typingUsers);

  return (
    <div className="min-h-screen pb-24">
      <SEO
        title={ROUTES_META.wifi.title}
        description={ROUTES_META.wifi.description}
        keywords={ROUTES_META.wifi.keywords}
        path={ROUTES_META.wifi.routePath}
        jsonLd={ROUTES_META.wifi.jsonLd}
      />

      <ToastStack toasts={toasts} />

      <header className="sticky top-0 z-20 backdrop-blur-xl bg-white/40 dark:bg-slate-950/40 border-b border-white/30 dark:border-slate-800/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Link
              to="/"
              aria-label="Back to home"
              className="flex items-center justify-center w-8 h-8 rounded-full text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-white/60 dark:hover:bg-slate-800/60 transition shrink-0"
            >
              <span aria-hidden className="text-lg">←</span>
            </Link>
            <Link to="/" className="flex items-center gap-2 min-w-0" aria-label="Local WiFi Share home">
              <span className="text-2xl">📶</span>
              <span className="hidden sm:block">
                <span className="block font-bold text-base sm:text-lg leading-tight">Local WiFi Share</span>
                <span className="block text-[11px] text-slate-400 leading-tight">
                  Real-time WiFi sharing — text &amp; files, live for everyone on this network
                </span>
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-2 flex-wrap justify-end">
            <ConnectionBadge status={status} />
            <OnlineUsers users={users} selfId={selfId} />
            <QRPanel />
            <NotificationSettingsButton />
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </div>
        </div>
      </header>

      <main className="max-w-4xl xl:max-w-6xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 xl:grid-cols-[160px_minmax(0,1fr)_160px] gap-6">
        <aside className="hidden xl:flex flex-col gap-5 items-center sticky top-24 self-start">
          <AdSlot slot="left-sidebar-top" width={160} height={290} />
          <AdSlot slot="left-sidebar-bottom" width={160} height={290} />
        </aside>

        <div className="flex flex-col gap-6 min-w-0">
          <SharedTextArea
            sharedText={sharedText}
            onChange={updateSharedText}
            onTypingStart={startTyping}
            onTypingStop={stopTyping}
          />

          <MessageBoard
            messages={messages}
            files={files}
            roomId={roomId ?? ''}
            users={users}
            selfId={selfId}
            typingNames={typingNames}
            uploads={uploads}
            pushToast={pushToast}
            onSend={sendMessage}
            onEdit={editMessage}
            onDelete={deleteMessage}
            onReact={reactToMessage}
            onPin={togglePinMessage}
            onUploadFiles={uploadFiles}
            onCancelUpload={cancelUpload}
            onDismissUpload={dismissUpload}
            onDeleteFile={deleteFile}
            onDownloadFile={(file) => pushToast(`Downloading ${file.originalName}…`, 'info')}
            onTypingStart={startTyping}
            onTypingStop={stopTyping}
          />
        </div>

        <aside className="hidden xl:flex flex-col gap-5 items-center sticky top-24 self-start">
          <AdSlot slot="right-sidebar-top" width={160} height={290} />
          <AdSlot slot="right-sidebar-bottom" width={160} height={290} />
        </aside>
      </main>

      <div className="flex md:hidden justify-center px-3 pb-4">
        <AdSlot slot="mobile-mid-banner" width={300} height={250} />
      </div>
      <div className="hidden md:flex justify-center px-4 pb-6">
        <AdSlot slot="bottom-banner" width={970} height={250} />
      </div>
      <div className="md:hidden">
        <AdSlot slot="mobile-sticky-bottom" width={320} height={50} sticky />
      </div>

      <FabClearBoard onClick={() => setConfirmClearOpen(true)} />

      <ConfirmModal
        open={confirmClearOpen}
        title="Clear the whole board?"
        description="This deletes the shared text and every message for everyone connected. This can't be undone."
        confirmLabel="Clear everything"
        onConfirm={() => {
          clearBoard();
          setConfirmClearOpen(false);
        }}
        onCancel={() => setConfirmClearOpen(false)}
      />

      <NotificationPermissionBanner />
    </div>
  );
}

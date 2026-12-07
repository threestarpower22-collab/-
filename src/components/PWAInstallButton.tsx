import React, { useState } from 'react';
import { Download, Share2, WifiOff } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { ShareAndInstallModal } from './ShareAndInstallModal';

interface PWAInstallButtonProps {
  onOpenFullPdf?: () => void;
  showShareButton?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  onOpenFullPdf,
  showShareButton = true,
}) => {
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [modalState, setModalState] = useState<{ open: boolean; tab: 'install' | 'share' }>({
    open: false,
    tab: 'install',
  });

  const handleInstallClick = () => {
    if (isInstallable) {
      void install();
      return;
    }
    setModalState({ open: true, tab: 'install' });
  };

  return (
    <>
      <div className="inline-flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleInstallClick}
          className="inline-flex items-center gap-2 min-h-[42px] px-3.5 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
        >
          <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{isInstalled ? 'آف لائن کتابچہ / ایپ' : 'ڈاؤنلوڈ / انسٹال ایپ'}</span>
        </button>

        {showShareButton && (
          <button
            type="button"
            onClick={() => setModalState({ open: true, tab: 'share' })}
            className="inline-flex items-center gap-2 min-h-[42px] px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>شیئر کریں</span>
          </button>
        )}
      </div>

      <ShareAndInstallModal
        isOpen={modalState.open}
        initialTab={modalState.tab}
        onClose={() => setModalState((prev) => ({ ...prev, open: false }))}
        onOpenFullPdf={onOpenFullPdf}
      />
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 rounded-lg bg-amber-600 text-white px-3.5 py-2 text-xs font-medium shadow-lg whitespace-nowrap print:hidden"
    >
      <WifiOff className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>آف لائن موڈ فعال ہے — محفوظ گائیڈ اور کیلکولیٹر کام کر رہے ہیں</span>
    </div>
  );
};

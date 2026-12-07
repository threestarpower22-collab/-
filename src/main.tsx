import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const isEmbeddedIframe = (() => {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
})();

// In dev mode or embedded preview iframes, unregister any stale dev/workbox SWs
// so cached HTML or mismatched Vite dependency hashes never produce a blank grey screen.
if (import.meta.env.DEV || isEmbeddedIframe) {
  try {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .getRegistrations()
        .then((registrations) => {
          for (const reg of registrations) {
            void reg.unregister();
          }
        })
        .catch(() => {});
    }
    if ('caches' in window) {
      caches
        .keys()
        .then((keys) => {
          for (const key of keys) {
            if (key.includes('workbox') || key.includes('vite-pwa')) {
              void caches.delete(key);
            }
          }
        })
        .catch(() => {});
    }
  } catch {
    // Ignore restricted iframe SW/cache cleanup errors
  }
} else if (import.meta.env.PROD) {
  try {
    const canRegisterSw =
      'serviceWorker' in navigator &&
      (window.location.protocol === 'https:' ||
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1');
    if (canRegisterSw) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
          // Never block app rendering if SW registration fails
        });
      });
    }
  } catch {
    // Ignore unsupported SW environment (e.g., APK WebView)
  }
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'غیر متوقع تکنیکی خرابی',
    };
  }

  handleRecover = () => {
    try {
      localStorage.removeItem('solarguide_v1_theme');
    } catch {
      // Ignore storage access errors
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          lang="ur"
          className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center p-6"
        >
          <div className="max-w-md w-full rounded-2xl bg-white border border-slate-200 p-6 shadow-lg text-center space-y-4">
            <h1 className="text-lg font-bold text-slate-900">
              اسکرین لوڈ کرنے میں عارضی مسئلہ آیا
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              ایپ کو محفوظ طریقے سے بحال کرنے کے لیے نیچے بٹن پر کلک کریں۔
            </p>
            <p className="text-xs font-mono-tech text-red-600 bg-red-50 rounded-lg p-2 break-words" dir="ltr">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={this.handleRecover}
              className="w-full min-h-[44px] rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold transition-colors"
            >
              ایپ دوبارہ لوڈ کریں
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);

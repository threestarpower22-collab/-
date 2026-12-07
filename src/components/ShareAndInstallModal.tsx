import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileText,
  MessageCircle,
  Phone,
  Share2,
  Smartphone,
  X,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const CONTACT_PHONE_DISPLAY = '03006243241';
export const CONTACT_TEL_HREF = 'tel:+923006243241';
export const CONTACT_WHATSAPP_HREF = 'https://wa.me/923006243241';
export const BRAND_CREDIT_LINE = 'پیشکش: سولر ملٹی انرجی لنک · کاوش مہر عبدلقیوم';
export const TEACHERS_GUIDANCE_NOTE = '(اساتذہ اکرام کی راۓ و تجاویز اور رہنمائی کا منتظر)';
export const CUSTOMER_CONTACT_NOTE = 'اور کسٹمر کے لیے رابطہ کا ذریعہ';
const PUBLIC_URL_STORAGE_KEY = 'solarguide_v1_public_url';

export function isPrivatePreviewHost(hostname?: string): boolean {
  const host =
    hostname ?? (typeof window !== 'undefined' ? window.location.hostname : '');
  return (
    /^ais-(dev|pre)-/i.test(host) ||
    host.includes('aistudio.google.com')
  );
}

export function getSavedPublicAppUrl(): string {
  if (typeof window === 'undefined') return '';
  try {
    const saved = localStorage.getItem(PUBLIC_URL_STORAGE_KEY)?.trim() || '';
    if (!saved) return '';
    const parsed = new URL(saved);
    if ((parsed.protocol === 'https:' || parsed.protocol === 'http:') && !isPrivatePreviewHost(parsed.hostname)) {
      return `${parsed.origin}${parsed.pathname}`;
    }
  } catch {
    // Ignore invalid URL or storage access errors
  }
  return '';
}

export function savePublicAppUrl(rawUrl: string): boolean {
  if (typeof window === 'undefined') return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    try {
      localStorage.removeItem(PUBLIC_URL_STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
    return true;
  }
  try {
    const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(normalized);
    if (isPrivatePreviewHost(parsed.hostname)) {
      return false;
    }
    localStorage.setItem(PUBLIC_URL_STORAGE_KEY, `${parsed.origin}${parsed.pathname}`);
    return true;
  } catch {
    return false;
  }
}

export function getCanonicalAppUrl(): string {
  if (typeof window === 'undefined') return '';
  const savedPublic = getSavedPublicAppUrl();
  if (savedPublic) return savedPublic;
  return `${window.location.origin}${window.location.pathname}`;
}

export function getAppShareText(): string {
  const url = getCanonicalAppUrl();
  return [
    'سولر گائیڈ (1 تا 20 کلوواٹ مکمل سولر انسٹالیشن، وائرنگ، ایرر کوڈز اور لاگت کیلکولیٹر) مفت آف لائن ایپ:',
    BRAND_CREDIT_LINE,
    CONTACT_PHONE_DISPLAY,
    `${TEACHERS_GUIDANCE_NOTE} — ${CUSTOMER_CONTACT_NOTE}`,
    url,
  ]
    .filter(Boolean)
    .join('\n');
}

export function getWhatsAppShareHref(): string {
  return `https://wa.me/?text=${encodeURIComponent(getAppShareText())}`;
}

export async function copyAppLinkToClipboard(): Promise<boolean> {
  const url = getCanonicalAppUrl();
  if (!url) return false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(url);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = url;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export async function triggerNativeAppShare(): Promise<'shared' | 'copied' | 'unsupported'> {
  const url = getCanonicalAppUrl();
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: 'سولر گائیڈ — SolarGuide Pro',
        text: `1 تا 20 کلوواٹ سولر انسٹالیشن، وائرنگ اور لاگت کیلکولیٹر (${BRAND_CREDIT_LINE} · ${CONTACT_PHONE_DISPLAY})`,
        url,
      });
      return 'shared';
    } catch {
      // Fall through to copy if user cancelled or share unsupported in iframe
    }
  }
  const copied = await copyAppLinkToClipboard();
  return copied ? 'copied' : 'unsupported';
}

interface ShareAndInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenFullPdf?: () => void;
  initialTab?: 'install' | 'share';
}

export const ShareAndInstallModal: React.FC<ShareAndInstallModalProps> = ({
  isOpen,
  onClose,
  onOpenFullPdf,
  initialTab = 'install',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [activeTab, setActiveTab] = useState<'install' | 'share'>(initialTab);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [publicUrlInput, setPublicUrlInput] = useState<string>(() => getSavedPublicAppUrl());
  const [publicUrlMsg, setPublicUrlMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const onPrivatePreview = isPrivatePreviewHost();
  const activeShareUrl = getCanonicalAppUrl();

  React.useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setPublicUrlInput(getSavedPublicAppUrl());
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const handleSavePublicUrl = () => {
    if (!publicUrlInput.trim()) {
      savePublicAppUrl('');
      setPublicUrlMsg({ type: 'ok', text: 'محفوظ شدہ پبلک لنک صاف کر دیا گیا۔' });
      return;
    }
    const ok = savePublicAppUrl(publicUrlInput);
    if (!ok) {
      setPublicUrlMsg({
        type: 'err',
        text: 'براہ کرم AI Studio پری ویو لنک (ais-dev/ais-pre) کے بجائے Publish کے بعد ملنے والا پبلک لنک درج کریں۔',
      });
      return;
    }
    setPublicUrlInput(getSavedPublicAppUrl());
    setPublicUrlMsg({
      type: 'ok',
      text: 'پبلک ایپ لنک محفوظ ہو گیا! اب واٹس ایپ و کاپی لنک سے براہِ راست ایپ کھلے گی۔',
    });
  };

  const handleCopyLink = async () => {
    const ok = await copyAppLinkToClipboard();
    setCopyStatus(ok ? 'copied' : 'error');
    setTimeout(() => setCopyStatus('idle'), 3000);
  };

  const handleNativeShare = async () => {
    const res = await triggerNativeAppShare();
    if (res === 'shared') {
      setShareFeedback('شیئر مکمل ہو گیا!');
    } else if (res === 'copied') {
      setShareFeedback('لنک کاپی ہو گیا ہے — اب کسی بھی چیٹ میں پیسٹ کریں۔');
    } else {
      setShareFeedback('براہ کرم نیچے موجود واٹس ایپ بٹن استعمال کریں۔');
    }
    setTimeout(() => setShareFeedback(null), 3500);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-install-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3 sm:p-4 print:hidden"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-5 sm:p-6 space-y-5"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3
              id="share-install-modal-title"
              className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white"
            >
              ایپ ڈاؤنلوڈ، شیئر اور رابطہ
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              فون میں محفوظ کریں، بغیر انٹرنیٹ چلائیں یا دوستوں اور مکینکس کو بھیجیں
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بند کریں"
            className="min-h-[40px] min-w-[40px] rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Simple Tab Switcher */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setActiveTab('install')}
            className={`min-h-[42px] px-3 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
              activeTab === 'install'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>ڈاؤنلوڈ / انسٹال</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('share')}
            className={`min-h-[42px] px-3 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
              activeTab === 'share'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>ایپ شیئر کریں</span>
          </button>
        </div>

        {activeTab === 'install' ? (
          <div className="space-y-4">
            {/* Primary 1-Tap Action */}
            {isInstalled ? (
              <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-3.5 text-xs sm:text-sm text-emerald-800 dark:text-emerald-200 font-semibold flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>یہ ایپ آپ کے فون پر پہلے سے انسٹال ہے اور آف لائن بھی کام کرتی ہے۔</span>
              </div>
            ) : isInstallable ? (
              <button
                type="button"
                onClick={() => void install()}
                className="w-full min-h-[48px] px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <Download className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>ابھی فون میں انسٹال کریں (1 کلک)</span>
              </button>
            ) : null}

            {/* Offline PDF / HTML Booklet Download */}
            {onOpenFullPdf && (
              <div className="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30 p-4 space-y-2.5">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  آف لائن کتابچہ یا PDF فائل ڈاؤنلوڈ کریں
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  اگر آپ پوری گائیڈ کو PDF یا HTML فائل کے طور پر محفوظ کر کے واٹس ایپ پر بھیجنا چاہتے ہیں تو نیچے بٹن دبائیں:
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenFullPdf();
                  }}
                  className="w-full min-h-[44px] px-4 rounded-xl bg-slate-900 dark:bg-amber-600 hover:opacity-90 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-opacity"
                >
                  <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>مکمل PDF / آف لائن کتابچہ کھولیں</span>
                </button>
              </div>
            )}

            {/* Step-by-Step Instructions for Android & iPhone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div
                className={`rounded-xl border p-3.5 space-y-2 ${
                  !isIOS
                    ? 'border-sky-300 dark:border-sky-800 bg-sky-50/60 dark:bg-sky-950/30'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50'
                }`}
              >
                <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                  <span>اینڈرائیڈ (Chrome)</span>
                </p>
                <ol className="space-y-1 text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed">
                  <li>اوپر دائیں کونے میں <strong>3 نقطوں (⋮)</strong> پر ٹیپ کریں۔</li>
                  <li><strong>Add to Home screen</strong> یا <strong>Install app</strong> منتخب کریں۔</li>
                  <li><strong>Install</strong> دبائیں — آئیکن ہوم اسکرین پر آ جائے گا۔</li>
                </ol>
              </div>

              <div
                className={`rounded-xl border p-3.5 space-y-2 ${
                  isIOS
                    ? 'border-sky-300 dark:border-sky-800 bg-sky-50/60 dark:bg-sky-950/30'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50'
                }`}
              >
                <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-slate-700 dark:text-slate-300 shrink-0" aria-hidden="true" />
                  <span>آئی فون / آئی پیڈ (Safari)</span>
                </p>
                <ol className="space-y-1 text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed">
                  <li>نیچے <strong>Share (تیر والا مربع)</strong> آئیکن دبائیں۔</li>
                  <li>تھوڑا نیچے جا کر <strong>Add to Home Screen</strong> چنیں۔</li>
                  <li>اوپر <strong>Add</strong> دبائیں تاکہ آف لائن گائیڈ محفوظ ہو۔</li>
                </ol>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3.5">
            {onPrivatePreview && !getSavedPublicAppUrl() && (
              <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-3.5 space-y-2 text-xs">
                <p className="font-bold text-amber-900 dark:text-amber-200">
                  اہم: 403 ایرر اور AI Studio کھلنے سے بچاؤ
                </p>
                <p className="text-amber-800 dark:text-amber-300 leading-relaxed">
                  یہ لنک ابھی پرائیویٹ پری ویو (Preview) موڈ میں ہے۔ اگر یہ عارضی لنک دوسروں کو بھیجا جائے تو 403 ایرر آتا ہے۔ پہلے چیٹ میں موجود <strong>Publish</strong> بٹن سے ایپ لائیو کریں — پبلش ہونے کے بعد ملنے والا پبلک لنک کھولیں یا نیچے محفوظ کر کے شیئر کریں۔
                </p>
              </div>
            )}

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              یہ مفید سولر گائیڈ اپنے کاریگروں، دوستوں اور کسٹمرز کے ساتھ ایک کلک میں شیئر کریں:
            </p>

            {/* Public URL Display / Override */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 p-3 space-y-2">
              <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                <span>شیئر ہونے والا لنک:</span>
                <span dir="ltr" className="font-mono-tech truncate max-w-[230px] text-slate-700 dark:text-slate-300">
                  {activeShareUrl}
                </span>
              </div>
              {onPrivatePreview && (
                <div className="flex flex-col sm:flex-row gap-2 pt-1">
                  <input
                    type="url"
                    dir="ltr"
                    value={publicUrlInput}
                    onChange={(e) => setPublicUrlInput(e.target.value)}
                    placeholder="https://your-published-app.run.app"
                    aria-label="پبلش شدہ پبلک ایپ لنک درج کریں"
                    className="flex-1 min-h-[38px] px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100 font-mono-tech"
                  />
                  <button
                    type="button"
                    onClick={handleSavePublicUrl}
                    className="min-h-[38px] px-3 rounded-lg bg-slate-900 dark:bg-amber-600 text-white text-xs font-bold hover:opacity-90 whitespace-nowrap shrink-0"
                  >
                    پبلک لنک محفوظ کریں
                  </button>
                </div>
              )}
              {publicUrlMsg && (
                <p
                  className={`text-[11px] font-medium ${
                    publicUrlMsg.type === 'ok'
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {publicUrlMsg.text}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={getWhatsAppShareHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>واٹس ایپ پر شیئر کریں</span>
              </a>

              <button
                type="button"
                onClick={() => void handleNativeShare()}
                className="min-h-[48px] px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>موبائل شیئر مینو</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => void handleCopyLink()}
              className="w-full min-h-[46px] px-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              {copyStatus === 'copied' ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>لنک کاپی ہو گیا! اب کہیں بھی پیسٹ کریں</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>ایپ کا لنک کاپی کریں (Copy Link)</span>
                </>
              )}
            </button>

            {shareFeedback && (
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400 text-center">
                {shareFeedback}
              </p>
            )}
          </div>
        )}

        {/* Direct Contact Strip with 03006243241 */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-white p-4 space-y-3">
          <div className="space-y-1">
            <p className="text-xs font-bold text-amber-400">{BRAND_CREDIT_LINE}</p>
            <p className="text-sm font-extrabold text-white">
              <span dir="ltr" className="inline-block font-mono-tech">{CONTACT_PHONE_DISPLAY}</span>
            </p>
            <p className="text-xs text-amber-200/95 font-medium">
              {TEACHERS_GUIDANCE_NOTE}
            </p>
            <p className="text-xs text-slate-300">
              {CUSTOMER_CONTACT_NOTE}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={CONTACT_TEL_HREF}
              className="flex-1 min-w-[140px] min-h-[44px] px-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span dir="ltr" className="font-mono-tech">{CONTACT_PHONE_DISPLAY}</span>
            </a>
            <a
              href={CONTACT_WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[140px] min-h-[44px] px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>واٹس ایپ رابطہ</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

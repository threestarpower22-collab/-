import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bell,
  BellRing,
  Download,
  Upload,
  Star,
  CheckCircle2,
  AlertCircle,
  Trash2,
  FileText,
  Share2,
  Copy,
  Check,
  Phone,
  MessageCircle,
} from 'lucide-react';
import { MAINTENANCE_TASKS } from '../data/solarData';
import {
  BRAND_CREDIT_LINE,
  CONTACT_PHONE_DISPLAY,
  CONTACT_TEL_HREF,
  CONTACT_WHATSAPP_HREF,
  CUSTOMER_CONTACT_NOTE,
  TEACHERS_GUIDANCE_NOTE,
  copyAppLinkToClipboard,
  getSavedPublicAppUrl,
  getWhatsAppShareHref,
  isPrivatePreviewHost,
  triggerNativeAppShare,
} from './ShareAndInstallModal';

export interface FeedbackEntry {
  id: string;
  rating: number;
  category: string;
  comment: string;
  createdAt: string;
}

export interface NotificationSettings {
  enabled: boolean;
  panelCleanReminder: boolean;
  batteryWaterReminder: boolean;
  torqueEarthReminder: boolean;
}

interface ToolsHubProps {
  notificationSettings: NotificationSettings;
  onUpdateNotificationSettings: (settings: NotificationSettings) => void;
  completedMaintenance: Record<string, string>;
  feedbackList: FeedbackEntry[];
  onAddFeedback: (entry: FeedbackEntry) => void;
  onExportBackup: () => void;
  onImportBackup: (file: File) => Promise<void>;
  onResetAllData: () => void;
  onOpenFullPdf?: () => void;
  onOpenInstallModal?: (tab: 'install' | 'share') => void;
}

export const ToolsHub: React.FC<ToolsHubProps> = ({
  notificationSettings,
  onUpdateNotificationSettings,
  completedMaintenance,
  feedbackList,
  onAddFeedback,
  onExportBackup,
  onImportBackup,
  onResetAllData,
  onOpenFullPdf,
  onOpenInstallModal,
}) => {
  const [notifStatusMsg, setNotifStatusMsg] = useState<string | null>(null);
  const [backupMsg, setBackupMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [shareNote, setShareNote] = useState<string | null>(null);
  const [linkCopied, setLinkCopied] = useState(false);
  const [rating, setRating] = useState(5);
  const [category, setCategory] = useState('1 تا 20 کلوواٹ گائیڈ');
  const [comment, setComment] = useState('');
  const [feedbackSentMsg, setFeedbackSentMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleQuickCopyLink = async () => {
    const ok = await copyAppLinkToClipboard();
    if (ok) {
      setLinkCopied(true);
      setShareNote('ایپ کا لنک کاپی ہو گیا! اب واٹس ایپ یا میسج میں پیسٹ کریں۔');
      setTimeout(() => {
        setLinkCopied(false);
        setShareNote(null);
      }, 3500);
    }
  };

  const handleQuickShare = async () => {
    const res = await triggerNativeAppShare();
    if (res === 'copied') {
      setLinkCopied(true);
      setShareNote('لنک کاپی ہو گیا ہے — کسی بھی دوست یا گروپ میں بھیجیں۔');
      setTimeout(() => {
        setLinkCopied(false);
        setShareNote(null);
      }, 3500);
    }
  };

  const permissionState = (() => {
    try {
      return typeof window !== 'undefined' && 'Notification' in window
        ? Notification.permission
        : 'unsupported';
    } catch {
      return 'unsupported';
    }
  })();

  const dueStatusByTask = useMemo(() => {
    const now = Date.now();
    const map: Record<string, { isDue: boolean; labelUrdu: string }> = {};
    for (const task of MAINTENANCE_TASKS) {
      const saved = completedMaintenance[task.id];
      if (!saved) {
        map[task.id] = { isDue: true, labelUrdu: 'چیک اپ باقی ہے (ابھی تک ریکارڈ نہیں)' };
        continue;
      }
      const parsedMs = Date.parse(saved);
      if (Number.isNaN(parsedMs)) {
        map[task.id] = { isDue: false, labelUrdu: `آخری تکمیل: ${saved}` };
        continue;
      }
      const daysElapsed = Math.floor((now - parsedMs) / (1000 * 60 * 60 * 24));
      if (daysElapsed >= task.intervalDays) {
        map[task.id] = {
          isDue: true,
          labelUrdu: `${daysElapsed} دن گزر چکے ہیں — نیا چیک اپ درکار ہے`,
        };
      } else {
        const remaining = task.intervalDays - daysElapsed;
        map[task.id] = {
          isDue: false,
          labelUrdu: `آخری بار ${saved} کو مکمل · اگلا چیک اپ ${remaining} دن بعد`,
        };
      }
    }
    return map;
  }, [completedMaintenance]);

  const triggerBrowserNotification = async (title: string, body: string) => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setNotifStatusMsg('آپ کا براؤزر پش نوٹیفکیشن سپورٹ نہیں کرتا۔');
      return;
    }

    try {
      let perm = Notification.permission;
      if (perm === 'default') {
        perm = await Notification.requestPermission();
      }

      if (perm !== 'granted') {
        setNotifStatusMsg('نوٹیفکیشن کی اجازت مسترد کر دی گئی ہے۔ براؤزر سیٹنگز سے اجازت دیں۔');
        return;
      }

      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg && reg.showNotification) {
          await reg.showNotification(title, {
            body,
            icon: '/pwa-192x192.png',
            badge: '/pwa-192x192.png',
          });
          setNotifStatusMsg('نوٹیفکیشن کامیابی سے بھیج دیا گیا ہے۔');
          return;
        }
      }

      new Notification(title, { body, icon: '/pwa-192x192.png' });
      setNotifStatusMsg('نوٹیفکیشن کامیابی سے بھیج دیا گیا ہے۔');
    } catch {
      setNotifStatusMsg('اس براؤزر/پری ویو ماحول میں براؤزر الرٹ محدود ہے — آف لائن شیڈول ریکارڈ کام کر رہا ہے۔');
    }
  };

  useEffect(() => {
    if (!notificationSettings.enabled || permissionState !== 'granted') return;
    const today = new Date().toISOString().slice(0, 10);
    let lastNotifDate: string | null = null;
    try {
      lastNotifDate = localStorage.getItem('solarguide_v1_last_notif_date');
    } catch {
      return;
    }
    if (lastNotifDate === today) return;

    const dueMessages: string[] = [];
    if (notificationSettings.panelCleanReminder && dueStatusByTask['m-clean']?.isDue) {
      dueMessages.push('پینلز کی صفائی');
    }
    if (notificationSettings.batteryWaterReminder && dueStatusByTask['m-battery-water']?.isDue) {
      dueMessages.push('بیٹری پانی و ٹرمینل چیک');
    }
    if (notificationSettings.torqueEarthReminder && dueStatusByTask['m-torque-earth']?.isDue) {
      dueMessages.push('اسٹرکچر و ارتھنگ معائنہ');
    }

    if (dueMessages.length > 0) {
      try {
        localStorage.setItem('solarguide_v1_last_notif_date', today);
      } catch {
        // Ignore storage errors
      }
      void triggerBrowserNotification(
        'سولر دیکھ بھال یاددہانی',
        `آج یہ کام چیک کرنے والے ہیں: ${dueMessages.join('، ')}`
      );
    }
  }, [notificationSettings, permissionState, dueStatusByTask]);

  const handleEnableNotifications = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setNotifStatusMsg('اس ڈیوائس پر پش نوٹیفکیشن دستیاب نہیں۔');
      return;
    }
    try {
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        onUpdateNotificationSettings({ ...notificationSettings, enabled: true });
        await triggerBrowserNotification(
          'سولر رہنما یاددہانی فعال ہو گئی',
          'اب آپ کو پینل صفائی اور بیٹری چیک اپ کی بروقت اطلاع ملے گی۔'
        );
      } else {
        setNotifStatusMsg('براہ کرم براؤزر سے نوٹیفکیشن کی اجازت دیں۔');
      }
    } catch {
      setNotifStatusMsg('براؤزر نوٹیفکیشن کی درخواست اس ماحول میں دستیاب نہیں۔');
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await onImportBackup(file);
      setBackupMsg({ type: 'ok', text: 'ڈیٹا بیک اپ کامیابی سے بحال ہو گیا۔' });
    } catch {
      setBackupMsg({ type: 'err', text: 'غلط بیک اپ فائل؛ براہ کرم درست JSON فائل منتخب کریں۔' });
    }
    e.target.value = '';
  };

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    const entry: FeedbackEntry = {
      id: `fb-${Date.now()}`,
      rating,
      category,
      comment: comment.trim(),
      createdAt: new Date().toLocaleDateString('ur-PK'),
    };
    onAddFeedback(entry);
    setComment('');
    setFeedbackSentMsg('آپ کا قیمتی فیڈبیک محفوظ کر لیا گیا ہے۔ شکریہ!');
    setTimeout(() => setFeedbackSentMsg(null), 4000);

    try {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry),
      });
    } catch {
      // Offline mode already persisted locally
    }
  };

  return (
    <section id="tools" className="scroll-mt-20 py-12 border-t border-slate-200 dark:border-slate-800 space-y-10">
      <div>
        <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-1.5">
          آف لائن انتظام · ڈاؤنلوڈ، شیئر، رابطہ، یاددہانیاں اور بیک اپ
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
          ایپ ڈاؤنلوڈ، شیئر، رابطہ (03006243241) اور ٹولز
        </h2>
      </div>

      {/* Easy Download, Share & Direct Contact Card */}
      <div className="rounded-2xl border border-amber-300/70 dark:border-amber-800/70 bg-gradient-to-l from-amber-50 via-white to-emerald-50/70 dark:from-slate-900 dark:via-slate-900 dark:to-emerald-950/20 p-5 sm:p-6 space-y-5 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                اس ایپ کو فون میں ڈاؤنلوڈ کریں یا دوسروں کو شیئر کریں
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                بغیر انٹرنیٹ چلانے کے لیے اپنے موبائل کی ہوم اسکرین پر محفوظ کریں، مکمل PDF کتابچہ ڈاؤنلوڈ کریں، یا ایک کلک سے واٹس ایپ پر بھیجیں۔
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {onOpenInstallModal && (
                <button
                  type="button"
                  onClick={() => onOpenInstallModal('install')}
                  className="min-h-[44px] px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>فون میں انسٹال گائیڈ</span>
                </button>
              )}

              {onOpenFullPdf && (
                <button
                  type="button"
                  onClick={onOpenFullPdf}
                  className="min-h-[44px] px-4 rounded-xl bg-slate-900 dark:bg-slate-800 hover:opacity-90 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-opacity"
                >
                  <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>مکمل PDF / کتابچہ ڈاؤنلوڈ</span>
                </button>
              )}

              <a
                href={getWhatsAppShareHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>واٹس ایپ پر شیئر</span>
              </a>

              <button
                type="button"
                onClick={() => void handleQuickShare()}
                className="min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>شیئر مینو</span>
              </button>

              <button
                type="button"
                onClick={() => void handleQuickCopyLink()}
                className="min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                {linkCopied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                    <span>لنک کاپی ہو گیا</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>لنک کاپی کریں</span>
                  </>
                )}
              </button>
            </div>

            {shareNote && (
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                {shareNote}
              </p>
            )}

            {isPrivatePreviewHost() && !getSavedPublicAppUrl() && (
              <p className="text-[11px] text-amber-800 dark:text-amber-300 leading-relaxed">
                نوٹ: اگر آپ عارضی AI Studio پری ویو لنک پر ہیں تو دوسروں کو شیئر کرنے سے پہلے ایپ کو <strong>Publish</strong> کر کے پبلک لنک استعمال کریں تاکہ 403 ایرر نہ آئے اور براہِ راست ایپ کھلے۔
              </p>
            )}
          </div>

          {/* Direct Contact Card */}
          <div className="lg:col-span-5 rounded-xl bg-slate-900 text-white p-4 sm:p-5 space-y-3 border border-amber-500/40">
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
            <div className="flex flex-wrap gap-2">
              <a
                href={CONTACT_TEL_HREF}
                className="flex-1 min-w-[130px] min-h-[44px] px-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span dir="ltr" className="font-mono-tech">{CONTACT_PHONE_DISPLAY}</span>
              </a>
              <a
                href={CONTACT_WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[130px] min-h-[44px] px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>واٹس ایپ چیٹ</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Push Notifications Panel */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Bell className="w-5 h-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                <span>دیکھ بھال پش نوٹیفکیشنز</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                پینل دھلائی اور بیٹری پانی چیک کرنے کے الرٹس حاصل کریں
              </p>
            </div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300 shrink-0">
              {permissionState === 'granted'
                ? 'اجازت حاصل'
                : permissionState === 'denied'
                ? 'بند ہے'
                : 'اجازت درکار'}
            </span>
          </div>

          <div className="py-4 space-y-3">
            {[
              {
                key: 'panelCleanReminder' as const,
                taskId: 'm-clean',
                title: 'پینلز صفائی یاددہانی (ہر 14 دن)',
                desc: 'دھول مٹی سے 20% بجلی نقصان بچانے کا الرٹ',
              },
              {
                key: 'batteryWaterReminder' as const,
                taskId: 'm-battery-water',
                title: 'بیٹری پانی و ٹرمینل چیک (ہر 30 دن)',
                desc: 'ٹیوبلر بیٹری ڈسٹلڈ واٹر لیول الرٹ',
              },
              {
                key: 'torqueEarthReminder' as const,
                taskId: 'm-torque-earth',
                title: 'اسٹرکچر و ارتھنگ معائنہ (ہر 6 ماہ)',
                desc: 'نٹ بولٹ، MC4 اور SPD چیک اپ یاددہانی',
              },
            ].map((item) => {
              const status = dueStatusByTask[item.taskId];
              return (
                <div key={item.key} className="flex items-center justify-between gap-4 py-1.5">
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{item.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                    {status && (
                      <p
                        className={`text-[11px] font-medium mt-0.5 ${
                          status.isDue
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-emerald-700 dark:text-emerald-400'
                        }`}
                      >
                        {status.labelUrdu}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={notificationSettings[item.key]}
                    onClick={() =>
                      onUpdateNotificationSettings({
                        ...notificationSettings,
                        [item.key]: !notificationSettings[item.key],
                      })
                    }
                    className={`min-h-[40px] px-3.5 rounded-lg text-xs font-semibold transition-colors shrink-0 ${
                      notificationSettings[item.key]
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {notificationSettings[item.key] ? 'آن' : 'آف'}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void handleEnableNotifications()}
              className="min-h-[44px] px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium inline-flex items-center gap-2 transition-colors"
            >
              <BellRing className="w-4 h-4" aria-hidden="true" />
              <span>نوٹیفکیشن آن / ٹیسٹ کریں</span>
            </button>
            <button
              type="button"
              onClick={() =>
                void triggerBrowserNotification(
                  'پینل صفائی کا وقت یاددہانی',
                  'صبح سویرے ٹھنڈے پینلز پر سادہ پانی سے صفائی کریں تاکہ پیداوار 100% رہے۔'
                )
              }
              className="min-h-[44px] px-4 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              فوری الرٹ ٹیسٹ
            </button>
          </div>
          {notifStatusMsg && (
            <p className="mt-3 text-xs font-medium text-slate-700 dark:text-slate-300">
              {notifStatusMsg}
            </p>
          )}
        </div>

        {/* Data Backup & Restore Panel */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between">
          <div>
            <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                ڈیٹا بیک اپ اور بحالی (JSON Export / Import)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                اپنے محفوظ کردہ تخمینے، دیکھ بھال ریکارڈ، چیٹ ہسٹری اور فیڈبیک کسی دوسرے فون یا کمپیوٹر میں منتقل کریں۔
              </p>
            </div>

            <div className="py-5 space-y-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>
                تمام معلومات آپ کے براؤزر کی لوکل اسٹوریج میں محفوظ رہتی ہیں تاکہ بغیر انٹرنیٹ بھی دستیاب رہیں۔ فون تبدیل کرتے وقت بیک اپ فائل ڈاؤن لوڈ کر کے محفوظ رکھیں۔
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onExportBackup}
                className="min-h-[44px] px-4 rounded-xl bg-slate-900 dark:bg-amber-600 text-white text-sm font-medium inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>بیک اپ ڈاؤن لوڈ کریں</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[44px] px-4 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm font-medium inline-flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <Upload className="w-4 h-4" aria-hidden="true" />
                <span>بیک اپ فائل بحال کریں</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={(e) => void handleFileChange(e)}
                className="hidden"
              />

              {onOpenFullPdf && (
                <button
                  type="button"
                  onClick={onOpenFullPdf}
                  className="min-h-[44px] px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>مکمل ایپ PDF بنائیں</span>
                </button>
              )}

              <button
                type="button"
                onClick={onResetAllData}
                className="min-h-[44px] px-3 rounded-xl text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 inline-flex items-center gap-1.5"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                <span>ڈیٹا ری سیٹ</span>
              </button>
            </div>

            {backupMsg && (
              <p
                className={`text-xs font-medium flex items-center gap-1.5 ${
                  backupMsg.type === 'ok'
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-red-600 dark:text-red-400'
                }`}
              >
                {backupMsg.type === 'ok' ? (
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{backupMsg.text}</span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* User Feedback Section */}
      <div id="feedback" className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={(e) => void handleFeedbackSubmit(e)} className="lg:col-span-6 space-y-4">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                صارفین اور انسٹالرز کا فیڈبیک سیکشن
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                اس گائیڈ کے بارے میں اپنی رائے، فیلڈ تجربہ یا نئی خصوصیت کی تجویز شیئر کریں۔
              </p>
            </div>

            <div>
              <span className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-2">
                اپنی درجہ بندی منتخب کریں ({rating} / 5)
              </span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setRating(num)}
                    aria-label={`${num} ستارے`}
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        num <= rating
                          ? 'fill-amber-500 text-amber-500'
                          : 'text-slate-300 dark:text-slate-600'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                موضوع منتخب کریں
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100"
              >
                <option value="1 تا 20 کلوواٹ گائیڈ">1 تا 20 کلوواٹ گائیڈ</option>
                <option value="اسٹرکچر و بیٹری رہنمائی">اسٹرکچر و بیٹری رہنمائی</option>
                <option value="لاگت اور لوڈ کیلکولیٹر">لاگت اور لوڈ کیلکولیٹر</option>
                <option value="ٹربل شوٹنگ و چیٹ سپورٹ">ٹربل شوٹنگ و چیٹ سپورٹ</option>
                <option value="نئی تجویز">نئی تجویز</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                آپ کی رائے یا فیلڈ مشورہ
              </label>
              <textarea
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="مثال: 10 کلوواٹ اسٹرکچر اور لاگت کیلکولیٹر فیلڈ میں کسٹمر کو سمجھانے کے لیے بہت مفید رہا..."
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100"
              />
            </div>

            <button
              type="submit"
              disabled={!comment.trim()}
              className="min-h-[44px] px-6 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-sm font-semibold transition-colors"
            >
              فیڈبیک جمع کروائیں
            </button>

            {feedbackSentMsg && (
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                {feedbackSentMsg}
              </p>
            )}
          </form>

          <div className="lg:col-span-6 lg:border-r lg:border-slate-200 lg:dark:border-slate-800 lg:pr-8">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">
              حالیہ جمع شدہ آراء ({feedbackList.length})
            </h4>
            {feedbackList.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                ابھی تک کوئی فیڈبیک شامل نہیں کیا گیا۔ پہلی رائے درج کریں!
              </p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-80 overflow-y-auto">
                {feedbackList.map((fb) => (
                  <div key={fb.id} className="py-3.5 first:pt-0">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
                      <span>{fb.category} · {fb.createdAt}</span>
                      <span className="font-mono-tech text-amber-600 dark:text-amber-400">
                        {'★'.repeat(fb.rating)}
                      </span>
                    </div>
                    <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                      {fb.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

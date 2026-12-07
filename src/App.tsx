import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Sun,
  Moon,
  X,
  MessageSquare,
  Database,
  ArrowDownLeft,
  MoreVertical,
  FileText,
  Download,
  Share2,
  Phone,
  MessageCircle,
  Type,
} from 'lucide-react';
import { buildSearchIndex, IMAGES, SearchableItem } from './data/solarData';
import { GuideImage } from './components/GuideImage';
import { DepartmentWorkflow } from './components/DepartmentWorkflow';
import { MechanicAtoZGuide } from './components/MechanicAtoZGuide';
import type { UstadTab } from './components/UstadFieldLab';
import type { CalculatorTab, SavedEstimate } from './components/Calculators';
import { ChatMessage, ChatSupport, SmartChatWidget } from './components/ChatSupport';
import type { FeedbackEntry, NotificationSettings } from './components/ToolsHub';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_TEL_HREF,
  CONTACT_WHATSAPP_HREF,
  CUSTOMER_CONTACT_NOTE,
  TEACHERS_GUIDANCE_NOTE,
  ShareAndInstallModal,
} from './components/ShareAndInstallModal';
import { FloatingToolbar } from './components/FloatingToolbar';
import { BottomBar } from './components/BottomBar';
import {
  HeaderBrandLockup,
  HeroPresentationCrest,
  MonogramMark,
} from './components/BrandMonogram';

const ExistingWiringGuide = React.lazy(() =>
  import('./components/ExistingWiringGuide').then((m) => ({ default: m.ExistingWiringGuide }))
);
const UstadFieldLab = React.lazy(() =>
  import('./components/UstadFieldLab').then((m) => ({ default: m.UstadFieldLab }))
);
const GuidesSection = React.lazy(() =>
  import('./components/GuidesSection').then((m) => ({ default: m.GuidesSection }))
);
const Calculators = React.lazy(() =>
  import('./components/Calculators').then((m) => ({ default: m.Calculators }))
);
const ToolsHub = React.lazy(() =>
  import('./components/ToolsHub').then((m) => ({ default: m.ToolsHub }))
);
const FullAppPdfView = React.lazy(() =>
  import('./components/FullAppPdfView').then((m) => ({ default: m.FullAppPdfView }))
);

const SectionLoader: React.FC<{ id?: string; label: string }> = ({ id, label }) => (
  <div
    id={id}
    className="my-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-center text-sm text-slate-500 dark:text-slate-400"
  >
    {label}
  </div>
);

const STORAGE_KEYS = {
  theme: 'solarguide_v1_theme',
  estimates: 'solarguide_v1_estimates',
  maintenance: 'solarguide_v1_maintenance',
  chat: 'solarguide_v1_chat',
  feedback: 'solarguide_v1_feedback',
  notifications: 'solarguide_v1_notifications',
  mechanicSteps: 'solarguide_v1_mechanic_steps',
  mechanicTools: 'solarguide_v1_mechanic_tools',
  stageChecklists: 'solarguide_v1_stage_checklists',
  wiringAudit: 'solarguide_v1_wiring_audit',
  urduFont: 'solarguide_v1_urdu_font',
};

const DEFAULT_NOTIFICATIONS: NotificationSettings = {
  enabled: false,
  panelCleanReminder: true,
  batteryWaterReminder: true,
  torqueEarthReminder: true,
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or private-mode write errors safely
  }
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch {
      // Ignore blocked storage in restricted preview iframes
    }
    return false;
  });

  const [urduFont, setUrduFont] = useState<'nastaliq' | 'naskh'>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.urduFont);
      if (saved === 'naskh') return 'naskh';
    } catch {
      // Ignore storage access errors
    }
    return 'nastaliq';
  });

  const [activeDeptId, setActiveDeptId] = useState<string>('dept-material');
  const [activeMechanicStepId, setActiveMechanicStepId] = useState<string>('az-a');
  const [existingWiringTab, setExistingWiringTab] = useState<'audit' | 'separation' | 'faults'>('audit');
  const [ustadTab, setUstadTab] = useState<UstadTab>('errors');
  const [calculatorTab, setCalculatorTab] = useState<CalculatorTab>('load');
  const [selectedPanelPresetId, setSelectedPanelPresetId] = useState<string>('p585');
  const [activeTierId, setActiveTierId] = useState<string>('5kw');
  const [selectedKw, setSelectedKw] = useState<number>(5);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isTopToolbarOpen, setIsTopToolbarOpen] = useState<boolean>(false);
  const [isSmartChatOpen, setIsSmartChatOpen] = useState<boolean>(false);
  const [isFullPdfOpen, setIsFullPdfOpen] = useState<boolean>(false);
  const [shareModalState, setShareModalState] = useState<{
    open: boolean;
    tab: 'install' | 'share';
  }>({ open: false, tab: 'install' });
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [completedMechanicSteps, setCompletedMechanicSteps] = useState<Record<string, boolean>>(() =>
    readStorage<Record<string, boolean>>(STORAGE_KEYS.mechanicSteps, {})
  );
  const [checkedMechanicTools, setCheckedMechanicTools] = useState<Record<string, boolean>>(() =>
    readStorage<Record<string, boolean>>(STORAGE_KEYS.mechanicTools, {})
  );
  const [checkedStageItems, setCheckedStageItems] = useState<Record<string, boolean>>(() =>
    readStorage<Record<string, boolean>>(STORAGE_KEYS.stageChecklists, {})
  );
  const [checkedWiringAudit, setCheckedWiringAudit] = useState<Record<string, boolean>>(() =>
    readStorage<Record<string, boolean>>(STORAGE_KEYS.wiringAudit, {})
  );

  const [savedEstimates, setSavedEstimates] = useState<SavedEstimate[]>(() =>
    readStorage<SavedEstimate[]>(STORAGE_KEYS.estimates, [])
  );
  const [completedMaintenance, setCompletedMaintenance] = useState<Record<string, string>>(() =>
    readStorage<Record<string, string>>(STORAGE_KEYS.maintenance, {})
  );
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() =>
    readStorage<ChatMessage[]>(STORAGE_KEYS.chat, [])
  );
  const [feedbackList, setFeedbackList] = useState<FeedbackEntry[]>(() =>
    readStorage<FeedbackEntry[]>(STORAGE_KEYS.feedback, [
      {
        id: 'fb-seed-1',
        rating: 5,
        category: '1 تا 20 کلوواٹ گائیڈ',
        comment: '5 کلوواٹ اور 10 کلوواٹ میں تار کا گیج، بریکرز اور ارتھنگ کی تفصیل فیلڈ میں انسٹالیشن کے دوران بہت کام آئی۔',
        createdAt: '2026-11-20',
      },
    ])
  );
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>(() =>
    readStorage<NotificationSettings>(STORAGE_KEYS.notifications, DEFAULT_NOTIFICATIONS)
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    writeStorage(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    document.documentElement.classList.toggle('urdu-naskh', urduFont === 'naskh');
    writeStorage(STORAGE_KEYS.urduFont, urduFont);
  }, [urduFont]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.estimates, JSON.stringify(savedEstimates));
  }, [savedEstimates]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.maintenance, JSON.stringify(completedMaintenance));
  }, [completedMaintenance]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.chat, JSON.stringify(chatMessages));
  }, [chatMessages]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.feedback, JSON.stringify(feedbackList));
  }, [feedbackList]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.notifications, JSON.stringify(notificationSettings));
  }, [notificationSettings]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.mechanicSteps, JSON.stringify(completedMechanicSteps));
  }, [completedMechanicSteps]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.mechanicTools, JSON.stringify(checkedMechanicTools));
  }, [checkedMechanicTools]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.stageChecklists, JSON.stringify(checkedStageItems));
  }, [checkedStageItems]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.wiringAudit, JSON.stringify(checkedWiringAudit));
  }, [checkedWiringAudit]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void import('./components/FullAppPdfView');
    }, 2000);
    return () => window.clearTimeout(timer);
  }, []);

  const searchIndex = useMemo(() => buildSearchIndex(), []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return searchIndex
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.snippet.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [searchQuery, searchIndex]);

  const handleSearchNavigate = (item: SearchableItem) => {
    if (item.section === 'systems' && item.id.startsWith('tier-')) {
      setActiveTierId(item.id.replace('tier-', ''));
    }
    if (item.section === 'departments') {
      setActiveDeptId(item.id);
    }
    if (item.section === 'mechanic-atoz') {
      setActiveMechanicStepId(item.id);
    }
    if (item.section === 'existing-wiring') {
      setExistingWiringTab(item.id.startsWith('ewf-') ? 'faults' : 'audit');
    }
    if (item.section === 'ustad-masterclass') {
      if (item.id.startsWith('w-')) setUstadTab('wires');
      else if (item.id.startsWith('bms-')) setUstadTab('bms');
      else if (item.id.startsWith('c-') || item.id.startsWith('st-')) setUstadTab('fabrication');
      else if (item.id.startsWith('ft-')) setUstadTab('testing');
      else setUstadTab('errors');
    }
    if (item.section === 'systems' && item.id.startsWith('pw-')) {
      const presetMap: Record<string, string> = {
        'pw-585': 'p585',
        'pw-615': 'p615',
        'pw-650': 'p650',
        'pw-700': 'p700',
        'pw-750': 'p725',
      };
      if (presetMap[item.id]) {
        setSelectedPanelPresetId(presetMap[item.id]);
      }
    }
    setSearchQuery('');
    setIsTopToolbarOpen(false);
    setTimeout(() => {
      const target = document.getElementById(item.id) || document.getElementById(item.section);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  const openTopSearchToolbar = () => {
    setIsTopToolbarOpen(true);
    setTimeout(() => searchInputRef.current?.focus(), 60);
  };

  const handleSendKwToCalculator = (kw: number) => {
    setSelectedKw(kw);
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTestPanelInCalculator = (presetId: string) => {
    setSelectedPanelPresetId(presetId);
    setCalculatorTab('string');
    setTimeout(() => {
      document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  const handleToggleMaintenance = (taskId: string) => {
    setCompletedMaintenance((prev) => {
      const next = { ...prev };
      if (next[taskId]) {
        delete next[taskId];
      } else {
        next[taskId] = new Date().toISOString().slice(0, 10);
      }
      return next;
    });
  };

  const handleExportBackup = () => {
    const payload = {
      app: 'SolarGuide Pro',
      exportedAt: new Date().toISOString(),
      theme: isDark ? 'dark' : 'light',
      savedEstimates,
      completedMaintenance,
      completedMechanicSteps,
      checkedMechanicTools,
      checkedStageItems,
      checkedWiringAudit,
      chatMessages,
      feedbackList,
      notificationSettings,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `solarguide-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = async (file: File) => {
    const text = await file.text();
    const parsed = JSON.parse(text) as {
      app?: string;
      theme?: string;
      savedEstimates?: SavedEstimate[];
      completedMaintenance?: Record<string, string>;
      completedMechanicSteps?: Record<string, boolean>;
      checkedMechanicTools?: Record<string, boolean>;
      checkedStageItems?: Record<string, boolean>;
      checkedWiringAudit?: Record<string, boolean>;
      chatMessages?: ChatMessage[];
      feedbackList?: FeedbackEntry[];
      notificationSettings?: NotificationSettings;
    };
    if (!parsed || typeof parsed !== 'object') {
      throw new Error('Invalid JSON');
    }
    if (Array.isArray(parsed.savedEstimates)) setSavedEstimates(parsed.savedEstimates);
    if (parsed.completedMaintenance && typeof parsed.completedMaintenance === 'object') {
      setCompletedMaintenance(parsed.completedMaintenance);
    }
    if (parsed.completedMechanicSteps && typeof parsed.completedMechanicSteps === 'object') {
      setCompletedMechanicSteps(parsed.completedMechanicSteps);
    }
    if (parsed.checkedMechanicTools && typeof parsed.checkedMechanicTools === 'object') {
      setCheckedMechanicTools(parsed.checkedMechanicTools);
    }
    if (parsed.checkedStageItems && typeof parsed.checkedStageItems === 'object') {
      setCheckedStageItems(parsed.checkedStageItems);
    }
    if (parsed.checkedWiringAudit && typeof parsed.checkedWiringAudit === 'object') {
      setCheckedWiringAudit(parsed.checkedWiringAudit);
    }
    if (Array.isArray(parsed.chatMessages)) setChatMessages(parsed.chatMessages);
    if (Array.isArray(parsed.feedbackList)) setFeedbackList(parsed.feedbackList);
    if (parsed.notificationSettings) setNotificationSettings(parsed.notificationSettings);
    if (parsed.theme === 'dark' || parsed.theme === 'light') {
      setIsDark(parsed.theme === 'dark');
    }
  };

  const handleResetAllData = () => {
    setSavedEstimates([]);
    setCompletedMaintenance({});
    setCompletedMechanicSteps({});
    setCheckedMechanicTools({});
    setCheckedStageItems({});
    setCheckedWiringAudit({});
    setChatMessages([]);
    setNotificationSettings(DEFAULT_NOTIFICATIONS);
    try {
      localStorage.removeItem('solarguide_v1_service_schedules');
    } catch {
      // Ignore storage access errors
    }
  };

  if (isFullPdfOpen) {
    return (
      <Suspense fallback={<SectionLoader label="مکمل PDF کتابچہ لوڈ ہو رہا ہے..." />}>
        <FullAppPdfView
          isOpen={isFullPdfOpen}
          onClose={() => setIsFullPdfOpen(false)}
          savedEstimates={savedEstimates}
        />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 pb-24 transition-colors">
      {/* Strict 3-Zone Top Navigation Bar + 3-Dot Expandable Search & Tools Toolbar */}
      <header
        className={`sticky top-0 ${
          isTopToolbarOpen ? 'z-50' : 'z-30'
        } bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand Monogram + Title Lockup */}
          <HeaderBrandLockup />

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="بنیادی نیویگیشن"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            <a
              href="#departments"
              className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              شعبہ وار گائیڈ
            </a>
            <a
              href="#systems"
              className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              1–20 کلوواٹ
            </a>
            <a
              href="#troubleshooting"
              className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              ٹربل شوٹنگ
            </a>
            <a
              href="#calculator"
              className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              کیلکولیٹر
            </a>
            <a
              href="#support"
              className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              سپورٹ و بیک اپ
            </a>
          </nav>

          {/* Zone 3: Primary CTA + Top 3-Dot Search Toolbar Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#calculator"
              className="inline-flex items-center justify-center min-h-[40px] px-3.5 sm:px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              لاگت نکالیں
            </a>

            <button
              type="button"
              onClick={() => {
                setIsTopToolbarOpen((prev) => {
                  const next = !prev;
                  if (next) {
                    setTimeout(() => searchInputRef.current?.focus(), 60);
                  }
                  return next;
                });
              }}
              aria-expanded={isTopToolbarOpen}
              aria-controls="top-search-toolbar"
              aria-label="سرچ اور ٹولز مینو کھولیں"
              title="سرچ اور ٹولز ٹولبار"
              className={`relative min-h-[40px] min-w-[40px] px-2.5 rounded-lg border inline-flex items-center justify-center gap-1.5 text-xs font-semibold transition-colors ${
                isTopToolbarOpen
                  ? 'bg-slate-900 dark:bg-amber-600 text-white border-slate-900 dark:border-amber-500'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <MoreVertical className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">سرچ مینو</span>
            </button>
          </div>
        </div>

        {/* Collapsible Top Search & Utility Toolbar (Opened via Top 3-Dot Button) */}
        {isTopToolbarOpen && (
          <div
            id="top-search-toolbar"
            className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 space-y-2.5">
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5">
                <div className="relative flex-1 max-w-2xl">
                  <label htmlFor="global-search" className="sr-only">
                    مطلوبہ سولر معلومات تلاش کریں
                  </label>
                  <Search
                    className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    ref={searchInputRef}
                    id="global-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') {
                        setIsTopToolbarOpen(false);
                      }
                    }}
                    placeholder="تلاش کریں: F24، 7/36، BMS Pin 4، لاہور زاویہ، H-Beam، جنریٹر، RCCB..."
                    className="w-full min-h-[44px] pr-10 pl-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="تلاش صاف کریں"
                      className="absolute left-2 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}

                  {searchQuery.trim().length > 0 && (
                    <div className="absolute left-0 right-0 top-full mt-2 z-30 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
                      {searchResults.length === 0 ? (
                        <p className="p-4 text-sm text-slate-500 dark:text-slate-400">
                          کوئی نتیجہ نہیں ملا — مختلف الفاظ (مثلاً 10kW، بیٹری، انورٹر) آزمائیں۔
                        </p>
                      ) : (
                        <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-80 overflow-y-auto">
                          {searchResults.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleSearchNavigate(item)}
                              className="w-full text-right px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors block"
                            >
                              <p className="text-xs text-amber-700 dark:text-amber-400 font-medium">
                                {item.sectionLabelUrdu}
                              </p>
                              <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                                {item.title}
                              </p>
                              <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                                {item.snippet}
                              </p>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsDark((d) => !d)}
                    className="inline-flex items-center gap-2 min-h-[42px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    {isDark ? (
                      <>
                        <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
                        <span>لائٹ موڈ</span>
                      </>
                    ) : (
                      <>
                        <Moon className="w-4 h-4 text-slate-600" aria-hidden="true" />
                        <span>ڈارک موڈ</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setUrduFont((f) => (f === 'nastaliq' ? 'naskh' : 'nastaliq'))}
                    className="inline-flex items-center gap-2 min-h-[42px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Type className="w-4 h-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                    <span>{urduFont === 'nastaliq' ? 'فونٹ: نستعلیق' : 'فونٹ: نسخ'}</span>
                  </button>

                  <a
                    href="#tools"
                    onClick={() => setIsTopToolbarOpen(false)}
                    className="inline-flex items-center gap-2 min-h-[42px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Database className="w-4 h-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                    <span>بیک اپ و الرٹس</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setIsTopToolbarOpen(false);
                      setIsFullPdfOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>مکمل PDF</span>
                  </button>

                  <PWAInstallButton onOpenFullPdf={() => setIsFullPdfOpen(true)} />

                  <button
                    type="button"
                    onClick={() => setIsTopToolbarOpen(false)}
                    aria-label="سرچ ٹولبار بند کریں"
                    className="inline-flex items-center justify-center min-h-[42px] min-w-[42px] px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Quick Tap Search Keywords */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0 ml-1">
                  فوری الفاظ:
                </span>
                {['F24', '7/36', 'BMS', 'لاہور', 'H-Beam', 'RCCB', '10kW'].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setSearchQuery(term);
                      searchInputRef.current?.focus();
                    }}
                    className="min-h-[30px] px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-amber-500 hover:text-amber-700 dark:hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section: Balanced 2-Column Split + 4-Column Quick Matrix Strip */}
        <section className="py-8 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <HeroPresentationCrest />
              <h1
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white leading-tight mb-4"
                style={{ textWrap: 'balance' }}
              >
                سولر انسٹالیشن، ڈیزائن اور ٹربل شوٹنگ کی مکمل اردو گائیڈ
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6 max-w-2xl">
                مکینکس، انسٹالرز اور صارفین کے لیے 1 کلوواٹ سے 20 کلوواٹ تک سولر سسٹم، مضبوط اور کم لاگت اسٹرکچر، تمام بیٹریوں کے چارجنگ وولٹیج، انورٹر وائرنگ اور لاگت کے حساب کا قابلِ اعتماد فیلڈ ٹول۔
              </p>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href="#calculator"
                  className="min-h-[48px] px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>لاگت اور لوڈ نکالیں</span>
                  <ArrowDownLeft className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setShareModalState({ open: true, tab: 'install' })}
                  className="min-h-[48px] px-5 py-3 rounded-xl bg-slate-900 dark:bg-slate-800 hover:opacity-90 text-white text-sm font-bold inline-flex items-center gap-2 transition-opacity whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>ڈاؤنلوڈ / انسٹال ایپ</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShareModalState({ open: true, tab: 'share' })}
                  className="min-h-[48px] px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <Share2 className="w-4 h-4" aria-hidden="true" />
                  <span>ایپ شیئر کریں</span>
                </button>
                <a
                  href="#mechanic-atoz"
                  className="min-h-[48px] px-4 py-3 rounded-xl border border-amber-500/70 text-amber-800 dark:text-amber-300 text-sm font-semibold inline-flex items-center gap-2 hover:bg-amber-50 dark:hover:bg-amber-950/40 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>A to Z مکینک گائیڈ</span>
                </a>
                <a
                  href="#systems"
                  className="min-h-[48px] px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm font-medium inline-flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>1–20 کلوواٹ چارٹ</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsSmartChatOpen(true)}
                  className="min-h-[48px] px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm font-medium inline-flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>سمارٹ بوٹ سے پوچھیں</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full">
                <GuideImage
                  src={IMAGES.hero}
                  alt="چھت پر نصب جدید سولر پینل سسٹم مع گیلوانائزڈ L2 اور ایلیویٹڈ اسٹرکچر اور کیبل ٹرے"
                  className="w-full h-64 sm:h-80 lg:h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Quick Navigation Strip below Hero (Simple Plain-Urdu Entry Points for Everyone) */}
          <div className="mt-8 space-y-2.5">
            <p className="text-xs font-bold text-slate-600 dark:text-slate-400">
              ہر ایک کے لیے آسان شروعات — اپنی ضرورت کے مطابق کسی بھی باکس پر کلک کریں:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-slate-200 dark:divide-slate-800 overflow-hidden">
              <a
                href="#calculator"
                className="p-5 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors block"
              >
                <p className="text-xs text-emerald-700 dark:text-emerald-400 font-bold mb-1">1. عام صارف کے لیے</p>
                <p className="text-base font-bold text-slate-900 dark:text-white">گھر کا لوڈ و لاگت حساب کریں</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  پنکھے، فریج، AC چنیں اور فوری خرچ و بچت جانیں
                </p>
              </a>
              <a
                href="#systems"
                className="p-5 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors block"
              >
                <p className="text-xs text-amber-700 dark:text-amber-400 font-bold mb-1">2. سسٹم کا انتخاب</p>
                <p className="text-base font-bold text-slate-900 dark:text-white">1kW تا 20kW مکمل چارٹ</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  پینلز، تار کا گیج، انورٹر، ارتھنگ اور بریکرز
                </p>
              </a>
              <a
                href="#mechanic-atoz"
                className="p-5 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors block"
              >
                <p className="text-xs text-sky-700 dark:text-sky-400 font-bold mb-1">3. کاریگر و الیکٹریشن</p>
                <p className="text-base font-bold text-slate-900 dark:text-white">A–Z انسٹالیشن و وائرنگ</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  پرانی وائرنگ، ایرر کوڈز، اسٹرکچر و مرمت حل
                </p>
              </a>
              <button
                type="button"
                onClick={() => setShareModalState({ open: true, tab: 'install' })}
                className="p-5 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors block text-right w-full"
              >
                <p className="text-xs text-amber-700 dark:text-amber-400 font-bold mb-1">
                  4. ڈاؤنلوڈ، شیئر اور رابطہ
                </p>
                <p className="text-base font-bold text-slate-900 dark:text-white">
                  موبائل محفوظ کریں · <span dir="ltr" className="font-mono-tech">{CONTACT_PHONE_DISPLAY}</span>
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  آف لائن ایپ انسٹال، PDF کتابچہ، واٹس ایپ شیئر یا کال
                </p>
              </button>
            </div>
          </div>
        </section>

        {/* 9-Department End-to-End Solar Project Workflow */}
        <DepartmentWorkflow
          activeDeptId={activeDeptId}
          onSelectDeptId={setActiveDeptId}
        />

        {/* Craftsman Mechanic A to Z Field Execution Manual */}
        <MechanicAtoZGuide
          activeStepId={activeMechanicStepId}
          onSelectStepId={setActiveMechanicStepId}
          completedSteps={completedMechanicSteps}
          onToggleStep={(id) =>
            setCompletedMechanicSteps((prev) => ({ ...prev, [id]: !prev[id] }))
          }
          checkedTools={checkedMechanicTools}
          onToggleTool={(toolId) =>
            setCheckedMechanicTools((prev) => ({ ...prev, [toolId]: !prev[toolId] }))
          }
          checkedStageItems={checkedStageItems}
          onToggleStageItem={(itemId) =>
            setCheckedStageItems((prev) => ({ ...prev, [itemId]: !prev[itemId] }))
          }
          onSetStageItems={(itemIds, value) =>
            setCheckedStageItems((prev) => {
              const next = { ...prev };
              for (const id of itemIds) next[id] = value;
              return next;
            })
          }
          onResetChecklist={() => {
            setCompletedMechanicSteps({});
            setCheckedMechanicTools({});
            setCheckedStageItems({});
          }}
        />

        {/* Connecting Solar with Existing House Wiring, Load Separation & Fault Fixes */}
        <Suspense fallback={<SectionLoader id="existing-wiring" label="پرانی وائرنگ گائیڈ لوڈ ہو رہی ہے..." />}>
          <ExistingWiringGuide
            activeTab={existingWiringTab}
            onChangeTab={setExistingWiringTab}
            checkedAudit={checkedWiringAudit}
            onToggleAudit={(id) =>
              setCheckedWiringAudit((prev) => ({ ...prev, [id]: !prev[id] }))
            }
            onResetAudit={() => setCheckedWiringAudit({})}
          />
        </Suspense>

        {/* Master Electrician, Mechanic & Fabricator Engineering Lab */}
        <Suspense fallback={<SectionLoader id="ustad-masterclass" label="استاد لیب لوڈ ہو رہی ہے..." />}>
          <UstadFieldLab activeTab={ustadTab} onChangeTab={setUstadTab} />
        </Suspense>

        {/* Main Technical Guides */}
        <Suspense fallback={<SectionLoader id="systems" label="1 تا 20 کلوواٹ گائیڈ لوڈ ہو رہی ہے..." />}>
          <GuidesSection
            activeTierId={activeTierId}
            onSelectTierId={setActiveTierId}
            onSendKwToCalculator={handleSendKwToCalculator}
            completedMaintenance={completedMaintenance}
            onToggleMaintenance={handleToggleMaintenance}
            selectedPanelPresetId={selectedPanelPresetId}
            onSelectPanelPresetId={setSelectedPanelPresetId}
            onTestPanelInCalculator={handleTestPanelInCalculator}
          />
        </Suspense>

        {/* Interactive Load & Cost Calculators */}
        <Suspense fallback={<SectionLoader id="calculator" label="سولر کیلکولیٹر لوڈ ہو رہا ہے..." />}>
          <Calculators
            selectedKw={selectedKw}
            onSelectKw={setSelectedKw}
            savedEstimates={savedEstimates}
            onSaveEstimate={(est) => setSavedEstimates((prev) => [est, ...prev])}
            onDeleteEstimate={(id) =>
              setSavedEstimates((prev) => prev.filter((item) => item.id !== id))
            }
            activeTab={calculatorTab}
            onChangeTab={setCalculatorTab}
            selectedPanelPresetId={selectedPanelPresetId}
            onSelectPanelPresetId={setSelectedPanelPresetId}
          />
        </Suspense>

        {/* AI Solar Engineer Chat Support */}
        <ChatSupport messages={chatMessages} onUpdateMessages={setChatMessages} />

        {/* Push Notifications, Data Backup & User Feedback */}
        <Suspense fallback={<SectionLoader id="tools" label="بیک اپ و ٹولز لوڈ ہو رہے ہیں..." />}>
          <ToolsHub
            notificationSettings={notificationSettings}
            onUpdateNotificationSettings={setNotificationSettings}
            completedMaintenance={completedMaintenance}
            feedbackList={feedbackList}
            onAddFeedback={(entry) => setFeedbackList((prev) => [entry, ...prev])}
            onExportBackup={handleExportBackup}
            onImportBackup={handleImportBackup}
            onResetAllData={handleResetAllData}
            onOpenFullPdf={() => setIsFullPdfOpen(true)}
            onOpenInstallModal={(tab) => setShareModalState({ open: true, tab })}
          />
        </Suspense>

        {/* Clean Editorial Footer */}
        <footer className="py-8 border-t border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-start gap-2.5">
            <MonogramMark size="sm" className="mt-0.5" />
            <div className="space-y-0.5">
              <p className="font-bold text-slate-900 dark:text-slate-100">
                سولر گائیڈ — پیشکش: سولر ملٹی انرجی لنک · کاوش مہر عبدلقیوم
              </p>
              <p className="text-xs font-extrabold text-amber-700 dark:text-amber-400">
                <a
                  href={CONTACT_TEL_HREF}
                  dir="ltr"
                  className="font-mono-tech hover:underline"
                >
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </p>
              <p className="text-[11px] font-medium text-slate-700 dark:text-slate-300">
                {TEACHERS_GUIDANCE_NOTE}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {CUSTOMER_CONTACT_NOTE} · 1 تا 20 کلوواٹ انسٹالیشن، ڈیزائن اور ٹربل شوٹنگ فیلڈ گائیڈ
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={CONTACT_TEL_HREF}
              className="min-h-[34px] px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span dir="ltr" className="font-mono-tech">{CONTACT_PHONE_DISPLAY}</span>
            </a>
            <a
              href={CONTACT_WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[34px] px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>واٹس ایپ</span>
            </a>
            <button
              type="button"
              onClick={() => setShareModalState({ open: true, tab: 'install' })}
              className="font-semibold text-slate-700 dark:text-slate-200 hover:underline"
            >
              ڈاؤنلوڈ ایپ
            </button>
            <button
              type="button"
              onClick={() => setShareModalState({ open: true, tab: 'share' })}
              className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              شیئر کریں
            </button>
            <button
              type="button"
              onClick={() => setIsFullPdfOpen(true)}
              className="font-semibold text-amber-700 dark:text-amber-400 hover:underline"
            >
              مکمل PDF
            </button>
            <a href="#calculator" className="hover:text-slate-900 dark:hover:text-white">
              کیلکولیٹر
            </a>
            <a href="#feedback" className="hover:text-slate-900 dark:hover:text-white">
              فیڈبیک
            </a>
          </div>
        </footer>
      </main>

      {/* Side Dual-Sliding Floating Toolbar */}
      <FloatingToolbar
        isDark={isDark}
        onToggleDark={() => setIsDark((d) => !d)}
        onSelectUstadTab={setUstadTab}
        onSelectExistingWiringTab={setExistingWiringTab}
        onSelectCalculatorTab={setCalculatorTab}
        onExportBackup={handleExportBackup}
        onFocusSearch={openTopSearchToolbar}
        onOpenSmartChat={() => setIsSmartChatOpen(true)}
        onOpenFullPdf={() => setIsFullPdfOpen(true)}
        onOpenShareModal={(tab) => setShareModalState({ open: true, tab })}
      />

      {/* Floating Smart Solar Chatbot Widget */}
      <SmartChatWidget
        messages={chatMessages}
        onUpdateMessages={setChatMessages}
        isOpen={isSmartChatOpen}
        onToggleOpen={setIsSmartChatOpen}
      />

      {/* Separate Bottom Quick Navigation Bar */}
      <BottomBar
        isSmartChatOpen={isSmartChatOpen}
        onOpenSmartChat={() => setIsSmartChatOpen((prev) => !prev)}
      />

      {/* Universal Install / Download / Share / Contact Modal */}
      <ShareAndInstallModal
        isOpen={shareModalState.open}
        initialTab={shareModalState.tab}
        onClose={() => setShareModalState((prev) => ({ ...prev, open: false }))}
        onOpenFullPdf={() => setIsFullPdfOpen(true)}
      />

      <OfflineIndicator />
    </div>
  );
}

import React, { useRef, useState } from 'react';
import {
  ArrowUp,
  Compass,
  Wrench,
  Cable,
  Split,
  AlertTriangle,
  Cpu,
  Ruler,
  Gauge,
  BookOpen,
  Layers,
  Calculator,
  Coins,
  Zap,
  Search,
  Bot,
  BatteryCharging,
  SlidersHorizontal,
  ShieldCheck,
  Sun,
  Moon,
  Download,
  Bell,
  Printer,
  ChevronUp,
  ChevronDown,
  ChevronRight,
  Sliders,
  X,
  Share2,
  Phone,
} from 'lucide-react';
import { CalculatorTab } from './Calculators';
import { UstadTab } from './UstadFieldLab';
import { CONTACT_PHONE_DISPLAY, CONTACT_TEL_HREF } from './ShareAndInstallModal';

interface FloatingToolbarProps {
  isDark: boolean;
  onToggleDark: () => void;
  onSelectUstadTab: (tab: UstadTab) => void;
  onSelectExistingWiringTab: (tab: 'audit' | 'separation' | 'faults') => void;
  onSelectCalculatorTab: (tab: CalculatorTab) => void;
  onExportBackup: () => void;
  onFocusSearch: () => void;
  onOpenSmartChat?: () => void;
  onOpenFullPdf?: () => void;
  onOpenShareModal?: (tab: 'install' | 'share') => void;
}

type ColorTone =
  | 'amber'
  | 'sky'
  | 'emerald'
  | 'violet'
  | 'rose'
  | 'cyan'
  | 'indigo'
  | 'orange'
  | 'teal';

interface ToolbarActionItem {
  id: string;
  label: string;
  Icon: React.FC<{ className?: string; 'aria-hidden'?: boolean }>;
  tone: ColorTone;
  onClick: () => void;
}

const TONE_STYLES: Record<ColorTone, string> = {
  amber:
    'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-200 border-amber-300/80 dark:border-amber-700/70 hover:bg-amber-100 dark:hover:bg-amber-900/60',
  sky: 'bg-sky-50 dark:bg-sky-950/50 text-sky-800 dark:text-sky-200 border-sky-300/80 dark:border-sky-700/70 hover:bg-sky-100 dark:hover:bg-sky-900/60',
  emerald:
    'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 border-emerald-300/80 dark:border-emerald-700/70 hover:bg-emerald-100 dark:hover:bg-emerald-900/60',
  violet:
    'bg-violet-50 dark:bg-violet-950/50 text-violet-800 dark:text-violet-200 border-violet-300/80 dark:border-violet-700/70 hover:bg-violet-100 dark:hover:bg-violet-900/60',
  rose: 'bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200 border-rose-300/80 dark:border-rose-700/70 hover:bg-rose-100 dark:hover:bg-rose-900/60',
  cyan: 'bg-cyan-50 dark:bg-cyan-950/50 text-cyan-800 dark:text-cyan-200 border-cyan-300/80 dark:border-cyan-700/70 hover:bg-cyan-100 dark:hover:bg-cyan-900/60',
  indigo:
    'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-800 dark:text-indigo-200 border-indigo-300/80 dark:border-indigo-700/70 hover:bg-indigo-100 dark:hover:bg-indigo-900/60',
  orange:
    'bg-orange-50 dark:bg-orange-950/50 text-orange-800 dark:text-orange-200 border-orange-300/80 dark:border-orange-700/70 hover:bg-orange-100 dark:hover:bg-orange-900/60',
  teal: 'bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-200 border-teal-300/80 dark:border-teal-700/70 hover:bg-teal-100 dark:hover:bg-teal-900/60',
};

const ACTIVE_TONE_STYLES: Record<ColorTone, string> = {
  amber: 'bg-amber-600 text-white border-amber-500 shadow-sm',
  sky: 'bg-sky-600 text-white border-sky-500 shadow-sm',
  emerald: 'bg-emerald-600 text-white border-emerald-500 shadow-sm',
  violet: 'bg-violet-600 text-white border-violet-500 shadow-sm',
  rose: 'bg-rose-600 text-white border-rose-500 shadow-sm',
  cyan: 'bg-cyan-600 text-white border-cyan-500 shadow-sm',
  indigo: 'bg-indigo-600 text-white border-indigo-500 shadow-sm',
  orange: 'bg-orange-600 text-white border-orange-500 shadow-sm',
  teal: 'bg-teal-600 text-white border-teal-500 shadow-sm',
};

export const FloatingToolbar: React.FC<FloatingToolbarProps> = ({
  isDark,
  onToggleDark,
  onSelectUstadTab,
  onSelectExistingWiringTab,
  onSelectCalculatorTab,
  onExportBackup,
  onFocusSearch,
  onOpenSmartChat,
  onOpenFullPdf,
  onOpenShareModal,
}) => {
  // Starts minimized on app launch
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [activeId, setActiveId] = useState<string>('top');
  const trackRef = useRef<HTMLDivElement>(null);

  const jumpTo = (id: string, actionId: string, beforeScroll?: () => void) => {
    setActiveId(actionId);
    beforeScroll?.();
    setTimeout(() => {
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 35);
  };

  const slideTrack = (dir: 'up' | 'down') => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ top: dir === 'down' ? 180 : -180, behavior: 'smooth' });
  };

  const items: ToolbarActionItem[] = [
    {
      id: 'top',
      label: 'اوپر جائیں',
      Icon: ArrowUp,
      tone: 'indigo',
      onClick: () => {
        setActiveId('top');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
    {
      id: 'departments',
      label: '9 شعبہ جات',
      Icon: Compass,
      tone: 'amber',
      onClick: () => jumpTo('departments', 'departments'),
    },
    {
      id: 'mechanic',
      label: 'A to Z مکینک',
      Icon: Wrench,
      tone: 'orange',
      onClick: () => jumpTo('mechanic-atoz', 'mechanic'),
    },
    {
      id: 'ew-audit',
      label: 'پرانی وائرنگ',
      Icon: Cable,
      tone: 'sky',
      onClick: () =>
        jumpTo('existing-wiring', 'ew-audit', () => onSelectExistingWiringTab('audit')),
    },
    {
      id: 'ew-sep',
      label: 'نارمل / ہیوی لوڈ',
      Icon: Split,
      tone: 'cyan',
      onClick: () =>
        jumpTo('existing-wiring', 'ew-sep', () => onSelectExistingWiringTab('separation')),
    },
    {
      id: 'ew-faults',
      label: 'وائرنگ خرابیاں',
      Icon: AlertTriangle,
      tone: 'rose',
      onClick: () =>
        jumpTo('existing-wiring', 'ew-faults', () => onSelectExistingWiringTab('faults')),
    },
    {
      id: 'ustad-errors',
      label: 'برانڈ ایرر کوڈز',
      Icon: AlertTriangle,
      tone: 'rose',
      onClick: () =>
        jumpTo('ustad-masterclass', 'ustad-errors', () => onSelectUstadTab('errors')),
    },
    {
      id: 'ustad-wires',
      label: 'تار گیج / SWG',
      Icon: Cable,
      tone: 'sky',
      onClick: () =>
        jumpTo('ustad-masterclass', 'ustad-wires', () => onSelectUstadTab('wires')),
    },
    {
      id: 'ustad-bms',
      label: 'BMS پن آؤٹ',
      Icon: Cpu,
      tone: 'violet',
      onClick: () =>
        jumpTo('ustad-masterclass', 'ustad-bms', () => onSelectUstadTab('bms')),
    },
    {
      id: 'ustad-fab',
      label: 'شہر ڈگری و ویلڈنگ',
      Icon: Ruler,
      tone: 'teal',
      onClick: () =>
        jumpTo('ustad-masterclass', 'ustad-fab', () => onSelectUstadTab('fabrication')),
    },
    {
      id: 'ustad-test',
      label: 'ملٹی میٹر لیب',
      Icon: Gauge,
      tone: 'indigo',
      onClick: () =>
        jumpTo('ustad-masterclass', 'ustad-test', () => onSelectUstadTab('testing')),
    },
    {
      id: 'systems',
      label: '1–20kW چارٹ',
      Icon: BookOpen,
      tone: 'amber',
      onClick: () => jumpTo('systems', 'systems'),
    },
    {
      id: 'blueprint',
      label: 'تکنیکی خاکے',
      Icon: Layers,
      tone: 'cyan',
      onClick: () => jumpTo('blueprint', 'blueprint'),
    },
    {
      id: 'calc-load',
      label: 'لوڈ کیلکولیٹر',
      Icon: Calculator,
      tone: 'emerald',
      onClick: () => jumpTo('calculator', 'calc-load', () => onSelectCalculatorTab('load')),
    },
    {
      id: 'calc-cost',
      label: 'لاگت اور بچت',
      Icon: Coins,
      tone: 'emerald',
      onClick: () => jumpTo('calculator', 'calc-cost', () => onSelectCalculatorTab('cost')),
    },
    {
      id: 'calc-string',
      label: 'اسٹرنگ Voc و تار',
      Icon: Zap,
      tone: 'orange',
      onClick: () => jumpTo('calculator', 'calc-string', () => onSelectCalculatorTab('string')),
    },
    {
      id: 'search',
      label: 'فوری تلاش',
      Icon: Search,
      tone: 'sky',
      onClick: () => {
        setActiveId('search');
        onFocusSearch();
      },
    },
    {
      id: 'chat',
      label: 'سمارٹ بوٹ',
      Icon: Bot,
      tone: 'violet',
      onClick: () => {
        if (onOpenSmartChat) {
          setActiveId('chat');
          onOpenSmartChat();
        } else {
          jumpTo('support', 'chat');
        }
      },
    },
    {
      id: 'structure',
      label: 'اسٹرکچر ڈیزائن',
      Icon: ShieldCheck,
      tone: 'teal',
      onClick: () => jumpTo('structure', 'structure'),
    },
    {
      id: 'batteries',
      label: 'بیٹری وولٹیج',
      Icon: BatteryCharging,
      tone: 'emerald',
      onClick: () => jumpTo('batteries', 'batteries'),
    },
    {
      id: 'inverters',
      label: 'انورٹر اقسام',
      Icon: SlidersHorizontal,
      tone: 'indigo',
      onClick: () => jumpTo('inverters', 'inverters'),
    },
    {
      id: 'maintenance',
      label: 'دیکھ بھال شیڈول',
      Icon: Wrench,
      tone: 'amber',
      onClick: () => jumpTo('maintenance', 'maintenance'),
    },
    {
      id: 'theme',
      label: isDark ? 'لائٹ موڈ' : 'ڈارک موڈ',
      Icon: isDark ? Sun : Moon,
      tone: 'orange',
      onClick: () => {
        setActiveId('theme');
        onToggleDark();
      },
    },
    {
      id: 'backup',
      label: 'JSON بیک اپ',
      Icon: Download,
      tone: 'cyan',
      onClick: () => {
        setActiveId('backup');
        onExportBackup();
      },
    },
    {
      id: 'tools',
      label: 'الرٹس و فیڈبیک',
      Icon: Bell,
      tone: 'rose',
      onClick: () => jumpTo('tools', 'tools'),
    },
    {
      id: 'print',
      label: 'مکمل ایپ PDF',
      Icon: Printer,
      tone: 'violet',
      onClick: () => {
        setActiveId('print');
        if (onOpenFullPdf) {
          onOpenFullPdf();
        } else {
          window.print();
        }
      },
    },
    ...(onOpenShareModal
      ? [
          {
            id: 'install-app',
            label: 'ڈاؤنلوڈ / انسٹال',
            Icon: Download,
            tone: 'amber' as ColorTone,
            onClick: () => {
              setActiveId('install-app');
              onOpenShareModal('install');
            },
          },
          {
            id: 'share-app',
            label: 'ایپ شیئر کریں',
            Icon: Share2,
            tone: 'emerald' as ColorTone,
            onClick: () => {
              setActiveId('share-app');
              onOpenShareModal('share');
            },
          },
        ]
      : []),
    {
      id: 'contact-call',
      label: `رابطہ ${CONTACT_PHONE_DISPLAY}`,
      Icon: Phone,
      tone: 'teal',
      onClick: () => {
        setActiveId('contact-call');
        window.location.href = CONTACT_TEL_HREF;
      },
    },
  ];

  if (isCollapsed) {
    return (
      <div className="fixed left-2 sm:left-3 top-1/2 -translate-y-1/2 z-40 print:hidden">
        <button
          type="button"
          onClick={() => setIsCollapsed(false)}
          aria-label="فلوٹنگ ٹولبار کھولیں"
          className="min-h-[40px] px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-600 hover:via-orange-600 hover:to-rose-600 text-white shadow-xl border border-white/25 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-transform hover:scale-105"
        >
          <Sliders className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>ٹولبار</span>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label="سنگل لائن کلرفل فلوٹنگ ٹولبار"
      className="fixed left-2 sm:left-3 top-1/2 -translate-y-1/2 z-40 w-[184px] sm:w-[206px] print:hidden"
    >
      <div className="rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-amber-300/60 dark:border-slate-700 shadow-2xl overflow-hidden">
        {/* Single-line colorful top header */}
        <div className="px-3 py-2 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white flex items-center justify-between gap-2 whitespace-nowrap">
          <span className="text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap">
            <Sliders className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>فوری ٹولبار</span>
          </span>
          <button
            type="button"
            onClick={() => setIsCollapsed(true)}
            aria-label="فلوٹنگ ٹولبار سمیٹیں"
            className="min-h-[26px] min-w-[26px] inline-flex items-center justify-center rounded-md bg-white/20 hover:bg-white/30 text-white transition-colors shrink-0"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-2 space-y-1.5">
          <button
            type="button"
            onClick={() => slideTrack('up')}
            aria-label="اوپر سلائیڈ کریں"
            className="w-full min-h-[28px] flex items-center justify-center rounded-lg bg-gradient-to-r from-sky-50 to-indigo-50 dark:from-slate-800 dark:to-slate-800 text-indigo-700 dark:text-sky-300 border border-indigo-200/70 dark:border-slate-700 hover:opacity-90 transition-opacity"
          >
            <ChevronUp className="w-4 h-4" />
          </button>

          {/* Single Vertical Line Colorful Items */}
          <div
            ref={trackRef}
            className="max-h-[48vh] overflow-y-auto no-scrollbar scroll-smooth snap-y flex flex-col gap-1.5 py-0.5"
          >
            {items.map(({ id, label, Icon, tone, onClick }) => {
              const isActive = activeId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={onClick}
                  className={`snap-start w-full min-h-[38px] px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 border transition-colors ${
                    isActive ? ACTIVE_TONE_STYLES[tone] : TONE_STYLES[tone]
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden={true} />
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => slideTrack('down')}
            aria-label="نیچے سلائیڈ کریں"
            className="w-full min-h-[28px] flex items-center justify-center rounded-lg bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-slate-800 dark:to-slate-800 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-slate-700 hover:opacity-90 transition-opacity"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};

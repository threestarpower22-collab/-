import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Info,
  Wrench,
  BatteryCharging,
  Cpu,
  Layers,
  CheckSquare,
  Square,
  ArrowUpLeft,
  BellPlus,
  CalendarClock,
  Trash2,
} from 'lucide-react';
import {
  IMAGES,
  PANEL_VOC_PRESETS,
  PANEL_WATT_VOLT_GUIDELINES,
  PANEL_WATT_VOLT_ORDERED_STEPS,
  SYSTEM_TIERS_1_TO_20KW,
  STRUCTURE_GUIDES,
  BATTERY_GUIDES,
  INVERTER_GUIDES,
  TROUBLESHOOTING_ITEMS,
  MAINTENANCE_TASKS,
  COST_ENGINEERING_RULES,
} from '../data/solarData';
import { GuideImage } from './GuideImage';
import { TechnicalBlueprint } from './TechnicalBlueprint';

interface GuidesSectionProps {
  activeTierId: string;
  onSelectTierId: (id: string) => void;
  onSendKwToCalculator: (kw: number) => void;
  completedMaintenance: Record<string, string>;
  onToggleMaintenance: (taskId: string) => void;
  selectedPanelPresetId?: string;
  onSelectPanelPresetId?: (presetId: string) => void;
  onTestPanelInCalculator?: (presetId: string) => void;
}

export const GuidesSection: React.FC<GuidesSectionProps> = ({
  activeTierId,
  onSelectTierId,
  onSendKwToCalculator,
  completedMaintenance,
  onToggleMaintenance,
  selectedPanelPresetId,
  onSelectPanelPresetId,
  onTestPanelInCalculator,
}) => {
  const [selectedStructureId, setSelectedStructureId] = useState(STRUCTURE_GUIDES[0].id);
  const [batteryVoltageView, setBatteryVoltageView] = useState<'12v' | '24v' | '48v' | 'lfp'>('48v');
  const [selectedInverterId, setSelectedInverterId] = useState(INVERTER_GUIDES[1].id);
  const [faultFilter, setFaultFilter] = useState<'all' | 'inverter' | 'battery' | 'panels' | 'wiring'>('all');
  const [internalPanelPresetId, setInternalPanelPresetId] = useState<string>('p585');
  const [serviceTaskType, setServiceTaskType] = useState<'panels' | 'battery' | 'both'>('panels');
  const [serviceStatusMsg, setServiceStatusMsg] = useState<string | null>(null);
  const [serviceLogs, setServiceLogs] = useState<
    Array<{
      id: string;
      kw: number;
      taskType: 'panels' | 'battery' | 'both';
      taskLabelUrdu: string;
      intervalDays: number;
      nextDate: string;
      createdAt: string;
      notified: boolean;
    }>
  >(() => {
    try {
      const raw = localStorage.getItem('solarguide_v1_service_schedules');
      return raw ? (JSON.parse(raw) as Array<{
        id: string;
        kw: number;
        taskType: 'panels' | 'battery' | 'both';
        taskLabelUrdu: string;
        intervalDays: number;
        nextDate: string;
        createdAt: string;
        notified: boolean;
      }>) : [];
    } catch {
      return [];
    }
  });

  const currentPanelPresetId = selectedPanelPresetId ?? internalPanelPresetId;
  const setCurrentPanelPresetId = (id: string) => {
    setInternalPanelPresetId(id);
    onSelectPanelPresetId?.(id);
  };

  const modernPanelPresets = PANEL_VOC_PRESETS.filter((p) => p.watts >= 585);
  const activePanelPreset =
    PANEL_VOC_PRESETS.find((p) => p.id === currentPanelPresetId) || modernPanelPresets[0];

  const activeTier =
    SYSTEM_TIERS_1_TO_20KW.find((t) => t.id === activeTierId) || SYSTEM_TIERS_1_TO_20KW[3];
  const dynamicPanelCount = Math.ceil((activeTier.kw * 1000) / activePanelPreset.watts);
  const dynamicTotalWatts = dynamicPanelCount * activePanelPreset.watts;
  const dynamicSingleStringVoc = Number((dynamicPanelCount * activePanelPreset.voc).toFixed(1));
  const activeStructure =
    STRUCTURE_GUIDES.find((s) => s.id === selectedStructureId) || STRUCTURE_GUIDES[0];
  const activeInverter =
    INVERTER_GUIDES.find((i) => i.id === selectedInverterId) || INVERTER_GUIDES[0];

  const filteredFaults =
    faultFilter === 'all'
      ? TROUBLESHOOTING_ITEMS
      : TROUBLESHOOTING_ITEMS.filter((f) => f.category === faultFilter);

  const getRecommendedServiceDays = (kw: number, task: 'panels' | 'battery' | 'both') => {
    if (task === 'battery') {
      return kw >= 10 ? 21 : kw >= 5 ? 25 : 30;
    }
    if (task === 'both') {
      return kw >= 10 ? 10 : 15;
    }
    return kw >= 10 ? 10 : kw >= 5 ? 14 : 18;
  };

  const persistServiceLogs = (
    nextLogs: typeof serviceLogs
  ) => {
    setServiceLogs(nextLogs);
    try {
      localStorage.setItem('solarguide_v1_service_schedules', JSON.stringify(nextLogs));
    } catch {
      // Ignore storage restrictions safely
    }
  };

  const handleScheduleNextService = async () => {
    const kw = activeTier.kw;
    const intervalDays = getRecommendedServiceDays(kw, serviceTaskType);
    const formatLocalYmd = (d: Date) => {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    };
    const nowDate = new Date();
    const nextDateObj = new Date(nowDate);
    nextDateObj.setDate(nextDateObj.getDate() + intervalDays);
    const nextDate = formatLocalYmd(nextDateObj);
    const createdAt = formatLocalYmd(nowDate);

    const taskLabelUrdu =
      serviceTaskType === 'panels'
        ? 'سولر پینلز کی دھلائی و صفائی'
        : serviceTaskType === 'battery'
          ? 'بیٹری ڈسٹلڈ واٹر و ٹرمینل چیک'
          : 'پینلز صفائی + بیٹری پانی چیک';

    let notified = false;
    try {
      if (typeof window !== 'undefined' && 'Notification' in window) {
        let perm = Notification.permission;
        if (perm === 'default') {
          perm = await Notification.requestPermission();
        }
        if (perm === 'granted') {
          const title = `SolarGuide (${kw}kW): اگلی سروس یاددہانی`;
          const body = `${taskLabelUrdu} — تجویز کردہ تاریخ: ${nextDate} (${intervalDays} دن بعد)`;
          if ('serviceWorker' in navigator) {
            const reg = await navigator.serviceWorker.getRegistration();
            if (reg?.showNotification) {
              await reg.showNotification(title, { body, icon: '/pwa-192x192.png' });
              notified = true;
            }
          }
          if (!notified) {
            new Notification(title, { body, icon: '/pwa-192x192.png' });
            notified = true;
          }
        }
      }
    } catch {
      notified = false;
    }

    const newEntry = {
      id: `svc-${Date.now()}`,
      kw,
      taskType: serviceTaskType,
      taskLabelUrdu,
      intervalDays,
      nextDate,
      createdAt,
      notified,
    };

    const nextLogs = [newEntry, ...serviceLogs].slice(0, 8);
    persistServiceLogs(nextLogs);
    setServiceStatusMsg(
      notified
        ? `${kw}kW سسٹم کے لیے سروس شیڈول (${nextDate}) محفوظ ہو گیا اور براؤزر نوٹیفکیشن بھیج دیا گیا۔`
        : `${kw}kW سسٹم کے لیے سروس لاگ (${nextDate}) آف لائن لوکل اسٹوریج میں محفوظ کر لیا گیا ہے۔`
    );
  };

  return (
    <div className="space-y-16">
      {/* 1. 1kW to 20kW Complete Systems Guide */}
      <section id="systems" className="scroll-mt-20 pt-8 border-t border-slate-200 dark:border-slate-800 space-y-8">
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-1.5">
                مرحلہ 1 · بنیادی تا کمرشل سولر نظام (1kW تا 20kW)
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
                1 سے 20 کلوواٹ سولر سسٹم کی مکمل تکنیکی رہنمائی
              </h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
              کسی بھی سسٹم سائز اور پینل واٹیج (585W تا 750W+) کو منتخب کریں اور پینلز کی تعداد، اسٹرنگ وولٹیج، کیبل گیج اور بریکرز دیکھیں۔
            </p>
          </div>

          <div
            role="tablist"
            aria-label="سسٹم کلوواٹ منتخب کریں"
            className="flex flex-wrap gap-2 mb-6"
          >
            {SYSTEM_TIERS_1_TO_20KW.map((tier) => (
              <button
                key={tier.id}
                type="button"
                role="tab"
                aria-selected={tier.id === activeTier.id}
                onClick={() => onSelectTierId(tier.id)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  tier.id === activeTier.id
                    ? 'bg-slate-900 dark:bg-amber-600 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-amber-500'
                }`}
              >
                <span className="font-mono-tech">{tier.kw}kW</span> سسٹم
              </button>
            ))}
          </div>

          <div
            id={`tier-${activeTier.id}`}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 tabular-nums">
                  {activeTier.dailyUnits} · {activeTier.monthlyUnits} · درکار جگہ: {activeTier.roofAreaSqFt}
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  {activeTier.titleUrdu}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  {activeTier.subtitleUrdu}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSendKwToCalculator(activeTier.kw)}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
              >
                <span>اس {activeTier.kw}kW سسٹم کی لاگت نکالیں</span>
                <ArrowUpLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Interactive 585W - 750W+ Panel Wattage Switcher for the Active Tier */}
            <div className="mt-5 rounded-xl border border-amber-200/80 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/20 p-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-amber-800 dark:text-amber-300">
                    مارکیٹ پینل واٹیج منتخب کریں (585W سے 750W+ تک فوری حساب):
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                    {activeTier.kw}kW کے لیے منتخب پینل ({activePanelPreset.label}):{' '}
                    <strong className="font-mono-tech text-slate-900 dark:text-white">
                      {dynamicPanelCount} عدد × {activePanelPreset.watts}W = {dynamicTotalWatts.toLocaleString('en-US')}W
                    </strong>{' '}
                    · <span className="font-mono-tech" dir="ltr">MPPT ≥ {activePanelPreset.minMpptAmps}A</span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5" role="group" aria-label="پینل واٹیج منتخب کریں">
                  {modernPanelPresets.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setCurrentPanelPresetId(p.id)}
                      className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-mono-tech font-bold transition-colors whitespace-nowrap shrink-0 ${
                        activePanelPreset.id === p.id
                          ? 'bg-slate-900 dark:bg-amber-600 text-white'
                          : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-amber-500'
                      }`}
                    >
                      {p.watts >= 750 ? '750W+' : `${p.watts}W`}
                    </button>
                  ))}
                </div>
              </div>
              {activePanelPreset.watts >= 650 && (
                <p className="mt-2.5 text-[11px] sm:text-xs text-amber-900 dark:text-amber-200 border-t border-amber-200/70 dark:border-amber-900/50 pt-2 leading-relaxed">
                  <strong>اہم نوٹ ({activePanelPreset.watts}W / 210mm):</strong> اس پینل کا کرنٹ{' '}
                  <span className="font-mono-tech" dir="ltr">Imp {activePanelPreset.imp}A / Isc {activePanelPreset.isc}A</span>{' '}
                  ہے؛ انورٹر فی MPPT کم از کم <span className="font-mono-tech" dir="ltr">{activePanelPreset.minMpptAmps}A</span>{' '}
                  اور کیبل <span className="font-mono-tech" dir="ltr">{activePanelPreset.recommendedDcCable}</span> رکھیں۔
                  {dynamicPanelCount <= 9 && (
                    <span>
                      {' '}اگر تمام {dynamicPanelCount} پینل ایک سیریز میں لگیں تو کل STC Voc{' '}
                      <span className="font-mono-tech" dir="ltr">{dynamicSingleStringVoc}V</span> ہوگا۔
                    </span>
                  )}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 py-6">
              <div>
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  سولر پینلز (PV Array)
                </h4>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                  {activePanelPreset.id === 'p585'
                    ? activeTier.panelSpec
                    : `${dynamicPanelCount} عدد × ${activePanelPreset.label} (کل ${dynamicTotalWatts.toLocaleString('en-US')}W)`}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  تجویز کردہ انورٹر
                </h4>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                  {activeTier.inverterSpec}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  بیٹری بینک
                </h4>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                  {activeTier.batterySpec}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  اسٹرنگ ترتیب (String & Voc)
                </h4>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                  {activeTier.stringConfig}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  DC اور AC تار کا گیج
                </h4>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                  DC: {activePanelPreset.watts >= 650 ? '6mm² ٹنڈ کاپر (ہائی ایمپیئر پینل کے لیے)' : activeTier.dcCable}
                  <br />
                  AC: {activeTier.acCable}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  حفاظتی بریکرز اور ارتھنگ
                </h4>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                  {activeTier.dcBreaker} · {activeTier.acBreaker} · {activeTier.earthingSpec}
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1.5">
                  چلنے والے گھریلو و کمرشل آلات
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeTier.appliancesSummary}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-1.5">
                  کم لاگت اور پائیداری کا انجینئرنگ مشورہ
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {activeTier.costSavingTip}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Ordered Watt & Volt Guidelines (585W -> 615W -> 650W -> 700W -> 725W-750W+) */}
        <div
          id="panel-watt-volt-guide"
          className="scroll-mt-20 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div>
              <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-1">
                پینل انجینئرنگ چارٹ · 585W تا 750W+ مارکیٹ پینلز
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                پینل کے واٹ اور وولٹ کے لحاظ سے ترتیب وار گائیڈ لائن (585W سے 750W+)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                مارکیٹ میں دستیاب تمام بڑے N-Type TOPCon اور HJT پینلز کی وولٹیج (Voc / Vmp)، کرنٹ (Imp) اور انورٹر MPPT مطابقت کی مکمل ترتیب وار رہنمائی۔
              </p>
            </div>
          </div>

          {/* 4 Ordered Step-by-Step Principles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PANEL_WATT_VOLT_ORDERED_STEPS.map((rule) => (
              <div
                key={rule.stepNumber}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {rule.titleUrdu}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {rule.ruleUrdu}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-[11px] font-mono-tech text-amber-800 dark:text-amber-400 font-semibold">
                  <span>اصول #{rule.stepNumber}</span>
                  <span dir="ltr">{rule.formulaOrThreshold}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Ordered Table from 585W up to 750W+ */}
          <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
            <table className="w-full text-right text-xs sm:text-sm">
              <thead className="bg-slate-100/90 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200">
                <tr>
                  <th className="py-3 px-3.5 font-semibold whitespace-nowrap">ترتیب و واٹ</th>
                  <th className="py-3 px-3.5 font-semibold whitespace-nowrap">وولٹیج (Vmp / Voc)</th>
                  <th className="py-3 px-3.5 font-semibold whitespace-nowrap">سردی پیک (2°C)</th>
                  <th className="py-3 px-3.5 font-semibold whitespace-nowrap">کرنٹ (Imp / Isc) و MPPT</th>
                  <th className="py-3 px-3.5 font-semibold whitespace-nowrap">فی اسٹرنگ محفوظ پینلز</th>
                  <th className="py-3 px-3.5 font-semibold whitespace-nowrap">کیبل و بریکر</th>
                  <th className="py-3 px-3.5 font-semibold">فیلڈ انسٹالیشن گائیڈ لائن</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {PANEL_WATT_VOLT_GUIDELINES.map((row) => {
                  const isHighlighted = activePanelPreset.id === row.presetId;
                  return (
                    <tr
                      key={row.id}
                      id={row.id}
                      className={
                        isHighlighted
                          ? 'bg-amber-50/70 dark:bg-amber-950/20'
                          : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/30'
                      }
                    >
                      <td className="py-3.5 px-3.5 align-top whitespace-nowrap">
                        <span className="inline-block font-mono-tech font-bold text-amber-700 dark:text-amber-400">
                          #{row.orderRank} · {row.wattClass}
                        </span>
                        <span className="block text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                          {row.cellFormatUrdu}
                        </span>
                      </td>
                      <td className="py-3.5 px-3.5 align-top font-mono-tech text-slate-900 dark:text-slate-100 whitespace-nowrap" dir="ltr">
                        {row.vmpVocStc}
                      </td>
                      <td className="py-3.5 px-3.5 align-top font-mono-tech font-semibold text-red-700 dark:text-red-400 whitespace-nowrap">
                        {row.coldVoc2C}
                      </td>
                      <td className="py-3.5 px-3.5 align-top">
                        <span className="block font-mono-tech font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap" dir="ltr">
                          {row.impIscRange}
                        </span>
                        <span className="block text-[11px] text-emerald-700 dark:text-emerald-400 mt-0.5">
                          {row.minMpptAmpsUrdu}
                        </span>
                      </td>
                      <td className="py-3.5 px-3.5 align-top text-xs space-y-0.5 whitespace-nowrap">
                        <span className="block">
                          <strong className="font-mono-tech">150V:</strong> {row.maxPanels150V}
                        </span>
                        <span className="block">
                          <strong className="font-mono-tech">500V:</strong> {row.maxPanels500V}
                        </span>
                        <span className="block">
                          <strong className="font-mono-tech">1000V:</strong> {row.maxPanels1000V}
                        </span>
                      </td>
                      <td className="py-3.5 px-3.5 align-top text-xs font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">
                        {row.dcCableAndBreaker}
                      </td>
                      <td className="py-3.5 px-3.5 align-top min-w-[240px]">
                        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed mb-2">
                          {row.structureAndInstallRuleUrdu}
                        </p>
                        {onTestPanelInCalculator && (
                          <button
                            type="button"
                            onClick={() => onTestPanelInCalculator(row.presetId)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 dark:text-amber-400 hover:underline"
                          >
                            <span>اسٹرنگ Voc کیلکولیٹر میں چیک کریں</span>
                            <ArrowUpLeft className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 2. Structure Design */}
      <section id="structure" className="scroll-mt-20 pt-10 border-t border-slate-200 dark:border-slate-800">
        <div className="mb-8">
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-1.5">
            مضبوطی، ہوا کا دباؤ اور واٹر پروفنگ
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            سولر انسٹالیشن اسٹرکچر ڈیزائن (L2، ایلیویٹڈ اور ٹین شیڈ)
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <GuideImage
              src={IMAGES.structure}
              alt="سولر پینل ماؤنٹنگ اسٹرکچر ڈیزائن: L2 فریم، ایلیویٹڈ ٹرس، اینکر بولٹس اور 28 ڈگری جھکاؤ"
              caption="گیلوانائزڈ L2 اور ایلیویٹڈ ٹرس اسٹرکچر میں ونڈ بریسنگ (X-Bracing) اور اینکر بولٹس کی ترتیب"
              className="w-full h-64 sm:h-80 object-cover"
            />
          </div>

          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
            <div className="flex flex-wrap gap-2 pb-5 border-b border-slate-200 dark:border-slate-800">
              {STRUCTURE_GUIDES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedStructureId(s.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    s.id === activeStructure.id
                      ? 'bg-slate-900 dark:bg-amber-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {s.nameUrdu}
                </button>
              ))}
            </div>

            <div id={`struct-${activeStructure.id}`} className="pt-5 space-y-5">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                  <span className="font-mono-tech">{activeStructure.code}</span> · {activeStructure.windRating}
                </p>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {activeStructure.nameUrdu}
                </h3>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">مٹیریل و گیج</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">{activeStructure.material}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">بہترین جھکاؤ اور رخ</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">{activeStructure.tiltAngle}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">اینکرنگ اور واٹر پروفنگ</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">{activeStructure.anchorSpec}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">موزوں استعمال</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">{activeStructure.bestFor}</dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2.5 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  <span>مکینک کے لیے تنصیب کے اہم مراحل</span>
                </h4>
                <ol className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed">
                  {activeStructure.steps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
                <p className="mt-4 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  بچت و معیار: {activeStructure.costNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Battery Types, Wiring, Lifecycle & Charging */}
      <section id="batteries" className="scroll-mt-20 pt-10 border-t border-slate-200 dark:border-slate-800">
        <div className="mb-8">
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-1.5">
            توانائی کا ذخیرہ · لائف سائیکل اور چارجنگ وولٹیج
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            تمام اقسام کی بیٹریاں، انسٹالیشن، سیریز و متوازی وائرنگ اور چارجنگ سسٹم
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
          <div className="lg:col-span-5">
            <GuideImage
              src={IMAGES.battery}
              alt="ٹال ٹیوبلر بیٹریاں اور دیوار پر نصب LiFePO4 لیتھیم بیٹری بینک مع DC آئسولیٹر اور کاپر بس بار"
              caption="ٹیوبلر بیٹری ریک اور لیتھیم LiFePO4 سسٹم میں کاپر بس بار اور DC فیوز کی محفوظ تنصیب"
              className="w-full h-64 sm:h-80 object-cover"
            />
          </div>

          {/* Interactive Battery Wiring Diagram */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <BatteryCharging className="w-4 h-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  <span>انٹرایکٹو بیٹری بینک وائرنگ ڈایاگرام</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  وولٹیج منتخب کر کے سیریز کنکشن اور تار کا سائز دیکھیں
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {([
                  { id: '12v', label: '12V (1 بیٹری)' },
                  { id: '24v', label: '24V (2 سیریز)' },
                  { id: '48v', label: '48V (4 سیریز)' },
                  { id: 'lfp', label: '48V LiFePO4' },
                ] as const).map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setBatteryVoltageView(v.id)}
                    className={`min-h-[40px] px-3 rounded-lg text-xs font-medium transition-colors ${
                      batteryVoltageView === v.id
                        ? 'bg-slate-900 dark:bg-amber-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-5">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-4 overflow-x-auto">
                <svg
                  viewBox="0 0 640 190"
                  className="w-full min-w-[460px] h-44"
                  role="img"
                  aria-label="بیٹری وائرنگ خاکہ"
                >
                  {/* Inverter terminals on top */}
                  <rect x="220" y="10" width="200" height="34" rx="8" className="fill-slate-900 dark:fill-slate-800" />
                  <text x="320" y="31" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="600">
                    {batteryVoltageView === '12v' && '12V Inverter (BATT+ / BATT-)'}
                    {batteryVoltageView === '24v' && '24V Inverter (BATT+ / BATT-)'}
                    {batteryVoltageView === '48v' && '48V Inverter (BATT+ / BATT-)'}
                    {batteryVoltageView === 'lfp' && '48V Hybrid + BMS Port'}
                  </text>

                  {batteryVoltageView === '12v' && (
                    <g>
                      <rect x="255" y="84" width="130" height="82" rx="8" fill="#1E293B" stroke="#475569" strokeWidth="2" />
                      <text x="320" y="122" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="600">12V 200Ah</text>
                      <text x="280" y="102" fill="#EF4444" fontSize="12" fontWeight="700">+</text>
                      <text x="358" y="102" fill="#94A3B8" fontSize="12" fontWeight="700">-</text>
                      <path d="M250,44 L250,64 L280,64 L280,84" fill="none" stroke="#EF4444" strokeWidth="4" />
                      <path d="M390,44 L390,64 L360,64 L360,84" fill="none" stroke="#334155" strokeWidth="4" />
                    </g>
                  )}

                  {batteryVoltageView === '24v' && (
                    <g>
                      <rect x="140" y="84" width="130" height="82" rx="8" fill="#1E293B" stroke="#475569" strokeWidth="2" />
                      <rect x="370" y="84" width="130" height="82" rx="8" fill="#1E293B" stroke="#475569" strokeWidth="2" />
                      <text x="205" y="128" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="600">Batt 1 (12V)</text>
                      <text x="435" y="128" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="600">Batt 2 (12V)</text>
                      <text x="165" y="102" fill="#EF4444" fontSize="12" fontWeight="700">+</text>
                      <text x="242" y="102" fill="#94A3B8" fontSize="12" fontWeight="700">-</text>
                      <text x="395" y="102" fill="#EF4444" fontSize="12" fontWeight="700">+</text>
                      <text x="472" y="102" fill="#94A3B8" fontSize="12" fontWeight="700">-</text>
                      {/* Series jumper */}
                      <path d="M245,84 L245,68 L398,68 L398,84" fill="none" stroke="#F59E0B" strokeWidth="4" />
                      {/* To Inverter */}
                      <path d="M245,44 L245,56 L168,56 L168,84" fill="none" stroke="#EF4444" strokeWidth="4" />
                      <path d="M395,44 L395,56 L475,56 L475,84" fill="none" stroke="#334155" strokeWidth="4" />
                    </g>
                  )}

                  {batteryVoltageView === '48v' && (
                    <g>
                      {[60, 200, 340, 480].map((x, idx) => (
                        <g key={x}>
                          <rect x={x} y="88" width="100" height="78" rx="8" fill="#1E293B" stroke="#475569" strokeWidth="2" />
                          <text x={x + 50} y="130" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="600">
                            Batt {idx + 1} (12V)
                          </text>
                          <text x={x + 18} y="104" fill="#EF4444" fontSize="11" fontWeight="700">+</text>
                          <text x={x + 80} y="104" fill="#94A3B8" fontSize="11" fontWeight="700">-</text>
                        </g>
                      ))}
                      {/* Series jumpers */}
                      <path d="M142,88 L142,72 L218,72 L218,88" fill="none" stroke="#F59E0B" strokeWidth="3.5" />
                      <path d="M282,88 L282,72 L358,72 L358,88" fill="none" stroke="#F59E0B" strokeWidth="3.5" />
                      <path d="M422,88 L422,72 L498,72 L498,88" fill="none" stroke="#F59E0B" strokeWidth="3.5" />
                      {/* Main leads */}
                      <path d="M245,44 L245,56 L78,56 L78,88" fill="none" stroke="#EF4444" strokeWidth="4" />
                      <path d="M395,44 L395,56 L560,56 L560,88" fill="none" stroke="#334155" strokeWidth="4" />
                    </g>
                  )}

                  {batteryVoltageView === 'lfp' && (
                    <g>
                      <rect x="170" y="78" width="300" height="92" rx="10" fill="#0F172A" stroke="#0284C7" strokeWidth="2" />
                      <text x="320" y="114" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="700">
                        51.2V 100Ah LiFePO4 (16S BMS)
                      </text>
                      <text x="320" y="136" textAnchor="middle" fill="#38BDF8" fontSize="11">
                        CAN / RS485 Communication Cable + 160A DC MCCB
                      </text>
                      <path d="M250,44 L250,78" fill="none" stroke="#EF4444" strokeWidth="4.5" />
                      <path d="M390,44 L390,78" fill="none" stroke="#334155" strokeWidth="4.5" />
                      <path d="M320,44 L320,78" fill="none" stroke="#10B981" strokeWidth="2.5" strokeDasharray="5,4" />
                    </g>
                  )}
                </svg>
              </div>

              <div className="mt-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {batteryVoltageView === '12v' &&
                  '12V سسٹم (1kW تک): 25mm² کاپر تار اور 100A DC فیوز لگائیں۔ تار کی لمبائی 5 فٹ سے کم رکھیں۔'}
                {batteryVoltageView === '24v' &&
                  '24V سسٹم (2kW–3kW): پہلی بیٹری کے منفی (-) کو دوسری کے مثبت (+) سے جمپر کریں۔ 25mm² تا 35mm² تار اور 125A DC بریکر لگائیں۔'}
                {batteryVoltageView === '48v' &&
                  '48V سسٹم (5kW+): چاروں 12V بیٹریاں سیریز میں جوڑیں (کل 48V، Ah وہی رہے گا)۔ 35mm² کاپر تار اور 160A DC MCCB لازمی ہے۔'}
                {batteryVoltageView === 'lfp' &&
                  'لیتھیم 51.2V: RJ45 (CAN/RS485) کیبل لازمی لگائیں، 35mm²–50mm² تار اور 160A/200A بیٹری بریکر استعمال کریں۔ متوازی پیک لگانے پر کاپر بس بار استعمال کریں۔'}
              </div>
            </div>
          </div>
        </div>

        {/* Battery Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {BATTERY_GUIDES.map((b) => (
            <article
              key={b.id}
              id={`batt-${b.id}`}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                  {b.lifespan} · <span className="font-mono-tech">{b.cycles}</span>
                </p>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                  {b.nameUrdu}
                </h3>

                <dl className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm mb-4">
                  <div className="py-2 flex justify-between gap-2">
                    <dt className="text-slate-500 dark:text-slate-400">محفوظ ڈسچارج (DoD)</dt>
                    <dd className="font-medium text-slate-900 dark:text-slate-100 text-left">{b.dod}</dd>
                  </div>
                  <div className="py-2 flex justify-between gap-2">
                    <dt className="text-slate-500 dark:text-slate-400">Bulk وولٹیج</dt>
                    <dd className="font-mono-tech font-medium text-slate-900 dark:text-slate-100">{b.bulkVoltage12V}</dd>
                  </div>
                  <div className="py-2 flex justify-between gap-2">
                    <dt className="text-slate-500 dark:text-slate-400">Float وولٹیج</dt>
                    <dd className="font-mono-tech font-medium text-slate-900 dark:text-slate-100">{b.floatVoltage12V}</dd>
                  </div>
                  <div className="py-2 flex justify-between gap-2">
                    <dt className="text-slate-500 dark:text-slate-400">Equalization</dt>
                    <dd className="font-medium text-slate-900 dark:text-slate-100 text-left">{b.equalizeVoltage12V}</dd>
                  </div>
                </dl>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                  <strong>دیکھ بھال:</strong> {b.maintenanceUrdu}
                </p>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 list-disc list-inside leading-relaxed">
                  {b.installationNotes.map((note, idx) => (
                    <li key={idx}>{note}</li>
                  ))}
                </ul>
              </div>

              <p className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs font-medium text-amber-700 dark:text-amber-400">
                {b.costVsValue}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Inverter Types & Wiring */}
      <section id="inverters" className="scroll-mt-20 pt-10 border-t border-slate-200 dark:border-slate-800">
        <div className="mb-8">
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-1.5">
            نظام کا دل · آن گرڈ، آف گرڈ اور ہائبرڈ
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            سولر انورٹر کی اقسام، MPPT اور حفاظتی ڈسٹری بیوشن باکس
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <GuideImage
              src={IMAGES.inverter}
              alt="دیوار پر نصب ہائبرڈ انورٹر اور کھلا DC/AC ڈسٹری بیوشن باکس مع SPD، MCB بریکرز اور ارتھنگ بس بار"
              caption="معیاری DC/AC پروٹیکشن باکس: علیحدہ DC آئسولیٹر، SPD سرج پروٹیکٹر، RCCB اور کاپر ارتھ بار"
              className="w-full h-64 sm:h-80 object-cover"
            />
          </div>

          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
            <div className="flex flex-wrap gap-2 pb-5 border-b border-slate-200 dark:border-slate-800">
              {INVERTER_GUIDES.map((inv) => (
                <button
                  key={inv.id}
                  type="button"
                  onClick={() => setSelectedInverterId(inv.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    inv.id === activeInverter.id
                      ? 'bg-slate-900 dark:bg-amber-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {inv.nameUrdu.split('(')[0].trim()}
                </button>
              ))}
            </div>

            <div id={`inv-${activeInverter.id}`} className="pt-5 space-y-4">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                  {activeInverter.typeCode} · کارکردگی: <span className="font-mono-tech">{activeInverter.efficiency}</span>
                </p>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {activeInverter.nameUrdu}
                </h3>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">نیٹ میٹرنگ سہولت</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">{activeInverter.netMetering}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">بیٹری کی ضرورت</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">{activeInverter.batteryNeeded}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">IP ریٹنگ و تحفظ</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">{activeInverter.protectionRating}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">MPPT خصوصیت</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">{activeInverter.mpptNote}</dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  <span>اہم فوائد اور بہترین انتخاب</span>
                </h4>
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
                  {activeInverter.pros.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
                <p className="mt-3 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  کب منتخب کریں: {activeInverter.bestUseCase}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Troubleshooting Guide */}
      <section id="troubleshooting" className="scroll-mt-20 pt-10 border-t border-slate-200 dark:border-slate-800">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-1.5">
              فوری تشخیص و مرمت · مکینک فیلڈ ہینڈ بک
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
              خرابیوں کی ٹربل شوٹنگ اور ایرر کوڈز کا حل
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'all', label: 'تمام' },
              { id: 'inverter', label: 'انورٹر' },
              { id: 'battery', label: 'بیٹری' },
              { id: 'panels', label: 'سولر پینلز' },
              { id: 'wiring', label: 'وائرنگ و ارتھنگ' },
            ] as const).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFaultFilter(cat.id)}
                className={`min-h-[40px] px-3.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  faultFilter === cat.id
                    ? 'bg-slate-900 dark:bg-amber-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredFaults.map((fault) => {
            const SeverityIcon =
              fault.severity === 'critical'
                ? ShieldAlert
                : fault.severity === 'warning'
                ? AlertTriangle
                : Info;
            const severityTextClass =
              fault.severity === 'critical'
                ? 'text-red-700 dark:text-red-400'
                : fault.severity === 'warning'
                ? 'text-amber-700 dark:text-amber-400'
                : 'text-sky-700 dark:text-sky-400';

            return (
              <article
                key={fault.id}
                id={`fault-${fault.id}`}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs mb-2">
                    <span className="text-slate-500 dark:text-slate-400">
                      {fault.categoryUrdu} · <span className="font-mono-tech">{fault.errorCodes}</span>
                    </span>
                    <span className={`inline-flex items-center gap-1 font-semibold ${severityTextClass}`}>
                      <SeverityIcon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{fault.severityUrdu}</span>
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {fault.faultTitle}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
                    <strong>علامت:</strong> {fault.symptoms}
                  </p>

                  <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-sm">
                    <div>
                      <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                        ممکنہ وجوہات
                      </h4>
                      <ul className="list-disc list-inside text-slate-700 dark:text-slate-300 space-y-1 text-xs sm:text-sm">
                        {fault.causes.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100 mb-1 flex items-center gap-1.5">
                        <Wrench className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                        <span>مکینک چیک لسٹ (فوری حل)</span>
                      </h4>
                      <ol className="list-decimal list-inside text-slate-700 dark:text-slate-300 space-y-1 text-xs sm:text-sm leading-relaxed">
                        {fault.mechanicSteps.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>

                <p className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  احتیاطی تدبیر: {fault.preventionTip}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* 6. Maintenance & Cost-Effective Quality Engineering */}
      <section id="maintenance" className="scroll-mt-20 pt-10 border-t border-slate-200 dark:border-slate-800">
        <div className="mb-8">
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-1.5">
            طویل عمر اور کم لاگت · انسٹالیشن کے بعد دیکھ بھال
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            دیکھ بھال کا شیڈول اور کم لاگت میں معیار برقرار رکھنے کے اصول
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
          <div className="lg:col-span-5">
            <GuideImage
              src={IMAGES.maintenance}
              alt="ٹیکنیشن چھت پر کلیمپ میٹر کے ذریعے سولر پینل کنیکٹرز اور ایلومینیم ریلز کا معائنہ کر رہا ہے"
              caption="کلیمپ میٹر اور MC4 کنیکٹر کی باقاعدہ جانچ سسٹم کی 25 سالہ کارکردگی یقینی بناتی ہے"
              className="w-full h-64 sm:h-80 object-cover"
            />
          </div>

          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
              انٹرایکٹو دیکھ بھال چیک لسٹ (آف لائن محفوظ)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              ہر کام مکمل کرنے پر چیک باکس پر کلک کریں تاکہ آخری تاریخ محفوظ رہے
            </p>

            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {MAINTENANCE_TASKS.map((task) => {
                const doneAt = completedMaintenance[task.id];
                return (
                  <div key={task.id} id={`maint-${task.id}`} className="py-4 flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => onToggleMaintenance(task.id)}
                      aria-label={`${task.title} مکمل نشان زد کریں`}
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-amber-600 dark:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
                    >
                      {doneAt ? (
                        <CheckSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Square className="w-5 h-5" />
                      )}
                    </button>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4
                          className={`text-sm font-bold ${
                            doneAt
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-slate-900 dark:text-white'
                          }`}
                        >
                          {task.title}
                        </h4>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {task.intervalUrdu}
                          {doneAt ? ` · مکمل: ${doneAt}` : ''}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                        {task.detail}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                        <strong>اوزار:</strong> {task.toolsNeeded} · <strong className="text-red-600 dark:text-red-400">حفاظت:</strong> {task.safetyNote}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Schedule Next Service Card (Synced with Selected 1kW-20kW System Size) */}
            <div className="mt-5 pt-5 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <CalendarClock className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
                    <span>اگلی سروس کا شیڈول بنائیں ({activeTier.kw}kW منتخب سسٹم)</span>
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    منتخب 1kW–20kW سسٹم سائز کے مطابق پینل صفائی یا بیٹری پانی کی یاددہانی نوٹیفکیشن اور لوکل لاگ میں محفوظ کریں
                  </p>
                </div>
                <span className="text-xs font-mono-tech font-bold text-amber-700 dark:text-amber-400 shrink-0" dir="ltr">
                  {activeTier.kw}kW · Every {getRecommendedServiceDays(activeTier.kw, serviceTaskType)}d
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="سروس کی قسم منتخب کریں">
                  {([
                    { id: 'panels', label: 'پینلز کی صفائی' },
                    { id: 'battery', label: 'بیٹری پانی چیک' },
                    { id: 'both', label: 'دونوں کام' },
                  ] as const).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setServiceTaskType(opt.id)}
                      className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                        serviceTaskType === opt.id
                          ? 'bg-slate-900 dark:bg-amber-600 text-white border-slate-900 dark:border-amber-500'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-500'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => void handleScheduleNextService()}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <BellPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Schedule Next Service</span>
                </button>
              </div>

              {serviceStatusMsg && (
                <p
                  role="status"
                  className="text-xs font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 rounded-lg px-3 py-2"
                >
                  {serviceStatusMsg}
                </p>
              )}

              {serviceLogs.length > 0 && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 divide-y divide-slate-200 dark:divide-slate-800">
                  {serviceLogs.slice(0, 4).map((entry) => (
                    <div
                      key={entry.id}
                      className="px-3 py-2.5 flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                          <span dir="ltr" className="font-mono-tech text-amber-700 dark:text-amber-400">
                            {entry.kw}kW
                          </span>{' '}
                          · {entry.taskLabelUrdu}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          اگلی تاریخ: <strong className="font-mono-tech text-slate-700 dark:text-slate-200">{entry.nextDate}</strong> ({entry.intervalDays} دن بعد) ·{' '}
                          {entry.notified ? 'براؤزر الرٹ فعال' : 'لوکل لاگ محفوظ'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => persistServiceLogs(serviceLogs.filter((l) => l.id !== entry.id))}
                        aria-label="شیڈول لاگ حذف کریں"
                        className="min-h-[36px] min-w-[36px] rounded-lg text-slate-400 hover:text-red-600 flex items-center justify-center shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Cost-Effective Engineering Rules */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
            <h3 className="text-lg font-bold text-emerald-700 dark:text-emerald-400 mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              <span>بغیر معیار گرائے پیسے بچانے کے محفوظ طریقے</span>
            </h3>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {COST_ENGINEERING_RULES.filter((r) => r.type === 'save').map((rule) => (
                <div key={rule.id} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">{rule.title}</h4>
                    <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400 shrink-0">
                      {rule.impact}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    {rule.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
            <h3 className="text-lg font-bold text-red-700 dark:text-red-400 mb-4 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5" aria-hidden="true" />
              <span>وہ چیزیں جن پر ہرگز سمجھوتہ (بچت) نہ کریں</span>
            </h3>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {COST_ENGINEERING_RULES.filter((r) => r.type === 'never_compromise').map((rule) => (
                <div key={rule.id} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">{rule.title}</h4>
                    <span className="text-xs font-medium text-red-700 dark:text-red-400 shrink-0">
                      {rule.impact}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    {rule.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TechnicalBlueprint />
    </div>
  );
};

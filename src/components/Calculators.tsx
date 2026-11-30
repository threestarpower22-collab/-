import React, { useMemo, useState } from 'react';
import {
  Calculator,
  Plus,
  Minus,
  RotateCcw,
  BookmarkCheck,
  ArrowLeft,
  Printer,
  Trash2,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import { APPLIANCE_PRESETS, PANEL_VOC_PRESETS } from '../data/solarData';

export interface SavedEstimate {
  id: string;
  createdAt: string;
  systemKw: number;
  systemType: 'on-grid' | 'hybrid' | 'off-grid';
  totalCostPkr: number;
  runningWatts: number;
  note: string;
}

export type CalculatorTab = 'load' | 'cost' | 'string';

interface CalculatorsProps {
  selectedKw: number;
  onSelectKw: (kw: number) => void;
  savedEstimates: SavedEstimate[];
  onSaveEstimate: (estimate: SavedEstimate) => void;
  onDeleteEstimate: (id: string) => void;
  activeTab?: CalculatorTab;
  onChangeTab?: (tab: CalculatorTab) => void;
  selectedPanelPresetId?: string;
  onSelectPanelPresetId?: (presetId: string) => void;
}

interface CustomAppliance {
  id: string;
  nameUrdu: string;
  watts: number;
  qty: number;
  hours: number;
}

const DEFAULT_RATES = {
  panelPerWattPkr: 33, // N-Type 585W approximate rate per Watt
  onGridInverterPerKwPkr: 36000,
  hybridInverterPerKwPkr: 65000,
  offGridInverterPerKwPkr: 32000,
  structureL2PerWattPkr: 13,
  structureCustomMixPerWattPkr: 21,
  structureElevatedPerWattPkr: 28,
  tubularBatteryUnitPkr: 54000,
  lithium5KwhUnitPkr: 245000,
  cablesAndProtectionBasePkr: 35000,
  cablesPerKwPkr: 7500,
  netMeteringPkr: 95000,
  laborPerKwPkr: 8500,
  unitRatePkr: 55,
};

function getRecommendedTubularCount(kw: number): number {
  if (kw <= 1) return 1; // 12V
  if (kw <= 4) return 2; // 24V
  if (kw <= 10) return 4; // 48V single bank
  return 8; // 48V double bank
}

export const Calculators: React.FC<CalculatorsProps> = ({
  selectedKw,
  onSelectKw,
  savedEstimates,
  onSaveEstimate,
  onDeleteEstimate,
  activeTab: controlledTab,
  onChangeTab,
  selectedPanelPresetId: controlledPresetId,
  onSelectPanelPresetId,
}) => {
  const [internalTab, setInternalTab] = useState<CalculatorTab>('load');
  const activeTab = controlledTab ?? internalTab;
  const setActiveTab = (tab: CalculatorTab) => {
    setInternalTab(tab);
    onChangeTab?.(tab);
  };

  // String Voc & Cable Sizing Calculator state (also drives shared panel wattage)
  const [internalPresetId, setInternalPresetId] = useState<string>('p585');
  const selectedPresetId = controlledPresetId ?? internalPresetId;
  const setSelectedPresetId = (presetId: string) => {
    setInternalPresetId(presetId);
    onSelectPanelPresetId?.(presetId);
  };

  const activePreset = useMemo(
    () => PANEL_VOC_PRESETS.find((p) => p.id === selectedPresetId) || PANEL_VOC_PRESETS[1],
    [selectedPresetId]
  );

  const modernPanelChoices = useMemo(
    () => PANEL_VOC_PRESETS.filter((p) => p.watts >= 585),
    []
  );

  const [panelsInSeries, setPanelsInSeries] = useState<number>(8);
  const [inverterMaxPv, setInverterMaxPv] = useState<number>(500);
  const [minWinterTempC, setMinWinterTempC] = useState<number>(2);
  const [dcCableLengthM, setDcCableLengthM] = useState<number>(22);
  const [dcCableAreaMm2, setDcCableAreaMm2] = useState<number>(4);

  const stringEngineering = useMemo(() => {
    const preset = activePreset;
    const stcVoc = panelsInSeries * preset.voc;
    const stcVmp = panelsInSeries * preset.vmp;
    // Temp delta from 25°C STC (negative tempCoeff means Voc RISES when cold)
    const tempDelta = 25 - minWinterTempC;
    const coldVocFactor = 1 + Math.abs(preset.tempCoeffPctPerC / 100) * tempDelta;
    const coldPeakVoc = stcVoc * coldVocFactor;
    const singlePanelColdVoc = preset.voc * coldVocFactor;
    const safeMaxPanels = Math.floor((inverterMaxPv * 0.96) / singlePanelColdVoc);
    const isOverVoltage = coldPeakVoc >= inverterMaxPv;
    const isTightMargin = !isOverVoltage && coldPeakVoc > inverterMaxPv * 0.92;

    // 2-way DC copper resistance @ 50°C ambient (~0.0195 Ohm*mm2/m)
    const loopResistanceOhm = (2 * dcCableLengthM * 0.0195) / dcCableAreaMm2;
    const vDropVolts = preset.imp * loopResistanceOhm;
    const vDropPct = stcVmp > 0 ? (vDropVolts / stcVmp) * 100 : 0;
    const powerLossWatts = preset.imp * preset.imp * loopResistanceOhm;
    const needsThickerForCurrent = preset.imp >= 16 && dcCableAreaMm2 < 6;
    const recommendedDcCable =
      vDropPct > 2.0 || needsThickerForCurrent
        ? dcCableAreaMm2 < 6
          ? '6 mm² (7/44 لازمی)'
          : '10 mm²'
        : `${dcCableAreaMm2} mm² کافی ہے`;

    return {
      preset,
      stcVoc: Number(stcVoc.toFixed(1)),
      stcVmp: Number(stcVmp.toFixed(1)),
      coldPeakVoc: Number(coldPeakVoc.toFixed(1)),
      safeMaxPanels,
      isOverVoltage,
      isTightMargin,
      vDropVolts: Number(vDropVolts.toFixed(2)),
      vDropPct: Number(vDropPct.toFixed(2)),
      powerLossWatts: Math.round(powerLossWatts),
      recommendedDcCable,
      needsThickerForCurrent,
      arrayWatts: panelsInSeries * preset.watts,
    };
  }, [activePreset, panelsInSeries, inverterMaxPv, minWinterTempC, dcCableLengthM, dcCableAreaMm2]);

  // Load calculator state
  const [quantities, setQuantities] = useState<Record<string, number>>({
    fan: 4,
    led: 8,
    fridge: 1,
    ac15: 1,
    ac10: 0,
    pump: 1,
    iron: 0,
    washing: 0,
    tv_wifi: 1,
    pc: 0,
  });
  const [hoursMap, setHoursMap] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    for (const a of APPLIANCE_PRESETS) {
      initial[a.id] = a.defaultHours;
    }
    return initial;
  });

  const [customAppliances, setCustomAppliance] = useState<CustomAppliance[]>([]);
  const [customName, setCustomName] = useState('');
  const [customWatts, setCustomWatts] = useState(200);
  const [customHours, setCustomHours] = useState(4);

  // Cost estimator state
  const [systemType, setSystemType] = useState<'on-grid' | 'hybrid' | 'off-grid'>('hybrid');
  const [structureType, setStructureType] = useState<'l2' | 'custom_mix' | 'elevated'>('l2');
  const [batteryType, setBatteryType] = useState<'none' | 'tubular' | 'lithium'>('lithium');
  const [batteryUnits, setBatteryUnits] = useState<number>(1);
  const [includeNetMetering, setIncludeNetMetering] = useState<boolean>(true);
  const [rates, setRates] = useState(DEFAULT_RATES);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);

  const loadSummary = useMemo(() => {
    let runningWatts = 0;
    let peakSurgeWatts = 0;
    let dailyWh = 0;

    for (const item of APPLIANCE_PRESETS) {
      const qty = quantities[item.id] || 0;
      const hrs = hoursMap[item.id] ?? item.defaultHours;
      if (qty > 0) {
        const w = qty * item.watts;
        runningWatts += w;
        peakSurgeWatts += w * item.surgeMultiplier;
        dailyWh += w * hrs;
      }
    }

    for (const c of customAppliances) {
      if (c.qty > 0) {
        const w = c.qty * c.watts;
        runningWatts += w;
        peakSurgeWatts += w * 1.2;
        dailyWh += w * c.hours;
      }
    }

    const dailyKwh = dailyWh / 1000;
    // Sizing with 1.25 safety factor and ~4.3 peak sun hours average
    const kwByPower = (runningWatts * 1.25) / 1000;
    const kwByEnergy = dailyKwh / 4.2;
    const rawKw = Math.max(1, Math.ceil(Math.max(kwByPower, kwByEnergy)));
    const tiers = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20];
    const recommendedKw = tiers.find((t) => t >= rawKw) || 20;
    const recommendedPanelsCount = Math.ceil((recommendedKw * 1000) / activePreset.watts);
    const recommendedBatteryKwh = Math.max(2.4, Math.ceil(dailyKwh * 0.45 * 10) / 10);

    return {
      runningWatts,
      peakSurgeWatts: Math.round(peakSurgeWatts),
      dailyKwh: Number(dailyKwh.toFixed(1)),
      recommendedKw,
      recommendedPanelsCount,
      recommendedBatteryKwh,
    };
  }, [quantities, hoursMap, customAppliances, activePreset.watts]);

  const costBreakdown = useMemo(() => {
    const watts = selectedKw * 1000;
    const panelsCount = Math.ceil(watts / activePreset.watts);
    const actualPanelWatts = panelsCount * activePreset.watts;

    const panelsCost = actualPanelWatts * rates.panelPerWattPkr;

    let inverterCost = 0;
    if (systemType === 'on-grid') {
      inverterCost = selectedKw * rates.onGridInverterPerKwPkr;
    } else if (systemType === 'hybrid') {
      inverterCost = selectedKw * rates.hybridInverterPerKwPkr;
    } else {
      inverterCost = selectedKw * rates.offGridInverterPerKwPkr;
    }

    const structureRatePerWatt =
      structureType === 'l2'
        ? rates.structureL2PerWattPkr
        : structureType === 'custom_mix'
        ? rates.structureCustomMixPerWattPkr
        : rates.structureElevatedPerWattPkr;

    const structureCost = actualPanelWatts * structureRatePerWatt;

    let batteryCost = 0;
    if (systemType !== 'on-grid' && batteryType !== 'none') {
      batteryCost =
        batteryUnits *
        (batteryType === 'tubular' ? rates.tubularBatteryUnitPkr : rates.lithium5KwhUnitPkr);
    }

    const cablesAndProtectionCost =
      rates.cablesAndProtectionBasePkr + selectedKw * rates.cablesPerKwPkr;

    const netMeteringCost =
      systemType !== 'off-grid' && includeNetMetering && selectedKw >= 3 ? rates.netMeteringPkr : 0;

    const laborCost = selectedKw * rates.laborPerKwPkr;

    const totalCost =
      panelsCost +
      inverterCost +
      structureCost +
      batteryCost +
      cablesAndProtectionCost +
      netMeteringCost +
      laborCost;

    const monthlyUnits = selectedKw * 130;
    const monthlySavings = monthlyUnits * rates.unitRatePkr;
    const paybackYears = monthlySavings > 0 ? totalCost / (monthlySavings * 12) : 0;

    return {
      panelsCount,
      actualPanelWatts,
      panelsCost,
      inverterCost,
      structureCost,
      batteryCost,
      cablesAndProtectionCost,
      netMeteringCost,
      laborCost,
      totalCost,
      monthlyUnits,
      monthlySavings,
      paybackYears: Number(paybackYears.toFixed(1)),
    };
  }, [selectedKw, activePreset.watts, systemType, structureType, batteryType, batteryUnits, includeNetMetering, rates]);

  const formatPkr = (amount: number) =>
    `${Math.round(amount).toLocaleString('en-US')} روپے`;

  const updateQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta),
    }));
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim() || customWatts <= 0) return;
    setCustomAppliance((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        nameUrdu: customName.trim(),
        watts: customWatts,
        qty: 1,
        hours: customHours,
      },
    ]);
    setCustomName('');
  };

  const handleSendToCost = () => {
    onSelectKw(loadSummary.recommendedKw);
    setActiveTab('cost');
  };

  const handleSaveCurrentEstimate = () => {
    const typeLabel =
      systemType === 'on-grid' ? 'آن گرڈ' : systemType === 'hybrid' ? 'ہائبرڈ' : 'آف گرڈ';
    onSaveEstimate({
      id: `est-${Date.now()}`,
      createdAt: new Date().toLocaleDateString('ur-PK'),
      systemKw: selectedKw,
      systemType,
      totalCostPkr: costBreakdown.totalCost,
      runningWatts: loadSummary.runningWatts,
      note: `${selectedKw}kW ${typeLabel} (${costBreakdown.panelsCount}×${activePreset.watts}W پینلز)`,
    });
    setSaveFeedback('تخمینہ آف لائن میموری میں محفوظ ہو گیا۔');
    setTimeout(() => setSaveFeedback(null), 3500);
  };

  return (
    <section id="calculator" className="scroll-mt-20 py-12 border-t border-slate-200 dark:border-slate-800">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-1.5">
            انٹرایکٹو فیلڈ ٹول · لوڈ اور لاگت کا تخمینہ
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            سولر لوڈ اور مکمل لاگت کیلکولیٹر (1 تا 20 کلوواٹ)
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="کیلکولیٹر منتخب کریں"
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/90 self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'load'}
            onClick={() => setActiveTab('load')}
            className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'load'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            1. گھریلو لوڈ کیلکولیٹر
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'cost'}
            onClick={() => setActiveTab('cost')}
            className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'cost'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            2. مکمل لاگت اور بچت کیلکولیٹر
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'string'}
            onClick={() => setActiveTab('string')}
            className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'string'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            3. اسٹرنگ Voc و تار ڈراپ
          </button>
        </div>
      </div>

      {activeTab === 'load' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                اپنے آلات کی تعداد اور روزانہ اوقات منتخب کریں
              </h3>
              <button
                type="button"
                onClick={() =>
                  setQuantities({
                    fan: 0,
                    led: 0,
                    fridge: 0,
                    ac15: 0,
                    ac10: 0,
                    pump: 0,
                    iron: 0,
                    washing: 0,
                    tv_wifi: 0,
                    pc: 0,
                  })
                }
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-amber-600 min-h-[40px] px-2"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>صفر کریں</span>
              </button>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {APPLIANCE_PRESETS.map((item) => {
                const qty = quantities[item.id] || 0;
                const hrs = hoursMap[item.id] ?? item.defaultHours;
                return (
                  <div
                    key={item.id}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {item.nameUrdu}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                        <span className="font-mono-tech">{item.watts}W</span> · {item.category}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 self-end sm:self-auto">
                      <label className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                        <span>گھنٹے:</span>
                        <input
                          type="number"
                          min={0.5}
                          max={24}
                          step={0.5}
                          value={hrs}
                          onChange={(e) =>
                            setHoursMap((prev) => ({
                              ...prev,
                              [item.id]: Math.max(0.5, Math.min(24, Number(e.target.value) || 1)),
                            }))
                          }
                          className="w-14 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-center text-xs font-mono-tech text-slate-900 dark:text-slate-100"
                        />
                      </label>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          aria-label={`${item.nameUrdu} کم کریں`}
                          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold font-mono-tech text-slate-900 dark:text-slate-100">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          aria-label={`${item.nameUrdu} بڑھائیں`}
                          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {customAppliances.map((c) => (
                <div key={c.id} className="py-3.5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{c.nameUrdu}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      <span className="font-mono-tech">{c.watts}W</span> · {c.hours} گھنٹے روزانہ
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setCustomAppliance((prev) => prev.filter((item) => item.id !== c.id))
                    }
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                    aria-label="حذف کریں"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleAddCustom}
              className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-12 gap-3"
            >
              <input
                type="text"
                placeholder="اضافی آلہ (مثلاً ڈسپنسر / مشین)"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                className="sm:col-span-5 min-h-[44px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100"
              />
              <input
                type="number"
                min={10}
                max={10000}
                value={customWatts}
                onChange={(e) => setCustomWatts(Number(e.target.value) || 0)}
                placeholder="واٹ"
                className="sm:col-span-3 min-h-[44px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono-tech text-slate-900 dark:text-slate-100"
              />
              <input
                type="number"
                min={0.5}
                max={24}
                step={0.5}
                value={customHours}
                onChange={(e) => setCustomHours(Number(e.target.value) || 1)}
                placeholder="گھنٹے"
                className="sm:col-span-2 min-h-[44px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono-tech text-slate-900 dark:text-slate-100"
              />
              <button
                type="submit"
                className="sm:col-span-2 min-h-[44px] rounded-lg bg-slate-900 dark:bg-amber-600 text-white text-sm font-medium hover:opacity-90 transition-opacity"
              >
                شامل کریں
              </button>
            </form>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 lg:sticky lg:top-20">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 text-xs font-medium mb-2">
              <Calculator className="w-4 h-4" aria-hidden="true" />
              <span>لوڈ کا تجزیہ اور تجویز کردہ نظام</span>
            </div>
            <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1 tabular-nums">
              {loadSummary.recommendedKw} کلوواٹ (kW) سسٹم
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
              تجویز کردہ پینلز: <span className="font-mono-tech font-semibold">{loadSummary.recommendedPanelsCount}</span> عدد ({activePreset.watts >= 750 ? '750W+' : `${activePreset.watts}W`})
            </p>
            <div className="mb-5">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                پینل واٹیج تبدیل کریں (585W تا 750W+):
              </p>
              <div className="flex flex-wrap gap-1.5">
                {modernPanelChoices.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPresetId(p.id)}
                    className={`min-h-[34px] px-2.5 rounded-lg text-xs font-mono-tech font-semibold transition-colors ${
                      activePreset.id === p.id
                        ? 'bg-slate-900 dark:bg-amber-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {p.watts >= 750 ? '750W+' : `${p.watts}W`}
                  </button>
                ))}
              </div>
            </div>

            <dl className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800 text-sm">
              <div className="py-3 flex items-center justify-between">
                <dt className="text-slate-600 dark:text-slate-400">مجموعی رننگ لوڈ</dt>
                <dd className="font-mono-tech font-semibold text-slate-900 dark:text-slate-100">
                  {loadSummary.runningWatts.toLocaleString('en-US')} W
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between">
                <dt className="text-slate-600 dark:text-slate-400">اسٹارٹنگ سرج لوڈ (Peak)</dt>
                <dd className="font-mono-tech font-semibold text-slate-900 dark:text-slate-100">
                  {loadSummary.peakSurgeWatts.toLocaleString('en-US')} W
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between">
                <dt className="text-slate-600 dark:text-slate-400">روزانہ بجلی کی کھپت</dt>
                <dd className="font-mono-tech font-semibold text-slate-900 dark:text-slate-100">
                  {loadSummary.dailyKwh} kWh / یونٹ
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between">
                <dt className="text-slate-600 dark:text-slate-400">تجویز کردہ بیٹری بیک اپ</dt>
                <dd className="font-mono-tech font-semibold text-emerald-700 dark:text-emerald-400">
                  {loadSummary.recommendedBatteryKwh} kWh
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={handleSendToCost}
              className="mt-6 w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold transition-colors"
            >
              <span>اس {loadSummary.recommendedKw}kW سسٹم کی مکمل لاگت معلوم کریں</span>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : activeTab === 'cost' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  سسٹم کی گنجائش منتخب کریں: <span className="font-mono-tech text-amber-600 dark:text-amber-400">{selectedKw} kW</span>
                </label>
                <span className="text-xs text-slate-500 dark:text-slate-400">1kW تا 20kW</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-3">
                {[1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20].map((kw) => (
                  <button
                    key={kw}
                    type="button"
                    onClick={() => {
                      onSelectKw(kw);
                      if (batteryType === 'tubular') {
                        setBatteryUnits(getRecommendedTubularCount(kw));
                      }
                    }}
                    className={`min-h-[44px] px-3.5 rounded-lg text-sm font-mono-tech font-medium transition-colors ${
                      selectedKw === kw
                        ? 'bg-slate-900 dark:bg-amber-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {kw}kW
                  </button>
                ))}
              </div>
              <input
                type="range"
                min={1}
                max={20}
                step={1}
                value={selectedKw}
                onChange={(e) => {
                  const kw = Number(e.target.value);
                  onSelectKw(kw);
                  if (batteryType === 'tubular') {
                    setBatteryUnits(getRecommendedTubularCount(kw));
                  }
                }}
                aria-label="سسٹم کلوواٹ سلائیڈر"
                className="w-full accent-amber-600"
              />
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    پینل واٹیج منتخب کریں (585W تا 750W+):
                  </span>
                  <span className="text-xs font-mono-tech text-amber-700 dark:text-amber-400 font-semibold">
                    {costBreakdown.panelsCount} عدد × {activePreset.watts}W
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {modernPanelChoices.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedPresetId(p.id)}
                      className={`min-h-[38px] px-3 rounded-lg text-xs font-mono-tech font-bold transition-colors ${
                        activePreset.id === p.id
                          ? 'bg-slate-900 dark:bg-amber-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {p.watts >= 750 ? '750W+' : `${p.watts}W`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div>
                <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-2">انورٹر / سسٹم کی قسم</p>
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
                  {([
                    { id: 'hybrid', label: 'ہائبرڈ' },
                    { id: 'on-grid', label: 'آن گرڈ' },
                    { id: 'off-grid', label: 'آف گرڈ' },
                  ] as const).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSystemType(opt.id)}
                      className={`min-h-[40px] rounded-lg text-xs font-medium transition-colors ${
                        systemType === opt.id
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-2">اسٹرکچر ڈیزائن</p>
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => setStructureType('l2')}
                    className={`min-h-[40px] rounded-lg text-xs font-medium transition-colors ${
                      structureType === 'l2'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    L2 سستا
                  </button>
                  <button
                    type="button"
                    onClick={() => setStructureType('custom_mix')}
                    className={`min-h-[40px] rounded-lg text-xs font-medium transition-colors ${
                      structureType === 'custom_mix'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    کسٹم مکس
                  </button>
                  <button
                    type="button"
                    onClick={() => setStructureType('elevated')}
                    className={`min-h-[40px] rounded-lg text-xs font-medium transition-colors ${
                      structureType === 'elevated'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    ایلیویٹڈ
                  </button>
                </div>
              </div>
            </div>

            {systemType !== 'on-grid' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-2">بیٹری کی قسم</p>
                  <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
                    {([
                      { id: 'none', label: 'بغیر بیٹری' },
                      { id: 'tubular', label: 'ٹیوبلر' },
                      { id: 'lithium', label: 'لیتھیم LFP' },
                    ] as const).map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => {
                          setBatteryType(b.id);
                          if (b.id === 'tubular') {
                            setBatteryUnits(getRecommendedTubularCount(selectedKw));
                          } else if (b.id === 'lithium') {
                            setBatteryUnits(selectedKw >= 10 ? 2 : 1);
                          }
                        }}
                        className={`min-h-[40px] rounded-lg text-xs font-medium transition-colors ${
                          batteryType === b.id
                            ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                </div>

                {batteryType !== 'none' && (
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-2">
                      {batteryType === 'tubular' ? 'ٹیوبلر بیٹریوں کی تعداد' : 'لیتھیم پیک (5kWh) کی تعداد'}
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setBatteryUnits((u) => Math.max(1, u - 1))}
                        className="min-h-[44px] min-w-[44px] rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center"
                        aria-label="کم کریں"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-10 text-center font-mono-tech font-semibold">{batteryUnits}</span>
                      <button
                        type="button"
                        onClick={() => setBatteryUnits((u) => Math.min(8, u + 1))}
                        className="min-h-[44px] min-w-[44px] rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center"
                        aria-label="بڑھائیں"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {systemType !== 'off-grid' && selectedKw >= 3 && (
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    نیٹ میٹرنگ (گرین میٹر) شامل کریں
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    تھری فیز میٹر، ارتھنگ سرٹیفکیٹ اور ڈسکوم فیس
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={includeNetMetering}
                  onClick={() => setIncludeNetMetering((v) => !v)}
                  className={`min-h-[44px] px-4 rounded-lg text-xs font-semibold transition-colors ${
                    includeNetMetering
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {includeNetMetering ? 'شامل ہے' : 'شامل نہیں'}
                </button>
              </div>
            )}

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  مقامی مارکیٹ ریٹس ایڈجسٹ کریں (روپے)
                </h4>
                <button
                  type="button"
                  onClick={() => setRates(DEFAULT_RATES)}
                  className="text-xs font-medium text-amber-700 dark:text-amber-400 hover:underline min-h-[36px]"
                >
                  ڈیفالٹ ریٹس بحال کریں
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <label className="space-y-1">
                  <span className="text-slate-600 dark:text-slate-400 block">پینل فی واٹ (PKR/W)</span>
                  <input
                    type="number"
                    value={rates.panelPerWattPkr}
                    onChange={(e) => setRates({ ...rates, panelPerWattPkr: Number(e.target.value) || 0 })}
                    className="w-full h-10 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono-tech"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-slate-600 dark:text-slate-400 block">بجلی یونٹ ریٹ (PKR)</span>
                  <input
                    type="number"
                    value={rates.unitRatePkr}
                    onChange={(e) => setRates({ ...rates, unitRatePkr: Number(e.target.value) || 0 })}
                    className="w-full h-10 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono-tech"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-slate-600 dark:text-slate-400 block">مزدوری فی kW (PKR)</span>
                  <input
                    type="number"
                    value={rates.laborPerKwPkr}
                    onChange={(e) => setRates({ ...rates, laborPerKwPkr: Number(e.target.value) || 0 })}
                    className="w-full h-10 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono-tech"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-slate-600 dark:text-slate-400 block">ٹیوبلر بیٹری (1 عدد)</span>
                  <input
                    type="number"
                    value={rates.tubularBatteryUnitPkr}
                    onChange={(e) => setRates({ ...rates, tubularBatteryUnitPkr: Number(e.target.value) || 0 })}
                    className="w-full h-10 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono-tech"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-slate-600 dark:text-slate-400 block">5kWh لیتھیم بیٹری</span>
                  <input
                    type="number"
                    value={rates.lithium5KwhUnitPkr}
                    onChange={(e) => setRates({ ...rates, lithium5KwhUnitPkr: Number(e.target.value) || 0 })}
                    className="w-full h-10 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono-tech"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-slate-600 dark:text-slate-400 block">ہائبرڈ انورٹر فی kW</span>
                  <input
                    type="number"
                    value={rates.hybridInverterPerKwPkr}
                    onChange={(e) => setRates({ ...rates, hybridInverterPerKwPkr: Number(e.target.value) || 0 })}
                    className="w-full h-10 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono-tech"
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                {selectedKw} کلوواٹ {systemType === 'on-grid' ? 'آن گرڈ' : systemType === 'hybrid' ? 'ہائبرڈ' : 'آف گرڈ'} · {costBreakdown.panelsCount} پینلز ({costBreakdown.actualPanelWatts}W)
              </p>
              <div className="text-3xl font-bold text-slate-900 dark:text-white mb-4 tabular-nums">
                {formatPkr(costBreakdown.totalCost)}
              </div>

              <dl className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800 text-sm">
                <div className="py-2.5 flex justify-between">
                  <dt className="text-slate-600 dark:text-slate-400">
                    سولر پینلز ({costBreakdown.panelsCount} عدد × {activePreset.watts}W)
                  </dt>
                  <dd className="font-mono-tech font-medium">{formatPkr(costBreakdown.panelsCost)}</dd>
                </div>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-slate-600 dark:text-slate-400">سولر انورٹر ({selectedKw}kW)</dt>
                  <dd className="font-mono-tech font-medium">{formatPkr(costBreakdown.inverterCost)}</dd>
                </div>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-slate-600 dark:text-slate-400">
                    ماؤنٹنگ اسٹرکچر ({structureType === 'l2' ? 'L2' : structureType === 'custom_mix' ? 'کسٹم مکس' : 'ایلیویٹڈ'})
                  </dt>
                  <dd className="font-mono-tech font-medium">{formatPkr(costBreakdown.structureCost)}</dd>
                </div>
                {costBreakdown.batteryCost > 0 && (
                  <div className="py-2.5 flex justify-between">
                    <dt className="text-slate-600 dark:text-slate-400">بیٹری بینک ({batteryUnits} یونٹ)</dt>
                    <dd className="font-mono-tech font-medium">{formatPkr(costBreakdown.batteryCost)}</dd>
                  </div>
                )}
                <div className="py-2.5 flex justify-between">
                  <dt className="text-slate-600 dark:text-slate-400">DC/AC کیبلز، بریکرز، SPD و ارتھنگ</dt>
                  <dd className="font-mono-tech font-medium">{formatPkr(costBreakdown.cablesAndProtectionCost)}</dd>
                </div>
                {costBreakdown.netMeteringCost > 0 && (
                  <div className="py-2.5 flex justify-between">
                    <dt className="text-slate-600 dark:text-slate-400">نیٹ میٹرنگ (گرین میٹر)</dt>
                    <dd className="font-mono-tech font-medium">{formatPkr(costBreakdown.netMeteringCost)}</dd>
                  </div>
                )}
                <div className="py-2.5 flex justify-between">
                  <dt className="text-slate-600 dark:text-slate-400">انسٹالیشن لیبر و کمیشننگ</dt>
                  <dd className="font-mono-tech font-medium">{formatPkr(costBreakdown.laborCost)}</dd>
                </div>
              </dl>

              <div className="mt-4 grid grid-cols-2 gap-4 text-center py-3 rounded-xl bg-slate-50 dark:bg-slate-800/70">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">ماہانہ متوقع بچت</p>
                  <p className="text-base font-bold text-emerald-700 dark:text-emerald-400 tabular-nums mt-0.5">
                    {formatPkr(costBreakdown.monthlySavings)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">لاگت کی واپسی (Payback)</p>
                  <p className="text-base font-bold text-slate-900 dark:text-white tabular-nums mt-0.5">
                    {costBreakdown.paybackYears} سال
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleSaveCurrentEstimate}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold transition-colors px-4"
                >
                  <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
                  <span>تخمینہ محفوظ کریں</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-4 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>پرنٹ</span>
                </button>
              </div>
              {saveFeedback && (
                <p className="mt-3 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {saveFeedback}
                </p>
              )}
            </div>

            {savedEstimates.length > 0 && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
                  محفوظ شدہ تخمینے ({savedEstimates.length})
                </h4>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {savedEstimates.map((est) => (
                    <div key={est.id} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                      <div>
                        <p className="font-medium text-slate-900 dark:text-slate-100">{est.note}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          {formatPkr(est.totalCostPkr)} · {est.createdAt}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteEstimate(est.id)}
                        aria-label="تخمینہ حذف کریں"
                        className="min-h-[40px] min-w-[40px] flex items-center justify-center text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                انجینئرنگ اسٹرنگ Voc اور کیبل وولٹیج ڈراپ کیلکولیٹر
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                سرد موسم میں وولٹیج بڑھنے (Error 09/11 سے بچاؤ) اور چھت سے انورٹر تک تار کا نقصان (&lt; 2%) معلوم کریں
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-2">
                1. سولر پینل کا ماڈل / واٹیج منتخب کریں (550W تا 750W+)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                {PANEL_VOC_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPresetId(p.id)}
                    className={`min-h-[56px] p-2.5 rounded-xl border text-right transition-colors ${
                      selectedPresetId === p.id
                        ? 'bg-slate-900 dark:bg-amber-600 border-slate-900 dark:border-amber-600 text-white'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <span className="block font-mono-tech text-xs font-bold">{p.label}</span>
                    <span className="block font-mono-tech text-[11px] opacity-85">
                      Voc {p.voc}V · Imp {p.imp}A
                    </span>
                    <span className="block text-[10px] opacity-75 mt-0.5">{p.waferFormat}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
              <label className="space-y-1.5 text-xs">
                <span className="block font-medium text-slate-700 dark:text-slate-300">
                  2. ایک سیریز اسٹرنگ میں پینلز کی تعداد: <strong className="font-mono-tech text-amber-600">{panelsInSeries} پینل</strong>
                </span>
                <input
                  type="range"
                  min={2}
                  max={22}
                  value={panelsInSeries}
                  onChange={(e) => setPanelsInSeries(Number(e.target.value))}
                  className="w-full accent-amber-600"
                />
              </label>

              <label className="space-y-1.5 text-xs">
                <span className="block font-medium text-slate-700 dark:text-slate-300">
                  3. انورٹر کی زیادہ سے زیادہ PV حد (Max Voc)
                </span>
                <select
                  value={inverterMaxPv}
                  onChange={(e) => setInverterMaxPv(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono-tech text-sm"
                >
                  <option value={145}>145V / 150V MPPT (1kW–3kW Off-Grid)</option>
                  <option value={450}>450V DC (پرانے 3kW–5kW ہائبرڈ)</option>
                  <option value={500}>500V DC (جدید 3kW–8kW ہائبرڈ)</option>
                  <option value={550}>550V DC (6kW–8kW ڈبل MPPT)</option>
                  <option value={800}>800V DC (10kW–12kW تھری فیز ہائبرڈ)</option>
                  <option value={1000}>1000V DC (آن گرڈ 10kW–20kW)</option>
                  <option value={1100}>1100V DC (انڈسٹریل 20kW+)</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs">
              <label className="space-y-1.5">
                <span className="block font-medium text-slate-700 dark:text-slate-300">سردی کا کم درجہ حرارت</span>
                <select
                  value={minWinterTempC}
                  onChange={(e) => setMinWinterTempC(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono-tech"
                >
                  <option value={10}>10°C (کراچی/سندھ)</option>
                  <option value={2}>2°C (پنجاب/لاہور/ملتان)</option>
                  <option value={-2}>-2°C (اسلام آباد/پشاور)</option>
                  <option value={-8}>-8°C (کوئٹہ/سوات/گلگت)</option>
                </select>
              </label>

              <label className="space-y-1.5">
                <span className="block font-medium text-slate-700 dark:text-slate-300">
                  چھت تا انورٹر فاصلہ: <strong className="font-mono-tech">{dcCableLengthM}m</strong>
                </span>
                <input
                  type="range"
                  min={5}
                  max={60}
                  value={dcCableLengthM}
                  onChange={(e) => setDcCableLengthM(Number(e.target.value))}
                  className="w-full accent-amber-600 mt-2"
                />
              </label>

              <label className="space-y-1.5">
                <span className="block font-medium text-slate-700 dark:text-slate-300">DC سولر کیبل سائز</span>
                <select
                  value={dcCableAreaMm2}
                  onChange={(e) => setDcCableAreaMm2(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono-tech"
                >
                  <option value={2.5}>2.5 mm² (7/29)</option>
                  <option value={4}>4.0 mm² (7/36 سولر)</option>
                  <option value={6}>6.0 mm² (7/44 سولر)</option>
                  <option value={10}>10.0 mm² (ہیوی DC)</option>
                </select>
              </label>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div
              className={`rounded-xl p-4 border flex items-start gap-3 ${
                stringEngineering.isOverVoltage
                  ? 'bg-red-50 dark:bg-red-950/30 border-red-300 dark:border-red-900 text-red-800 dark:text-red-300'
                  : stringEngineering.isTightMargin
                  ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-900 text-amber-800 dark:text-amber-300'
                  : 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300'
              }`}
            >
              {stringEngineering.isOverVoltage || stringEngineering.isTightMargin ? (
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div className="text-xs sm:text-sm">
                <p className="font-bold">
                  {stringEngineering.isOverVoltage
                    ? 'خطرہ! سرد موسم میں انورٹر جل سکتا ہے (PV Overvoltage)'
                    : stringEngineering.isTightMargin
                    ? 'احتیاط: وولٹیج حد کے بالکل قریب ہیں — 1 پینل کم کرنا بہتر ہے'
                    : 'محفوظ اسٹرنگ ڈیزائن — سرد موسم میں بھی 100% سیف'}
                </p>
                <p className="mt-1">
                  اس {inverterMaxPv}V انورٹر پر زیادہ سے زیادہ محفوظ تعداد:{' '}
                  <strong className="font-mono-tech">{stringEngineering.safeMaxPanels} پینلز فی اسٹرنگ</strong>
                </p>
              </div>
            </div>

            <dl className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800 text-sm">
              <div className="py-2.5 flex justify-between">
                <dt className="text-slate-600 dark:text-slate-400">اسٹرنگ پاور ({panelsInSeries} پینل)</dt>
                <dd className="font-mono-tech font-semibold">{stringEngineering.arrayWatts} W</dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-slate-600 dark:text-slate-400">نارمل Voc / Vmp (25°C پر)</dt>
                <dd className="font-mono-tech font-semibold">
                  {stringEngineering.stcVoc}V / {stringEngineering.stcVmp}V
                </dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-slate-600 dark:text-slate-400">سرد موسم کی پیک Voc ({minWinterTempC}°C)</dt>
                <dd
                  className={`font-mono-tech font-bold ${
                    stringEngineering.isOverVoltage ? 'text-red-600' : 'text-amber-700 dark:text-amber-400'
                  }`}
                >
                  {stringEngineering.coldPeakVoc} V
                </dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-slate-600 dark:text-slate-400">DC کیبل وولٹیج ڈراپ ({dcCableLengthM}m)</dt>
                <dd
                  className={`font-mono-tech font-bold ${
                    stringEngineering.vDropPct > 2 ? 'text-red-600' : 'text-emerald-700 dark:text-emerald-400'
                  }`}
                >
                  {stringEngineering.vDropVolts}V ({stringEngineering.vDropPct}%)
                </dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-slate-600 dark:text-slate-400">تار میں ضائع پاور (Loss)</dt>
                <dd className="font-mono-tech font-medium">{stringEngineering.powerLossWatts} W</dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-slate-600 dark:text-slate-400">مطلوبہ MPPT کرنٹ گنجائش</dt>
                <dd className="font-mono-tech font-semibold text-slate-900 dark:text-slate-100">
                  ≥ {stringEngineering.preset.minMpptAmps}A (Isc {stringEngineering.preset.isc}A)
                </dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-slate-600 dark:text-slate-400">استاد تجویز کردہ تار</dt>
                <dd className="font-mono-tech font-semibold text-amber-700 dark:text-amber-400">
                  {stringEngineering.recommendedDcCable}
                </dd>
              </div>
            </dl>

            {stringEngineering.preset.imp >= 16 && (
              <div className="rounded-xl p-3.5 border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                <strong>210mm ہائی کرنٹ پینل انتباہ ({stringEngineering.preset.watts}W):</strong> اس پینل کا کرنٹ{' '}
                <span className="font-mono-tech" dir="ltr">{stringEngineering.preset.imp}A</span> ہے؛ پرانے 13A یا 15A MPPT انورٹر پر پاور ضائع ہوگی اور دو اسٹرنگز ایک MPPT پر متوازی (Parallel) نہ جوڑیں جب تک MPPT <span className="font-mono-tech" dir="ltr">36A+</span> نہ ہو۔
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

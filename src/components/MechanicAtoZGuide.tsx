import React, { useState } from 'react';
import {
  CheckSquare,
  Square,
  ShieldAlert,
  AlertTriangle,
  Wrench,
  Power,
  RotateCcw,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  CheckCheck,
  Zap,
} from 'lucide-react';
import {
  COMMISSIONING_SEQUENCE,
  GROUNDING_PROTECTION_SPECS,
  INVERTER_PROGRAM_CODES,
  MECHANIC_ATOZ_STEPS,
  MECHANIC_TOOLKIT,
  MechanicAtoZStep,
} from '../data/solarData';

interface MechanicAtoZGuideProps {
  activeStepId: string;
  onSelectStepId: (id: string) => void;
  completedSteps: Record<string, boolean>;
  onToggleStep: (id: string) => void;
  checkedTools: Record<string, boolean>;
  onToggleTool: (toolId: string) => void;
  checkedStageItems: Record<string, boolean>;
  onToggleStageItem: (itemId: string) => void;
  onSetStageItems: (itemIds: string[], value: boolean) => void;
  onResetChecklist: () => void;
}

const MechanicStepDiagramSVG: React.FC<{ type: MechanicAtoZStep['diagramType'] }> = ({
  type,
}) => {
  return (
    <svg
      viewBox="0 0 480 155"
      className="w-full h-36 sm:h-40 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
      role="img"
      aria-label={type}
    >
      {type === 'az-a' && (
        <g>
          <rect x="24" y="24" width="96" height="58" rx="6" fill="#0284C7" />
          <text x="72" y="50" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="700">Panel Barcode</text>
          <text x="72" y="66" textAnchor="middle" fill="#E0F2FE" fontSize="8.5">No Crack / A-Grade</text>

          <rect x="136" y="24" width="96" height="58" rx="6" fill="#1E293B" />
          <text x="184" y="50" textAnchor="middle" fill="#FBBF24" fontSize="10" fontWeight="700">Max Voc Spec</text>
          <text x="184" y="66" textAnchor="middle" fill="#CBD5E1" fontSize="8.5">Inverter Rating Check</text>

          <rect x="248" y="24" width="96" height="58" rx="6" fill="#0F172A" stroke="#D97706" strokeWidth="1.5" />
          <text x="296" y="50" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="700">Tinned Copper</text>
          <text x="296" y="66" textAnchor="middle" fill="#FBBF24" fontSize="8.5">4mm² / 6mm² + MC4</text>

          <rect x="360" y="24" width="96" height="58" rx="6" fill="#059669" />
          <text x="408" y="50" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="700">True-RMS Meter</text>
          <text x="408" y="66" textAnchor="middle" fill="#ECFDF5" fontSize="8.5">Tools Verified</text>

          <text x="240" y="122" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="600">
            Verify all glass, cables, DC breakers &amp; SS-304 bolts before lifting to roof
          </text>
        </g>
      )}

      {type === 'az-b' && (
        <g>
          <line x1="35" y1="118" x2="445" y2="118" stroke="#64748B" strokeWidth="3" />
          <line x1="65" y1="118" x2="155" y2="62" stroke="#0284C7" strokeWidth="5" />
          <line x1="255" y1="118" x2="345" y2="62" stroke="#0284C7" strokeWidth="5" />
          <line x1="158" y1="130" x2="252" y2="130" stroke="#10B981" strokeWidth="2.5" strokeDasharray="4,3" />
          <text x="205" y="144" textAnchor="middle" fill="#059669" fontSize="9.5" fontWeight="700">1.8x Panel Height Gap</text>
          <circle cx="405" cy="38" r="18" fill="#F59E0B" fillOpacity="0.2" stroke="#D97706" strokeWidth="2" />
          <text x="405" y="42" textAnchor="middle" fill="#D97706" fontSize="9.5" fontWeight="700">180° S</text>
          <text x="160" y="34" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="700">Chalk Line Row Alignment · True South</text>
        </g>
      )}

      {type === 'az-c' && (
        <g>
          <rect x="45" y="96" width="390" height="36" rx="4" fill="#CBD5E1" />
          <text x="240" y="118" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">Concrete Slab + Epoxy Anchor Hole</text>
          <rect x="170" y="84" width="140" height="12" rx="2" fill="#059669" />
          <text x="370" y="92" fill="#059669" fontSize="9" fontWeight="700">EPDM Pad</text>
          <rect x="195" y="72" width="90" height="12" rx="2" fill="#1E293B" />
          <rect x="233" y="28" width="14" height="86" rx="2" fill="#475569" />
          <rect x="223" y="54" width="34" height="14" rx="2" fill="#D97706" />
          <text x="112" y="48" textAnchor="middle" fill="#D97706" fontSize="9.5" fontWeight="700">12mm Bolt + Silicone</text>
        </g>
      )}

      {type === 'az-d' && (
        <g>
          <rect x="42" y="34" width="160" height="58" rx="5" fill="#0284C7" stroke="#94A3B8" strokeWidth="2" />
          <text x="122" y="67" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="700">Panel 1</text>
          <rect x="208" y="52" width="14" height="22" rx="2" fill="#F59E0B" />
          <text x="215" y="26" textAnchor="middle" fill="#D97706" fontSize="9" fontWeight="700">15mm Mid-Clamp</text>
          <rect x="228" y="34" width="160" height="58" rx="5" fill="#0284C7" stroke="#94A3B8" strokeWidth="2" />
          <text x="308" y="67" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="700">Panel 2</text>
          <line x1="122" y1="92" x2="122" y2="120" stroke="#10B981" strokeWidth="3.5" />
          <line x1="122" y1="120" x2="430" y2="120" stroke="#10B981" strokeWidth="3.5" />
          <line x1="308" y1="92" x2="308" y2="120" stroke="#10B981" strokeWidth="3.5" />
          <text x="240" y="140" textAnchor="middle" fill="#059669" fontSize="9.5" fontWeight="700">
            6mm² Green/Yellow Frame Bonding -&gt; Earth Pit
          </text>
        </g>
      )}

      {type === 'az-e' && (
        <g>
          <rect x="28" y="32" width="90" height="44" rx="6" fill="#0284C7" />
          <text x="73" y="58" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="700">PV (+ / -)</text>
          <line x1="118" y1="54" x2="178" y2="54" stroke="#EF4444" strokeWidth="3.5" />
          <rect x="178" y="40" width="70" height="28" rx="5" fill="#0F172A" stroke="#10B981" strokeWidth="2" />
          <text x="213" y="58" textAnchor="middle" fill="#34D399" fontSize="9.5" fontWeight="700">MC4 Click</text>
          <path d="M248,54 L315,54 Q335,54 335,84 Q335,108 355,108 L400,108 L400,72" fill="none" stroke="#EF4444" strokeWidth="3.5" />
          <rect x="380" y="28" width="76" height="48" rx="6" fill="#1E293B" stroke="#D97706" strokeWidth="2" />
          <text x="418" y="55" textAnchor="middle" fill="#FBBF24" fontSize="9.5" fontWeight="700">DC Entry</text>
          <text x="345" y="132" textAnchor="middle" fill="#D97706" fontSize="9.5" fontWeight="700">Water Drip Loop + UV Conduit</text>
        </g>
      )}

      {type === 'az-f' && (
        <g>
          <rect x="42" y="26" width="115" height="38" rx="6" fill="#0284C7" />
          <text x="99" y="49" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="700">DC &amp; Frames</text>
          <line x1="99" y1="64" x2="99" y2="115" stroke="#10B981" strokeWidth="4" />
          <text x="99" y="135" textAnchor="middle" fill="#059669" fontSize="9" fontWeight="700">Pit 1 (&lt; 2Ω)</text>

          <rect x="182" y="26" width="115" height="38" rx="6" fill="#1E293B" />
          <text x="239" y="49" textAnchor="middle" fill="#FBBF24" fontSize="9.5" fontWeight="700">AC &amp; Inverter</text>
          <line x1="239" y1="64" x2="239" y2="115" stroke="#10B981" strokeWidth="4" />
          <text x="239" y="135" textAnchor="middle" fill="#059669" fontSize="9" fontWeight="700">Pit 2 (&lt; 2Ω)</text>

          <rect x="322" y="26" width="115" height="38" rx="6" fill="#DC2626" />
          <text x="379" y="49" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="700">Lightning (LA)</text>
          <line x1="379" y1="64" x2="379" y2="115" stroke="#EF4444" strokeWidth="4" />
          <text x="379" y="135" textAnchor="middle" fill="#DC2626" fontSize="9" fontWeight="700">Pit 3 (15ft Apart)</text>
        </g>
      )}

      {type === 'az-g' && (
        <g>
          <rect x="24" y="24" width="132" height="100" rx="8" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
          <text x="90" y="44" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="700">DC DB BOX</text>
          <text x="90" y="68" textAnchor="middle" fill="#F8FAFC" fontSize="9">2P DC MCB (32A)</text>
          <text x="90" y="88" textAnchor="middle" fill="#34D399" fontSize="9">DC SPD Type-II</text>
          <text x="90" y="108" textAnchor="middle" fill="#FBBF24" fontSize="8.5">Ferrules Required</text>

          <rect x="174" y="24" width="132" height="100" rx="8" fill="#1E293B" stroke="#D97706" strokeWidth="2" />
          <text x="240" y="64" textAnchor="middle" fill="#FBBF24" fontSize="11" fontWeight="700">INVERTER</text>
          <text x="240" y="84" textAnchor="middle" fill="#CBD5E1" fontSize="9">15-inch Air Gap</text>

          <rect x="324" y="24" width="132" height="100" rx="8" fill="#0F172A" stroke="#10B981" strokeWidth="2" />
          <text x="390" y="44" textAnchor="middle" fill="#34D399" fontSize="10" fontWeight="700">AC DB BOX</text>
          <text x="390" y="68" textAnchor="middle" fill="#F8FAFC" fontSize="9">VA Volt Protector</text>
          <text x="390" y="88" textAnchor="middle" fill="#34D399" fontSize="9">30mA RCCB</text>
          <text x="390" y="108" textAnchor="middle" fill="#38BDF8" fontSize="9">1-0-2 Bypass</text>
        </g>
      )}

      {type === 'az-h' && (
        <g>
          <rect x="34" y="34" width="128" height="82" rx="8" fill="#0F172A" stroke="#0284C7" strokeWidth="2" />
          <text x="98" y="70" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="700">48V Battery Bank</text>
          <text x="98" y="88" textAnchor="middle" fill="#CBD5E1" fontSize="9">35–50mm² Copper</text>

          <line x1="162" y1="58" x2="296" y2="58" stroke="#EF4444" strokeWidth="4.5" />
          <rect x="196" y="40" width="66" height="34" rx="5" fill="#DC2626" />
          <text x="229" y="61" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="700">160A MCCB</text>

          <line x1="162" y1="96" x2="296" y2="96" stroke="#10B981" strokeWidth="2.5" strokeDasharray="5,3" />
          <text x="229" y="114" textAnchor="middle" fill="#059669" fontSize="8.5" fontWeight="700">CAN / RS485 BMS</text>

          <rect x="296" y="34" width="146" height="82" rx="8" fill="#1E293B" stroke="#D97706" strokeWidth="2" />
          <text x="369" y="70" textAnchor="middle" fill="#FBBF24" fontSize="10" fontWeight="700">Hybrid Inverter</text>
          <text x="369" y="88" textAnchor="middle" fill="#CBD5E1" fontSize="9">Hydraulic Crimped Lugs</text>
        </g>
      )}

      {type === 'az-i' && (
        <g>
          {[
            { x: 24, n: '1. BATT', c: '#DC2626' },
            { x: 136, n: '2. PV DC', c: '#D97706' },
            { x: 248, n: '3. GRID AC', c: '#0284C7' },
            { x: 360, n: '4. LOAD', c: '#059669' },
          ].map((b, i) => (
            <g key={b.n}>
              <rect x={b.x} y="38" width="94" height="58" rx="8" fill={b.c} />
              <text x={b.x + 47} y="65" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="700">{b.n}</text>
              <text x={b.x + 47} y="82" textAnchor="middle" fill="#F8FAFC" fontSize="8.5">Turn ON #{i + 1}</text>
              {i < 3 && <line x1={b.x + 94} y1="67" x2={b.x + 112} y2="67" stroke="#64748B" strokeWidth="2.5" />}
            </g>
          ))}
          <text x="240" y="132" textAnchor="middle" fill="#64748B" fontSize="9.5" fontWeight="600">
            Strictly follow 1 -&gt; 2 -&gt; 3 -&gt; 4 sequence after confirming polarity
          </text>
        </g>
      )}

      {type === 'az-j' && (
        <g>
          <rect x="28" y="30" width="128" height="72" rx="8" fill="#1E293B" />
          <text x="92" y="60" textAnchor="middle" fill="#FBBF24" fontSize="10" fontWeight="700">Clamp Meter Log</text>
          <text x="92" y="78" textAnchor="middle" fill="#CBD5E1" fontSize="9">PV Amps + Load</text>

          <rect x="176" y="30" width="128" height="72" rx="8" fill="#0F172A" stroke="#0284C7" strokeWidth="2" />
          <text x="240" y="60" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="700">DB Sticker Labels</text>
          <text x="240" y="78" textAnchor="middle" fill="#CBD5E1" fontSize="9">PV1 / Batt / Bypass</text>

          <rect x="324" y="30" width="128" height="72" rx="8" fill="#059669" />
          <text x="388" y="60" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="700">Owner Training</text>
          <text x="388" y="78" textAnchor="middle" fill="#ECFDF5" fontSize="9">Wash + Shutdown</text>

          <text x="240" y="132" textAnchor="middle" fill="#059669" fontSize="9.5" fontWeight="700">
            Save final test values &amp; warranty serial numbers in Backup
          </text>
        </g>
      )}
    </svg>
  );
};

export const MechanicAtoZGuide: React.FC<MechanicAtoZGuideProps> = ({
  activeStepId,
  onSelectStepId,
  completedSteps,
  onToggleStep,
  checkedTools,
  onToggleTool,
  checkedStageItems,
  onToggleStageItem,
  onSetStageItems,
  onResetChecklist,
}) => {
  const [showProgramCodes, setShowProgramCodes] = useState(true);
  const [selectedGroundingId, setSelectedGroundingId] = useState<string>('gnd-5kw');

  const activeGroundingSpec =
    GROUNDING_PROTECTION_SPECS.find((g) => g.id === selectedGroundingId) ||
    GROUNDING_PROTECTION_SPECS[2];

  const activeStep =
    MECHANIC_ATOZ_STEPS.find((s) => s.id === activeStepId) || MECHANIC_ATOZ_STEPS[0];

  const completedCount = MECHANIC_ATOZ_STEPS.filter((s) => completedSteps[s.id]).length;
  const totalStageCheckItems = MECHANIC_ATOZ_STEPS.reduce(
    (sum, s) => sum + s.toolsAndSafetyChecklist.length,
    0
  );
  const doneStageCheckItems = MECHANIC_ATOZ_STEPS.reduce(
    (sum, s) =>
      sum + s.toolsAndSafetyChecklist.filter((item) => checkedStageItems[item.id]).length,
    0
  );
  const activeStageChecklist = activeStep.toolsAndSafetyChecklist;
  const activeStageDoneCount = activeStageChecklist.filter(
    (item) => checkedStageItems[item.id]
  ).length;
  const allActiveStageChecked =
    activeStageChecklist.length > 0 && activeStageDoneCount === activeStageChecklist.length;

  return (
    <section
      id="mechanic-atoz"
      className="scroll-mt-20 pt-10 pb-8 border-t border-slate-200 dark:border-slate-800 space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-1.5 flex items-center gap-1.5">
            <Wrench className="w-4 h-4" aria-hidden="true" />
            <span>فیلڈ ہینڈ بک برائے کاریگر مکینک · A سے J (مکمل A to Z ترتیب مع تصویری خاکے)</span>
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            کاریگر مکینک کے لیے مکمل A to Z انسٹالیشن گائیڈ
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
          <span className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 tabular-nums">
            مراحل:{' '}
            <strong className="font-mono-tech text-emerald-700 dark:text-emerald-400">
              {completedCount}/{MECHANIC_ATOZ_STEPS.length}
            </strong>
          </span>
          <span className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 tabular-nums px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            ٹولز و سیفٹی چیک:{' '}
            <strong className="font-mono-tech text-amber-700 dark:text-amber-400">
              {doneStageCheckItems}/{totalStageCheckItems}
            </strong>
          </span>
          {(completedCount > 0 ||
            Object.values(checkedTools).some(Boolean) ||
            Object.values(checkedStageItems).some(Boolean)) && (
            <button
              type="button"
              onClick={onResetChecklist}
              className="min-h-[40px] px-3 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-amber-600 inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>نیا پراجیکٹ</span>
            </button>
          )}
        </div>
      </div>

      {/* Toolkit Verification Strip */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            سائٹ پر نکلنے سے پہلے لازمی ٹول کٹ اور سیفٹی سامان
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            چیک کرنے کے لیے کسی بھی اوزار پر ٹیپ کریں (خودکار محفوظ)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4">
          {MECHANIC_TOOLKIT.map((tool) => {
            const isChecked = !!checkedTools[tool.id];
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => onToggleTool(tool.id)}
                className={`min-h-[52px] p-3 rounded-xl border text-right flex items-start gap-2.5 transition-colors ${
                  isChecked
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800'
                    : 'bg-slate-50/60 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-amber-500'
                }`}
              >
                {isChecked ? (
                  <CheckSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                    {tool.nameUrdu}
                  </p>
                  <p className="text-[11px] font-mono-tech text-slate-500 dark:text-slate-400 mt-0.5">
                    {tool.spec}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* A-to-Z Stepper Navigation + Active Stage Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
          {MECHANIC_ATOZ_STEPS.map((step) => {
            const isActive = step.id === activeStep.id;
            const isDone = !!completedSteps[step.id];
            const stageChecked = step.toolsAndSafetyChecklist.filter(
              (item) => checkedStageItems[item.id]
            ).length;
            const stageTotal = step.toolsAndSafetyChecklist.length;
            const stageChecklistFull = stageChecked === stageTotal;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => onSelectStepId(step.id)}
                className={`w-full text-right px-4 py-3.5 min-h-[52px] flex items-center justify-between gap-2 transition-colors ${
                  isActive
                    ? 'bg-slate-900 dark:bg-amber-600 text-white'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-800 dark:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-7 h-7 rounded-lg font-mono-tech text-xs font-bold flex items-center justify-center shrink-0 ${
                      isActive
                        ? 'bg-amber-500 text-slate-950'
                        : isDone
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {step.letter}
                  </span>
                  <span className="text-xs sm:text-sm font-medium truncate">
                    {step.titleUrdu.split('(')[0].trim()}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span
                    dir="ltr"
                    className={`text-[10px] font-mono-tech font-bold px-1.5 py-0.5 rounded ${
                      stageChecklistFull
                        ? isActive
                          ? 'bg-emerald-500/30 text-emerald-200'
                          : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                        : isActive
                          ? 'bg-white/15 text-slate-200'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {stageChecked}/{stageTotal}
                  </span>
                  {isDone && (
                    <span
                      className={`text-[11px] font-semibold ${
                        isActive ? 'text-amber-200' : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      مکمل
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div
          id={activeStep.id}
          className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div>
              <p className="text-xs text-amber-700 dark:text-amber-400 font-mono-tech font-semibold mb-1">
                STAGE {activeStep.letter} · FIELD EXECUTION
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {activeStep.titleUrdu}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">
                {activeStep.goalUrdu}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onToggleStep(activeStep.id)}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors ${
                completedSteps[activeStep.id]
                  ? 'bg-emerald-600 text-white'
                  : 'border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {completedSteps[activeStep.id] ? (
                <>
                  <CheckSquare className="w-4 h-4" aria-hidden="true" />
                  <span>مرحلہ مکمل ہو گیا</span>
                </>
              ) : (
                <>
                  <Square className="w-4 h-4" aria-hidden="true" />
                  <span>مکمل نشان زد کریں</span>
                </>
              )}
            </button>
          </div>

          <figure className="pt-5">
            <MechanicStepDiagramSVG type={activeStep.diagramType} />
            <figcaption className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              {activeStep.diagramCaption}
            </figcaption>
          </figure>

          {/* Per-Stage Installer Tools & Safety Checklist */}
          <div className="mt-5 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/20 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-amber-200/80 dark:border-amber-900/50">
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
                  <span>مرحلہ {activeStep.letter} · ٹولز اور سیفٹی چیک لسٹ (Tools &amp; Safety Checklist)</span>
                </h4>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                  کام کے دوران ہر اوزار اور حفاظتی تقاضے پر ٹِک مارک لگائیں تاکہ کوئی ضروری کام چھوٹ نہ جائے
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span
                  dir="ltr"
                  className={`text-xs font-mono-tech font-bold px-2.5 py-1 rounded-lg border ${
                    allActiveStageChecked
                      ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {activeStageDoneCount}/{activeStageChecklist.length} Done
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onSetStageItems(
                      activeStageChecklist.map((item) => item.id),
                      !allActiveStageChecked
                    )
                  }
                  className="min-h-[32px] px-2.5 py-1 rounded-lg border border-amber-300 dark:border-amber-800 bg-white dark:bg-slate-900 text-[11px] font-bold text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/40 inline-flex items-center gap-1 transition-colors"
                >
                  <CheckCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{allActiveStageChecked ? 'ان چیک کریں' : 'سب ٹک کریں'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activeStageChecklist.map((item) => {
                const isItemChecked = !!checkedStageItems[item.id];
                const isTool = item.category === 'tool';
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="checkbox"
                    aria-checked={isItemChecked}
                    onClick={() => onToggleStageItem(item.id)}
                    className={`min-h-[56px] p-3 rounded-xl border text-right flex items-start gap-2.5 transition-all ${
                      isItemChecked
                        ? 'bg-emerald-50/90 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-800'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-amber-500'
                    }`}
                  >
                    {isItemChecked ? (
                      <CheckSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                            isTool
                              ? 'bg-sky-100 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300'
                              : 'bg-red-100 dark:bg-red-950/70 text-red-700 dark:text-red-300'
                          }`}
                        >
                          {isTool ? 'ٹولز · Tool' : 'سیفٹی · Safety'}
                        </span>
                        <span className="text-[10.5px] font-mono-tech text-slate-500 dark:text-slate-400 truncate">
                          {item.specUrdu}
                        </span>
                      </div>
                      <p
                        className={`text-xs font-semibold leading-snug ${
                          isItemChecked
                            ? 'text-emerald-900 dark:text-emerald-200 line-through decoration-emerald-500/60'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {item.labelUrdu}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="py-5">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
              کاریگر کے لیے عملی کام کی ترتیب
            </h4>
            <ol className="space-y-3 text-sm text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed">
              {activeStep.practicalSteps.map((p, idx) => (
                <li key={idx}>{p}</li>
              ))}
            </ol>
          </div>

          <div className="pt-5 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-5 text-xs sm:text-sm">
            <div className="space-y-1">
              <p className="font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>عام غلطی جس سے بچنا ہے</span>
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeStep.commonMistakeUrdu}
              </p>
            </div>

            <div className="space-y-1">
              <p className="font-bold text-red-700 dark:text-red-400 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>لازمی حفاظتی اصول</span>
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeStep.safetyWarningUrdu}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Golden Power-On Sequence */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Power className="w-5 h-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <span>سسٹم پاور آن کرنے کا سنہری اصول (Power-On Commissioning Sequence)</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          {COMMISSIONING_SEQUENCE.map((item) => (
            <div key={item.step} className="p-4 bg-slate-50/50 dark:bg-slate-950/30">
              <p className="font-mono-tech text-xs font-bold text-amber-700 dark:text-amber-400 mb-1">
                STEP {item.step}
              </p>
              <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">{item.title}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Inverter LCD Program Settings Reference for Mechanics */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <button
          type="button"
          onClick={() => setShowProgramCodes((v) => !v)}
          className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-right hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                انورٹر پروگرامنگ چارٹ (LCD Program Codes 01–29 برائے مکینک)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                ہائبرڈ اور آف گرڈ انورٹرز میں ٹیوبلر بمقابلہ لیتھیم بیٹری کی درست وولٹیج سیٹنگز
              </p>
            </div>
          </div>
          {showProgramCodes ? (
            <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
          )}
        </button>

        {showProgramCodes && (
          <div className="border-t border-slate-200 dark:border-slate-800 overflow-x-auto">
            <table className="w-full text-right text-xs sm:text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300">
                <tr>
                  <th className="py-3 px-4 font-semibold whitespace-nowrap">پروگرام</th>
                  <th className="py-3 px-4 font-semibold">سیٹنگ کا نام</th>
                  <th className="py-3 px-4 font-semibold whitespace-nowrap">48V ٹال ٹیوبلر</th>
                  <th className="py-3 px-4 font-semibold whitespace-nowrap">48V لیتھیم LFP</th>
                  <th className="py-3 px-4 font-semibold">فیلڈ مقصد</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {INVERTER_PROGRAM_CODES.map((row) => (
                  <tr key={row.code} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                    <td className="py-3 px-4 font-mono-tech font-bold text-amber-700 dark:text-amber-400 whitespace-nowrap">
                      P{row.code}
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-900 dark:text-slate-100">
                      {row.nameUrdu}
                    </td>
                    <td className="py-3 px-4 font-mono-tech text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {row.tubular48v}
                    </td>
                    <td className="py-3 px-4 font-mono-tech text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                      {row.lithium48v}
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                      {row.purposeUrdu}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {/* Grounding & Lightning Protection (1kW–20kW Earthing Pit & Rod Wire Gauge Requirements) */}
      <div
        id="mechanic-grounding-protection"
        className="scroll-mt-20 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400 mb-1 flex items-center gap-1.5">
              <Zap className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Grounding &amp; Lightning Protection · ارتھنگ پِٹ اور لائٹننگ راڈ کے تار گیج</span>
            </p>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              سسٹم سائز (1kW تا 20kW) کے مطابق ارتھنگ اور آسمانی بجلی سے تحفظ
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              اپنے سولر سسٹم کی گنجائش منتخب کریں تاکہ گراؤنڈنگ راڈ کی گہرائی، ارتھ پِٹ تار کا گیج (mm² / AWG / SWG) اور لائٹننگ اریسٹر کیبل دیکھ سکیں
            </p>
          </div>

          <div
            role="group"
            aria-label="ارتھنگ سسٹم سائز منتخب کریں"
            className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 self-start"
          >
            {GROUNDING_PROTECTION_SPECS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedGroundingId(item.id)}
                aria-pressed={activeGroundingSpec.id === item.id}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-mono-tech font-bold transition-colors whitespace-nowrap shrink-0 ${
                  activeGroundingSpec.id === item.id
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {item.capacityLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Capacity Spotlight + Visual Pit Cross-Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3.5 space-y-1">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                ارتھ پِٹ کاپر تار گیج (Earthing Pit Wire)
              </p>
              <p dir="ltr" className="text-base font-extrabold font-mono-tech text-emerald-700 dark:text-emerald-400">
                {activeGroundingSpec.earthWireMm2} · {activeGroundingSpec.earthWireAwg}
              </p>
              <p dir="ltr" className="text-xs font-mono-tech text-slate-600 dark:text-slate-300">
                Pakistani SWG: {activeGroundingSpec.earthWireSwg}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3.5 space-y-1">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                لائٹننگ راڈ ڈاؤن کنڈکٹر (LA Down Wire)
              </p>
              <p dir="ltr" className="text-base font-extrabold font-mono-tech text-red-700 dark:text-red-400">
                {activeGroundingSpec.lightningWireMm2} · {activeGroundingSpec.lightningWireAwg}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                لائٹننگ پِٹ دیگر پِٹس سے کم از کم 15 فٹ دور
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3.5 space-y-1">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                راڈ کی گہرائی اور تفصیل (Ground Rod Spec)
              </p>
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {activeGroundingSpec.rodDepthFt}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {activeGroundingSpec.rodSpecUrdu}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3.5 space-y-1">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                مطلوبہ پِٹس و مزاحمت (Max Resistance)
              </p>
              <p dir="ltr" className="text-base font-extrabold font-mono-tech text-amber-700 dark:text-amber-400">
                ≤ {activeGroundingSpec.maxResistanceOhms.toFixed(1)} Ω
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {activeGroundingSpec.pitCount}
              </p>
            </div>

            <div className="sm:col-span-2 rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/20 p-3.5 text-xs text-slate-700 dark:text-slate-200 space-y-1">
              <p>
                <strong>کیمیکل بیک فِل:</strong> {activeGroundingSpec.pitBackfillUrdu}
              </p>
              <p>
                <strong>فیلڈ اصول ({activeGroundingSpec.capacityLabel}):</strong> {activeGroundingSpec.noteUrdu}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-slate-950 p-4 flex flex-col justify-between space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-bold text-emerald-300">
                ارتھنگ پِٹ و لائٹننگ راڈ سیکشن ({activeGroundingSpec.capacityLabel})
              </span>
              <span dir="ltr" className="font-mono-tech text-[11px] text-amber-300">
                Depth: {activeGroundingSpec.rodDepthMinFt}+ ft · ≤{activeGroundingSpec.maxResistanceOhms}Ω
              </span>
            </div>

            <svg
              viewBox="0 0 360 176"
              className="w-full h-auto rounded-lg bg-slate-900/75 border border-slate-800"
              role="img"
              aria-label={`${activeGroundingSpec.capacityLabel} سولر سسٹم کے لیے گراؤنڈنگ راڈ اور ارتھنگ پِٹ وائر گیج خاکہ`}
            >
              {/* Ground Surface Line */}
              <line x1="16" y1="54" x2="344" y2="54" stroke="#64748B" strokeWidth="2" />
              <text x="24" y="46" fill="#94A3B8" fontSize="9">Ground Level (0 ft)</text>

              {/* Solar Frame / Inverter Box */}
              <rect x="26" y="14" width="110" height="32" rx="5" fill="#0F172A" stroke="#10B981" strokeWidth="1.8" />
              <text x="81" y="34" textAnchor="middle" fill="#6EE7B7" fontSize="9" fontWeight="700">
                Inverter + PV SPD
              </text>

              {/* Earthing Pit 1 (Copper Rod + Chemical Bore) */}
              <rect x="112" y="54" width="54" height="106" rx="4" fill="#1E293B" stroke="#475569" strokeWidth="1.2" />
              <rect x="136" y="56" width="6" height="98" rx="2" fill="#D97706" />
              <path d="M81,46 L81,62 L139,62" fill="none" stroke="#10B981" strokeWidth="3" />
              <circle cx="139" cy="62" r="4" fill="#FBBF24" />
              <text x="139" y="170" textAnchor="middle" fill="#6EE7B7" fontSize="8.5" fontWeight="700">
                Pit Wire: {activeGroundingSpec.earthWireMm2} ({activeGroundingSpec.earthWireAwg})
              </text>

              {/* Lightning Arrestor Pole & Separate Pit (15ft away) */}
              <line x1="278" y1="8" x2="278" y2="54" stroke="#EF4444" strokeWidth="3" />
              <polygon points="278,3 272,14 284,14" fill="#F87171" />
              <text x="278" y="28" textAnchor="end" dx="-8" fill="#FCA5A5" fontSize="8.5" fontWeight="700">
                LA Air Terminal
              </text>

              <rect x="251" y="54" width="54" height="106" rx="4" fill="#1E293B" stroke="#7F1D1D" strokeWidth="1.2" />
              <rect x="275" y="56" width="6" height="98" rx="2" fill="#F59E0B" />
              <path d="M278,54 L278,62" fill="none" stroke="#EF4444" strokeWidth="3" />
              <text x="278" y="170" textAnchor="middle" fill="#FCA5A5" fontSize="8.5" fontWeight="700">
                LA: {activeGroundingSpec.lightningWireMm2} ({activeGroundingSpec.lightningWireAwg})
              </text>

              {/* 15ft Pit Separation Dimension */}
              <line x1="166" y1="106" x2="251" y2="106" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 3" />
              <text x="208.5" y="99" textAnchor="middle" fill="#7DD3FC" fontSize="8.5" fontWeight="700">
                ≥ 15 ft Gap
              </text>
              <text x="208.5" y="122" textAnchor="middle" fill="#CBD5E1" fontSize="8.5">
                {activeGroundingSpec.rodDepthMinFt} ft Deep
              </text>
            </svg>
          </div>
        </div>

        {/* Full 1kW-20kW Reference Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-right text-xs sm:text-sm border-collapse">
            <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200">
              <tr>
                <th className="py-3 px-3 font-bold whitespace-nowrap">سسٹم سائز</th>
                <th className="py-3 px-3 font-bold whitespace-nowrap">راڈ گہرائی (Depth)</th>
                <th className="py-3 px-3 font-bold whitespace-nowrap">ارتھ پِٹ تار گیج</th>
                <th className="py-3 px-3 font-bold whitespace-nowrap">لائٹننگ راڈ تار</th>
                <th className="py-3 px-3 font-bold whitespace-nowrap">حد مزاحمت</th>
                <th className="py-3 px-3 font-bold">پِٹس کی تعداد</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {GROUNDING_PROTECTION_SPECS.map((row) => {
                const isSelected = row.id === activeGroundingSpec.id;
                return (
                  <tr
                    key={row.id}
                    onClick={() => setSelectedGroundingId(row.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-emerald-50/80 dark:bg-emerald-950/30'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <td className="py-2.5 px-3 font-mono-tech font-extrabold text-slate-900 dark:text-white whitespace-nowrap">
                      {row.capacityLabel}
                    </td>
                    <td className="py-2.5 px-3 font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">
                      {row.rodDepthFt}
                    </td>
                    <td dir="ltr" className="py-2.5 px-3 font-mono-tech font-bold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                      {row.earthWireMm2} ({row.earthWireAwg})
                    </td>
                    <td dir="ltr" className="py-2.5 px-3 font-mono-tech font-bold text-red-700 dark:text-red-400 whitespace-nowrap">
                      {row.lightningWireMm2} ({row.lightningWireAwg})
                    </td>
                    <td dir="ltr" className="py-2.5 px-3 font-mono-tech font-bold text-amber-700 dark:text-amber-400 whitespace-nowrap">
                      ≤ {row.maxResistanceOhms.toFixed(1)} Ω
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">
                      {row.pitCount}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

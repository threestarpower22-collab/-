import React from 'react';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Compass,
  Wrench,
} from 'lucide-react';
import { ProjectDepartment, SOLAR_PROJECT_DEPARTMENTS } from '../data/solarData';

interface DepartmentWorkflowProps {
  activeDeptId: string;
  onSelectDeptId: (id: string) => void;
}

const DepartmentDiagramSVG: React.FC<{ type: ProjectDepartment['diagramType'] }> = ({ type }) => {
  return (
    <svg
      viewBox="0 0 480 185"
      className="w-full h-44 sm:h-48 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
      role="img"
      aria-label={type}
    >
      {type === 'dept-material' && (
        <g>
          <rect x="20" y="28" width="100" height="58" rx="8" fill="#0284C7" />
          <text x="70" y="55" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">Tier-1 N-Type</text>
          <text x="70" y="72" textAnchor="middle" fill="#E0F2FE" fontSize="9">585W Bifacial</text>

          <rect x="135" y="28" width="100" height="58" rx="8" fill="#1E293B" />
          <text x="185" y="55" textAnchor="middle" fill="#FBBF24" fontSize="11" fontWeight="700">Tinned Copper</text>
          <text x="185" y="72" textAnchor="middle" fill="#CBD5E1" fontSize="9">4mm² / 6mm² XLPE</text>

          <rect x="250" y="28" width="100" height="58" rx="8" fill="#0F172A" stroke="#D97706" strokeWidth="2" />
          <text x="300" y="55" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="700">DC MCB + SPD</text>
          <text x="300" y="72" textAnchor="middle" fill="#FBBF24" fontSize="9">600V / 1000V</text>

          <rect x="365" y="28" width="95" height="58" rx="8" fill="#059669" />
          <text x="412" y="55" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">SS-304 + GI</text>
          <text x="412" y="72" textAnchor="middle" fill="#ECFDF5" fontSize="9">14G Hot-Dip</text>

          <rect x="20" y="108" width="440" height="52" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <text x="240" y="132" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
            Quality Gate: Barcode + Wire Core + True DC Rating + Earth Rod Check
          </text>
          <text x="240" y="148" textAnchor="middle" fill="#64748B" fontSize="9.5">
            Avoid mixed aluminium/copper wires &amp; painted mild steel
          </text>
        </g>
      )}

      {type === 'dept-prefab' && (
        <g>
          <line x1="25" y1="145" x2="455" y2="145" stroke="#64748B" strokeWidth="4" />
          <rect x="75" y="137" width="38" height="8" rx="2" fill="#0F172A" />
          <rect x="215" y="137" width="38" height="8" rx="2" fill="#0F172A" />
          <rect x="355" y="137" width="38" height="8" rx="2" fill="#0F172A" />
          <line x1="94" y1="137" x2="94" y2="95" stroke="#475569" strokeWidth="6" />
          <line x1="234" y1="137" x2="234" y2="62" stroke="#475569" strokeWidth="6" />
          <line x1="374" y1="137" x2="374" y2="28" stroke="#475569" strokeWidth="6" />
          <line x1="70" y1="100" x2="395" y2="24" stroke="#0284C7" strokeWidth="7" />
          <line x1="94" y1="137" x2="234" y2="62" stroke="#F59E0B" strokeWidth="2.5" />
          <line x1="234" y1="137" x2="374" y2="28" stroke="#F59E0B" strokeWidth="2.5" />
          <text x="240" y="168" textAnchor="middle" fill="#059669" fontSize="10.5" fontWeight="700">
            Pre-Punched 14G Hot-Dip GI L2/L3 + EPDM Waterproof Pad + 12mm Anchor
          </text>
        </g>
      )}

      {type === 'dept-custom-mix' && (
        <g>
          <line x1="20" y1="148" x2="460" y2="148" stroke="#64748B" strokeWidth="4" />
          {/* Columns: H-Beam / Box Pipe */}
          <rect x="66" y="54" width="14" height="94" fill="#1E293B" />
          <rect x="233" y="42" width="14" height="106" fill="#1E293B" />
          <rect x="400" y="30" width="14" height="118" fill="#1E293B" />
          {/* Base plates */}
          <rect x="54" y="140" width="38" height="8" fill="#D97706" />
          <rect x="221" y="140" width="38" height="8" fill="#D97706" />
          <rect x="388" y="140" width="38" height="8" fill="#D97706" />
          {/* Main C-Channel Rafter */}
          <line x1="48" y1="56" x2="432" y2="28" stroke="#0284C7" strokeWidth="7" />
          {/* U-Channel Purlins */}
          <rect x="115" y="44" width="14" height="10" fill="#F59E0B" />
          <rect x="200" y="38" width="14" height="10" fill="#F59E0B" />
          <rect x="290" y="32" width="14" height="10" fill="#F59E0B" />
          <rect x="360" y="27" width="14" height="10" fill="#F59E0B" />
          {/* Angle Knee Braces & X-Bracing */}
          <line x1="80" y1="86" x2="115" y2="52" stroke="#10B981" strokeWidth="3" />
          <line x1="247" y1="74" x2="282" y2="40" stroke="#10B981" strokeWidth="3" />
          <line x1="247" y1="140" x2="400" y2="42" stroke="#F59E0B" strokeWidth="2" strokeDasharray="5,3" />
          <line x1="400" y1="140" x2="247" y2="42" stroke="#F59E0B" strokeWidth="2" strokeDasharray="5,3" />
          <text x="240" y="170" textAnchor="middle" fill="#D97706" fontSize="10" fontWeight="700">
            Columns: H-Beam/3×3 Pipe · Rafter: 4×2 C-Channel · Purlin: U-Channel · Brace: Angle Iron
          </text>
        </g>
      )}

      {type === 'dept-angle-wind' && (
        <g>
          <line x1="30" y1="140" x2="450" y2="140" stroke="#64748B" strokeWidth="3" />
          {/* Low elevated angle 16 deg */}
          <polygon points="50,140 190,140 190,100" fill="none" stroke="#059669" strokeWidth="2.5" />
          <line x1="44" y1="140" x2="196" y2="98" stroke="#0F172A" strokeWidth="5" />
          <text x="148" y="130" fill="#059669" fontSize="10" fontWeight="700">16° Shed</text>
          {/* Standard L2 28 deg */}
          <polygon points="245,140 385,140 385,68" fill="none" stroke="#0284C7" strokeWidth="2.5" />
          <line x1="238" y1="140" x2="392" y2="64" stroke="#0F172A" strokeWidth="5" />
          <text x="342" y="128" fill="#0284C7" fontSize="10" fontWeight="700">28° L2</text>
          {/* Wind arrows */}
          <path d="M210,55 L265,55" stroke="#F59E0B" strokeWidth="3" strokeDasharray="6,3" />
          <text x="240" y="42" textAnchor="middle" fill="#D97706" fontSize="10" fontWeight="700">
            Wind Load 150 km/h · 15mm Air Relief Gap
          </text>
          <text x="240" y="168" textAnchor="middle" fill="#64748B" fontSize="9.5">
            True South (180°) · Summer 15°–20° · Annual 25°–30° · Winter 35°
          </text>
        </g>
      )}

      {type === 'dept-wiring' && (
        <g>
          <rect x="24" y="28" width="94" height="54" rx="6" fill="#0284C7" />
          <text x="71" y="58" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="700">String 1 (Voc)</text>
          <line x1="118" y1="44" x2="260" y2="44" stroke="#EF4444" strokeWidth="3.5" />
          <line x1="118" y1="64" x2="260" y2="64" stroke="#1E293B" strokeWidth="3.5" />
          <text x="188" y="37" textAnchor="middle" fill="#EF4444" fontSize="9" fontWeight="600">DC UV Pipe (4/6mm²)</text>

          <rect x="260" y="26" width="90" height="60" rx="6" fill="#0F172A" stroke="#D97706" strokeWidth="2" />
          <text x="305" y="59" textAnchor="middle" fill="#FBBF24" fontSize="10" fontWeight="700">DC DB + Inv</text>

          <line x1="350" y1="56" x2="452" y2="56" stroke="#10B981" strokeWidth="3.5" />
          <text x="402" y="44" textAnchor="middle" fill="#059669" fontSize="9" fontWeight="600">AC Separate Pipe</text>

          <rect x="24" y="106" width="432" height="52" rx="8" fill="#1E293B" />
          <text x="240" y="128" textAnchor="middle" fill="#FBBF24" fontSize="10.5" fontWeight="700">
            String Formula: (Panels × Voc × 1.15) &lt; Inverter Max PV Voltage
          </text>
          <text x="240" y="146" textAnchor="middle" fill="#CBD5E1" fontSize="9.5">
            Voltage Drop &lt; 2% · Keep DC &amp; AC in separate conduits · Drip Loop at entry
          </text>
        </g>
      )}

      {type === 'dept-dbbox' && (
        <g>
          <rect x="24" y="22" width="205" height="136" rx="8" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
          <text x="126" y="42" textAnchor="middle" fill="#38BDF8" fontSize="10.5" fontWeight="700">DC DB BOX</text>
          <rect x="42" y="56" width="76" height="40" rx="4" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="80" y="80" textAnchor="middle" fill="#F8FAFC" fontSize="9.5">DC MCB 32A</text>
          <rect x="134" y="56" width="76" height="40" rx="4" fill="#1E293B" stroke="#10B981" strokeWidth="1.5" />
          <text x="172" y="80" textAnchor="middle" fill="#34D399" fontSize="9.5">DC SPD Type-II</text>
          <rect x="42" y="108" width="168" height="34" rx="4" fill="#DC2626" />
          <text x="126" y="129" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="700">Battery 160A DC MCCB</text>

          <rect x="250" y="22" width="205" height="136" rx="8" fill="#0F172A" stroke="#10B981" strokeWidth="2" />
          <text x="352" y="42" textAnchor="middle" fill="#34D399" fontSize="10.5" fontWeight="700">AC DB BOX</text>
          <rect x="266" y="56" width="80" height="40" rx="4" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="306" y="80" textAnchor="middle" fill="#F8FAFC" fontSize="9.5">VA Protector</text>
          <rect x="358" y="56" width="80" height="40" rx="4" fill="#1E293B" stroke="#10B981" strokeWidth="1.5" />
          <text x="398" y="80" textAnchor="middle" fill="#34D399" fontSize="9.5">30mA RCCB</text>
          <rect x="266" y="108" width="172" height="34" rx="4" fill="#0284C7" />
          <text x="352" y="129" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="700">AC SPD + Bypass Changeover</text>
        </g>
      )}

      {type === 'dept-earthing' && (
        <g>
          {/* Pit 1 DC */}
          <rect x="30" y="30" width="110" height="44" rx="6" fill="#0284C7" />
          <text x="85" y="56" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="700">DC &amp; Frames</text>
          <line x1="85" y1="74" x2="85" y2="128" stroke="#10B981" strokeWidth="4" />
          <line x1="65" y1="128" x2="105" y2="128" stroke="#D97706" strokeWidth="4" />
          <text x="85" y="148" textAnchor="middle" fill="#059669" fontSize="9" fontWeight="700">Pit 1 (&lt; 2 Ω)</text>

          {/* Pit 2 AC */}
          <rect x="185" y="30" width="110" height="44" rx="6" fill="#1E293B" />
          <text x="240" y="56" textAnchor="middle" fill="#FBBF24" fontSize="10" fontWeight="700">AC &amp; Inverter</text>
          <line x1="240" y1="74" x2="240" y2="128" stroke="#10B981" strokeWidth="4" />
          <line x1="220" y1="128" x2="260" y2="128" stroke="#D97706" strokeWidth="4" />
          <text x="240" y="148" textAnchor="middle" fill="#059669" fontSize="9" fontWeight="700">Pit 2 (&lt; 2 Ω)</text>

          {/* Pit 3 LA */}
          <rect x="340" y="30" width="110" height="44" rx="6" fill="#DC2626" />
          <text x="395" y="56" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="700">Lightning (LA)</text>
          <line x1="395" y1="74" x2="395" y2="128" stroke="#EF4444" strokeWidth="4" />
          <line x1="375" y1="128" x2="415" y2="128" stroke="#D97706" strokeWidth="4" />
          <text x="395" y="148" textAnchor="middle" fill="#DC2626" fontSize="9" fontWeight="700">Pit 3 (15ft Away)</text>

          <text x="240" y="172" textAnchor="middle" fill="#64748B" fontSize="9.5">
            Never bond Lightning Arrestor (LA) pit directly to Inverter Earth pit
          </text>
        </g>
      )}

      {type === 'dept-modes' && (
        <g>
          <rect x="20" y="28" width="136" height="116" rx="8" fill="#1E293B" />
          <text x="88" y="52" textAnchor="middle" fill="#38BDF8" fontSize="10.5" fontWeight="700">ONLINE (SUB)</text>
          <text x="88" y="76" textAnchor="middle" fill="#CBD5E1" fontSize="9">1. Solar Powers Load</text>
          <text x="88" y="96" textAnchor="middle" fill="#CBD5E1" fontSize="9">2. Grid Covers Deficit</text>
          <text x="88" y="116" textAnchor="middle" fill="#34D399" fontSize="9">3. Battery Saved for Outage</text>

          <rect x="172" y="28" width="136" height="116" rx="8" fill="#1E293B" />
          <text x="240" y="52" textAnchor="middle" fill="#FBBF24" fontSize="10.5" fontWeight="700">OFFLINE (SBU)</text>
          <text x="240" y="76" textAnchor="middle" fill="#CBD5E1" fontSize="9">1. Solar Powers Load</text>
          <text x="240" y="96" textAnchor="middle" fill="#CBD5E1" fontSize="9">2. Battery Night Backup</text>
          <text x="240" y="116" textAnchor="middle" fill="#F59E0B" fontSize="9">3. Grid Only at Cut-off</text>

          <rect x="324" y="28" width="136" height="116" rx="8" fill="#0F172A" stroke="#10B981" strokeWidth="2" />
          <text x="392" y="52" textAnchor="middle" fill="#34D399" fontSize="10.5" fontWeight="700">HYBRID SMART</text>
          <text x="392" y="76" textAnchor="middle" fill="#CBD5E1" fontSize="9">Backup + Smart Load</text>
          <text x="392" y="96" textAnchor="middle" fill="#CBD5E1" fontSize="9">BMS CAN / RS485</text>
          <text x="392" y="116" textAnchor="middle" fill="#38BDF8" fontSize="9">Export / Zero-Export</text>
        </g>
      )}

      {type === 'dept-gridfeed' && (
        <g>
          <rect x="24" y="42" width="110" height="64" rx="8" fill="#0F172A" stroke="#D97706" strokeWidth="2" />
          <text x="79" y="70" textAnchor="middle" fill="#FBBF24" fontSize="10.5" fontWeight="700">Inverter AC</text>
          <text x="79" y="88" textAnchor="middle" fill="#CBD5E1" fontSize="9">50Hz · Grid +3V</text>

          <line x1="134" y1="74" x2="200" y2="74" stroke="#10B981" strokeWidth="4" />
          <rect x="200" y="48" width="84" height="52" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
          <text x="242" y="72" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="700">CT Clamp</text>
          <text x="242" y="88" textAnchor="middle" fill="#F8FAFC" fontSize="8.5">Arrow -&gt; Grid</text>

          <line x1="284" y1="74" x2="346" y2="74" stroke="#10B981" strokeWidth="4" />
          <rect x="346" y="42" width="110" height="64" rx="8" fill="#059669" />
          <text x="401" y="70" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="700">Green Meter</text>
          <text x="401" y="88" textAnchor="middle" fill="#ECFDF5" fontSize="9">Import / Export</text>

          <text x="240" y="142" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="700">
            Zero-Export ON until Green Meter installed · Anti-Islanding &lt; 2s
          </text>
        </g>
      )}
    </svg>
  );
};

export const DepartmentWorkflow: React.FC<DepartmentWorkflowProps> = ({
  activeDeptId,
  onSelectDeptId,
}) => {
  const activeIndex = Math.max(
    0,
    SOLAR_PROJECT_DEPARTMENTS.findIndex((d) => d.id === activeDeptId)
  );
  const dept = SOLAR_PROJECT_DEPARTMENTS[activeIndex] || SOLAR_PROJECT_DEPARTMENTS[0];

  const handlePrev = () => {
    const prevIdx = activeIndex > 0 ? activeIndex - 1 : SOLAR_PROJECT_DEPARTMENTS.length - 1;
    onSelectDeptId(SOLAR_PROJECT_DEPARTMENTS[prevIdx].id);
  };

  const handleNext = () => {
    const nextIdx = activeIndex < SOLAR_PROJECT_DEPARTMENTS.length - 1 ? activeIndex + 1 : 0;
    onSelectDeptId(SOLAR_PROJECT_DEPARTMENTS[nextIdx].id);
  };

  return (
    <section
      id="departments"
      className="scroll-mt-20 pt-10 pb-8 border-t border-slate-200 dark:border-slate-800"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-1.5 flex items-center gap-1.5">
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>شروع سے آخر تک پراجیکٹ پلاننگ · 9 تکنیکی شعبہ جات</span>
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            سولر انسٹالیشن کا مکمل شعبہ وار ورک فلو اور انجینئرنگ گائیڈ
          </h2>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
          سامان کے چناؤ سے لے کر کسٹم H-بیم اسٹرکچر، وائرنگ، DB باکس، ارتھنگ اور گرڈ فیڈنگ تک ہر شعبے کی تفصیلی منصوبہ بندی۔
        </p>
      </div>

      {/* 9-Department Selector Bar */}
      <div
        role="tablist"
        aria-label="سولر پراجیکٹ کے شعبہ جات"
        className="flex flex-wrap gap-2 mb-6"
      >
        {SOLAR_PROJECT_DEPARTMENTS.map((item) => {
          const isActive = item.id === dept.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectDeptId(item.id)}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                isActive
                  ? 'bg-slate-900 dark:bg-amber-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-amber-500'
              }`}
            >
              <span className="font-mono-tech opacity-80">{item.code}.</span>
              <span>{item.shortTitleUrdu}</span>
            </button>
          );
        })}
      </div>

      {/* Active Department Detail Panel */}
      <div
        id={dept.id}
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
              {dept.phaseUrdu} · <span className="font-mono-tech">Section {dept.code} / 09</span>
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {dept.fullTitleUrdu}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-3xl leading-relaxed">
              {dept.overviewUrdu}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-start md:self-center">
            <button
              type="button"
              onClick={handlePrev}
              className="min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
              <span>پچھلا شعبہ</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[44px] px-3.5 rounded-xl bg-slate-900 dark:bg-amber-600 text-white text-xs font-medium hover:opacity-90 inline-flex items-center gap-1.5"
            >
              <span>اگلا شعبہ</span>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-6">
          {/* Planning & Technical Specs */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>پلاننگ اور معیار کا جائزہ (Planning Checklist)</span>
              </h4>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed list-disc list-inside">
                {dept.planningChecklist.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-slate-200 dark:border-slate-800">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
                انجینئرنگ پیمائشیں اور تکنیکی معیارات
              </h4>
              <dl className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                {dept.technicalSpecs.map((spec) => (
                  <div key={spec.label} className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-500 dark:text-slate-400">{spec.label}</dt>
                    <dd className="font-medium text-slate-900 dark:text-slate-100 tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Visual Diagram & Field Execution Steps */}
          <div className="lg:col-span-6 space-y-6">
            <figure>
              <DepartmentDiagramSVG type={dept.diagramType} />
              <figcaption className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                {dept.diagramCaption}
              </figcaption>
            </figure>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                <Wrench className="w-4 h-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                <span>فیلڈ میں کام مکمل کرنے کے عملی مراحل</span>
              </h4>
              <ol className="space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed list-decimal list-inside">
                {dept.executionSteps.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex items-start gap-2.5 text-sm font-medium text-emerald-700 dark:text-emerald-400">
          <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">{dept.costAndDurabilityTip}</p>
        </div>
      </div>
    </section>
  );
};

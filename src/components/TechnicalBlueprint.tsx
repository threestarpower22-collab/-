import React, { useState } from 'react';
import { BookOpenCheck, ShieldCheck } from 'lucide-react';
import { TECHNICAL_GUIDE_CHAPTERS, TechnicalGuideStep } from '../data/solarData';

const StepDiagramSVG: React.FC<{ type: TechnicalGuideStep['diagramType'] }> = ({ type }) => {
  return (
    <svg
      viewBox="0 0 360 150"
      className="w-full h-36 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
      role="img"
      aria-label={type}
    >
      {type === 'sys-ongrid' && (
        <g>
          <rect x="14" y="45" width="70" height="54" rx="6" fill="#0284C7" />
          <text x="49" y="76" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="600">PV Array</text>
          <line x1="84" y1="72" x2="112" y2="72" stroke="#F59E0B" strokeWidth="3" />
          <rect x="112" y="50" width="54" height="44" rx="6" fill="#1E293B" />
          <text x="139" y="75" textAnchor="middle" fill="#F8FAFC" fontSize="9">DC SPD</text>
          <line x1="166" y1="72" x2="194" y2="72" stroke="#F59E0B" strokeWidth="3" />
          <rect x="194" y="42" width="70" height="60" rx="6" fill="#0F172A" stroke="#D97706" strokeWidth="2" />
          <text x="229" y="76" textAnchor="middle" fill="#FBBF24" fontSize="10" fontWeight="700">On-Grid</text>
          <line x1="264" y1="72" x2="292" y2="72" stroke="#10B981" strokeWidth="3" />
          <rect x="292" y="48" width="54" height="48" rx="6" fill="#059669" />
          <text x="319" y="70" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="600">Green</text>
          <text x="319" y="83" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="600">Meter</text>
        </g>
      )}

      {type === 'sys-offgrid' && (
        <g>
          <rect x="18" y="25" width="76" height="46" rx="6" fill="#0284C7" />
          <text x="56" y="52" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="600">PV Panels</text>
          <rect x="18" y="86" width="76" height="46" rx="6" fill="#334155" />
          <text x="56" y="113" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="600">Battery</text>
          <line x1="94" y1="48" x2="142" y2="66" stroke="#F59E0B" strokeWidth="3" />
          <line x1="94" y1="109" x2="142" y2="86" stroke="#EF4444" strokeWidth="3" />
          <rect x="142" y="44" width="90" height="62" rx="8" fill="#0F172A" stroke="#D97706" strokeWidth="2" />
          <text x="187" y="78" textAnchor="middle" fill="#FBBF24" fontSize="10" fontWeight="700">Off-Grid MPPT</text>
          <line x1="232" y1="75" x2="272" y2="75" stroke="#10B981" strokeWidth="3" />
          <rect x="272" y="50" width="72" height="50" rx="6" fill="#059669" />
          <text x="308" y="79" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="600">Home Load</text>
        </g>
      )}

      {type === 'sys-hybrid' && (
        <g>
          <rect x="16" y="18" width="70" height="38" rx="6" fill="#0284C7" />
          <text x="51" y="41" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="600">Solar PV</text>
          <rect x="16" y="62" width="70" height="34" rx="6" fill="#334155" />
          <text x="51" y="83" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="600">LiFePO4</text>
          <rect x="16" y="102" width="70" height="34" rx="6" fill="#475569" />
          <text x="51" y="123" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="600">WAPDA Grid</text>
          <line x1="86" y1="37" x2="136" y2="64" stroke="#F59E0B" strokeWidth="2.5" />
          <line x1="86" y1="79" x2="136" y2="79" stroke="#EF4444" strokeWidth="2.5" />
          <line x1="86" y1="119" x2="136" y2="94" stroke="#38BDF8" strokeWidth="2.5" />
          <rect x="136" y="42" width="94" height="70" rx="8" fill="#0F172A" stroke="#D97706" strokeWidth="2" />
          <text x="183" y="80" textAnchor="middle" fill="#FBBF24" fontSize="10" fontWeight="700">Hybrid Core</text>
          <line x1="230" y1="62" x2="268" y2="45" stroke="#10B981" strokeWidth="2.5" />
          <line x1="230" y1="92" x2="268" y2="108" stroke="#F59E0B" strokeWidth="2.5" />
          <rect x="268" y="24" width="76" height="40" rx="6" fill="#059669" />
          <text x="306" y="48" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="600">Backup Load</text>
          <rect x="268" y="86" width="76" height="40" rx="6" fill="#1E293B" />
          <text x="306" y="110" textAnchor="middle" fill="#F8FAFC" fontSize="9" fontWeight="600">Smart Load</text>
        </g>
      )}

      {type === 'struct-survey' && (
        <g>
          <line x1="24" y1="122" x2="336" y2="122" stroke="#64748B" strokeWidth="3" />
          <polygon points="56,122 146,122 146,72" fill="none" stroke="#0284C7" strokeWidth="3" />
          <line x1="50" y1="122" x2="152" y2="68" stroke="#0F172A" strokeWidth="5" />
          <text x="102" y="110" textAnchor="middle" fill="#D97706" fontSize="11" fontWeight="700">28°</text>
          <line x1="150" y1="135" x2="235" y2="135" stroke="#059669" strokeWidth="2" strokeDasharray="4,3" />
          <text x="192" y="147" textAnchor="middle" fill="#059669" fontSize="9" fontWeight="600">1.8x Gap (No Shade)</text>
          <line x1="230" y1="122" x2="320" y2="68" stroke="#0F172A" strokeWidth="5" />
          <circle cx="315" cy="28" r="14" fill="#F59E0B" />
        </g>
      )}

      {type === 'struct-waterproof' && (
        <g>
          <rect x="40" y="96" width="280" height="36" rx="4" fill="#CBD5E1" />
          <text x="180" y="118" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="600">Concrete Roof Slab</text>
          <rect x="130" y="84" width="100" height="12" rx="2" fill="#0F172A" />
          <text x="275" y="92" fill="#059669" fontSize="9" fontWeight="600">EPDM Pad</text>
          <rect x="148" y="72" width="64" height="12" rx="2" fill="#64748B" />
          <rect x="174" y="42" width="12" height="72" rx="2" fill="#475569" />
          <rect x="166" y="60" width="28" height="12" rx="2" fill="#D97706" />
          <text x="95" y="54" fill="#D97706" fontSize="9" fontWeight="600">SS-304 Anchor + Epoxy</text>
        </g>
      )}

      {type === 'struct-bracing' && (
        <g>
          <line x1="40" y1="126" x2="320" y2="126" stroke="#64748B" strokeWidth="3" />
          <line x1="76" y1="126" x2="76" y2="68" stroke="#334155" strokeWidth="5" />
          <line x1="180" y1="126" x2="180" y2="48" stroke="#334155" strokeWidth="5" />
          <line x1="284" y1="126" x2="284" y2="28" stroke="#334155" strokeWidth="5" />
          <line x1="60" y1="72" x2="300" y2="24" stroke="#0284C7" strokeWidth="5" />
          <line x1="76" y1="126" x2="180" y2="48" stroke="#F59E0B" strokeWidth="2.5" />
          <line x1="180" y1="126" x2="76" y2="68" stroke="#F59E0B" strokeWidth="2.5" />
          <line x1="180" y1="126" x2="284" y2="28" stroke="#F59E0B" strokeWidth="2.5" />
          <line x1="284" y1="126" x2="180" y2="48" stroke="#F59E0B" strokeWidth="2.5" />
          <text x="180" y="142" textAnchor="middle" fill="#D97706" fontSize="9" fontWeight="700">14G Hot-Dip GI + Wind X-Bracing</text>
        </g>
      )}

      {type === 'struct-grounding' && (
        <g>
          <rect x="44" y="34" width="110" height="44" rx="4" fill="#0284C7" stroke="#94A3B8" strokeWidth="2" />
          <rect x="204" y="34" width="110" height="44" rx="4" fill="#0284C7" stroke="#94A3B8" strokeWidth="2" />
          <line x1="154" y1="56" x2="204" y2="56" stroke="#10B981" strokeWidth="3.5" />
          <path d="M259,78 L259,112 L306,112" fill="none" stroke="#10B981" strokeWidth="3.5" />
          <line x1="292" y1="112" x2="320" y2="112" stroke="#10B981" strokeWidth="3" />
          <line x1="298" y1="120" x2="314" y2="120" stroke="#10B981" strokeWidth="3" />
          <line x1="303" y1="128" x2="309" y2="128" stroke="#10B981" strokeWidth="3" />
          <text x="145" y="104" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="700">6mm² Green/Yellow Earth Bond</text>
        </g>
      )}

      {type === 'batt-water' && (
        <g>
          <rect x="95" y="28" width="170" height="98" rx="8" fill="#1E293B" stroke="#475569" strokeWidth="2" />
          <rect x="103" y="64" width="154" height="54" rx="4" fill="#0EA5E9" fillOpacity="0.35" />
          <line x1="103" y1="64" x2="257" y2="64" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="4,3" />
          <rect x="140" y="20" width="12" height="50" fill="#10B981" />
          <rect x="208" y="20" width="12" height="50" fill="#10B981" />
          <text x="180" y="96" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="600">Distilled Water Level (MAX)</text>
          <text x="180" y="142" textAnchor="middle" fill="#0284C7" fontSize="9" fontWeight="600">Float Indicator Green Zone · SG 1.260</text>
        </g>
      )}

      {type === 'batt-equalize' && (
        <g>
          <line x1="34" y1="118" x2="326" y2="118" stroke="#64748B" strokeWidth="2" />
          <path d="M40,104 L110,56 L190,56 L220,76 L270,76 L300,34 L322,34" fill="none" stroke="#F59E0B" strokeWidth="3.5" />
          <text x="110" y="46" fill="#D97706" fontSize="9" fontWeight="600">Bulk 14.6V</text>
          <text x="235" y="92" fill="#10B981" fontSize="9" fontWeight="600">Float 13.7V</text>
          <text x="295" y="24" fill="#EF4444" fontSize="9" fontWeight="700">Equalize 15.2V</text>
          <text x="180" y="136" textAnchor="middle" fill="#64748B" fontSize="9">Tubular Only (Disable for GEL / LiFePO4)</text>
        </g>
      )}

      {type === 'batt-torque' && (
        <g>
          <rect x="44" y="32" width="272" height="22" rx="4" fill="#D97706" />
          <text x="180" y="47" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="700">Common Copper Busbar (+)</text>
          <line x1="90" y1="54" x2="90" y2="96" stroke="#EF4444" strokeWidth="4" />
          <line x1="180" y1="54" x2="180" y2="96" stroke="#EF4444" strokeWidth="4" />
          <line x1="270" y1="54" x2="270" y2="96" stroke="#EF4444" strokeWidth="4" />
          <rect x="64" y="96" width="52" height="32" rx="4" fill="#1E293B" />
          <rect x="154" y="96" width="52" height="32" rx="4" fill="#1E293B" />
          <rect x="244" y="96" width="52" height="32" rx="4" fill="#1E293B" />
          <text x="180" y="144" textAnchor="middle" fill="#64748B" fontSize="9">Equal Cable Length + Hydraulic Lugs</text>
        </g>
      )}

      {type === 'batt-bms' && (
        <g>
          <rect x="30" y="34" width="110" height="82" rx="8" fill="#0F172A" stroke="#0284C7" strokeWidth="2" />
          <text x="85" y="72" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="700">LiFePO4 BMS</text>
          <text x="85" y="88" textAnchor="middle" fill="#94A3B8" fontSize="9">51.2V 16S</text>
          <line x1="140" y1="54" x2="220" y2="54" stroke="#EF4444" strokeWidth="4" />
          <rect x="164" y="42" width="32" height="24" rx="4" fill="#DC2626" />
          <text x="180" y="57" textAnchor="middle" fill="#FFF" fontSize="8" fontWeight="700">160A</text>
          <line x1="140" y1="92" x2="220" y2="92" stroke="#10B981" strokeWidth="2.5" strokeDasharray="5,3" />
          <text x="180" y="108" textAnchor="middle" fill="#10B981" fontSize="8" fontWeight="700">CAN / RS485</text>
          <rect x="220" y="34" width="110" height="82" rx="8" fill="#1E293B" stroke="#D97706" strokeWidth="2" />
          <text x="275" y="78" textAnchor="middle" fill="#FBBF24" fontSize="10" fontWeight="700">Hybrid Inverter</text>
        </g>
      )}

      {type === 'fault-voc' && (
        <g>
          <rect x="36" y="42" width="120" height="66" rx="8" fill="#1E293B" />
          <text x="96" y="72" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="600">String Voc Test</text>
          <text x="96" y="90" textAnchor="middle" fill="#FBBF24" fontSize="12" fontWeight="700">408V DC</text>
          <line x1="156" y1="75" x2="210" y2="75" stroke="#10B981" strokeWidth="3" />
          <rect x="210" y="42" width="114" height="66" rx="8" fill="#059669" />
          <text x="267" y="70" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="700">Max Limit 500V</text>
          <text x="267" y="88" textAnchor="middle" fill="#ECFDF5" fontSize="9">Safe (-18% Margin)</text>
        </g>
      )}

      {type === 'fault-mc4' && (
        <g>
          <rect x="44" y="46" width="84" height="36" rx="6" fill="#0F172A" />
          <rect x="128" y="54" width="32" height="20" fill="#10B981" />
          <rect x="160" y="46" width="84" height="36" rx="6" fill="#0F172A" />
          <line x1="244" y1="64" x2="316" y2="64" stroke="#EF4444" strokeWidth="4" />
          <text x="180" y="110" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="700">Tight MC4 Crimp = Zero Heat Loss</text>
        </g>
      )}

      {type === 'fault-clamp' && (
        <g>
          <line x1="40" y1="48" x2="320" y2="48" stroke="#EF4444" strokeWidth="4" />
          <line x1="40" y1="98" x2="320" y2="98" stroke="#EF4444" strokeWidth="4" />
          <circle cx="150" cy="48" r="18" fill="none" stroke="#F59E0B" strokeWidth="4" />
          <rect x="132" y="68" width="60" height="22" rx="4" fill="#0F172A" />
          <text x="162" y="83" textAnchor="middle" fill="#FBBF24" fontSize="9" fontWeight="700">12.4 A</text>
          <text x="265" y="40" fill="#059669" fontSize="9" fontWeight="700">String 1: OK</text>
          <text x="265" y="116" fill="#DC2626" fontSize="9" fontWeight="700">String 2: 5.1A (Shade)</text>
        </g>
      )}

      {type === 'fault-earth' && (
        <g>
          <rect x="36" y="34" width="120" height="72" rx="8" fill="#1E293B" />
          <text x="96" y="64" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="600">AC/DC SPD</text>
          <rect x="76" y="76" width="40" height="14" rx="3" fill="#10B981" />
          <text x="96" y="86" textAnchor="middle" fill="#FFF" fontSize="8" fontWeight="700">OK</text>
          <rect x="200" y="34" width="124" height="72" rx="8" fill="#0F172A" stroke="#059669" strokeWidth="2" />
          <text x="262" y="64" textAnchor="middle" fill="#34D399" fontSize="10" fontWeight="700">30mA RCCB</text>
          <text x="262" y="84" textAnchor="middle" fill="#CBD5E1" fontSize="9">Test Every 90 Days</text>
        </g>
      )}
    </svg>
  );
};

export const TechnicalBlueprint: React.FC = () => {
  const [activeChapterId, setActiveChapterId] = useState(TECHNICAL_GUIDE_CHAPTERS[0].id);

  const activeChapter =
    TECHNICAL_GUIDE_CHAPTERS.find((c) => c.id === activeChapterId) || TECHNICAL_GUIDE_CHAPTERS[0];

  return (
    <section id="blueprint" className="scroll-mt-20 pt-10 border-t border-slate-200 dark:border-slate-800">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-1.5 flex items-center gap-1.5">
            <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
            <span>آف لائن تکنیکی کتابچہ · تصویری خاکوں کے ساتھ مرحلہ وار رہنمائی</span>
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            مکمل انسٹالیشن، بیٹری سائیکل اور پائیداری کا عملی ڈھانچہ
          </h2>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="تکنیکی کتابچے کے ابواب"
        className="flex flex-wrap gap-2 mb-6"
      >
        {TECHNICAL_GUIDE_CHAPTERS.map((ch) => (
          <button
            key={ch.id}
            type="button"
            role="tab"
            aria-selected={ch.id === activeChapter.id}
            onClick={() => setActiveChapterId(ch.id)}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              ch.id === activeChapter.id
                ? 'bg-slate-900 dark:bg-amber-600 text-white shadow-xs'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-amber-500'
            }`}
          >
            {ch.titleUrdu}
          </button>
        ))}
      </div>

      <div className="mb-6">
        <p className="text-sm text-slate-600 dark:text-slate-400">{activeChapter.subtitleUrdu}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {activeChapter.steps.map((step) => (
          <article
            key={step.id}
            id={`blueprint-${step.id}`}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                <span className="font-mono-tech font-semibold text-amber-700 dark:text-amber-400">
                  {step.stepNumber}.
                </span>
                <span>آف لائن تصویری خاکہ شامل ہے</span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                {step.titleUrdu}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                {step.summaryUrdu}
              </p>

              <figure className="mb-4">
                <StepDiagramSVG type={step.diagramType} />
                <figcaption className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                  {step.diagramCaption}
                </figcaption>
              </figure>

              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc list-inside leading-relaxed">
                {step.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-start gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{step.durabilityNote}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

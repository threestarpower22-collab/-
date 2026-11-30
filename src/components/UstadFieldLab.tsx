import React, { useMemo, useState } from 'react';
import {
  Award,
  Search,
  Cable,
  Cpu,
  Ruler,
  Gauge,
  AlertTriangle,
  ShieldAlert,
  Wrench,
  CheckCircle2,
} from 'lucide-react';
import {
  BMS_PINOUT_GUIDES,
  CITY_TILT_ANGLES,
  FIELD_TESTING_PROCEDURES,
  MULTI_BRAND_ERROR_CODES,
  STEEL_FABRICATION_SPECS,
  WIRE_AMPACITY_TABLE,
} from '../data/solarData';

export type UstadTab = 'errors' | 'wires' | 'bms' | 'fabrication' | 'testing';

interface UstadFieldLabProps {
  activeTab: UstadTab;
  onChangeTab: (tab: UstadTab) => void;
}

const BmsRj45DiagramSVG: React.FC = () => (
  <svg
    viewBox="0 0 640 190"
    className="w-full h-44 sm:h-48 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
    role="img"
    aria-label="RJ45 T568B BMS CAN اور RS485 پن آؤٹ ڈایاگرام"
  >
    <rect x="20" y="20" width="280" height="145" rx="8" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
    <text x="160" y="42" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="700">
      Deye / Nitrox / SunSynk (CAN Port)
    </text>
    {/* Pins 1..8 */}
    {[
      { p: 1, c: '#FB923C', lbl: '1' },
      { p: 2, c: '#FDBA74', lbl: '2' },
      { p: 3, c: '#22C55E', lbl: '3' },
      { p: 4, c: '#2563EB', lbl: '4 CAN-H' },
      { p: 5, c: '#93C5FD', lbl: '5 CAN-L' },
      { p: 6, c: '#16A34A', lbl: '6 GND' },
      { p: 7, c: '#A16207', lbl: '7' },
      { p: 8, c: '#78350F', lbl: '8' },
    ].map((pin, idx) => {
      const x = 36 + idx * 31;
      const highlight = pin.p === 4 || pin.p === 5;
      return (
        <g key={pin.p}>
          <rect
            x={x}
            y="60"
            width="24"
            height="58"
            rx="4"
            fill={pin.c}
            stroke={highlight ? '#FBBF24' : '#334155'}
            strokeWidth={highlight ? '2.5' : '1'}
          />
          <text x={x + 12} y="92" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">
            {pin.p}
          </text>
        </g>
      );
    })}
    <text x="160" y="140" textAnchor="middle" fill="#FBBF24" fontSize="10" fontWeight="700">
      Pin 4 (Blue) = CAN-H · Pin 5 (Blue/White) = CAN-L
    </text>

    {/* Voltronic Crossover Box */}
    <rect x="330" y="20" width="290" height="145" rx="8" fill="#1E293B" stroke="#D97706" strokeWidth="2" />
    <text x="475" y="42" textAnchor="middle" fill="#FBBF24" fontSize="11" fontWeight="700">
      Inverex / Voltronic ↔ Pylontech (RS485)
    </text>
    <text x="475" y="72" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="600">
      Inverter Pin 3 (Green/W) ──▶ Battery Pin 8 (Brown)
    </text>
    <text x="475" y="96" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="600">
      Inverter Pin 5 (Blue/W)  ──▶ Battery Pin 7 (Brown/W)
    </text>
    <text x="475" y="120" textAnchor="middle" fill="#34D399" fontSize="9.5" fontWeight="600">
      Program P05 = PYL · Master Batt DIP Address = 1
    </text>
    <text x="475" y="144" textAnchor="middle" fill="#FCA5A5" fontSize="9" fontWeight="700">
      Standard straight LAN cable fails on Voltronic RS485!
    </text>
  </svg>
);

const ThreePhaseCtDiagramSVG: React.FC = () => (
  <svg
    viewBox="0 0 640 165"
    className="w-full h-40 sm:h-44 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
    role="img"
    aria-label="تھری فیز CT کوائل کی سمت اور گرڈ سنک ڈایاگرام"
  >
    <rect x="20" y="34" width="110" height="74" rx="8" fill="#1E293B" stroke="#475569" strokeWidth="2" />
    <text x="75" y="64" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="700">WAPDA Meter</text>
    <text x="75" y="82" textAnchor="middle" fill="#94A3B8" fontSize="9">R · Y · B + N</text>

    <line x1="130" y1="52" x2="290" y2="52" stroke="#EF4444" strokeWidth="3.5" />
    <line x1="130" y1="71" x2="290" y2="71" stroke="#EAB308" strokeWidth="3.5" />
    <line x1="130" y1="90" x2="290" y2="90" stroke="#3B82F6" strokeWidth="3.5" />

    <rect x="180" y="36" width="66" height="70" rx="6" fill="#0F172A" stroke="#10B981" strokeWidth="2" />
    <text x="213" y="62" textAnchor="middle" fill="#34D399" fontSize="9.5" fontWeight="700">CT1/2/3</text>
    <text x="213" y="78" textAnchor="middle" fill="#FBBF24" fontSize="8.5">◀ Arrow</text>
    <text x="213" y="92" textAnchor="middle" fill="#CBD5E1" fontSize="8">To Grid/Inv</text>

    <rect x="290" y="34" width="140" height="74" rx="8" fill="#0F172A" stroke="#D97706" strokeWidth="2" />
    <text x="360" y="62" textAnchor="middle" fill="#FBBF24" fontSize="10.5" fontWeight="700">3-Phase Inverter</text>
    <text x="360" y="80" textAnchor="middle" fill="#CBD5E1" fontSize="8.5">Match L1-L2-L3 Phase</text>

    <line x1="430" y1="71" x2="480" y2="71" stroke="#10B981" strokeWidth="4" />
    <rect x="480" y="34" width="140" height="74" rx="8" fill="#059669" />
    <text x="550" y="64" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="700">Balanced House DB</text>
    <text x="550" y="82" textAnchor="middle" fill="#ECFDF5" fontSize="8.5">Equal ACs on R/Y/B</text>

    <text x="320" y="142" textAnchor="middle" fill="#D97706" fontSize="9.5" fontWeight="700">
      CT coils MUST clamp BEFORE any heavy non-backup tap · Never swap L1/L2/L3 CT channels
    </text>
  </svg>
);

export const UstadFieldLab: React.FC<UstadFieldLabProps> = ({ activeTab, onChangeTab }) => {
  const [brandFilter, setBrandFilter] = useState<'all' | 'voltronic' | 'deye' | 'ongrid'>('all');
  const [errorQuery, setErrorQuery] = useState('');

  const filteredErrors = useMemo(() => {
    const q = errorQuery.trim().toLowerCase();
    return MULTI_BRAND_ERROR_CODES.filter((item) => {
      if (brandFilter !== 'all' && item.brandGroup !== brandFilter) return false;
      if (!q) return true;
      return (
        item.code.toLowerCase().includes(q) ||
        item.titleUrdu.toLowerCase().includes(q) ||
        item.meaningUrdu.toLowerCase().includes(q) ||
        item.brandLabelUrdu.toLowerCase().includes(q)
      );
    });
  }, [brandFilter, errorQuery]);

  return (
    <section
      id="ustad-masterclass"
      className="scroll-mt-20 pt-10 pb-8 border-t border-slate-200 dark:border-slate-800 space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-1.5 flex items-center gap-1.5">
            <Award className="w-4 h-4" aria-hidden="true" />
            <span>استاد انجینئرنگ ہینڈ بک · برائے سولر الیکٹریشن، مکینک و فیبریکیٹر</span>
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            استاد فیلڈ لیب: ملٹی برانڈ کوڈز، تار گیج، BMS پن آؤٹ اور ٹیسٹنگ مینوئل
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="استاد فیلڈ لیب کے شعبے"
          className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/90 self-start"
        >
          {([
            { id: 'errors', label: '1. برانڈ ایرر کوڈز', Icon: AlertTriangle },
            { id: 'wires', label: '2. تار گیج / SWG', Icon: Cable },
            { id: 'bms', label: '3. BMS پن آؤٹ', Icon: Cpu },
            { id: 'fabrication', label: '4. شہر ڈگری و ویلڈنگ', Icon: Ruler },
            { id: 'testing', label: '5. ملٹی میٹر ٹیسٹ', Icon: Gauge },
          ] as const).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              onClick={() => onChangeTab(id)}
              className={`min-h-[42px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                activeTab === id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: Multi-brand Inverter Error Code Dictionary */}
      {activeTab === 'errors' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap gap-1.5">
              {([
                { id: 'all', label: 'تمام برانڈز' },
                { id: 'voltronic', label: 'Inverex / Voltronic / Fronus' },
                { id: 'deye', label: 'Deye / Nitrox / SunSynk' },
                { id: 'ongrid', label: 'Growatt / Huawei / Sungrow' },
              ] as const).map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBrandFilter(b.id)}
                  className={`min-h-[40px] px-3 rounded-lg text-xs font-medium transition-colors ${
                    brandFilter === b.id
                      ? 'bg-slate-900 dark:bg-amber-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={errorQuery}
                onChange={(e) => setErrorQuery(e.target.value)}
                placeholder="کوڈ لکھیں: F24، Error 09، CT..."
                className="w-full min-h-[42px] pr-9 pl-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredErrors.map((err) => (
              <article
                key={err.id}
                id={err.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 p-5 bg-slate-50/40 dark:bg-slate-950/30 flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                    <span className="font-mono-tech font-bold text-red-700 dark:text-red-400">
                      {err.code}
                    </span>
                    <span className="text-amber-700 dark:text-amber-400 font-medium">
                      {err.brandLabelUrdu}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-1.5">
                    {err.titleUrdu}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-3 leading-relaxed">
                    {err.meaningUrdu}
                  </p>

                  <p className="text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-2.5 mb-3">
                    <strong>ملٹی میٹر چیک:</strong> {err.meterTestUrdu}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-slate-200 dark:border-slate-800">
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-1.5 flex items-center gap-1">
                    <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>استاد مرمت کا طریقہ</span>
                  </p>
                  <ol className="space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed">
                    {err.fixStepsUrdu.map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ol>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Wire Ampacity, Local SWG Conversion & 3-Phase CT */}
      {activeTab === 'wires' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                کاپر کیبل گیج چارٹ: ملی میٹر (mm²) بمقابلہ پاکستانی SWG (7/29 تا 19/83)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                100% خالص کاپر تار کی مسلسل کرنٹ گنجائش، محفوظ واٹ اور درست بریکر سائز (سلور/مکس تار پر ایمپیئر آدھے رہ جاتے ہیں)
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs sm:text-sm">
                <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300">
                  <tr>
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">سائز (mm²)</th>
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">مقامی نام (SWG)</th>
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">زیادہ سے زیادہ ایمپیئر</th>
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">AC لوڈ (230V)</th>
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">درست بریکر</th>
                    <th className="py-3 px-4 font-semibold">بہترین فیلڈ استعمال</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {WIRE_AMPACITY_TABLE.map((w) => (
                    <tr key={w.id} id={w.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                      <td className="py-3 px-4 font-mono-tech font-bold text-amber-700 dark:text-amber-400 whitespace-nowrap">
                        {w.metricSize}
                      </td>
                      <td className="py-3 px-4 font-mono-tech text-slate-800 dark:text-slate-200 whitespace-nowrap">
                        {w.imperialSwg}
                      </td>
                      <td className="py-3 px-4 font-mono-tech font-bold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                        {w.maxAmps} A
                      </td>
                      <td className="py-3 px-4 font-mono-tech text-slate-700 dark:text-slate-300 whitespace-nowrap">
                        {w.maxWatts230V}
                      </td>
                      <td className="py-3 px-4 font-mono-tech text-slate-700 dark:text-slate-300 whitespace-nowrap">
                        {w.recommendedBreaker}
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                        {w.primaryUseUrdu}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3">
              تھری فیز انورٹر اور زیرو ایکسپورٹ CT کوائل کا صحیح سرکٹ
            </h3>
            <figure>
              <ThreePhaseCtDiagramSVG />
              <figcaption className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                تھری فیز میں تینوں CT کوائلز (R, Y, B) بالکل مین واپڈا میٹر کے فوراً بعد اور کسی بھی ہیوی لوڈ سے پہلے لگائیں، ورنہ انورٹر غلط ریڈنگ پر بل بڑھا دے گا۔
              </figcaption>
            </figure>
          </div>
        </div>
      )}

      {/* Tab 3: BMS RJ45 Pinouts & DIP Switches */}
      {activeTab === 'bms' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
            <figure>
              <BmsRj45DiagramSVG />
              <figcaption className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
                تصویری خاکہ: Deye/Nitrox CAN پِن 4 اور 5 سیدھا کنکشن بمقابلہ Inverex/Voltronic RS485 پِن 3 اور 5 کراس کنکشن۔
              </figcaption>
            </figure>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {BMS_PINOUT_GUIDES.map((bms) => (
              <article
                key={bms.id}
                id={bms.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4"
              >
                <div>
                  <p className="text-xs font-mono-tech text-amber-700 dark:text-amber-400 font-semibold">
                    {bms.protocol}
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                    {bms.inverterBrand} ↔ {bms.batteryBrand}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{bms.cableType}</p>
                </div>

                <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
                  <table className="w-full text-right text-xs">
                    <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300">
                      <tr>
                        <th className="py-2.5 px-3">پِن نمبر</th>
                        <th className="py-2.5 px-3">تار کا رنگ (T568B)</th>
                        <th className="py-2.5 px-3">سگنل</th>
                        <th className="py-2.5 px-3">نوٹ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {bms.pinMapping.map((p) => (
                        <tr key={p.pin}>
                          <td className="py-2.5 px-3 font-mono-tech font-bold text-slate-900 dark:text-slate-100">
                            {p.pin}
                          </td>
                          <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300">{p.colorT568B}</td>
                          <td className="py-2.5 px-3 font-mono-tech font-semibold text-emerald-700 dark:text-emerald-400">
                            {p.signal}
                          </td>
                          <td className="py-2.5 px-3 text-slate-500 dark:text-slate-400">{p.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong>DIP سوئچ اصول:</strong> {bms.dipSwitchRuleUrdu}
                </p>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-start gap-2 text-xs font-medium text-red-700 dark:text-red-400">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{bms.warningUrdu}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: City Tilt Angles & Steel Fabrication / Welding Chart */}
      {activeTab === 'fabrication' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-5 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                شہروں کے مطابق پینل کا درست ڈگری زاویہ (City Tilt Chart)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                تمام پینلز کا رخ درست جنوب (True South 180°) رکھیں
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300">
                  <tr>
                    <th className="py-2.5 px-3">شہر / علاقہ</th>
                    <th className="py-2.5 px-3">سالانہ فکس</th>
                    <th className="py-2.5 px-3">گرمی / سردی</th>
                    <th className="py-2.5 px-3">اونچا شیڈ (محفوظ)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {CITY_TILT_ANGLES.map((c) => (
                    <tr key={c.id} id={c.id}>
                      <td className="py-2.5 px-3 font-medium text-slate-900 dark:text-slate-100">
                        {c.cityUrdu}
                        <span className="block font-mono-tech text-[10px] text-slate-400">{c.latitude}</span>
                      </td>
                      <td className="py-2.5 px-3 font-mono-tech font-bold text-amber-700 dark:text-amber-400 whitespace-nowrap">
                        {c.annualAngle}
                      </td>
                      <td className="py-2.5 px-3 font-mono-tech text-slate-600 dark:text-slate-300 whitespace-nowrap">
                        {c.summerAngle} / {c.winterAngle}
                      </td>
                      <td className="py-2.5 px-3 font-mono-tech text-emerald-700 dark:text-emerald-400">
                        {c.elevatedShedSafeAngle}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-5 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                فیبریکیٹر و ویلڈر ہینڈ بک (گیج، اسپین اور ویلڈنگ راڈ)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                گیج معیار: 16G = 1.6mm · 14G = 2.0mm · 12G = 2.5mm · 11G = 3.0mm | کنکریٹ پیڈ: 1:2:4
              </p>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {STEEL_FABRICATION_SPECS.map((st) => (
                <div key={st.id} id={st.id} className="p-4 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {st.sectionNameUrdu}
                    </h4>
                    <span className="font-mono-tech text-xs font-semibold text-amber-700 dark:text-amber-400">
                      {st.gaugeMm}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    <strong>محفوظ اسپین:</strong> {st.maxSpanFt} · <strong>ویلڈنگ:</strong> {st.weldingRodAmp}
                  </p>
                  <p className="text-xs text-emerald-700 dark:text-emerald-400">{st.bestRoleUrdu}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Multimeter, Hydrometer & Field Testing Lab */}
      {activeTab === 'testing' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FIELD_TESTING_PROCEDURES.map((ft) => (
            <article
              key={ft.id}
              id={ft.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between space-y-4"
            >
              <div>
                <p className="text-xs font-mono-tech font-semibold text-amber-700 dark:text-amber-400 mb-1">
                  اوزار: {ft.instrumentUrdu}
                </p>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {ft.titleUrdu}
                </h3>
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 rounded-lg p-2.5 mb-3 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>مطلوبہ ریڈنگ: {ft.targetReadingUrdu}</span>
                </p>
                <ol className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed">
                  {ft.stepsUrdu.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-start gap-2 text-xs font-medium text-red-700 dark:text-red-400">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{ft.dangerNoteUrdu}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

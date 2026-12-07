import React, { useRef } from 'react';
import { Printer, Download, X, FileText } from 'lucide-react';
import {
  BATTERY_GUIDES,
  BMS_PINOUT_GUIDES,
  CITY_TILT_ANGLES,
  EXISTING_WIRING_CHECKS,
  EXISTING_WIRING_FAULTS,
  FIELD_TESTING_PROCEDURES,
  GROUNDING_PROTECTION_SPECS,
  INVERTER_GUIDES,
  INVERTER_PROGRAM_CODES,
  LOAD_SEPARATION_ITEMS,
  MAINTENANCE_TASKS,
  MECHANIC_ATOZ_STEPS,
  MECHANIC_TOOLKIT,
  MULTI_BRAND_ERROR_CODES,
  PANEL_WATT_VOLT_GUIDELINES,
  SOLAR_PROJECT_DEPARTMENTS,
  STEEL_FABRICATION_SPECS,
  STRUCTURE_GUIDES,
  SYSTEM_TIERS_1_TO_20KW,
  TROUBLESHOOTING_ITEMS,
  WIRE_AMPACITY_TABLE,
} from '../data/solarData';
import { SavedEstimate } from './Calculators';
import { MonogramMark } from './BrandMonogram';

interface FullAppPdfViewProps {
  isOpen: boolean;
  onClose: () => void;
  savedEstimates: SavedEstimate[];
}

export const FullAppPdfView: React.FC<FullAppPdfViewProps> = ({
  isOpen,
  onClose,
  savedEstimates,
}) => {
  const sheetRef = useRef<HTMLDivElement>(null);

  if (!isOpen) {
    return null;
  }

  const handlePrintPdf = () => {
    window.print();
  };

  const handleDownloadBooklet = () => {
    if (!sheetRef.current) return;
    const htmlContent = `<!doctype html>
<html lang="ur" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>سولر گائیڈ — پیشکش: سولر ملٹی انرجی لنک · کاوش مہر عبدلقیوم (03006243241)</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;500;600;700&family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    @page { size: A4; margin: 12mm; }
    * { box-sizing: border-box; }
    body { font-family: 'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', 'Noto Sans Arabic', system-ui, -apple-system, sans-serif; background: #fff; color: #0f172a; line-height: 1.9; margin: 0 auto; max-width: 960px; padding: 20px; }
    h1, h2, h3, h4 { margin: 0 0 8px; color: #0f172a; }
    p { margin: 4px 0; }
    ul, ol { margin: 6px 0; padding-right: 18px; }
    table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 12px; }
    th, td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: right; vertical-align: top; }
    th { background: #f1f5f9; font-weight: 700; }
    header.rounded-2xl { background: #0f172a; color: #ffffff; border-radius: 14px; padding: 18px; margin-bottom: 18px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; }
    header.rounded-2xl h1, header.rounded-2xl .text-white { color: #ffffff; }
    header.rounded-2xl .text-amber-400 { color: #fbbf24; }
    header.rounded-2xl .text-amber-200, header.rounded-2xl .text-amber-100 { color: #fde68a; }
    header.rounded-2xl .text-slate-300 { color: #cbd5e1; }
    article, .rounded-xl, .rounded-lg { border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px; margin-bottom: 10px; break-inside: avoid; }
    .bg-slate-50 { background: #f8fafc; }
    .bg-amber-100 { background: #fef3c7; color: #92400e; padding: 2px 8px; border-radius: 6px; display: inline-block; }
    .text-emerald-800 { color: #065f46; }
    .text-red-700 { color: #b91c1c; }
    .grid { display: grid; gap: 8px; }
    .grid-cols-2 { grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
    .space-y-4 > * + * { margin-top: 12px; }
    .border-b-2 { border-bottom: 2px solid #f59e0b; padding-bottom: 6px; }
    .font-mono-tech { font-family: ui-monospace, SFMono-Regular, monospace; direction: ltr; unicode-bidi: isolate; }
    .pdf-avoid-break { break-inside: avoid; page-break-inside: avoid; }
    .pdf-page-break { break-before: page; page-break-before: always; }
  </style>
</head>
<body>
  ${sheetRef.current.innerHTML}
</body>
</html>`;
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SolarGuide-Complete-${new Date().toISOString().slice(0, 10)}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="مکمل ایپ PDF پرنٹ و ڈاؤنلوڈ"
      className="min-h-screen bg-slate-100 text-slate-900 print:bg-white print:p-0 pb-12"
    >
      {/* Top Sticky Action Bar (Hidden in actual Print/PDF output) */}
      <div className="sticky top-0 z-50 bg-slate-900 text-white border-b border-slate-800 px-4 py-3 print:hidden">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold">مکمل ایپ PDF کتابچہ تیار ہے</p>
              <p className="text-[11px] text-slate-300">
                پرنٹ ڈائیلاگ میں منزل (Destination) میں &quot;Save as PDF&quot; منتخب کر کے مکمل PDF محفوظ کریں
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="min-h-[40px] px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>PDF محفوظ / پرنٹ کریں</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadBooklet}
              className="min-h-[40px] px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>آف لائن کتابچہ (.html)</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] px-3.5 py-2 rounded-lg bg-white text-slate-900 hover:bg-slate-200 text-xs font-bold inline-flex items-center gap-1"
            >
              <X className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>ایپ پر واپس</span>
            </button>
          </div>
        </div>
      </div>

      {/* A4 Complete Printable Compendium */}
      <div className="max-w-5xl mx-auto p-3 sm:p-6 print:p-0 print:max-w-none">
        <div
          ref={sheetRef}
          className="bg-white text-slate-900 rounded-2xl shadow-xl border border-slate-200 p-6 sm:p-10 space-y-8 print:shadow-none print:border-0 print:rounded-none print:p-0"
        >
          {/* Cover Banner */}
          <header className="rounded-2xl bg-slate-900 text-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pdf-avoid-break">
            <div className="flex items-center gap-4">
              <MonogramMark size="lg" />
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">سولر گائیڈ</h1>
                <p className="text-base font-bold text-amber-400 mt-0.5">
                  پیشکش: سولر ملٹی انرجی لنک
                </p>
                <p className="text-xs sm:text-sm font-semibold text-amber-200 mt-0.5">
                  کاوش مہر عبدلقیوم
                </p>
                <p className="text-xs sm:text-sm font-extrabold text-white mt-0.5">
                  <span dir="ltr" className="inline-block font-mono-tech">03006243241</span>
                </p>
                <p className="text-[11px] text-amber-100 mt-0.5">
                  (اساتذہ اکرام کی راۓ و تجاویز اور رہنمائی کا منتظر) · اور کسٹمر کے لیے رابطہ کا ذریعہ
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  1 تا 20 کلوواٹ انسٹالیشن، مکس اسٹرکچر، پرانی وائرنگ، ایرر کوڈز و ٹربل شوٹنگ مکمل فیلڈ کتابچہ
                </p>
              </div>
            </div>
            <div className="text-xs text-slate-300 font-mono-tech">
              تاریخ اشاعت: {new Date().toLocaleDateString('ur-PK')}
            </div>
          </header>

          {/* Table of Contents */}
          <section className="rounded-xl border border-slate-200 bg-slate-50 p-4 pdf-avoid-break">
            <h2 className="text-base font-bold mb-2">فہرست مضامین (مکمل ایپ ابواب)</h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700 list-decimal list-inside">
              <li>9 شعبہ جات کا مکمل سولر پراجیکٹ منصوبہ</li>
              <li>کاریگر مکینک A تا Z فیلڈ مینوئل و انورٹر پروگرام کوڈز</li>
              <li>پہلے والی وائرنگ کی جانچ، نارمل/ہیوی لوڈ اور فالٹس</li>
              <li>استاد ماسٹر کلاس: برانڈ ایرر کوڈز، SWG تار گیج و BMS</li>
              <li>شہروں کے ڈگری زاویے، لوہا ویلڈنگ اور ملٹی میٹر لیب</li>
              <li>1 کلوواٹ تا 20 کلوواٹ مکمل انجینئرنگ چارٹ</li>
              <li>اسٹرکچر ڈیزائن، بیٹری وولٹیج، انورٹرز، ٹربل شوٹنگ و دیکھ بھال</li>
            </ol>
          </section>

          {/* Chapter 1: All 9 Departments */}
          <section className="space-y-4">
            <h2 className="text-xl font-extrabold border-b-2 border-amber-500 pb-2">
              باب 1: 9 شعبہ جات — شروع سے آخر تک مکمل سولر پراجیکٹ گائیڈ
            </h2>
            <div className="space-y-4">
              {SOLAR_PROJECT_DEPARTMENTS.map((dept) => (
                <article
                  key={dept.id}
                  className="rounded-xl border border-slate-300 p-4 space-y-2 pdf-avoid-break"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900">{dept.fullTitleUrdu}</h3>
                    <span className="text-xs font-semibold text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                      {dept.phaseUrdu}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700">{dept.overviewUrdu}</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] bg-slate-50 p-2.5 rounded-lg">
                    {dept.technicalSpecs.map((sp) => (
                      <div key={sp.label}>
                        <strong className="block text-slate-600">{sp.label}</strong>
                        <span className="font-mono-tech text-slate-900">{sp.value}</span>
                      </div>
                    ))}
                  </div>
                  <ul className="text-xs text-slate-700 list-disc list-inside space-y-0.5">
                    {dept.executionSteps.map((s, idx) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ul>
                  <p className="text-xs text-emerald-800 font-semibold">
                    بچت و پائیداری نکتہ: {dept.costAndDurabilityTip}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Chapter 2: Mechanic A-J + Toolkit + Program Codes */}
          <section className="space-y-4 pdf-page-break">
            <h2 className="text-xl font-extrabold border-b-2 border-amber-500 pb-2">
              باب 2: کاریگر مکینک A تا Z فیلڈ گائیڈ، ٹول کٹ اور انورٹر کوڈز
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pdf-avoid-break">
              {MECHANIC_TOOLKIT.map((tool) => (
                <div key={tool.id} className="border border-slate-200 rounded-lg p-2 flex justify-between gap-2">
                  <span className="font-semibold">{tool.nameUrdu}</span>
                  <span className="font-mono-tech text-slate-600">{tool.spec}</span>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              {MECHANIC_ATOZ_STEPS.map((st) => (
                <article key={st.id} className="border border-slate-300 rounded-xl p-3.5 space-y-1.5 pdf-avoid-break">
                  <h3 className="text-sm font-bold">
                    {st.letter}. {st.titleUrdu}
                  </h3>
                  <p className="text-xs text-slate-600">{st.goalUrdu}</p>
                  <ol className="text-xs text-slate-800 list-decimal list-inside space-y-0.5">
                    {st.practicalSteps.map((p, idx) => (
                      <li key={idx}>{p}</li>
                    ))}
                  </ol>
                  <p className="text-[11px] text-red-700 font-semibold">
                    حفاظتی احتیاط: {st.safetyWarningUrdu}
                  </p>
                </article>
              ))}
            </div>

            <div className="pdf-avoid-break">
              <h3 className="text-base font-bold mb-2">اہم انورٹر پروگرام سیٹنگز</h3>
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-300 p-2 text-right">کوڈ</th>
                    <th className="border border-slate-300 p-2 text-right">سیٹنگ</th>
                    <th className="border border-slate-300 p-2 text-right">ٹیوبلر 48V</th>
                    <th className="border border-slate-300 p-2 text-right">لیتھیم 48V</th>
                    <th className="border border-slate-300 p-2 text-right">مقصد</th>
                  </tr>
                </thead>
                <tbody>
                  {INVERTER_PROGRAM_CODES.map((c) => (
                    <tr key={c.code}>
                      <td className="border border-slate-300 p-1.5 font-mono-tech font-bold">{c.code}</td>
                      <td className="border border-slate-300 p-1.5 font-semibold">{c.nameUrdu}</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech">{c.tubular48v}</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech">{c.lithium48v}</td>
                      <td className="border border-slate-300 p-1.5">{c.purposeUrdu}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Chapter 3: Existing House Wiring, Load Separation & Faults */}
          <section className="space-y-4 pdf-page-break">
            <h2 className="text-xl font-extrabold border-b-2 border-amber-500 pb-2">
              باب 3: پرانی وائرنگ چیکنگ، نارمل/ہیوی لوڈ علیحدگی اور فالٹ حل
            </h2>

            <div className="space-y-2">
              {EXISTING_WIRING_CHECKS.map((ck) => (
                <div key={ck.id} className="border border-slate-300 rounded-lg p-3 text-xs space-y-1 pdf-avoid-break">
                  <div className="flex justify-between font-bold">
                    <span>{ck.titleUrdu}</span>
                    <span className="font-mono-tech text-emerald-700">{ck.passCriteria}</span>
                  </div>
                  <p>{ck.testMethodUrdu}</p>
                  <p className="text-red-700">{ck.dangerIfFailed}</p>
                </div>
              ))}
            </div>

            <div className="pdf-avoid-break">
              <h3 className="text-base font-bold mb-2">لوڈ علیحدگی (نارمل بیک اپ بمقابلہ ہیوی لوڈ)</h3>
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-300 p-2 text-right">آلہ</th>
                    <th className="border border-slate-300 p-2 text-right">قسم</th>
                    <th className="border border-slate-300 p-2 text-right">مقررہ پورٹ</th>
                    <th className="border border-slate-300 p-2 text-right">بریکر و تار</th>
                  </tr>
                </thead>
                <tbody>
                  {LOAD_SEPARATION_ITEMS.map((item) => (
                    <tr key={item.id}>
                      <td className="border border-slate-300 p-1.5 font-bold">{item.applianceUrdu}</td>
                      <td className="border border-slate-300 p-1.5">{item.loadClassLabelUrdu}</td>
                      <td className="border border-slate-300 p-1.5">{item.recommendedPort}</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech">{item.breakerAmp} · {item.wireGauge}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-2">
              {EXISTING_WIRING_FAULTS.map((f) => (
                <div key={f.id} className="border border-slate-300 rounded-lg p-3 text-xs space-y-1 pdf-avoid-break">
                  <h4 className="font-bold text-sm">{f.titleUrdu}</h4>
                  <p><strong>علامت:</strong> {f.symptomUrdu}</p>
                  <p><strong>بنیادی وجہ:</strong> {f.rootCauseUrdu}</p>
                  <ol className="list-decimal list-inside">
                    {f.fixSteps.map((s, i) => <li key={i}>{s}</li>)}
                  </ol>
                </div>
              ))}
            </div>

            <div className="pdf-avoid-break">
              <h3 className="text-base font-bold mb-2">Grounding &amp; Lightning Protection (1kW–20kW ارتھنگ راڈ و گیج)</h3>
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-300 p-1.5 text-right">سسٹم</th>
                    <th className="border border-slate-300 p-1.5 text-right">راڈ گہرائی</th>
                    <th className="border border-slate-300 p-1.5 text-right">ارتھ پِٹ تار</th>
                    <th className="border border-slate-300 p-1.5 text-right">لائٹننگ تار</th>
                    <th className="border border-slate-300 p-1.5 text-right">حد مزاحمت</th>
                  </tr>
                </thead>
                <tbody>
                  {GROUNDING_PROTECTION_SPECS.map((g) => (
                    <tr key={g.id}>
                      <td className="border border-slate-300 p-1.5 font-mono-tech font-bold">{g.capacityLabel}</td>
                      <td className="border border-slate-300 p-1.5">{g.rodDepthFt}</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech" dir="ltr">{g.earthWireMm2} ({g.earthWireAwg})</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech" dir="ltr">{g.lightningWireMm2} ({g.lightningWireAwg})</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech" dir="ltr">≤ {g.maxResistanceOhms.toFixed(1)} Ω</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Chapter 4: Ustad Field Lab */}
          <section className="space-y-4 pdf-page-break">
            <h2 className="text-xl font-extrabold border-b-2 border-amber-500 pb-2">
              باب 4: استاد فیلڈ لیب — برانڈ ایرر کوڈز، تار SWG، BMS اور شہر زاویے
            </h2>

            <div className="pdf-avoid-break">
              <h3 className="text-base font-bold mb-2">پاکستانی SWG اور mm² کیبل ایمپیئر چارٹ</h3>
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-300 p-1.5 text-right">mm²</th>
                    <th className="border border-slate-300 p-1.5 text-right">SWG</th>
                    <th className="border border-slate-300 p-1.5 text-right">زیادہ ایمپیئر</th>
                    <th className="border border-slate-300 p-1.5 text-right">بریکر</th>
                    <th className="border border-slate-300 p-1.5 text-right">استعمال</th>
                  </tr>
                </thead>
                <tbody>
                  {WIRE_AMPACITY_TABLE.map((w) => (
                    <tr key={w.id}>
                      <td className="border border-slate-300 p-1.5 font-mono-tech font-bold">{w.metricSize}</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech">{w.imperialSwg}</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech">{w.maxAmps}A</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech">{w.recommendedBreaker}</td>
                      <td className="border border-slate-300 p-1.5">{w.primaryUseUrdu}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-bold">ملٹی برانڈ انورٹر ایرر کوڈز</h3>
              {MULTI_BRAND_ERROR_CODES.map((ec) => (
                <div key={ec.id} className="border border-slate-300 rounded-lg p-3 text-xs space-y-1 pdf-avoid-break">
                  <div className="flex justify-between font-bold">
                    <span>{ec.code} — {ec.titleUrdu}</span>
                    <span className="text-amber-700">{ec.brandLabelUrdu}</span>
                  </div>
                  <p>{ec.meaningUrdu}</p>
                  <p><strong>میٹر ٹیسٹ:</strong> {ec.meterTestUrdu}</p>
                  <ol className="list-decimal list-inside">
                    {ec.fixStepsUrdu.map((st, idx) => <li key={idx}>{st}</li>)}
                  </ol>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BMS_PINOUT_GUIDES.map((bms) => (
                <div key={bms.id} className="border border-slate-300 rounded-lg p-3 text-xs space-y-1 pdf-avoid-break">
                  <h4 className="font-bold">{bms.inverterBrand} + {bms.batteryBrand} ({bms.protocol})</h4>
                  <p className="font-mono-tech">{bms.cableType}</p>
                  {bms.pinMapping.map((pm, idx) => (
                    <p key={idx} className="font-mono-tech text-[11px]">{pm.pin}: {pm.colorT568B} → {pm.signal}</p>
                  ))}
                  <p className="text-red-700">{bms.warningUrdu}</p>
                </div>
              ))}
            </div>

            <div className="pdf-avoid-break">
              <h3 className="text-base font-bold mb-2">پاکستانی شہروں کے پینل زاویے و لوہے کی تفصیل</h3>
              <table className="w-full border-collapse text-xs mb-3">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-300 p-1.5 text-right">شہر</th>
                    <th className="border border-slate-300 p-1.5 text-right">سالانہ</th>
                    <th className="border border-slate-300 p-1.5 text-right">گرمی</th>
                    <th className="border border-slate-300 p-1.5 text-right">سردی</th>
                    <th className="border border-slate-300 p-1.5 text-right">اونچا شیڈ</th>
                  </tr>
                </thead>
                <tbody>
                  {CITY_TILT_ANGLES.map((c) => (
                    <tr key={c.id}>
                      <td className="border border-slate-300 p-1.5 font-bold">{c.cityUrdu}</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech">{c.annualAngle}</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech">{c.summerAngle}</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech">{c.winterAngle}</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech">{c.elevatedShedSafeAngle}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-300 p-1.5 text-right">سیکشن</th>
                    <th className="border border-slate-300 p-1.5 text-right">گیج</th>
                    <th className="border border-slate-300 p-1.5 text-right">اسپین</th>
                    <th className="border border-slate-300 p-1.5 text-right">راڈ / ایمپیئر</th>
                  </tr>
                </thead>
                <tbody>
                  {STEEL_FABRICATION_SPECS.map((s) => (
                    <tr key={s.id}>
                      <td className="border border-slate-300 p-1.5 font-bold">{s.sectionNameUrdu}</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech">{s.gaugeMm}</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech">{s.maxSpanFt}</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech">{s.weldingRodAmp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-2">
              {FIELD_TESTING_PROCEDURES.map((ft) => (
                <div key={ft.id} className="border border-slate-300 rounded-lg p-3 text-xs space-y-1 pdf-avoid-break">
                  <h4 className="font-bold">{ft.titleUrdu} — ({ft.instrumentUrdu})</h4>
                  <p className="font-mono-tech text-emerald-700">مطلوبہ ریڈنگ: {ft.targetReadingUrdu}</p>
                  <ol className="list-decimal list-inside">
                    {ft.stepsUrdu.map((s, i) => <li key={i}>{s}</li>)}
                  </ol>
                </div>
              ))}
            </div>
          </section>

          {/* Chapter 5: All 1-20kW Systems */}
          <section className="space-y-4 pdf-page-break">
            <h2 className="text-xl font-extrabold border-b-2 border-amber-500 pb-2">
              باب 5: 1 کلوواٹ تا 20 کلوواٹ سولر سسٹمز کا مکمل چارٹ
            </h2>
            <div className="space-y-2.5">
              {SYSTEM_TIERS_1_TO_20KW.map((tier) => (
                <div key={tier.id} className="border border-slate-300 rounded-xl p-3 text-xs space-y-1 pdf-avoid-break">
                  <div className="flex flex-wrap justify-between gap-2 font-bold text-sm">
                    <span>{tier.titleUrdu}</span>
                    <span className="font-mono-tech text-amber-800">{tier.dailyUnits} · {tier.monthlyUnits} · {tier.roofAreaSqFt}</span>
                  </div>
                  <p><strong>پینلز:</strong> {tier.panelSpec} · <strong>انورٹر:</strong> {tier.inverterSpec}</p>
                  <p><strong>تاریں:</strong> DC: {tier.dcCable} | AC: {tier.acCable} · <strong>بریکرز:</strong> DC: {tier.dcBreaker} | AC: {tier.acBreaker}</p>
                  <p><strong>بیٹری:</strong> {tier.batterySpec} · <strong>ارتھنگ:</strong> {tier.earthingSpec}</p>
                </div>
              ))}
            </div>

            <div className="pdf-avoid-break pt-3">
              <h3 className="text-base font-bold mb-2">
                پینل واٹ تا وولٹ ترتیب وار گائیڈ لائن (585W تا 750W+)
              </h3>
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-300 p-1.5 text-right">ترتیب / واٹ</th>
                    <th className="border border-slate-300 p-1.5 text-right">Vmp / Voc</th>
                    <th className="border border-slate-300 p-1.5 text-right">سردی Voc (2°C)</th>
                    <th className="border border-slate-300 p-1.5 text-right">Imp / Isc و MPPT</th>
                    <th className="border border-slate-300 p-1.5 text-right">500V / 1000V حد</th>
                    <th className="border border-slate-300 p-1.5 text-right">کیبل و بریکر</th>
                  </tr>
                </thead>
                <tbody>
                  {PANEL_WATT_VOLT_GUIDELINES.map((pg) => (
                    <tr key={pg.id}>
                      <td className="border border-slate-300 p-1.5 font-bold">
                        #{pg.orderRank} · {pg.wattClass}
                      </td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech" dir="ltr">
                        {pg.vmpVocStc}
                      </td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech">{pg.coldVoc2C}</td>
                      <td className="border border-slate-300 p-1.5">
                        <span className="font-mono-tech" dir="ltr">{pg.impIscRange}</span>
                        <span className="block text-[10px] text-slate-600">{pg.minMpptAmpsUrdu}</span>
                      </td>
                      <td className="border border-slate-300 p-1.5 text-[11px]">
                        500V: {pg.maxPanels500V} | 1000V: {pg.maxPanels1000V}
                      </td>
                      <td className="border border-slate-300 p-1.5 text-[11px]">{pg.dcCableAndBreaker}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Chapter 6: Structure, Battery, Inverter, Troubleshooting & Maintenance */}
          <section className="space-y-4 pdf-page-break">
            <h2 className="text-xl font-extrabold border-b-2 border-amber-500 pb-2">
              باب 6: اسٹرکچر، بیٹری چارجنگ، انورٹرز، ٹربل شوٹنگ و دیکھ بھال
            </h2>

            <div className="space-y-2">
              <h3 className="text-base font-bold">اسٹرکچر ڈیزائن</h3>
              {STRUCTURE_GUIDES.map((s) => (
                <div key={s.id} className="border border-slate-300 rounded-lg p-3 text-xs space-y-1 pdf-avoid-break">
                  <p className="font-bold">{s.nameUrdu} ({s.material}) · جھکاؤ: {s.tiltAngle}</p>
                  <p>اینکر: {s.anchorSpec} · ہوا کا دباؤ: {s.windRating}</p>
                </div>
              ))}
            </div>

            <div className="pdf-avoid-break">
              <h3 className="text-base font-bold mb-2">بیٹری وولٹیج اور لائف سائیکل چارٹ</h3>
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-300 p-1.5 text-right">بیٹری</th>
                    <th className="border border-slate-300 p-1.5 text-right">سائیکلز</th>
                    <th className="border border-slate-300 p-1.5 text-right">Bulk (12V)</th>
                    <th className="border border-slate-300 p-1.5 text-right">Float (12V)</th>
                    <th className="border border-slate-300 p-1.5 text-right">DoD</th>
                  </tr>
                </thead>
                <tbody>
                  {BATTERY_GUIDES.map((b) => (
                    <tr key={b.id}>
                      <td className="border border-slate-300 p-1.5 font-bold">{b.nameUrdu}</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech">{b.cycles}</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech">{b.bulkVoltage12V}</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech">{b.floatVoltage12V}</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech">{b.dod}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-bold">انورٹر کی اقسام</h3>
              {INVERTER_GUIDES.map((inv) => (
                <div key={inv.id} className="border border-slate-300 rounded-lg p-3 text-xs pdf-avoid-break">
                  <p className="font-bold">{inv.nameUrdu} ({inv.typeCode}) · {inv.efficiency}</p>
                  <p>{inv.mpptNote} · نیٹ میٹرنگ: {inv.netMetering}</p>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-bold">عام ٹربل شوٹنگ اور دیکھ بھال</h3>
              {TROUBLESHOOTING_ITEMS.map((t) => (
                <div key={t.id} className="border border-slate-300 rounded-lg p-3 text-xs space-y-1 pdf-avoid-break">
                  <p className="font-bold">{t.faultTitle} ({t.errorCodes})</p>
                  <p>{t.symptoms}</p>
                </div>
              ))}
              {MAINTENANCE_TASKS.map((m) => (
                <div key={m.id} className="border border-slate-200 rounded-lg p-2.5 text-xs pdf-avoid-break">
                  <strong>{m.title} ({m.intervalUrdu}):</strong> {m.detail}
                </div>
              ))}
            </div>
          </section>

          {/* Saved Estimates if available */}
          {savedEstimates.length > 0 && (
            <section className="space-y-2 pdf-avoid-break">
              <h2 className="text-lg font-extrabold border-b-2 border-amber-500 pb-1">
                صارف کے محفوظ کردہ لاگت تخمینے ({savedEstimates.length})
              </h2>
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-300 p-1.5 text-right">تفصیل</th>
                    <th className="border border-slate-300 p-1.5 text-right">سسٹم</th>
                    <th className="border border-slate-300 p-1.5 text-right">کل لاگت</th>
                    <th className="border border-slate-300 p-1.5 text-right">تاریخ</th>
                  </tr>
                </thead>
                <tbody>
                  {savedEstimates.map((e) => (
                    <tr key={e.id}>
                      <td className="border border-slate-300 p-1.5">{e.note}</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech">{e.systemKw}kW ({e.systemType})</td>
                      <td className="border border-slate-300 p-1.5 font-mono-tech">{Math.round(e.totalCostPkr).toLocaleString('en-US')} روپے</td>
                      <td className="border border-slate-300 p-1.5">{e.createdAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

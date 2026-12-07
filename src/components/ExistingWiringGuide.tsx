import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Cable,
  CheckSquare,
  Square,
  AlertTriangle,
  ShieldAlert,
  Split,
  Wrench,
  RotateCcw,
  Zap,
  Info,
  Download,
  Check,
  ChevronDown,
  ChevronUp,
  Table2,
  X,
  Home,
  Sun,
  Printer,
  Lock,
  ShieldCheck,
  Calculator,
  GitBranch,
  Activity,
  Compass,
  TrendingUp,
  FileText,
  Gauge,
  CheckCircle2,
} from 'lucide-react';
import {
  EXISTING_WIRING_CHECKS,
  EXISTING_WIRING_FAULTS,
  LOAD_SEPARATION_ITEMS,
  CITY_TILT_ANGLES,
  GROUNDING_PROTECTION_SPECS,
} from '../data/solarData';

interface ExistingWiringGuideProps {
  activeTab: 'audit' | 'separation' | 'faults';
  onChangeTab: (tab: 'audit' | 'separation' | 'faults') => void;
  checkedAudit: Record<string, boolean>;
  onToggleAudit: (id: string) => void;
  onResetAudit: () => void;
}

type TopologyMode = 'single' | 'three';
type PathHighlight = 'all' | 'phase' | 'neutral' | 'backup' | 'earth';
type InspectNode = 'meter' | 'inverter' | 'heavy' | 'backupdb' | 'earth' | 'subpanel';

interface NodeDetail {
  titleUrdu: string;
  specSingle: string;
  specThree: string;
  ruleUrdu: string;
}

const NODE_DETAILS: Record<InspectNode, NodeDetail> = {
  meter: {
    titleUrdu: 'واپڈا میٹر، مین بریکر اور CT کوائل',
    specSingle: '63A 2-Pole MCB + VA Voltage Protector + 1× CT Coil (Grid Wire پر تیر کی سمت)',
    specThree: '63A–100A 4-Pole MCCB + 3-Phase Voltage/Phase Failure Guard + 3× CT Coils (L1, L2, L3)',
    ruleUrdu:
      'گرین میٹر لگنے سے پہلے Zero-Export CT لازمی آن رکھیں تاکہ ریورس یونٹس پرانے میٹر پر بل نہ بن جائیں۔',
  },
  inverter: {
    titleUrdu: 'ہائبرڈ سولر انورٹر (Grid In + Backup Out)',
    specSingle: '1kW–8kW Single-Phase (230V L+N) · DC SPD 500V/600V + 4mm²/6mm² سولر تار',
    specThree: '10kW–20kW Three-Phase (400V L1+L2+L3+N) · DC SPD 1000V + 4-Core 10–16mm² AC تار',
    ruleUrdu:
      'انورٹر کے AC Grid Input اور Backup Output نیوٹرل کو باہر DB باکس میں آپس میں ہرگز شارٹ نہ کریں۔',
  },
  heavy: {
    titleUrdu: 'ہیوی / اسمارٹ لوڈ بس بار (AC، موٹر، استری)',
    specSingle: '20A–32A MCB · 7/44 (4mm²/6mm²) الگ فیز اور الگ Main WAPDA Neutral (N1)',
    specThree: 'تینوں فیز (L1, L2, L3) پر برابر تقسیم · 4-Pole/3-Pole MCB · 3-Phase موٹر یا انورٹر AC',
    ruleUrdu:
      'ہیوی لوڈ ہمیشہ Main WAPDA Neutral (N1) پر رہے گا تاکہ رات کو بیٹری یا بیک اپ RCCB پر بوجھ نہ پڑے۔',
  },
  backupdb: {
    titleUrdu: 'آئسولیٹڈ بیک اپ سب ڈی بی (Backup Sub-DB)',
    specSingle: '2-Pole 30mA RCCB + 1-0-2 Bypass Switch + علیحدہ Backup Neutral Bar (N2)',
    specThree: '4-Pole 30mA RCCB + 4-Pole 1-0-2 Changeover + تینوں فیز پر الگ Backup Neutral Bar (N2)',
    ruleUrdu:
      'پرانے گھر کی سنگل وائر UPS والی تار میں ہر کمرے کا لائٹ/پنکھا فیز چیک کر کے الگ N2 نیوٹرل بار سے جوڑیں ورنہ RCCB ٹرپ ہوگا۔',
  },
  earth: {
    titleUrdu: 'ارتھنگ پِٹس اور سرج پروٹیکشن (Earthing < 2Ω)',
    specSingle: '2 الگ ارتھ بور (DC Frame + AC/Inverter) · 6mm² Green/Yellow کاپر تار',
    specThree: '3 الگ ارتھ بور (DC + AC + Lightning Arrestor 15 فٹ دور) · < 2Ω مزاحمت لازمی',
    ruleUrdu:
      'نیوٹرل اور ارتھ کے درمیان وولٹیج 2V AC سے کم ہونے چاہئیں؛ ارتھنگ کے بغیر ہائی وولٹیج 3-Phase انورٹر خطرے میں رہتا ہے۔',
  },
  subpanel: {
    titleUrdu: 'ثانوی برانچ ذیلی پینل (Secondary Branch Sub-Panel)',
    specSingle: '25A 2P Feeder MCB (مین Backup DB سے) + 30mA 2P RCCB + 3-Core 4mm² (12 AWG) تار',
    specThree: '25A–32A 4P Feeder MCB + 4P 30mA RCCB + 4-Core 4mm²/6mm² + الگ N2 سب بس بار',
    ruleUrdu:
      'اوپری منزل یا گیسٹ ونگ کے سب پینل میں مین انورٹر کا N2 نیوٹرل ہی آگے لے جائیں، نیچے کی گرڈ N1 کے ساتھ ہرگز مت ملائیں۔',
  },
};

interface WireGaugeRow {
  circuitUrdu: string;
  mm2: string;
  awg: string;
  ampBreaker: string;
  noteUrdu: string;
}

const WIRE_GAUGE_SPECS: Record<TopologyMode, WireGaugeRow[]> = {
  single: [
    {
      circuitUrdu: 'مین واپڈا میٹر ↔ انورٹر AC Grid In (3kW–5kW)',
      mm2: '6 mm² (7/044 Cu)',
      awg: '10 AWG',
      ampBreaker: '32A–40A 2P MCB',
      noteUrdu: 'زیادہ سے زیادہ 25–30 میٹر فاصلے تک کم وولٹیج ڈراپ',
    },
    {
      circuitUrdu: 'مین واپڈا میٹر ↔ انورٹر AC Grid In (6kW–8kW)',
      mm2: '10 mm² (7/052 Cu)',
      awg: '8 AWG',
      ampBreaker: '50A–63A 2P MCB',
      noteUrdu: '6kW–8kW فل لوڈ پر گرم ہونے سے بچاؤ کے لیے خالص کاپر',
    },
    {
      circuitUrdu: 'انورٹر Backup Out ↔ بیک اپ Sub-DB (الگ N2)',
      mm2: '4 mm² – 6 mm²',
      awg: '12 – 10 AWG',
      ampBreaker: '25A–32A 2P 30mA RCCB',
      noteUrdu: 'N2 نیوٹرل کو مین واپڈا N1 سے مکمل الگ رکھیں',
    },
    {
      circuitUrdu: 'ہیوی / اسمارٹ لوڈ بس بار (1.5T AC / واٹر پمپ)',
      mm2: '4 mm² (7/036 Cu)',
      awg: '12 AWG',
      ampBreaker: '20A–25A 1P/2P MCB',
      noteUrdu: 'فیز اور Main N1 دونوں الگ کھینچیں',
    },
    {
      circuitUrdu: 'سولر پینل PV DC اسٹرنگ (600V تک)',
      mm2: '4 mm² – 6 mm² (Solar XLPO)',
      awg: '12 – 10 AWG',
      ampBreaker: '16A–20A DC MCB + SPD',
      noteUrdu: 'ڈبل انسولیٹڈ TUV کاپر تار استعمال کریں',
    },
    {
      circuitUrdu: '48V بیٹری بینک ↔ ہائبرڈ انورٹر',
      mm2: '25 mm² – 35 mm²',
      awg: '4 – 2 AWG',
      ampBreaker: '125A–160A DC Fuse/MCCB',
      noteUrdu: 'تار کی لمبائی 2 میٹر سے کم اور دونوں برابر رکھیں',
    },
    {
      circuitUrdu: 'AC + DC ارتھنگ پِٹ بانڈنگ (2 الگ بور)',
      mm2: '6 mm² (Green/Yellow)',
      awg: '10 AWG',
      ampBreaker: 'Earthing < 2 Ω',
      noteUrdu: 'انورٹر باڈی، پینل فریم اور AC/DC SPD جوڑیں',
    },
  ],
  three: [
    {
      circuitUrdu: '3-فیز میٹر ↔ ہائبرڈ انورٹر Grid In (10kW–15kW)',
      mm2: '6 mm² – 10 mm² (4/5-Core)',
      awg: '10 – 8 AWG',
      ampBreaker: '40A–63A 4P MCCB',
      noteUrdu: 'L1 (سرخ), L2 (پیلا), L3 (نیلا) اور Main N1 برابر گیج',
    },
    {
      circuitUrdu: '3-فیز میٹر ↔ ہائبرڈ انورٹر Grid In (20kW)',
      mm2: '16 mm² (4/5-Core Cu)',
      awg: '6 AWG',
      ampBreaker: '63A–80A 4P MCCB',
      noteUrdu: 'طویل کیبل رن پر 16mm² سے وولٹیج ڈراپ <1.5% رہتا ہے',
    },
    {
      circuitUrdu: 'انورٹر Backup Out ↔ 3P بیک اپ Sub-DB (N2)',
      mm2: '6 mm² – 10 mm²',
      awg: '10 – 8 AWG',
      ampBreaker: '40A 4P 30mA RCCB',
      noteUrdu: 'تینوں فیز پر کمروں کا لوڈ برابر تقسیم کریں + الگ N2',
    },
    {
      circuitUrdu: '3-فیز ہیوی لوڈ بس بار (موٹریں / متعدد ACs)',
      mm2: '4 mm² – 6 mm²',
      awg: '12 – 10 AWG',
      ampBreaker: '20A–32A 3P/4P MCB',
      noteUrdu: 'فیز امبیلنس سے بچنے کے لیے 3P یا متوازن 1P تقسیم',
    },
    {
      circuitUrdu: 'ہائی وولٹیج PV DC اسٹرنگز (1000V DC تک)',
      mm2: '6 mm² (TUV Solar DC)',
      awg: '10 AWG',
      ampBreaker: '16A–25A 1000V DC MCB',
      noteUrdu: 'کنڈوٹ پائپ میں مثبت (+) و منفی (-) کیبل محفوظ رکھیں',
    },
    {
      circuitUrdu: 'بیٹری بینک (48V ڈبل رَن یا HV لیتھیم)',
      mm2: '35 mm² – 50 mm² (یا HV 10 mm²)',
      awg: '2 – 1/0 AWG (HV: 8 AWG)',
      ampBreaker: '160A–250A DC MCCB',
      noteUrdu: 'ہائی وولٹیج (200V–400V) بیٹری کے لیے 8 AWG HV کیبل کافی ہے',
    },
    {
      circuitUrdu: 'ارتھنگ و لائٹننگ اریسٹر (3 الگ ارتھ بور)',
      mm2: '10 mm² – 16 mm²',
      awg: '8 – 6 AWG',
      ampBreaker: 'Earthing < 2 Ω',
      noteUrdu: 'LA ارتھ بور کو انورٹر/AC ارتھ سے کم از کم 15 فٹ دور رکھیں',
    },
  ],
};

type WiringArchitecture = 'standard' | 'optimized';
type HoveredPathKey = 'phase' | 'neutral' | 'backup' | 'earth' | 'subpanel';

interface PathTooltipInfo {
  titleUrdu: string;
  voltageTag: string;
  standardFlowUrdu: string;
  optimizedFlowUrdu: string;
}

const getPathTooltipData = (
  key: HoveredPathKey,
  isThree: boolean
): PathTooltipInfo => {
  switch (key) {
    case 'phase':
      return {
        titleUrdu: 'لائیو فیز وولٹیج فلو (Phase Conductor Flow)',
        voltageTag: isThree ? '400V L-L · 230V L-N' : '230V AC Live (L)',
        standardFlowUrdu: `واپڈا میٹر سے تمام ${isThree ? '400V / 230V' : '230V'} کرنٹ سیدھا ایک ہی مین DB میں آتا ہے اور ہیوی AC/موٹر و پنکھوں کو بغیر CT یا سولر شیئرنگ کے چلاتا ہے۔`,
        optimizedFlowUrdu: `CT کوائل گرڈ فیز کی سمت ناپتی ہے؛ سولر انورٹر ${isThree ? 'L1/L2/L3 فیزز' : 'لائیو فیز'} پر ہیوی لوڈ کو گرڈ/سولر شیئرنگ اور بیک اپ لوڈ کو الگ محفوظ پاتھ سے سپلائی کرتا ہے۔`,
      };
    case 'neutral':
      return {
        titleUrdu: 'نیوٹرل واپسی وولٹیج فلو (Neutral Return Path)',
        voltageTag: 'N1 ≠ N2 · 0V–2V Ref',
        standardFlowUrdu:
          'تمام ہیوی اور نارمل آلات ایک ہی مشترکہ نیوٹرل (Shared N) پر واپس آتے ہیں؛ سولر لگانے پر بیک فیڈ وولٹیج اور RCCB ٹرپنگ ہوتی ہے۔',
        optimizedFlowUrdu:
          'واپڈا نیوٹرل (N1) اور بیک اپ نیوٹرل (N2) مکمل الگ رہتے ہیں، جس سے فلوٹنگ وولٹیج صفر اور 30mA RCCB محفوظ رہتا ہے۔',
      };
    case 'backup':
      return {
        titleUrdu: 'سولر / بیٹری بیک اپ وولٹیج فلو (Backup Output)',
        voltageTag: isThree ? '400V/230V Pure Sine' : '230V Regulated Sine',
        standardFlowUrdu:
          'اس موڈ میں الگ بیک اپ وولٹیج پاتھ یا 1-0-2 بائی پاس نہیں ہوتا؛ واپڈا بند ہونے پر پورا گھر اندھیرے میں چلا جاتا ہے۔',
        optimizedFlowUrdu: `گرڈ فیل ہونے پر بھی انورٹر 10ms میں بیٹری/PV سے خالص ${isThree ? '400V 3-Phase' : '230V'} ریگولیٹڈ سائن ویو بیک اپ Sub-DB کے ذریعے نارمل لوڈز کو جاری رکھتا ہے۔`,
      };
    case 'earth':
      return {
        titleUrdu: 'ارتھنگ و سرج وولٹیج ریفرنس (Earthing < 2Ω)',
        voltageTag: 'N-E < 2V AC · R < 2Ω',
        standardFlowUrdu:
          'پرانی وائرنگ میں عموماً ارتھ بور نہیں ہوتا، جس سے باڈی میں لیکیج وولٹیج (15V–50V) اور ہائی سرج سے انورٹر کو خطرہ رہتا ہے۔',
        optimizedFlowUrdu:
          'DC فریم، انورٹر اور AC SPD کو 2Ω سے کم ارتھ پِٹ سے جوڑنے پر N-E وولٹیج < 2V رہتا ہے اور سرج وولٹیج زمین میں جذب ہو جاتا ہے۔',
      };
    case 'subpanel':
      return {
        titleUrdu: 'ثانوی برانچ سب پینل فیڈر فلو (Sub-Panel Feeder)',
        voltageTag: isThree ? '400V 4P Feeder' : '230V 2P Feeder',
        standardFlowUrdu:
          'اوپری منزل یا الگ برانچ کو مین DB سے بغیر علیحدہ فیڈر بریکر، RCCB یا N2 آئسولیشن کے جوڑا جاتا ہے جس سے وولٹیج ڈراپ اور لیکیج ٹرپ ہوتا ہے۔',
        optimizedFlowUrdu: `مین انورٹر ڈسٹری بیوشن (Backup Sub-DB) سے الگ ${isThree ? '25A 4P' : '25A 2P'} فیڈر MCB، N2 سب بس بار اور لوکل 30mA RCCB کے ذریعے ثانوی برانچ سرکٹ کو محفوظ سپلائی ملتی ہے۔`,
      };
  }
};

const STANDARD_BREAKER_RATINGS = [6, 10, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125] as const;

interface BreakerCalcResult {
  loadAmps: number;
  designAmps: number;
  breakerRating: number;
  breakerType: string;
  polesLabel: string;
  rccbLabel: string;
  cableMm2: string;
  cableAwg: string;
}

const calculateBreakerRecommendation = (
  kw: number,
  topology: TopologyMode
): BreakerCalcResult => {
  const safeKw = Math.max(0.5, Math.min(50, Number.isFinite(kw) ? kw : 5));
  const isThreePhase = topology === 'three';
  const loadAmps = isThreePhase
    ? (safeKw * 1000) / (400 * Math.sqrt(3))
    : (safeKw * 1000) / 230;
  const designAmps = loadAmps * 1.25;

  const breakerRating =
    STANDARD_BREAKER_RATINGS.find((rating) => rating >= designAmps) ?? 125;

  const breakerType =
    breakerRating >= 63 || (isThreePhase && breakerRating >= 50)
      ? 'MCCB (Industrial Trip)'
      : 'MCB (C-Curve)';

  const polesLabel = isThreePhase ? '4-Pole (L1+L2+L3+N)' : '2-Pole (L+N)';
  const rccbLabel = `${breakerRating <= 40 ? Math.max(25, breakerRating) : 63}A ${
    isThreePhase ? '4P' : '2P'
  } 30mA RCCB`;

  let cableMm2 = '4 mm²';
  let cableAwg = '12 AWG';
  if (breakerRating > 80) {
    cableMm2 = '35 mm²';
    cableAwg = '2 AWG';
  } else if (breakerRating > 63) {
    cableMm2 = '25 mm²';
    cableAwg = '4 AWG';
  } else if (breakerRating > 40) {
    cableMm2 = '16 mm²';
    cableAwg = '6 AWG';
  } else if (breakerRating > 32) {
    cableMm2 = '10 mm²';
    cableAwg = '8 AWG';
  } else if (breakerRating > 20) {
    cableMm2 = '6 mm²';
    cableAwg = '10 AWG';
  }

  return {
    loadAmps,
    designAmps,
    breakerRating,
    breakerType,
    polesLabel,
    rccbLabel,
    cableMm2,
    cableAwg,
  };
};

interface WireGaugeOption {
  mm2: number;
  awg: string;
  label: string;
}

const WIRE_GAUGE_OPTIONS: WireGaugeOption[] = [
  { mm2: 2.5, awg: '14 AWG', label: '2.5 mm² (14 AWG)' },
  { mm2: 4, awg: '12 AWG', label: '4 mm² (12 AWG)' },
  { mm2: 6, awg: '10 AWG', label: '6 mm² (10 AWG)' },
  { mm2: 10, awg: '8 AWG', label: '10 mm² (8 AWG)' },
  { mm2: 16, awg: '6 AWG', label: '16 mm² (6 AWG)' },
  { mm2: 25, awg: '4 AWG', label: '25 mm² (4 AWG)' },
  { mm2: 35, awg: '2 AWG', label: '35 mm² (2 AWG)' },
];

interface VoltageDropResult {
  voltageNominal: number;
  loadAmps: number;
  dropVolts: number;
  dropPercent: number;
  endVoltage: number;
  status: 'optimal' | 'warning' | 'critical';
  recommendedOption: WireGaugeOption | null;
}

const COPPER_RESISTIVITY = 0.0185; // Ohm*mm2/m at ~35-40C operating temp

const calculateVoltageDrop = (
  kw: number,
  lengthM: number,
  gaugeMm2: number,
  topology: TopologyMode
): VoltageDropResult => {
  const safeKw = Math.max(0.5, Math.min(50, Number.isFinite(kw) ? kw : 5));
  const safeLen = Math.max(0, Math.min(500, Number.isFinite(lengthM) ? lengthM : 0));
  const isThreePhase = topology === 'three';
  const voltageNominal = isThreePhase ? 400 : 230;
  const loadAmps = isThreePhase
    ? (safeKw * 1000) / (400 * Math.sqrt(3))
    : (safeKw * 1000) / 230;

  const computeDrop = (areaMm2: number) => {
    const volts = isThreePhase
      ? (Math.sqrt(3) * safeLen * loadAmps * COPPER_RESISTIVITY) / areaMm2
      : (2 * safeLen * loadAmps * COPPER_RESISTIVITY) / areaMm2;
    return {
      volts,
      pct: (volts / voltageNominal) * 100,
    };
  };

  const current = computeDrop(gaugeMm2);
  const status: VoltageDropResult['status'] =
    current.pct > 5 ? 'critical' : current.pct > 3 ? 'warning' : 'optimal';

  const recommendedOption =
    status === 'optimal'
      ? null
      : WIRE_GAUGE_OPTIONS.find((opt) => computeDrop(opt.mm2).pct <= 3) ??
        WIRE_GAUGE_OPTIONS[WIRE_GAUGE_OPTIONS.length - 1];

  return {
    voltageNominal,
    loadAmps,
    dropVolts: current.volts,
    dropPercent: current.pct,
    endVoltage: Math.max(0, voltageNominal - current.volts),
    status,
    recommendedOption,
  };
};

interface InteractiveWiringTopologyProps {
  topology: TopologyMode;
  onChangeTopology: (mode: TopologyMode) => void;
  wiringLayout: WiringArchitecture;
  onChangeWiringLayout: React.Dispatch<React.SetStateAction<WiringArchitecture>>;
  calcPowerKw: number;
  onChangeCalcPowerKw: (kw: number) => void;
  cableLengthInput: string;
  onChangeCableLengthInput: (val: string) => void;
  selectedGaugeMm2: number;
  onChangeSelectedGaugeMm2: (mm2: number) => void;
}

const InteractiveWiringTopologySVG: React.FC<InteractiveWiringTopologyProps> = ({
  topology,
  onChangeTopology,
  wiringLayout,
  onChangeWiringLayout,
  calcPowerKw,
  onChangeCalcPowerKw,
  cableLengthInput,
  onChangeCableLengthInput,
  selectedGaugeMm2,
  onChangeSelectedGaugeMm2,
}) => {
  const [pathFilter, setPathFilter] = useState<PathHighlight>('all');
  const [selectedNode, setSelectedNode] = useState<InspectNode>('backupdb');
  const [showSubPanel, setShowSubPanel] = useState(false);
  const [showSubPanelTooltip, setShowSubPanelTooltip] = useState(false);
  const [showCurrentFlow, setShowCurrentFlow] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<{
    key: HoveredPathKey;
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);
  const [showSpecs, setShowSpecs] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const diagramContainerRef = useRef<HTMLDivElement | null>(null);

  const isThree = topology === 'three';
  const isOptimized = wiringLayout === 'optimized';
  const svgHeight = showSubPanel ? 420 : 320;
  const activeDetail = NODE_DETAILS[selectedNode];

  const getOpacity = (target: Exclude<PathHighlight, 'all'>) =>
    pathFilter === 'all' || pathFilter === target ? 1 : 0.16;

  const isEmphasized = (target: Exclude<PathHighlight, 'all'>) =>
    pathFilter === target || hoveredPath?.key === target;

  const handlePathHover = (key: HoveredPathKey, e: React.MouseEvent<SVGGElement>) => {
    const container = diagramContainerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    setHoveredPath({
      key,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      width: rect.width,
      height: rect.height,
    });
  };

  const clearPathHover = () => setHoveredPath(null);

  const handleDownloadDiagram = async () => {
    const svgEl = svgRef.current;
    if (!svgEl || isExporting) return;

    setIsExporting(true);
    try {
      const exportWidth = 1520;
      const exportHeight = showSubPanel ? 840 : 640;

      const clonedSvg = svgEl.cloneNode(true) as SVGSVGElement;
      clonedSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      clonedSvg.setAttribute('width', String(exportWidth));
      clonedSvg.setAttribute('height', String(exportHeight));
      clonedSvg.setAttribute('viewBox', `0 0 760 ${svgHeight}`);
      clonedSvg.style.fontFamily =
        "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', 'Noto Sans Arabic', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";

      const serializer = new XMLSerializer();
      const svgString = serializer.serializeToString(clonedSvg);
      const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const svgUrl = URL.createObjectURL(svgBlob);

      const img = new Image();
      img.decoding = 'async';

      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('SVG render failed'));
        img.src = svgUrl;
      });

      const canvas = document.createElement('canvas');
      canvas.width = exportWidth;
      canvas.height = exportHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        URL.revokeObjectURL(svgUrl);
        throw new Error('Canvas context unavailable');
      }

      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, exportWidth, exportHeight);
      ctx.drawImage(img, 0, 0, exportWidth, exportHeight);
      URL.revokeObjectURL(svgUrl);

      const pngBlob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((blob) => resolve(blob), 'image/png')
      );
      if (!pngBlob) throw new Error('PNG encoding failed');

      const pngUrl = URL.createObjectURL(pngBlob);
      const link = document.createElement('a');
      link.href = pngUrl;
      link.download = `solar-wiring-${wiringLayout}-${topology}-phase-${pathFilter}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(pngUrl), 1000);

      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 2500);
    } catch {
      // Fallback: nothing crashes if canvas export is blocked
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-6 space-y-4">
      {/* Top Interactive Controls: Topology Toggle + Path Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
            <span>انٹرایکٹو وائرنگ ٹوپولوجی (سنگل فیز بمقابلہ تھری فیز)</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            نیچے بٹن سے سنگل فیز یا تھری فیز منتخب کریں اور کسی بھی پاتھ یا باکس پر کلک کر کے کنکشن دیکھیں
          </p>
        </div>

        {/* Single-Phase vs Three-Phase Switch */}
        <div
          role="group"
          aria-label="فیز ٹوپولوجی منتخب کریں"
          className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 self-start"
        >
          <button
            type="button"
            onClick={() => onChangeTopology('single')}
            aria-pressed={topology === 'single'}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
              topology === 'single'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            سنگل فیز (230V · L+N)
          </button>
          <button
            type="button"
            onClick={() => onChangeTopology('three')}
            aria-pressed={topology === 'three'}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
              topology === 'three'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            تھری فیز (400V · L1/L2/L3+N)
          </button>
        </div>
      </div>

      {/* Layout Mode Visual Toggle Switch: Standard Home Wiring vs Optimized Solar-Integrated */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            dir="ltr"
            role="switch"
            aria-checked={isOptimized}
            aria-label="Toggle Standard vs Optimized Solar-Integrated Wiring Layout"
            onClick={() => onChangeWiringLayout((prev) => (prev === 'optimized' ? 'standard' : 'optimized'))}
            className={`relative inline-flex h-7 w-14 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
              isOptimized ? 'bg-emerald-600' : 'bg-slate-500 dark:bg-slate-600'
            }`}
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-transform duration-300 ${
                isOptimized ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>

          <div
            role="group"
            aria-label="وائرنگ لے آؤٹ موڈ منتخب کریں"
            className="inline-flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => onChangeWiringLayout('standard')}
              aria-pressed={!isOptimized}
              className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-all ${
                !isOptimized
                  ? 'bg-slate-800 dark:bg-slate-700 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Home className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Standard</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeWiringLayout('optimized')}
              aria-pressed={isOptimized}
              className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-all ${
                isOptimized
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Sun className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Optimized Solar-Integrated</span>
            </button>
          </div>
        </div>

        <p className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
          {isOptimized
            ? 'سولر انورٹر + الگ N1/N2 نیوٹرل + بیک اپ RCCB اور ارتھنگ پاتھ فعال'
            : 'پرانی عام وائرنگ: تمام لوڈ ایک ہی مین DB اور مشترکہ نیوٹرل پر چل رہے ہیں'}
        </p>
      </div>

      {/* Connection Path Filter Bar + Add Sub-Panel Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 ml-1">
            کنکشن پاتھ دیکھیں:
          </span>
          {([
            { id: 'all', label: 'تمام تاریں' },
            { id: 'phase', label: isThree ? 'لائیو فیز (L1 / L2 / L3)' : 'لائیو فیز (L)' },
            { id: 'neutral', label: 'نیوٹرل آئسولیشن (N1 ≠ N2)' },
            { id: 'backup', label: 'بیک اپ و 1-0-2 بائی پاس' },
            { id: 'earth', label: 'ارتھنگ پِٹ (< 2Ω)' },
          ] as const).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPathFilter(p.id)}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                pathFilter === p.id
                  ? 'bg-slate-900 dark:bg-amber-600 text-white border-slate-900 dark:border-amber-500'
                  : 'bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-500'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            id="visualize-current-flow-btn"
            onClick={() => setShowCurrentFlow((prev) => !prev)}
            aria-pressed={showCurrentFlow}
            className={`min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition-all shrink-0 ${
              showCurrentFlow
                ? 'bg-amber-600 text-white border-amber-500 shadow-xs'
                : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/50'
            }`}
          >
            <Activity
              className={`w-3.5 h-3.5 shrink-0 ${showCurrentFlow ? 'animate-pulse' : ''}`}
              aria-hidden="true"
            />
            <span>{showCurrentFlow ? 'Current Flow Active' : 'Visualize Current Flow'}</span>
          </button>

          <div
            className="relative inline-flex items-center gap-1 shrink-0"
            onMouseEnter={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const isLeftHalf = rect.left + rect.width / 2 < window.innerWidth / 2;
              e.currentTarget.dataset.tipAlign = isLeftHalf ? 'left' : 'right';
              setShowSubPanelTooltip(true);
            }}
            onMouseLeave={() => setShowSubPanelTooltip(false)}
          >
          <button
            type="button"
            onClick={() => {
              setShowSubPanel((prev) => {
                const next = !prev;
                if (next) setSelectedNode('subpanel');
                else if (selectedNode === 'subpanel') setSelectedNode('backupdb');
                return next;
              });
            }}
            onFocus={(e) => {
              const parent = e.currentTarget.parentElement;
              if (parent) {
                const rect = parent.getBoundingClientRect();
                parent.dataset.tipAlign =
                  rect.left + rect.width / 2 < window.innerWidth / 2 ? 'left' : 'right';
              }
              setShowSubPanelTooltip(true);
            }}
            onBlur={() => setShowSubPanelTooltip(false)}
            aria-pressed={showSubPanel}
            aria-describedby={showSubPanelTooltip ? 'subpanel-load-balancing-tooltip' : undefined}
            className={`min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition-all shrink-0 ${
              showSubPanel
                ? 'bg-sky-600 text-white border-sky-500 shadow-xs'
                : 'bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 border-sky-300 dark:border-sky-800 hover:bg-sky-100 dark:hover:bg-sky-900/50'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{showSubPanel ? 'Sub-Panel Active (Hide)' : 'Add Sub-Panel'}</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              const parent = e.currentTarget.parentElement;
              if (parent) {
                const rect = parent.getBoundingClientRect();
                parent.dataset.tipAlign =
                  rect.left + rect.width / 2 < window.innerWidth / 2 ? 'left' : 'right';
              }
              setShowSubPanelTooltip((prev) => !prev);
            }}
            onFocus={(e) => {
              const parent = e.currentTarget.parentElement;
              if (parent) {
                const rect = parent.getBoundingClientRect();
                parent.dataset.tipAlign =
                  rect.left + rect.width / 2 < window.innerWidth / 2 ? 'left' : 'right';
              }
              setShowSubPanelTooltip(true);
            }}
            onBlur={() => setShowSubPanelTooltip(false)}
            aria-label="Dynamic Load Balancing explanation"
            aria-expanded={showSubPanelTooltip}
            className="min-h-[36px] w-8 inline-flex items-center justify-center rounded-xl border border-sky-300 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/50 transition-colors"
            title="Dynamic Load Balancing"
          >
            <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </button>

          {showSubPanelTooltip && (
            <div
              id="subpanel-load-balancing-tooltip"
              role="tooltip"
              className="absolute left-0 [[data-tip-align='right']>&]:left-auto [[data-tip-align='right']>&]:right-0 top-full mt-2 z-30 w-80 max-w-[calc(100vw-2.5rem)] rounded-xl border border-sky-500/40 bg-slate-900/95 backdrop-blur-md text-slate-100 p-3.5 shadow-2xl space-y-2.5 text-right pointer-events-none"
            >
              <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
                <span className="text-xs font-bold text-sky-300 leading-snug">
                  فیز ان بیلنس سے بچاؤ (Load Balancing)
                </span>
                <span
                  dir="ltr"
                  className="text-[10px] font-mono-tech font-bold px-2 py-0.5 rounded bg-sky-950 text-sky-300 border border-sky-700/60 shrink-0"
                >
                  Dynamic Load Balancing
                </span>
              </div>

              <p className="text-[11px] leading-relaxed text-slate-200">
                بھاری گھریلو آلات (AC، واٹر پمپ، استری، گیزر) کو کسی ایک فیز پر جمع کرنے کے بجائے انورٹر کے تینوں آؤٹ پٹ فیزز (<span dir="ltr" className="font-mono-tech text-amber-300">L1 / L2 / L3</span>) اور ذیلی پینل پر برابر تقسیم کریں تاکہ <strong className="text-amber-300">Phase Unbalance</strong>، فیز ٹرپنگ اور نیوٹرل کرنٹ سے بچا جا سکے۔
              </p>

              <div className="rounded-lg bg-slate-950/80 border border-slate-800 p-2 space-y-1 text-[10.5px]">
                <div className="flex items-center justify-between gap-2">
                  <span dir="ltr" className="font-mono-tech font-bold text-rose-400">L1 Phase</span>
                  <span className="text-slate-300">لاؤنج 1.5T انورٹر AC + مین لائٹنگ</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span dir="ltr" className="font-mono-tech font-bold text-amber-400">L2 Phase</span>
                  <span className="text-slate-300">واٹر پمپ / موٹر + کچن مائیکروویو</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span dir="ltr" className="font-mono-tech font-bold text-sky-400">L3 Phase</span>
                  <span className="text-slate-300">بیڈروم AC / استری + ثانوی Sub-Panel</span>
                </div>
              </div>

              <p className="text-[10.5px] leading-relaxed text-emerald-300 bg-emerald-950/40 border border-emerald-700/40 rounded-lg px-2 py-1.5">
                {isThree
                  ? 'اصول: ہر فیز کے درمیان لوڈ کا فرق 15–20% سے کم رکھیں اور سب پینل کو سب سے کم لوڈ والے فیز سے فیڈ دیں۔'
                  : 'نوٹ: تھری فیز (L1/L2/L3) سسٹم میں بھاری لوڈ تینوں فیزز پر بانٹیں؛ سنگل فیز میں بھاری لوڈ Main Bus پر اور ہلکا لوڈ Sub-Panel پر رکھیں۔'}
              </p>
            </div>
          )}
          </div>
        </div>
      </div>

      {/* Interactive SVG Topology Diagram */}
      <figure>
        <div ref={diagramContainerRef} className="relative">
          <svg
            ref={svgRef}
            viewBox={`0 0 760 ${svgHeight}`}
            className="w-full h-auto min-h-[240px] sm:min-h-[300px] rounded-xl bg-slate-950 border border-slate-800 select-none transition-all duration-300"
            role="img"
            aria-label={
              isThree
                ? 'تھری فیز 400 وولٹ سولر اور پرانی وائرنگ ٹوپولوجی ڈایاگرام'
                : 'سنگل فیز 230 وولٹ سولر اور پرانی وائرنگ ٹوپولوجی ڈایاگرام'
            }
            onMouseLeave={clearPathHover}
          >
          <defs>
            <marker id="arrow-amber" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#F59E0B" />
            </marker>
            <marker id="arrow-emerald" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#10B981" />
            </marker>
            <marker id="arrow-sky" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
            </marker>
            <style>{`
              .wiring-anim {
                transition: opacity 500ms ease, stroke-dashoffset 680ms cubic-bezier(0.22, 1, 0.36, 1), stroke-width 300ms ease;
              }
              .node-anim {
                transition: opacity 450ms ease, transform 520ms cubic-bezier(0.22, 1, 0.36, 1);
                transform-box: fill-box;
                transform-origin: center;
              }
              @keyframes solarPulseFlow {
                from { stroke-dashoffset: 24; }
                to { stroke-dashoffset: 0; }
              }
              .solar-flow-dash {
                stroke-dasharray: 8 4;
                animation: solarPulseFlow 1.1s linear infinite;
              }
              @keyframes currentPulseForward {
                from { stroke-dashoffset: 36; }
                to { stroke-dashoffset: 0; }
              }
              @keyframes currentPulseReturn {
                from { stroke-dashoffset: 0; }
                to { stroke-dashoffset: 36; }
              }
              .current-pulse-forward {
                stroke-dasharray: 6 12;
                stroke-linecap: round;
                animation: currentPulseForward 0.85s linear infinite;
              }
              .current-pulse-return {
                stroke-dasharray: 5 13;
                stroke-linecap: round;
                animation: currentPulseReturn 0.95s linear infinite;
              }
            `}</style>
          </defs>

          {/* Background Subtle Grid */}
          <rect width="760" height={svgHeight} fill="#020617" rx="12" />
          <text x="380" y="22" textAnchor="middle" fill={isOptimized ? '#F8FAFC' : '#FCD34D'} fontSize="11.5" fontWeight="700">
            {!isOptimized
              ? isThree
                ? 'STANDARD 3-PHASE HOME WIRING (400V) · Combined DB + Shared Neutral (Unseparated Loads)'
                : 'STANDARD 1-PHASE HOME WIRING (230V) · Single Main DB + Shared Neutral (Unseparated Loads)'
              : isThree
                ? 'OPTIMIZED SOLAR-INTEGRATED 3-PHASE (400V) · L1+L2+L3 + Isolated N1/N2 + RCCB'
                : 'OPTIMIZED SOLAR-INTEGRATED 1-PHASE (230V) · Live (L) + Isolated N1 (WAPDA) ≠ N2 (Backup)'}
          </text>

          {/* === STANDARD HOME WIRING OVERLAY PATHS (Animated when Standard mode active) === */}
          <g
            className="wiring-anim"
            style={{
              opacity: isOptimized ? 0 : 1,
              pointerEvents: isOptimized ? 'none' : 'auto',
            }}
          >
            {/* Standard Phase Combined Paths (Hoverable) */}
            <g
              className="cursor-help"
              onMouseEnter={(e) => handlePathHover('phase', e)}
              onMouseMove={(e) => handlePathHover('phase', e)}
              onMouseLeave={clearPathHover}
            >
              <path
                d="M138,125 L205,125 L205,70 L276,70"
                fill="none"
                stroke="#EF4444"
                strokeWidth={hoveredPath?.key === 'phase' ? 4.5 : isThree ? 3.5 : 3}
                pathLength={100}
                strokeDasharray="100"
                strokeDashoffset={isOptimized ? 100 : 0}
                className="wiring-anim"
              />
              <path
                d="M138,125 L205,125 L205,70 L276,70"
                fill="none"
                stroke="transparent"
                strokeWidth="16"
              />
              <line x1="466" y1="70" x2="526" y2="70" stroke="#EF4444" strokeWidth={hoveredPath?.key === 'phase' ? 4.5 : 3} />
              <line x1="466" y1="70" x2="526" y2="70" stroke="transparent" strokeWidth="16" />

              {/* Unseparated jump from Main DB down to Normal Rooms */}
              <path
                d="M466,80 L504,80 L504,196 L600,196"
                fill="none"
                stroke="#F59E0B"
                strokeWidth={hoveredPath?.key === 'phase' ? 4.2 : 2.8}
                pathLength={100}
                strokeDasharray="100"
                strokeDashoffset={isOptimized ? 100 : 0}
                className="wiring-anim"
                markerEnd="url(#arrow-amber)"
              />
              <path
                d="M466,80 L504,80 L504,196 L600,196"
                fill="none"
                stroke="transparent"
                strokeWidth="16"
              />
            </g>

            {/* Standard Shared Neutral Paths (Hoverable) */}
            <g
              className="cursor-help"
              onMouseEnter={(e) => handlePathHover('neutral', e)}
              onMouseMove={(e) => handlePathHover('neutral', e)}
              onMouseLeave={clearPathHover}
            >
              <path
                d="M138,154 L190,154 L190,98 L276,98"
                fill="none"
                stroke="#94A3B8"
                strokeWidth={hoveredPath?.key === 'neutral' ? 4 : 2.5}
                strokeDasharray="6 3"
              />
              <path d="M138,154 L190,154 L190,98 L276,98" fill="none" stroke="transparent" strokeWidth="16" />
              <line x1="466" y1="98" x2="526" y2="98" stroke="#94A3B8" strokeWidth={hoveredPath?.key === 'neutral' ? 4 : 2.5} strokeDasharray="6 3" />
              <line x1="466" y1="98" x2="526" y2="98" stroke="transparent" strokeWidth="16" />

              <path
                d="M466,98 L492,98 L492,224 L600,224"
                fill="none"
                stroke="#94A3B8"
                strokeWidth={hoveredPath?.key === 'neutral' ? 4 : 2.5}
                strokeDasharray="6 3"
              />
              <path d="M466,98 L492,98 L492,224 L600,224" fill="none" stroke="transparent" strokeWidth="16" />

              <rect x="304" y="124" width="170" height="24" rx="6" fill="#78350F" stroke="#F59E0B" strokeWidth="1.2" />
              <text x="389" y="139" textAnchor="middle" fill="#FEF3C7" fontSize="8.5" fontWeight="700">
                SHARED NEUTRAL (No N1/N2 Split)
              </text>
            </g>
          </g>

          {/* === OPTIMIZED SOLAR-INTEGRATED CONNECTION PATHS === */}

          {/* 1. Phase Conductors: Meter -> Junction -> Heavy & Inverter */}
          <g
            className="wiring-anim cursor-help"
            style={{
              opacity: isOptimized ? getOpacity('phase') : 0,
              pointerEvents: isOptimized ? 'auto' : 'none',
            }}
            onMouseEnter={(e) => handlePathHover('phase', e)}
            onMouseMove={(e) => handlePathHover('phase', e)}
            onMouseLeave={clearPathHover}
          >
            {isThree ? (
              <>
                {/* 3-Phase L1 Red, L2 Yellow, L3 Blue to Heavy Busbar & Inverter */}
                <path d="M138,118 L206,118 L206,64 L276,64" fill="none" stroke="#EF4444" strokeWidth={isEmphasized('phase') ? 3.5 : 2.5} />
                <path d="M138,128 L214,128 L214,74 L276,74" fill="none" stroke="#F59E0B" strokeWidth={isEmphasized('phase') ? 3.5 : 2.5} />
                <path d="M138,138 L222,138 L222,84 L276,84" fill="none" stroke="#3B82F6" strokeWidth={isEmphasized('phase') ? 3.5 : 2.5} />

                {/* To 3-Phase Inverter */}
                <path d="M206,118 L206,192 L248,192" fill="none" stroke="#EF4444" strokeWidth={isEmphasized('phase') ? 3.5 : 2.5} markerEnd="url(#arrow-amber)" />
                <path d="M214,128 L214,202 L248,202" fill="none" stroke="#F59E0B" strokeWidth={isEmphasized('phase') ? 3.5 : 2.5} />
                <path d="M222,138 L222,212 L248,212" fill="none" stroke="#3B82F6" strokeWidth={isEmphasized('phase') ? 3.5 : 2.5} />

                {/* Heavy Busbar to Heavy 3-Phase Appliances */}
                <path d="M466,64 L526,64" fill="none" stroke="#EF4444" strokeWidth="2.5" />
                <path d="M466,74 L526,74" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
                <path d="M466,84 L526,84" fill="none" stroke="#3B82F6" strokeWidth="2.5" />
                <text x="172" y="109" textAnchor="middle" fill="#FCA5A5" fontSize="9" fontWeight="700">L1·L2·L3 + 3×CT</text>
              </>
            ) : (
              <>
                {/* Single Phase Live Line (Red/Amber) */}
                <path
                  d="M138,125 L205,125 L205,70 L276,70"
                  fill="none"
                  stroke="#EF4444"
                  strokeWidth={isEmphasized('phase') ? 4.5 : 3}
                />
                <path
                  d="M205,125 L205,198 L248,198"
                  fill="none"
                  stroke="#EF4444"
                  strokeWidth={isEmphasized('phase') ? 4.5 : 3}
                  markerEnd="url(#arrow-amber)"
                />
                <line x1="466" y1="70" x2="526" y2="70" stroke="#EF4444" strokeWidth="3" />
                <text x="172" y="114" textAnchor="middle" fill="#FCA5A5" fontSize="9.5" fontWeight="700">Live (L) + CT</text>
              </>
            )}
            {/* Wide transparent hover hit targets for Phase paths */}
            <path d="M138,128 L214,128 L214,74 L276,74" fill="none" stroke="transparent" strokeWidth="26" />
            <path d="M214,128 L214,202 L248,202" fill="none" stroke="transparent" strokeWidth="26" />
            <line x1="466" y1="74" x2="526" y2="74" stroke="transparent" strokeWidth="26" />
          </g>

          {/* 2. Neutral Isolation Paths: N1 (WAPDA Cyan) vs N2 (Backup Emerald) */}
          <g
            className="wiring-anim cursor-help"
            style={{
              opacity: isOptimized ? getOpacity('neutral') : 0,
              pointerEvents: isOptimized ? 'auto' : 'none',
            }}
            onMouseEnter={(e) => handlePathHover('neutral', e)}
            onMouseMove={(e) => handlePathHover('neutral', e)}
            onMouseLeave={clearPathHover}
          >
            {/* N1 Main Neutral -> Heavy Busbar & Inverter Input */}
            <path
              d="M138,154 L190,154 L190,98 L276,98"
              fill="none"
              stroke="#38BDF8"
              strokeWidth={isEmphasized('neutral') ? 4.5 : 2.5}
              strokeDasharray="6 3"
            />
            <path
              d="M190,154 L190,226 L248,226"
              fill="none"
              stroke="#38BDF8"
              strokeWidth={isEmphasized('neutral') ? 4.5 : 2.5}
              strokeDasharray="6 3"
            />
            <line x1="466" y1="98" x2="526" y2="98" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="6 3" />
            <text x="235" y="148" textAnchor="middle" fill="#38BDF8" fontSize="9" fontWeight="700">N1 (WAPDA)</text>

            {/* N2 Isolated Backup Neutral -> Backup Sub-DB -> Normal Loads */}
            <line
              x1="382"
              y1="228"
              x2="424"
              y2="228"
              stroke="#10B981"
              strokeWidth={isEmphasized('neutral') ? 4.5 : 2.5}
              strokeDasharray="6 3"
            />
            <line
              x1="564"
              y1="228"
              x2="600"
              y2="228"
              stroke="#10B981"
              strokeWidth={isEmphasized('neutral') ? 4.5 : 2.5}
              strokeDasharray="6 3"
            />
            <text x="494" y="246" textAnchor="middle" fill="#34D399" fontSize="8.5" fontWeight="700">
              N2 (Isolated Backup Neutral)
            </text>

            {/* Red Isolation Barrier Symbol between N1 & N2 */}
            <line x1="382" y1="120" x2="382" y2="158" stroke="#EF4444" strokeWidth="2" strokeDasharray="3 3" />
            <rect x="336" y="124" width="94" height="22" rx="6" fill="#7F1D1D" stroke="#EF4444" strokeWidth="1.2" />
            <text x="383" y="138" textAnchor="middle" fill="#FECACA" fontSize="8.5" fontWeight="700">
              N1 ≠ N2 (جدا رکھیں)
            </text>

            {/* Wide transparent hover hit targets for Neutral paths */}
            <path d="M138,154 L190,154 L190,98 L276,98" fill="none" stroke="transparent" strokeWidth="16" />
            <path d="M190,154 L190,226 L248,226" fill="none" stroke="transparent" strokeWidth="16" />
            <line x1="466" y1="98" x2="526" y2="98" stroke="transparent" strokeWidth="16" />
            <line x1="382" y1="228" x2="424" y2="228" stroke="transparent" strokeWidth="16" />
            <line x1="564" y1="228" x2="600" y2="228" stroke="transparent" strokeWidth="16" />
          </g>

          {/* 3. Backup Output & 1-0-2 Changeover Path */}
          <g
            className="wiring-anim cursor-help"
            style={{
              opacity: isOptimized ? getOpacity('backup') : 0,
              pointerEvents: isOptimized ? 'auto' : 'none',
            }}
            onMouseEnter={(e) => handlePathHover('backup', e)}
            onMouseMove={(e) => handlePathHover('backup', e)}
            onMouseLeave={clearPathHover}
          >
            {isThree ? (
              <>
                <line x1="382" y1="194" x2="424" y2="194" stroke="#EF4444" strokeWidth={isEmphasized('backup') ? 3.5 : 2.2} className="solar-flow-dash" />
                <line x1="382" y1="203" x2="424" y2="203" stroke="#F59E0B" strokeWidth={isEmphasized('backup') ? 3.5 : 2.2} className="solar-flow-dash" />
                <line x1="382" y1="212" x2="424" y2="212" stroke="#3B82F6" strokeWidth={isEmphasized('backup') ? 3.5 : 2.2} className="solar-flow-dash" />
                <line x1="564" y1="194" x2="600" y2="194" stroke="#EF4444" strokeWidth="2.2" className="solar-flow-dash" />
                <line x1="564" y1="203" x2="600" y2="203" stroke="#F59E0B" strokeWidth="2.2" className="solar-flow-dash" />
                <line x1="564" y1="212" x2="600" y2="212" stroke="#3B82F6" strokeWidth="2.2" className="solar-flow-dash" />
              </>
            ) : (
              <>
                <line
                  x1="382"
                  y1="202"
                  x2="424"
                  y2="202"
                  stroke="#10B981"
                  strokeWidth={isEmphasized('backup') ? 4.5 : 3}
                  className="solar-flow-dash"
                  markerEnd="url(#arrow-emerald)"
                />
                <line
                  x1="564"
                  y1="202"
                  x2="600"
                  y2="202"
                  stroke="#10B981"
                  strokeWidth={isEmphasized('backup') ? 4.5 : 3}
                  className="solar-flow-dash"
                  markerEnd="url(#arrow-emerald)"
                />
              </>
            )}
            {/* Wide transparent hover hit targets for Backup Output paths */}
            <line x1="382" y1="202" x2="424" y2="202" stroke="transparent" strokeWidth="26" />
            <line x1="564" y1="202" x2="600" y2="202" stroke="transparent" strokeWidth="26" />
          </g>

          {/* 4. Earthing & SPD Paths */}
          <g
            className="wiring-anim cursor-help"
            style={{ opacity: isOptimized ? getOpacity('earth') : 0.12 }}
            onMouseEnter={(e) => handlePathHover('earth', e)}
            onMouseMove={(e) => handlePathHover('earth', e)}
            onMouseLeave={clearPathHover}
          >
            <path
              d="M315,244 L315,274 L494,274"
              fill="none"
              stroke="#22C55E"
              strokeWidth={isEmphasized('earth') ? 4 : 2.2}
              strokeDasharray="5 3"
            />
            <line
              x1="494"
              y1="240"
              x2="494"
              y2="274"
              stroke="#22C55E"
              strokeWidth={isEmphasized('earth') ? 4 : 2.2}
              strokeDasharray="5 3"
            />
            <line
              x1="405"
              y1="274"
              x2="405"
              y2="290"
              stroke="#22C55E"
              strokeWidth={isEmphasized('earth') ? 4 : 2.5}
            />
            {/* Wide transparent hover hit targets for Earthing paths */}
            <path d="M315,244 L315,274 L494,274" fill="none" stroke="transparent" strokeWidth="16" />
            <line x1="494" y1="240" x2="494" y2="274" stroke="transparent" strokeWidth="16" />
            <line x1="405" y1="274" x2="405" y2="290" stroke="transparent" strokeWidth="16" />
          </g>

          {/* === DIRECTIONAL CURRENT FLOW PULSE OVERLAYS (Triggered by 'Visualize Current Flow') === */}
          {showCurrentFlow && (
            <g pointerEvents="none">
              {!isOptimized ? (
                /* Standard Mode Flow Pulses: Combined Phase Forward + Shared Neutral Return Collision */
                <>
                  <path
                    d="M138,125 L205,125 L205,70 L276,70"
                    fill="none"
                    stroke="#FCA5A5"
                    strokeWidth="3.2"
                    className="current-pulse-forward"
                  />
                  <line
                    x1="466"
                    y1="70"
                    x2="526"
                    y2="70"
                    stroke="#FCA5A5"
                    strokeWidth="3.2"
                    className="current-pulse-forward"
                  />
                  <path
                    d="M466,80 L504,80 L504,196 L600,196"
                    fill="none"
                    stroke="#FDE68A"
                    strokeWidth="3"
                    className="current-pulse-forward"
                  />
                  {/* Shared Neutral Return Pulses racing back toward Meter */}
                  <path
                    d="M138,154 L190,154 L190,98 L276,98"
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="2.6"
                    className="current-pulse-return"
                  />
                  <line
                    x1="466"
                    y1="98"
                    x2="526"
                    y2="98"
                    stroke="#E2E8F0"
                    strokeWidth="2.6"
                    className="current-pulse-return"
                  />
                  <path
                    d="M466,98 L492,98 L492,224 L600,224"
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="2.6"
                    className="current-pulse-return"
                  />
                  {showSubPanel && (
                    <>
                      <path
                        d="M504,196 L504,356 L600,356"
                        fill="none"
                        stroke="#FDE68A"
                        strokeWidth="2.8"
                        className="current-pulse-forward"
                      />
                      <path
                        d="M492,224 L492,382 L600,382"
                        fill="none"
                        stroke="#E2E8F0"
                        strokeWidth="2.4"
                        className="current-pulse-return"
                      />
                    </>
                  )}
                </>
              ) : (
                /* Optimized Solar-Integrated Mode Flow Pulses: Separated L / Inverter Feed / Backup / N1≠N2 / Sub-Panel */
                <>
                  {/* Phase Supply Forward Pulses */}
                  <g style={{ opacity: getOpacity('phase') }}>
                    {isThree ? (
                      <>
                        <path d="M138,118 L206,118 L206,64 L276,64" fill="none" stroke="#FECACA" strokeWidth="2.6" className="current-pulse-forward" />
                        <path d="M138,128 L214,128 L214,74 L276,74" fill="none" stroke="#FDE68A" strokeWidth="2.6" className="current-pulse-forward" />
                        <path d="M138,138 L222,138 L222,84 L276,84" fill="none" stroke="#BFDBFE" strokeWidth="2.6" className="current-pulse-forward" />
                        <path d="M206,118 L206,192 L248,192" fill="none" stroke="#FECACA" strokeWidth="2.6" className="current-pulse-forward" />
                        <path d="M214,128 L214,202 L248,202" fill="none" stroke="#FDE68A" strokeWidth="2.6" className="current-pulse-forward" />
                        <path d="M222,138 L222,212 L248,212" fill="none" stroke="#BFDBFE" strokeWidth="2.6" className="current-pulse-forward" />
                        <path d="M466,64 L526,64" fill="none" stroke="#FECACA" strokeWidth="2.6" className="current-pulse-forward" />
                        <path d="M466,74 L526,74" fill="none" stroke="#FDE68A" strokeWidth="2.6" className="current-pulse-forward" />
                        <path d="M466,84 L526,84" fill="none" stroke="#BFDBFE" strokeWidth="2.6" className="current-pulse-forward" />
                      </>
                    ) : (
                      <>
                        <path d="M138,125 L205,125 L205,70 L276,70" fill="none" stroke="#FECACA" strokeWidth="3.2" className="current-pulse-forward" />
                        <path d="M205,125 L205,198 L248,198" fill="none" stroke="#FDE68A" strokeWidth="3.2" className="current-pulse-forward" />
                        <line x1="466" y1="70" x2="526" y2="70" stroke="#FECACA" strokeWidth="3.2" className="current-pulse-forward" />
                      </>
                    )}
                  </g>

                  {/* Isolated Neutral Return Pulses (N1 -> Meter, N2 -> Inverter) */}
                  <g style={{ opacity: getOpacity('neutral') }}>
                    <path d="M138,154 L190,154 L190,98 L276,98" fill="none" stroke="#BAE6FD" strokeWidth="2.6" className="current-pulse-return" />
                    <path d="M190,154 L190,226 L248,226" fill="none" stroke="#BAE6FD" strokeWidth="2.6" className="current-pulse-return" />
                    <line x1="466" y1="98" x2="526" y2="98" stroke="#BAE6FD" strokeWidth="2.6" className="current-pulse-return" />
                    <line x1="382" y1="228" x2="424" y2="228" stroke="#A7F3D0" strokeWidth="2.8" className="current-pulse-return" />
                    <line x1="564" y1="228" x2="600" y2="228" stroke="#A7F3D0" strokeWidth="2.8" className="current-pulse-return" />
                  </g>

                  {/* Backup Output Forward Pulses (Inverter -> Sub-DB -> Normal Loads) */}
                  <g style={{ opacity: getOpacity('backup') }}>
                    {isThree ? (
                      <>
                        <line x1="382" y1="194" x2="424" y2="194" stroke="#FECACA" strokeWidth="2.6" className="current-pulse-forward" />
                        <line x1="382" y1="203" x2="424" y2="203" stroke="#FDE68A" strokeWidth="2.6" className="current-pulse-forward" />
                        <line x1="382" y1="212" x2="424" y2="212" stroke="#BFDBFE" strokeWidth="2.6" className="current-pulse-forward" />
                        <line x1="564" y1="194" x2="600" y2="194" stroke="#FECACA" strokeWidth="2.6" className="current-pulse-forward" />
                        <line x1="564" y1="203" x2="600" y2="203" stroke="#FDE68A" strokeWidth="2.6" className="current-pulse-forward" />
                        <line x1="564" y1="212" x2="600" y2="212" stroke="#BFDBFE" strokeWidth="2.6" className="current-pulse-forward" />
                      </>
                    ) : (
                      <>
                        <line x1="382" y1="202" x2="424" y2="202" stroke="#A7F3D0" strokeWidth="3.2" className="current-pulse-forward" />
                        <line x1="564" y1="202" x2="600" y2="202" stroke="#A7F3D0" strokeWidth="3.2" className="current-pulse-forward" />
                      </>
                    )}
                  </g>

                  {/* Earthing Discharge Pulses */}
                  <g style={{ opacity: getOpacity('earth') }}>
                    <path d="M315,244 L315,274 L405,274 L405,290" fill="none" stroke="#86EFAC" strokeWidth="2.4" className="current-pulse-forward" />
                    <path d="M494,240 L494,274 L405,274" fill="none" stroke="#86EFAC" strokeWidth="2.4" className="current-pulse-forward" />
                  </g>

                  {/* Sub-Panel Feeder & Branch Return Pulses */}
                  {showSubPanel && (
                    <>
                      {isThree ? (
                        <>
                          <path d="M510,244 L510,334" fill="none" stroke="#FECACA" strokeWidth="2.6" className="current-pulse-forward" />
                          <path d="M518,244 L518,334" fill="none" stroke="#FDE68A" strokeWidth="2.6" className="current-pulse-forward" />
                          <path d="M526,244 L526,334" fill="none" stroke="#BFDBFE" strokeWidth="2.6" className="current-pulse-forward" />
                          <line x1="564" y1="350" x2="600" y2="350" stroke="#FECACA" strokeWidth="2.5" className="current-pulse-forward" />
                          <line x1="564" y1="359" x2="600" y2="359" stroke="#FDE68A" strokeWidth="2.5" className="current-pulse-forward" />
                          <line x1="564" y1="368" x2="600" y2="368" stroke="#BFDBFE" strokeWidth="2.5" className="current-pulse-forward" />
                        </>
                      ) : (
                        <>
                          <path d="M518,244 L518,334" fill="none" stroke="#BAE6FD" strokeWidth="3.2" className="current-pulse-forward" />
                          <line x1="564" y1="356" x2="600" y2="356" stroke="#BAE6FD" strokeWidth="3.2" className="current-pulse-forward" />
                        </>
                      )}
                      <line x1="540" y1="244" x2="540" y2="334" stroke="#A7F3D0" strokeWidth="2.6" className="current-pulse-return" />
                      <line x1="564" y1="382" x2="600" y2="382" stroke="#A7F3D0" strokeWidth="2.6" className="current-pulse-return" />
                    </>
                  )}
                </>
              )}

              {/* Live Flow Directionality Indicator Badge inside SVG */}
              <g transform="translate(20, 286)">
                <rect width="268" height="24" rx="6" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.2" />
                <text x="134" y="15.5" textAnchor="middle" fill="#FDE68A" fontSize="8.8" fontWeight="700">
                  {isOptimized
                    ? 'FLOW PULSES: Live Forward (→) · Isolated N1/N2 Return (←)'
                    : 'FLOW PULSES: Unseparated Feed (→) · Shared N Return (←)'}
                </text>
              </g>
            </g>
          )}

          {/* === INTERACTIVE CLICKABLE NODES === */}

          {/* Node 1: WAPDA Meter + Main MCB */}
          <g
            onClick={() => setSelectedNode('meter')}
            className="cursor-pointer"
          >
            <rect
              x="20"
              y="98"
              width="118"
              height="74"
              rx="10"
              fill={selectedNode === 'meter' ? '#1E293B' : '#0F172A'}
              stroke={selectedNode === 'meter' ? '#F59E0B' : '#475569'}
              strokeWidth={selectedNode === 'meter' ? 2.8 : 1.8}
            />
            <text x="79" y="122" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="700">
              {isThree ? '3-Phase Meter' : '1-Phase Meter'}
            </text>
            <text x="79" y="139" textAnchor="middle" fill="#FBBF24" fontSize="9">
              {isThree ? '63A–100A 4P MCCB' : '63A 2P MCB + VA'}
            </text>
            <text x="79" y="156" textAnchor="middle" fill="#94A3B8" fontSize="8.5">
              {isThree ? '3× CT Coils' : '1× CT Coil'}
            </text>
          </g>

          {/* Node 2: Heavy / Smart Load Busbar */}
          <g
            onClick={() => setSelectedNode('heavy')}
            className="cursor-pointer"
          >
            <rect
              x="276"
              y="44"
              width="190"
              height="68"
              rx="10"
              fill={selectedNode === 'heavy' ? '#450A0A' : '#1E1B18'}
              stroke={selectedNode === 'heavy' ? '#F87171' : '#EF4444'}
              strokeWidth={selectedNode === 'heavy' ? 2.8 : 1.8}
            />
            <text x="371" y="68" textAnchor="middle" fill="#FCA5A5" fontSize="11" fontWeight="700">
              {!isOptimized
                ? 'LEGACY COMBINED DB'
                : isThree
                  ? '3-PHASE HEAVY BUSBAR'
                  : 'HEAVY / SMART BUSBAR'}
            </text>
            <text x="371" y="85" textAnchor="middle" fill="#F8FAFC" fontSize="9">
              {!isOptimized
                ? 'Combined L + Shared Neutral'
                : isThree
                  ? 'L1/L2/L3 Balanced · Main N1'
                  : 'Separate L + Main N1'}
            </text>
            <text x="371" y="100" textAnchor="middle" fill="#FECACA" fontSize="8">
              {!isOptimized ? 'No Heavy/Normal Separation' : '20A–32A MCB (AC / Motor)'}
            </text>
          </g>

          {/* Heavy Appliances Target Box */}
          <g onClick={() => setSelectedNode('heavy')} className="cursor-pointer">
            <rect x="526" y="44" width="214" height="68" rx="10" fill="#7F1D1D" stroke="#EF4444" strokeWidth="1.5" />
            <text x="633" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              {!isOptimized ? 'Heavy Loads (Direct Grid)' : 'Heavy Appliances (Grid / Smart)'}
            </text>
            <text x="633" y="89" textAnchor="middle" fill="#FECACA" fontSize="9">
              {isThree ? '3-Phase Motors · Multiple ACs · Geyser' : 'Inverter AC · Water Pump · Iron'}
            </text>
          </g>

          {/* Node 3: Hybrid Inverter */}
          <g
            onClick={() => setSelectedNode('inverter')}
            className="cursor-pointer node-anim"
            style={{
              opacity: isOptimized ? 1 : 0.22,
              transform: isOptimized ? 'scale(1)' : 'scale(0.92)',
            }}
          >
            <rect
              x="248"
              y="174"
              width="134"
              height="70"
              rx="10"
              fill={selectedNode === 'inverter' ? '#1E293B' : '#0F172A'}
              stroke={selectedNode === 'inverter' ? '#FBBF24' : '#D97706'}
              strokeWidth={selectedNode === 'inverter' ? 3 : 2}
              strokeDasharray={isOptimized ? undefined : '4 3'}
            />
            <text x="315" y="199" textAnchor="middle" fill="#FBBF24" fontSize="11" fontWeight="700">
              {isThree ? '3-Phase Hybrid' : '1-Phase Hybrid'}
            </text>
            <text x="315" y="216" textAnchor="middle" fill="#E2E8F0" fontSize="9">
              {isOptimized
                ? isThree
                  ? '10kW–20kW (400V)'
                  : '1kW–8kW (230V)'
                : 'Not Integrated'}
            </text>
            <text x="315" y="232" textAnchor="middle" fill="#38BDF8" fontSize="8.5">
              PV DC + Battery + Grid
            </text>
          </g>

          {/* Node 4: Isolated Backup Sub-DB */}
          <g
            onClick={() => setSelectedNode('backupdb')}
            className="cursor-pointer node-anim"
            style={{
              opacity: isOptimized ? 1 : 0.22,
              transform: isOptimized ? 'scale(1)' : 'scale(0.92)',
            }}
          >
            <rect
              x="424"
              y="174"
              width="140"
              height="70"
              rx="10"
              fill={selectedNode === 'backupdb' ? '#064E3B' : '#0F172A'}
              stroke={selectedNode === 'backupdb' ? '#34D399' : '#10B981'}
              strokeWidth={selectedNode === 'backupdb' ? 3 : 2}
              strokeDasharray={isOptimized ? undefined : '4 3'}
            />
            <text x="494" y="197" textAnchor="middle" fill="#34D399" fontSize="10.5" fontWeight="700">
              Backup Sub-DB
            </text>
            <text x="494" y="213" textAnchor="middle" fill="#F8FAFC" fontSize="8.8">
              {isOptimized
                ? isThree
                  ? '4P 30mA RCCB + 4P Bypass'
                  : '2P 30mA RCCB + 1-0-2'
                : 'No Isolated Sub-DB'}
            </text>
            <text x="494" y="229" textAnchor="middle" fill="#FBBF24" fontSize="8.5">
              Isolated N2 Busbar
            </text>
          </g>

          {/* Normal Backup Loads Target Box */}
          <g onClick={() => setSelectedNode('backupdb')} className="cursor-pointer">
            <rect
              x="600"
              y="174"
              width="140"
              height="70"
              rx="10"
              fill={isOptimized ? '#059669' : '#334155'}
              stroke={isOptimized ? '#34D399' : '#64748B'}
              strokeWidth="1.5"
            />
            <text x="670" y="200" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              {isOptimized ? 'Normal Backup' : 'Normal Rooms (Grid)'}
            </text>
            <text x="670" y="218" textAnchor="middle" fill="#ECFDF5" fontSize="8.8">
              {isThree ? 'L1/L2/L3 Rooms · Fridge' : 'Fans · Lights · WiFi · Fridge'}
            </text>
          </g>

          {/* Node 5: Earth Pit Bar */}
          <g
            onClick={() => setSelectedNode('earth')}
            className="cursor-pointer node-anim"
            style={{
              opacity: isOptimized ? 1 : 0.3,
              transform: isOptimized ? 'scale(1)' : 'scale(0.95)',
            }}
          >
            <rect
              x="318"
              y="286"
              width="174"
              height="26"
              rx="8"
              fill={selectedNode === 'earth' ? '#14532D' : '#052E16'}
              stroke="#22C55E"
              strokeWidth={selectedNode === 'earth' ? 2.5 : 1.5}
            />
            <text x="405" y="303" textAnchor="middle" fill="#86EFAC" fontSize="9.5" fontWeight="700">
              {isThree ? 'Earth Pits (DC + AC + LA < 2Ω)' : 'Earth Pits (DC + AC < 2Ω)'}
            </text>
          </g>

          {/* === EXPANDED SECONDARY SUB-PANEL & BRANCH CIRCUIT (When Add Sub-Panel toggled on) === */}
          {showSubPanel && (
            <g className="wiring-anim">
              {/* Subtle Divider Line between Primary DB Layer and Secondary Branch Sub-Panel */}
              <line x1="20" y1="322" x2="740" y2="322" stroke="#1E293B" strokeWidth="1" strokeDasharray="4 4" />

              {isOptimized ? (
                /* Optimized Feeder Paths from Main Inverter Distribution (Backup Sub-DB) -> Secondary Sub-Panel -> Branch Circuit */
                <g
                  className="cursor-help"
                  onMouseEnter={(e) => handlePathHover('subpanel', e)}
                  onMouseMove={(e) => handlePathHover('subpanel', e)}
                  onMouseLeave={clearPathHover}
                >
                  {/* Feeder Live Conductors: Main Inverter Distribution (Backup Sub-DB) down to Secondary Sub-Panel */}
                  {isThree ? (
                    <>
                      <path d="M510,244 L510,334" fill="none" stroke="#EF4444" strokeWidth="2.4" className="solar-flow-dash" />
                      <path d="M518,244 L518,334" fill="none" stroke="#F59E0B" strokeWidth="2.4" className="solar-flow-dash" />
                      <path d="M526,244 L526,334" fill="none" stroke="#3B82F6" strokeWidth="2.4" className="solar-flow-dash" />
                    </>
                  ) : (
                    <path
                      d="M518,244 L518,334"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth={hoveredPath?.key === 'subpanel' ? 4.2 : 3}
                      className="solar-flow-dash"
                      markerEnd="url(#arrow-sky)"
                    />
                  )}
                  {/* Feeder Isolated N2 Neutral Line */}
                  <line
                    x1="540"
                    y1="244"
                    x2="540"
                    y2="334"
                    stroke="#10B981"
                    strokeWidth={hoveredPath?.key === 'subpanel' ? 3.5 : 2.4}
                    strokeDasharray="5 3"
                  />
                  {/* Earthing Continuity Bond from Earth Pits to Secondary Sub-Panel */}
                  <path
                    d="M405,312 L405,368 L424,368"
                    fill="none"
                    stroke="#22C55E"
                    strokeWidth="2.2"
                    strokeDasharray="5 3"
                  />

                  {/* Sub-Panel Output to Secondary Branch Circuit */}
                  {isThree ? (
                    <>
                      <line x1="564" y1="350" x2="600" y2="350" stroke="#EF4444" strokeWidth="2.2" className="solar-flow-dash" />
                      <line x1="564" y1="359" x2="600" y2="359" stroke="#F59E0B" strokeWidth="2.2" className="solar-flow-dash" />
                      <line x1="564" y1="368" x2="600" y2="368" stroke="#3B82F6" strokeWidth="2.2" className="solar-flow-dash" />
                    </>
                  ) : (
                    <line
                      x1="564"
                      y1="356"
                      x2="600"
                      y2="356"
                      stroke="#38BDF8"
                      strokeWidth={hoveredPath?.key === 'subpanel' ? 4 : 2.8}
                      className="solar-flow-dash"
                      markerEnd="url(#arrow-sky)"
                    />
                  )}
                  <line x1="564" y1="382" x2="600" y2="382" stroke="#10B981" strokeWidth="2.4" strokeDasharray="5 3" />

                  {/* Transparent hover hit targets for Sub-Panel feeders */}
                  <line x1="524" y1="244" x2="524" y2="334" stroke="transparent" strokeWidth="28" />
                  <line x1="564" y1="365" x2="600" y2="365" stroke="transparent" strokeWidth="28" />
                </g>
              ) : (
                /* Standard Unprotected Branch Tap from Combined DB */
                <g
                  className="cursor-help"
                  onMouseEnter={(e) => handlePathHover('subpanel', e)}
                  onMouseMove={(e) => handlePathHover('subpanel', e)}
                  onMouseLeave={clearPathHover}
                >
                  <path
                    d="M504,196 L504,356 L600,356"
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="2.6"
                    strokeDasharray="6 3"
                    markerEnd="url(#arrow-amber)"
                  />
                  <path
                    d="M492,224 L492,382 L600,382"
                    fill="none"
                    stroke="#94A3B8"
                    strokeWidth="2.2"
                    strokeDasharray="6 3"
                  />
                  <path d="M504,240 L504,356 L600,356" fill="none" stroke="transparent" strokeWidth="22" />
                </g>
              )}

              {/* Left Side Branch Feeder Cable Spec Badge */}
              <g onClick={() => setSelectedNode('subpanel')} className="cursor-pointer">
                <rect x="248" y="336" width="134" height="62" rx="10" fill="#0F172A" stroke="#334155" strokeWidth="1.2" />
                <text x="315" y="356" textAnchor="middle" fill="#38BDF8" fontSize="9.5" fontWeight="700">
                  Branch Feeder Rule
                </text>
                <text x="315" y="372" textAnchor="middle" fill="#E2E8F0" fontSize="8.5">
                  {isThree ? '4-Core 4mm² (12 AWG)' : '3-Core 4mm² (12 AWG)'}
                </text>
                <text x="315" y="388" textAnchor="middle" fill="#34D399" fontSize="8">
                  {isOptimized ? 'N2 Isolated · <2% Drop' : 'Shared N · Unprotected'}
                </text>
              </g>

              {/* Node 6: Secondary Sub-Panel Box */}
              <g
                onClick={() => setSelectedNode('subpanel')}
                className="cursor-pointer node-anim"
                style={{
                  opacity: isOptimized ? 1 : 0.35,
                  transform: isOptimized ? 'scale(1)' : 'scale(0.94)',
                }}
              >
                <rect
                  x="424"
                  y="334"
                  width="140"
                  height="66"
                  rx="10"
                  fill={selectedNode === 'subpanel' ? '#0C4A6E' : '#0F172A'}
                  stroke={selectedNode === 'subpanel' ? '#38BDF8' : '#0284C7'}
                  strokeWidth={selectedNode === 'subpanel' ? 2.8 : 1.8}
                  strokeDasharray={isOptimized ? undefined : '4 3'}
                />
                <text x="494" y="356" textAnchor="middle" fill="#38BDF8" fontSize="10.2" fontWeight="700">
                  Secondary Sub-Panel
                </text>
                <text x="494" y="372" textAnchor="middle" fill="#F8FAFC" fontSize="8.5">
                  {isOptimized
                    ? isThree
                      ? '4P 25A MCB + 30mA RCCB'
                      : '2P 25A MCB + 30mA RCCB'
                    : 'No Feeder MCB / RCCB'}
                </text>
                <text x="494" y="388" textAnchor="middle" fill="#34D399" fontSize="8">
                  N2 Sub-Bar + PE Bond
                </text>
              </g>

              {/* Secondary Branch Circuit Loads Box */}
              <g onClick={() => setSelectedNode('subpanel')} className="cursor-pointer">
                <rect
                  x="600"
                  y="334"
                  width="140"
                  height="66"
                  rx="10"
                  fill={isOptimized ? '#0369A1' : '#334155'}
                  stroke={isOptimized ? '#38BDF8' : '#64748B'}
                  strokeWidth="1.5"
                />
                <text x="670" y="359" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">
                  Secondary Branch
                </text>
                <text x="670" y="377" textAnchor="middle" fill="#E0F2FE" fontSize="8.5">
                  {isThree ? '1st Floor · Studio · Fans' : 'Upper Floor · Study · WiFi'}
                </text>
              </g>
            </g>
          )}
        </svg>

        {/* Interactive Hover Tooltip Comparing Standard vs Optimized Voltage Flow */}
        {hoveredPath && (() => {
          const tip = getPathTooltipData(hoveredPath.key, isThree);
          const tipWidth = Math.min(310, Math.max(220, hoveredPath.width - 20));
          const left = Math.min(
            Math.max(hoveredPath.x - tipWidth / 2, 10),
            Math.max(10, hoveredPath.width - tipWidth - 10)
          );
          const showAbove = hoveredPath.y > hoveredPath.height * 0.52;

          return (
            <div
              role="tooltip"
              style={{
                left: `${left}px`,
                ...(showAbove
                  ? { bottom: `${Math.max(12, hoveredPath.height - hoveredPath.y + 14)}px` }
                  : { top: `${Math.min(hoveredPath.y + 16, Math.max(16, hoveredPath.height - 150))}px` }),
                width: `${tipWidth}px`,
              }}
              className="pointer-events-none absolute z-20 rounded-xl border border-slate-700 bg-slate-900/95 backdrop-blur-md text-slate-100 p-3 shadow-2xl space-y-2 text-right"
            >
              <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-1.5">
                <span className="text-[11px] font-bold text-amber-400 leading-snug">
                  {tip.titleUrdu}
                </span>
                <span
                  dir="ltr"
                  className="text-[10px] font-mono-tech font-bold px-1.5 py-0.5 rounded bg-slate-800 text-sky-300 shrink-0"
                >
                  {tip.voltageTag}
                </span>
              </div>

              <div
                className={`rounded-lg p-2 text-[11px] leading-relaxed border ${
                  !isOptimized
                    ? 'bg-amber-950/50 border-amber-500/60 text-amber-100'
                    : 'bg-slate-950/60 border-slate-800 text-slate-300'
                }`}
              >
                <span className="font-bold text-amber-400">
                  Standard {!isOptimized ? '(فعال موڈ)' : ''}:
                </span>{' '}
                {tip.standardFlowUrdu}
              </div>

              <div
                className={`rounded-lg p-2 text-[11px] leading-relaxed border ${
                  isOptimized
                    ? 'bg-emerald-950/50 border-emerald-500/60 text-emerald-100'
                    : 'bg-slate-950/60 border-slate-800 text-slate-300'
                }`}
              >
                <span className="font-bold text-emerald-400">
                  Optimized Solar {isOptimized ? '(فعال موڈ)' : ''}:
                </span>{' '}
                {tip.optimizedFlowUrdu}
              </div>
            </div>
          );
        })()}
        </div>

        {/* Diagram Action Bar below SVG: Show Technical Specs + Download Diagram */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 print:hidden">
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            موجودہ ٹوپولوجی:{' '}
            <strong className="text-slate-700 dark:text-slate-200">
              {isThree ? 'تھری فیز (400V)' : 'سنگل فیز (230V)'}
            </strong>
          </span>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowSpecs((prev) => !prev)}
              aria-expanded={showSpecs}
              aria-controls="topology-wire-specs-table"
              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-colors border shadow-xs ${
                showSpecs
                  ? 'bg-sky-600 text-white border-sky-500'
                  : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border-slate-300 dark:border-slate-700'
              }`}
            >
              <Table2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{showSpecs ? 'Hide Technical Specs' : 'Show Technical Specs'}</span>
              {showSpecs ? (
                <ChevronUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadDiagram}
              disabled={isExporting}
              aria-label="Download Diagram"
              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-colors border shadow-xs ${
                exportSuccess
                  ? 'bg-emerald-600 text-white border-emerald-500'
                  : 'bg-slate-900 dark:bg-amber-600 hover:bg-slate-800 dark:hover:bg-amber-500 text-white border-slate-800 dark:border-amber-500'
              } disabled:opacity-60`}
            >
              {exportSuccess ? (
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>{exportSuccess ? 'PNG محفوظ ہو گیا · Download Diagram' : 'Download Diagram (PNG)'}</span>
            </button>
          </div>
        </div>

        {/* Expandable Technical Specs Table (AWG vs mm²) + Automated Breaker Size Calculator */}
        {showSpecs && (() => {
          const breakerCalc = calculateBreakerRecommendation(calcPowerKw, topology);
          return (
            <div
              id="topology-wire-specs-table"
              className="mt-3 rounded-xl border border-sky-200 dark:border-sky-900/60 bg-slate-50 dark:bg-slate-950/60 p-4 space-y-4"
            >
              {/* Automated Breaker Size Calculator */}
              <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-slate-900 p-4 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Calculator className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
                      <span>
                        Breaker Size Calculator ({isThree ? 'Three-Phase 400V' : 'Single-Phase 230V'})
                      </span>
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      انورٹر یا لوڈ کی طاقت (kW) منتخب کریں — موجودہ ٹوپولوجی کے مطابق خودکار MCB/MCCB ریٹنگ حاصل کریں
                    </p>
                  </div>
                  <span
                    dir="ltr"
                    className="text-[11px] font-mono-tech font-bold px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/70 self-start"
                  >
                    {isThree ? '400V √3 · 1.25× Margin' : '230V · 1.25× Margin'}
                  </span>
                </div>

                {/* Power Selection Controls */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 ml-1">
                      پاور (kW):
                    </span>
                    {[3, 5, 8, 10, 15, 20].map((presetKw) => (
                      <button
                        key={presetKw}
                        type="button"
                        onClick={() => onChangeCalcPowerKw(presetKw)}
                        className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-mono-tech font-bold border transition-colors ${
                          calcPowerKw === presetKw
                            ? 'bg-amber-600 text-white border-amber-500'
                            : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-amber-500'
                        }`}
                      >
                        {presetKw}kW
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <label
                      htmlFor="breaker-calc-kw-input"
                      className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap"
                    >
                      کسٹم kW:
                    </label>
                    <input
                      id="breaker-calc-kw-input"
                      type="number"
                      min={1}
                      max={50}
                      step={0.5}
                      value={calcPowerKw}
                      onChange={(e) => onChangeCalcPowerKw(Math.max(1, Math.min(50, Number(e.target.value) || 1)))}
                      dir="ltr"
                      className="w-20 min-h-[34px] px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-mono-tech font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>

                {/* Live Calculated MCB / MCCB Recommendation Strip */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
                  <div className="rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/25 p-2.5">
                    <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                      تجویز کردہ بریکر (MCB/MCCB)
                    </p>
                    <p dir="ltr" className="text-sm sm:text-base font-extrabold font-mono-tech text-emerald-700 dark:text-emerald-400 mt-0.5">
                      {breakerCalc.breakerRating}A {breakerCalc.breakerType}
                    </p>
                    <p dir="ltr" className="text-[10px] font-mono-tech text-slate-600 dark:text-slate-300">
                      {breakerCalc.polesLabel}
                    </p>
                  </div>

                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 p-2.5">
                    <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                      لوڈ کرنٹ بمقابلہ ڈیزائن کرنٹ
                    </p>
                    <p dir="ltr" className="text-sm font-bold font-mono-tech text-slate-900 dark:text-white mt-0.5">
                      {breakerCalc.loadAmps.toFixed(1)}A → {breakerCalc.designAmps.toFixed(1)}A
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                      +25% حفاظتی مارجن شامل
                    </p>
                  </div>

                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 p-2.5">
                    <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                      مطابقت رکھنے والی کاپر تار
                    </p>
                    <p dir="ltr" className="text-sm font-bold font-mono-tech text-amber-700 dark:text-amber-400 mt-0.5">
                      {breakerCalc.cableMm2} ({breakerCalc.cableAwg})
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                      100% خالص کاپر AC کیبل
                    </p>
                  </div>

                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 p-2.5">
                    <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                      لیکیج پروٹیکشن (Sub-DB)
                    </p>
                    <p dir="ltr" className="text-sm font-bold font-mono-tech text-sky-700 dark:text-sky-400 mt-0.5">
                      {breakerCalc.rccbLabel}
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                      الگ N2 نیوٹرل لازمی
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Table2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                  <span>
                    تاروں کے گیج کی تکنیکی تفصیلات (AWG بمقابلہ mm²) —{' '}
                    {isThree ? 'تھری فیز 400V' : 'سنگل فیز 230V'}
                  </span>
                </h4>
                <span className="text-[11px] font-mono-tech text-sky-700 dark:text-sky-400 font-semibold">
                  Pure Electrolytic Copper (100% Cu)
                </span>
              </div>

              <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                <table className="w-full text-right border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-200/70 dark:bg-slate-800/90 text-slate-800 dark:text-slate-100">
                      <th className="p-2.5 font-bold border-b border-slate-200 dark:border-slate-700">سرکٹ / کنکشن پاتھ</th>
                      <th className="p-2.5 font-bold border-b border-slate-200 dark:border-slate-700 whitespace-nowrap">کیبل سائز (mm²)</th>
                      <th className="p-2.5 font-bold border-b border-slate-200 dark:border-slate-700 whitespace-nowrap">مساوی (AWG)</th>
                      <th className="p-2.5 font-bold border-b border-slate-200 dark:border-slate-700 whitespace-nowrap">بریکر / پروٹیکشن</th>
                      <th className="p-2.5 font-bold border-b border-slate-200 dark:border-slate-700">تکنیکی فیلڈ نوٹ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                    {WIRE_GAUGE_SPECS[topology].map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="p-2.5 font-semibold text-slate-900 dark:text-slate-100">{row.circuitUrdu}</td>
                        <td className="p-2.5 font-mono-tech font-bold text-amber-700 dark:text-amber-400 whitespace-nowrap" dir="ltr">
                          {row.mm2}
                        </td>
                        <td className="p-2.5 font-mono-tech font-bold text-sky-700 dark:text-sky-400 whitespace-nowrap" dir="ltr">
                          {row.awg}
                        </td>
                        <td className="p-2.5 font-mono-tech text-emerald-700 dark:text-emerald-400 whitespace-nowrap" dir="ltr">
                          {row.ampBreaker}
                        </td>
                        <td className="p-2.5 text-slate-600 dark:text-slate-300 leading-relaxed">{row.noteUrdu}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })()}

        {/* Live Selected Node Inspector Panel */}
        <div className="mt-3 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/20 p-4 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
              <span>منتخب حصے کی تفصیل: {activeDetail.titleUrdu}</span>
            </p>
            <div className="flex flex-wrap gap-1">
              {([
                { id: 'meter', label: 'میٹر/CT' },
                { id: 'inverter', label: 'انورٹر' },
                { id: 'heavy', label: 'ہیوی بار' },
                { id: 'backupdb', label: 'بیک اپ DB' },
                { id: 'earth', label: 'ارتھنگ' },
                ...(showSubPanel ? [{ id: 'subpanel' as const, label: 'ذیلی پینل' }] : []),
              ] as const).map((nodeBtn) => (
                <button
                  key={nodeBtn.id}
                  type="button"
                  onClick={() => setSelectedNode(nodeBtn.id)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                    selectedNode === nodeBtn.id
                      ? 'bg-amber-600 text-white'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {nodeBtn.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
            <strong>{isThree ? 'تھری فیز کنکشن:' : 'سنگل فیز کنکشن:'}</strong>{' '}
            {isThree ? activeDetail.specThree : activeDetail.specSingle}
          </p>
          <p className="text-xs text-red-700 dark:text-red-400 leading-relaxed font-medium">
            <strong>فیلڈ اصول:</strong> {activeDetail.ruleUrdu}
          </p>
        </div>

        {/* Interactive Voltage Drop Calculator Monitoring Cable Run Length */}
        {(() => {
          const parsedLength = Number(cableLengthInput);
          const hasLength = cableLengthInput.trim() !== '' && Number.isFinite(parsedLength) && parsedLength > 0;
          const vDrop = hasLength
            ? calculateVoltageDrop(calcPowerKw, parsedLength, selectedGaugeMm2, topology)
            : null;
          const activeGaugeObj =
            WIRE_GAUGE_OPTIONS.find((g) => g.mm2 === selectedGaugeMm2) ?? WIRE_GAUGE_OPTIONS[1];

          return (
            <div className="mt-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Activity className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                    <span>
                      Voltage Drop Calculator ({isThree ? 'Three-Phase 400V' : 'Single-Phase 230V'})
                    </span>
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    تار کی ایک طرفہ لمبائی (میٹر) اور کیبل گیج درج کریں — 3% سے زیادہ ڈراپ ہونے پر خودکار انتباہ حاصل کریں
                  </p>
                </div>
                <span
                  dir="ltr"
                  className="text-[11px] font-mono-tech font-bold px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800/70 self-start"
                >
                  Limit: ≤ 3.0% IEC Drop
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {/* 1. Cable Length Input (Monitored) */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="voltage-drop-length-input"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-200"
                  >
                    کیبل کی لمبائی (One-Way Meters)
                  </label>
                  <div className="flex items-center gap-1.5">
                    <input
                      id="voltage-drop-length-input"
                      type="number"
                      min={1}
                      max={500}
                      placeholder="مثلاً 35"
                      value={cableLengthInput}
                      onChange={(e) => onChangeCableLengthInput(e.target.value)}
                      dir="ltr"
                      className="w-full min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono-tech font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                    {hasLength && (
                      <button
                        type="button"
                        onClick={() => onChangeCableLengthInput('')}
                        className="min-h-[38px] px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:text-red-600 shrink-0"
                      >
                        صاف
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {[15, 30, 50, 80, 120].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => onChangeCableLengthInput(String(m))}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono-tech font-bold border transition-colors ${
                          cableLengthInput === String(m)
                            ? 'bg-sky-600 text-white border-sky-500'
                            : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-sky-500'
                        }`}
                      >
                        {m}m
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Selected Wire Gauge */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="voltage-drop-gauge-select"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-200"
                  >
                    منتخب کیبل گیج (mm² / AWG)
                  </label>
                  <select
                    id="voltage-drop-gauge-select"
                    value={selectedGaugeMm2}
                    onChange={(e) => onChangeSelectedGaugeMm2(Number(e.target.value))}
                    dir="ltr"
                    className="w-full min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono-tech font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  >
                    {WIRE_GAUGE_OPTIONS.map((opt) => (
                      <option key={opt.mm2} value={opt.mm2}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">
                    خالص کاپر (100% Cu · ρ = 0.0185 Ω·mm²/m)
                  </p>
                </div>

                {/* 3. Load Power (kW) */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="voltage-drop-kw-input"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-200"
                  >
                    سرکٹ لوڈ (kW)
                  </label>
                  <input
                    id="voltage-drop-kw-input"
                    type="number"
                    min={1}
                    max={50}
                    step={0.5}
                    value={calcPowerKw}
                    onChange={(e) => onChangeCalcPowerKw(Math.max(1, Math.min(50, Number(e.target.value) || 1)))}
                    dir="ltr"
                    className="w-full min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono-tech font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  <p className="text-[10px] text-slate-500 dark:text-slate-400" dir="ltr">
                    Current: {((isThree ? (calcPowerKw * 1000) / (400 * Math.sqrt(3)) : (calcPowerKw * 1000) / 230)).toFixed(1)}A @ {isThree ? '400V 3P' : '230V 1P'}
                  </p>
                </div>
              </div>

              {/* Monitored Voltage Drop Output & Warning */}
              {!vDrop ? (
                <div className="rounded-lg border border-dashed border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/50 p-3 text-xs text-slate-600 dark:text-slate-300 flex items-center gap-2">
                  <Info className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                  <span>
                    وولٹیج ڈراپ کی نگرانی کے لیے اوپر کیبل کی لمبائی (میٹر میں) درج کریں یا 15m–120m بٹن منتخب کریں۔
                  </span>
                </div>
              ) : (
                <div
                  role="status"
                  className={`rounded-xl border p-3.5 space-y-2.5 ${
                    vDrop.status === 'critical'
                      ? 'border-red-300 dark:border-red-800 bg-red-50/90 dark:bg-red-950/35'
                      : vDrop.status === 'warning'
                        ? 'border-amber-300 dark:border-amber-800 bg-amber-50/90 dark:bg-amber-950/30'
                        : 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-950/25'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {vDrop.status === 'optimal' ? (
                        <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                      ) : (
                        <AlertTriangle
                          className={`w-4 h-4 shrink-0 ${
                            vDrop.status === 'critical'
                              ? 'text-red-600 dark:text-red-400'
                              : 'text-amber-600 dark:text-amber-400'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`text-xs sm:text-sm font-extrabold ${
                          vDrop.status === 'critical'
                            ? 'text-red-700 dark:text-red-300'
                            : vDrop.status === 'warning'
                              ? 'text-amber-800 dark:text-amber-300'
                              : 'text-emerald-700 dark:text-emerald-300'
                        }`}
                      >
                        {vDrop.status === 'critical'
                          ? `خطرناک حد سے زیادہ وولٹیج ڈراپ (${vDrop.dropPercent.toFixed(2)}%) — کیبل گرم اور انورٹر ٹرپ ہو سکتا ہے!`
                          : vDrop.status === 'warning'
                            ? `انتباہ: طویل رَن پر وولٹیج ڈراپ 3% سے زیادہ ہے (${vDrop.dropPercent.toFixed(2)}%)`
                            : `محفوظ وولٹیج ڈراپ (${vDrop.dropPercent.toFixed(2)}%) — ${activeGaugeObj.label} اس لمبائی کے لیے موزوں ہے`}
                      </span>
                    </div>

                    <div dir="ltr" className="flex flex-wrap items-center gap-2 text-[11px] font-mono-tech font-bold">
                      <span className="px-2 py-0.5 rounded bg-white/80 dark:bg-slate-900/80 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700">
                        ΔV: {vDrop.dropVolts.toFixed(1)}V ({vDrop.dropPercent.toFixed(2)}%)
                      </span>
                      <span className="px-2 py-0.5 rounded bg-white/80 dark:bg-slate-900/80 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700">
                        End: {vDrop.endVoltage.toFixed(1)}V
                      </span>
                    </div>
                  </div>

                  {vDrop.recommendedOption && (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-black/10 dark:border-white/10">
                      <p className="text-xs text-slate-800 dark:text-slate-200">
                        <strong>سفارش:</strong> {parsedLength}m طویل {isThree ? 'تھری فیز (400V)' : 'سنگل فیز (230V)'} رَن پر{' '}
                        <span dir="ltr" className="font-mono-tech font-bold">{activeGaugeObj.label}</span> ناکافی ہے — کم از کم{' '}
                        <span dir="ltr" className="font-mono-tech font-bold text-emerald-700 dark:text-emerald-400">
                          {vDrop.recommendedOption.label}
                        </span>{' '}
                        استعمال کریں۔
                      </p>
                      <button
                        type="button"
                        onClick={() => onChangeSelectedGaugeMm2(vDrop.recommendedOption!.mm2)}
                        className="min-h-[34px] px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shrink-0 transition-colors"
                      >
                        تجویز کردہ {vDrop.recommendedOption.mm2}mm² منتخب کریں
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })()}
      </figure>
    </div>
  );
};

const SAFETY_PRECAUTIONS = [
  {
    titleUrdu: '1. مکمل AC، بیٹری اور PV DC آئسولیشن',
    detailUrdu:
      'مرمت شروع کرنے سے پہلے مین واپڈا بریکر، بیٹری DC MCCB اور سولر PV DC آئسولیٹر بند کریں، اور ملٹی میٹر سے 0V کی تصدیق کے بغیر کسی تار کو ہاتھ نہ لگائیں۔',
  },
  {
    titleUrdu: '2. ہائی وولٹیج DC آرک فلیش سے بچاؤ (400V–1000V DC)',
    detailUrdu:
      'دھوپ میں سولر پینل اسٹرنگ ہمیشہ چارج رہتی ہے؛ لوڈ چلتے ہوئے MC4 کنیکٹر یا DC فیوز ہرگز نہ کھولیں، پہلے انورٹر اور DC بریکر آف کریں۔',
  },
  {
    titleUrdu: '3. بیک فیڈنگ اور لائیو نیوٹرل کا خطرہ',
    detailUrdu:
      'پرانے گھر کی وائرنگ میں مشترکہ نیوٹرل یا خراب چینج اوور سے واپڈا بند ہونے پر بھی نیوٹرل میں واپسی کرنٹ (Backfeed) آ سکتا ہے—ہمیشہ ٹیسٹر اور کلیمپ میٹر چیک کریں۔',
  },
  {
    titleUrdu: '4. N1 اور N2 نیوٹرل کو ہرگز شارٹ نہ کریں',
    detailUrdu:
      'مین واپڈا نیوٹرل (N1) اور انورٹر بیک اپ نیوٹرل (N2) کو DB باکس میں الگ رکھیں ورنہ 30mA RCCB بار بار ٹرپ ہوگا اور انورٹر کا آؤٹ پٹ اسٹیج جل سکتا ہے۔',
  },
  {
    titleUrdu: '5. حفاظتی اوزار (PPE) اور ارتھنگ چیک (< 2V)',
    detailUrdu:
      '1000V انسولیٹڈ ٹولز، خشک ربر سول جوتے اور ڈائی الیکٹرک دستانے پہنیں، اور فالٹ ٹیسٹنگ سے قبل نیوٹرل-ارتھ وولٹیج 2V AC سے کم ہونے کی تصدیق کریں۔',
  },
] as const;

const GRID_TIE_ISOLATION_STEPS = [
  {
    id: 'main-breaker-off',
    required: true,
    badge: 'لازمی · Required',
    titleEn: 'Main Breaker Off',
    titleUrdu: 'مین واپڈا AC بریکر بند کریں (Main Breaker Off)',
    instructionUrdu:
      'گرڈ ٹائی انورٹر کا AC آؤٹ پٹ بریکر اور مین ڈسٹری بیوشن پینل کا واپڈا بریکر مکمل OFF کریں اور لاک/ٹیگ لگائیں۔',
  },
  {
    id: 'dc-disconnect-open',
    required: true,
    badge: 'لازمی · Required',
    titleEn: 'DC Disconnect Open',
    titleUrdu: 'سولر DC ڈسکنیکٹ کھولیں (DC Disconnect Open)',
    instructionUrdu:
      'انورٹر کے نیچے یا DC DB باکس میں موجود روٹری DC Isolator اور PV String Breakers کو OPEN (OFF) پوزیشن پر لائیں۔',
  },
  {
    id: 'capacitor-bleed',
    required: false,
    badge: 'مرحلہ 3',
    titleEn: 'Wait 5 Mins (Capacitor Discharge)',
    titleUrdu: '5 منٹ انتظار کریں (DC بس کیپیسٹر ڈسچارج)',
    instructionUrdu:
      'گرڈ ٹائی انورٹر کی اسکرین اور LED بند ہونے کے بعد اندرونی ہائی وولٹیج کیپیسٹر خالی ہونے کے لیے کم از کم 5 منٹ انتظار کریں۔',
  },
  {
    id: 'zero-volt-test',
    required: false,
    badge: 'مرحلہ 4',
    titleEn: 'Verify 0V AC & 0V DC',
    titleUrdu: 'ملٹی میٹر سے صفر وولٹ (0V AC / 0V DC) کی تصدیق',
    instructionUrdu:
      'ٹرمینل کھولنے سے قبل L-N، L-E اور انورٹر DC ان پٹ پر ملٹی میٹر سے 0V ہونے کی تصدیق کریں۔',
  },
] as const;

const CITY_GHI_MAP: Record<string, number> = {
  'c-khi': 5.35,
  'c-mux': 5.45,
  'c-qta': 5.65,
  'c-lhe': 5.05,
  'c-skt': 4.95,
  'c-isb': 5.05,
  'c-pew': 5.1,
  'c-glt': 4.9,
};

type TiltSeasonMode = 'annual' | 'summer' | 'winter';

const getOptimalTiltForLatitude = (lat: number, season: TiltSeasonMode): number => {
  if (season === 'summer') return Math.round(Math.max(8, Math.min(35, lat - 13.5)));
  if (season === 'winter') return Math.round(Math.max(20, Math.min(55, lat + 12.5)));
  return Math.round(Math.max(10, Math.min(45, lat - 1.5)));
};

const getTiltYieldPercent = (testedDeg: number, optimalDeg: number): number => {
  const raw = (deg: number) =>
    0.8 * Math.cos(((deg - optimalDeg) * Math.PI) / 180) +
    0.2 * ((1 + Math.cos((deg * Math.PI) / 180)) / 2);
  const optVal = raw(optimalDeg);
  const testedVal = raw(testedDeg);
  return Math.min(100, Math.max(40, (testedVal / optVal) * 100));
};

const OptimalTiltAngleCalculator: React.FC = () => {
  const [selectedCityId, setSelectedCityId] = useState<string>('c-lhe');
  const [latitudeDeg, setLatitudeDeg] = useState<number>(31.5);
  const [seasonMode, setSeasonMode] = useState<TiltSeasonMode>('annual');
  const [testTiltDeg, setTestTiltDeg] = useState<number>(30);
  const [systemKw, setSystemKw] = useState<number>(5);

  const selectedCity =
    selectedCityId === 'custom'
      ? null
      : CITY_TILT_ANGLES.find((c) => c.id === selectedCityId) ?? null;

  const optimalAnnual = getOptimalTiltForLatitude(latitudeDeg, 'annual');
  const optimalSummer = getOptimalTiltForLatitude(latitudeDeg, 'summer');
  const optimalWinter = getOptimalTiltForLatitude(latitudeDeg, 'winter');
  const activeOptimalTilt = getOptimalTiltForLatitude(latitudeDeg, seasonMode);

  const baseGhi = selectedCity ? (CITY_GHI_MAP[selectedCity.id] ?? 5.1) : 5.15;
  const currentYieldPct = getTiltYieldPercent(testTiltDeg, activeOptimalTilt);
  const annualYieldAtTest = getTiltYieldPercent(testTiltDeg, optimalAnnual);
  const summerYieldAtTest = getTiltYieldPercent(testTiltDeg, optimalSummer);
  const winterYieldAtTest = getTiltYieldPercent(testTiltDeg, optimalWinter);

  const optimalAnnualKwh = Math.round(systemKw * baseGhi * 365 * 0.8);
  const testedAnnualKwh = Math.round(optimalAnnualKwh * (currentYieldPct / 100));
  const annualKwhDiff = testedAnnualKwh - optimalAnnualKwh;
  const tiltDelta = Math.abs(testTiltDeg - activeOptimalTilt);

  const handleSelectCity = (cityId: string) => {
    setSelectedCityId(cityId);
    if (cityId !== 'custom') {
      const city = CITY_TILT_ANGLES.find((c) => c.id === cityId);
      if (city) {
        const parsedLat = parseFloat(city.latitude);
        if (Number.isFinite(parsedLat)) {
          setLatitudeDeg(parsedLat);
          setTestTiltDeg(getOptimalTiltForLatitude(parsedLat, seasonMode));
        }
      }
    }
  };

  const handleSeasonChange = (nextSeason: TiltSeasonMode) => {
    setSeasonMode(nextSeason);
    setTestTiltDeg(getOptimalTiltForLatitude(latitudeDeg, nextSeason));
  };

  const handleLatitudeChange = (nextLat: number) => {
    const clamped = Math.max(23, Math.min(37, Number(nextLat.toFixed(1))));
    setSelectedCityId('custom');
    setLatitudeDeg(clamped);
    setTestTiltDeg(getOptimalTiltForLatitude(clamped, seasonMode));
  };

  // Side-View SVG Tilt Diagram Geometry (360 x 212)
  const pivotX = 76;
  const pivotY = 168;
  const panelLength = 172;
  const testRad = (testTiltDeg * Math.PI) / 180;
  const optRad = (activeOptimalTilt * Math.PI) / 180;
  const tipX = pivotX + panelLength * Math.cos(testRad);
  const tipY = pivotY - panelLength * Math.sin(testRad);
  const strutX = pivotX + 0.72 * (tipX - pivotX);
  const strutTopY = pivotY - 0.72 * (pivotY - tipY);
  const optTipX = pivotX + panelLength * Math.cos(optRad);
  const optTipY = pivotY - panelLength * Math.sin(optRad);

  // Side-view Angle Arcs compared to Horizontal Plane (y = pivotY)
  const optArcRadius = 74;
  const optArcEndX = pivotX + optArcRadius * Math.cos(optRad);
  const optArcEndY = pivotY - optArcRadius * Math.sin(optRad);
  const optMidRad = optRad / 2;
  const optLabelX = pivotX + (optArcRadius + 24) * Math.cos(optMidRad);
  const optLabelY = pivotY - (optArcRadius + 24) * Math.sin(optMidRad);

  const testArcRadius = 46;
  const testArcEndX = pivotX + testArcRadius * Math.cos(testRad);
  const testArcEndY = pivotY - testArcRadius * Math.sin(testRad);
  const testMidRad = testRad / 2;
  const testLabelX = pivotX + (testArcRadius + 16) * Math.cos(testMidRad);
  const testLabelY = pivotY - (testArcRadius + 16) * Math.sin(testMidRad);

  const sunTargetElevation =
    seasonMode === 'summer' ? 74 : seasonMode === 'winter' ? 40 : Math.max(42, 90 - latitudeDeg);
  const sunX = 312;
  const sunY = seasonMode === 'summer' ? 30 : seasonMode === 'winter' ? 74 : 46;

  // Efficiency Curve SVG Points (0° to 60°, Y-axis scaled 60% to 100%)
  const curvePoints = Array.from({ length: 13 }, (_, idx) => idx * 5).map((deg) => {
    const pct = getTiltYieldPercent(deg, activeOptimalTilt);
    const x = 32 + (deg / 60) * 276;
    const y = 110 - ((Math.max(60, pct) - 60) / 40) * 86;
    return { deg, pct, x, y };
  });
  const curvePolyline = curvePoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const testedCurveX = 32 + (testTiltDeg / 60) * 276;
  const testedCurveY = 110 - ((Math.max(60, currentYieldPct) - 60) / 40) * 86;
  const optCurveX = 32 + (activeOptimalTilt / 60) * 276;
  const optCurveY = 24;

  return (
    <div
      id="optimal-tilt-calculator"
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-6 space-y-5"
    >
      {/* Header + Season Selector */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Compass className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
            <span>Optimal Tilt Angle Calculator · پاکستان کے شہروں کے لیے بہترین پینل زاویہ</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            اپنا شہر یا عرض بلد (Latitude) منتخب کریں اور افقی سطح (Horizontal Plane) کے مقابلے میں تجویز کردہ زاویے و پیداوار کا براہِ راست مشاہدہ کریں
          </p>
        </div>

        <div
          role="group"
          aria-label="موسمی ترجیح منتخب کریں"
          className="inline-flex flex-wrap p-1 rounded-xl bg-slate-100 dark:bg-slate-800 self-start"
        >
          {([
            { id: 'annual', label: 'سالانہ متوازن (Annual)' },
            { id: 'summer', label: 'گرمیوں کا AC پیک' },
            { id: 'winter', label: 'سردیوں کی دھوپ' },
          ] as const).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => handleSeasonChange(mode.id)}
              aria-pressed={seasonMode === mode.id}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                seasonMode === mode.id
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Side-by-Side: Calculator Controls/Metrics + Dynamic Side-View Tilt Angle SVG Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Calculator Column */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4">
          <div className="space-y-3.5">
            {/* City Selector */}
            <div className="space-y-1.5">
              <label
                htmlFor="tilt-city-select"
                className="block text-xs font-bold text-slate-700 dark:text-slate-200"
              >
                پاکستان کا شہر منتخب کریں (City / Region)
              </label>
              <select
                id="tilt-city-select"
                value={selectedCityId}
                onChange={(e) => handleSelectCity(e.target.value)}
                className="w-full min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs sm:text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                {CITY_TILT_ANGLES.map((city) => (
                  <option key={city.id} value={city.id}>
                    {city.cityUrdu} ({city.latitude})
                  </option>
                ))}
                <option value="custom">کسٹم عرض بلد (Custom Latitude °N)</option>
              </select>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {selectedCity
                  ? `تیز ہوا / ایلیویٹڈ شیڈ زاویہ: ${selectedCity.elevatedShedSafeAngle}`
                  : 'پاکستان کے کسی بھی مقام کا عرض بلد 23°N سے 37°N تک سیٹ کریں'}
              </p>
            </div>

            {/* Latitude + System Size */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="tilt-latitude-input"
                    className="text-xs font-bold text-slate-700 dark:text-slate-200"
                  >
                    عرض بلد (Latitude °N)
                  </label>
                  <span dir="ltr" className="text-xs font-mono-tech font-bold text-sky-700 dark:text-sky-400">
                    {latitudeDeg.toFixed(1)}° N
                  </span>
                </div>
                <input
                  id="tilt-latitude-input"
                  type="range"
                  min={23}
                  max={37}
                  step={0.1}
                  value={latitudeDeg}
                  onChange={(e) => handleLatitudeChange(Number(e.target.value))}
                  dir="ltr"
                  className="w-full accent-sky-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono-tech text-slate-400" dir="ltr">
                  <span>23°N</span>
                  <span>31.5°N</span>
                  <span>37°N</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    سولر سسٹم سائز
                  </span>
                  <span dir="ltr" className="text-xs font-mono-tech font-bold text-emerald-700 dark:text-emerald-400">
                    {systemKw} kW
                  </span>
                </div>
                <div className="flex flex-wrap gap-1" dir="ltr">
                  {[3, 5, 10, 15].map((kw) => (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => setSystemKw(kw)}
                      className={`flex-1 min-h-[36px] px-2 rounded-lg text-xs font-mono-tech font-bold border transition-colors ${
                        systemKw === kw
                          ? 'bg-slate-900 dark:bg-amber-600 text-white border-slate-900 dark:border-amber-500'
                          : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-500'
                      }`}
                    >
                      {kw}kW
                    </button>
                  ))}
                </div>
                <p className="text-[10.5px] text-slate-500 dark:text-slate-400">
                  مطلوبہ رخ: جنوب (True South · 180°)
                </p>
              </div>
            </div>

            {/* Interactive Angle Slider & Quick Presets */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <label htmlFor="tilt-angle-slider" className="font-bold text-slate-800 dark:text-slate-100">
                  اپنا پینل زاویہ ٹیسٹ کریں (Test Panel Tilt)
                </label>
                <span dir="ltr" className="font-mono-tech font-extrabold text-amber-600 dark:text-amber-400">
                  {testTiltDeg}°
                </span>
              </div>
              <input
                id="tilt-angle-slider"
                type="range"
                min={0}
                max={60}
                step={1}
                value={testTiltDeg}
                onChange={(e) => setTestTiltDeg(Number(e.target.value))}
                dir="ltr"
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex flex-wrap items-center justify-between gap-1.5" dir="ltr">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: '0° Flat', deg: 0 },
                    { label: '15° Shed', deg: 15 },
                    { label: `Opt ${activeOptimalTilt}°`, deg: activeOptimalTilt },
                    { label: '45° Winter', deg: 45 },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setTestTiltDeg(preset.deg)}
                      className={`px-2.5 py-1 rounded-lg text-[10.5px] font-mono-tech font-bold border transition-colors ${
                        testTiltDeg === preset.deg
                          ? 'bg-amber-600 text-white border-amber-500'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-500'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
                {tiltDelta > 0 && (
                  <button
                    type="button"
                    onClick={() => setTestTiltDeg(activeOptimalTilt)}
                    className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[10.5px] font-bold transition-colors"
                  >
                    Snap to {activeOptimalTilt}°
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Summary KPI Cards + Seasonal Breakdown */}
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/80 dark:bg-emerald-950/30 p-2.5 text-center">
                <p className="text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-300">
                  تجویز کردہ زاویہ
                </p>
                <p dir="ltr" className="text-xl font-mono-tech font-extrabold text-emerald-700 dark:text-emerald-400 mt-0.5">
                  {activeOptimalTilt}°
                </p>
                <p className="text-[10px] text-slate-600 dark:text-slate-400">
                  {seasonMode === 'annual' ? 'سالانہ بہترین' : seasonMode === 'summer' ? 'گرمی پیک' : 'سردی پیک'}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2.5 text-center">
                <p className="text-[10.5px] font-semibold text-slate-600 dark:text-slate-300">
                  پیداواری کارکردگی
                </p>
                <p
                  dir="ltr"
                  className={`text-xl font-mono-tech font-extrabold mt-0.5 ${
                    currentYieldPct >= 97
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : currentYieldPct >= 92
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {currentYieldPct.toFixed(1)}%
                </p>
                <p dir="ltr" className="text-[10px] font-mono-tech text-slate-500 dark:text-slate-400">
                  {tiltDelta === 0 ? 'Peak 100%' : `-${(100 - currentYieldPct).toFixed(1)}% vs Opt`}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2.5 text-center">
                <p className="text-[10.5px] font-semibold text-slate-600 dark:text-slate-300">
                  تخمینی سالانہ یونٹس
                </p>
                <p dir="ltr" className="text-lg sm:text-xl font-mono-tech font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {testedAnnualKwh.toLocaleString()}
                </p>
                <p
                  dir="ltr"
                  className={`text-[10px] font-mono-tech font-bold ${
                    annualKwhDiff === 0
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {annualKwhDiff === 0 ? 'Max kWh/yr' : `${annualKwhDiff} kWh/yr`}
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              {([
                { label: `سالانہ پیداوار (Opt ${optimalAnnual}°)`, pct: annualYieldAtTest, color: 'bg-sky-500' },
                { label: `گرمیوں کی پیداوار (Opt ${optimalSummer}°)`, pct: summerYieldAtTest, color: 'bg-amber-500' },
                { label: `سردیوں کی پیداوار (Opt ${optimalWinter}°)`, pct: winterYieldAtTest, color: 'bg-emerald-500' },
              ]).map((bar) => (
                <div key={bar.label} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{bar.label}</span>
                    <span dir="ltr" className="font-mono-tech font-bold text-slate-900 dark:text-white">
                      {bar.pct.toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden" dir="ltr">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${bar.color}`}
                      style={{ width: `${Math.min(100, Math.max(10, bar.pct))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Side-View Tilt Angle SVG Visualization (Next to Calculator) */}
        <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-slate-950 p-4 flex flex-col justify-between space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
              <Sun className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
              <span>سائیڈ ویو زاویہ آرک (Suggested Tilt vs Horizontal Plane)</span>
            </span>
            <span
              dir="ltr"
              className="text-[11px] font-mono-tech font-bold px-2 py-0.5 rounded bg-emerald-950/90 text-emerald-300 border border-emerald-700/60"
            >
              Suggested: {activeOptimalTilt}°
            </span>
          </div>

          <svg
            id="tilt-side-view-arc-svg"
            viewBox="0 0 360 212"
            className="w-full h-auto rounded-lg bg-slate-900/75 border border-slate-800/90"
            role="img"
            aria-label={`افقی سطح (0 ڈگری) کے مقابلے میں تجویز کردہ پینل زاویہ ${activeOptimalTilt} ڈگری کا سائیڈ ویو آرک`}
          >
            <defs>
              <linearGradient id="suggested-arc-fill" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#34D399" stopOpacity="0.08" />
              </linearGradient>
            </defs>

            {/* Degree Reference Ticks from Horizontal (15°, 30°, 45°) */}
            {[15, 30, 45].map((deg) => {
              const r = (deg * Math.PI) / 180;
              const rx = pivotX + 190 * Math.cos(r);
              const ry = pivotY - 190 * Math.sin(r);
              return (
                <line
                  key={deg}
                  x1={pivotX}
                  y1={pivotY}
                  x2={rx.toFixed(1)}
                  y2={ry.toFixed(1)}
                  stroke="#334155"
                  strokeWidth="0.9"
                  strokeDasharray="2 4"
                  opacity="0.7"
                />
              );
            })}

            {/* Sun & Incoming Rays */}
            <circle cx={sunX} cy={sunY} r="16" fill="#F59E0B" fillOpacity="0.22" />
            <circle cx={sunX} cy={sunY} r="9" fill="#FBBF24" />
            <line
              x1={sunX - 18}
              y1={sunY + 14}
              x2={pivotX + 95}
              y2={pivotY - 58}
              stroke="#FCD34D"
              strokeWidth="1.4"
              strokeDasharray="4 4"
              opacity="0.7"
            />
            <line
              x1={sunX - 5}
              y1={sunY + 20}
              x2={pivotX + 128}
              y2={pivotY - 38}
              stroke="#FCD34D"
              strokeWidth="1.4"
              strokeDasharray="4 4"
              opacity="0.7"
            />
            <text x={sunX - 24} y={sunY + 4} fill="#FDE68A" fontSize="9.5" fontWeight="700" textAnchor="end">
              Sun ~{Math.round(sunTargetElevation)}°
            </text>

            {/* Horizontal Plane Baseline (0° Reference) */}
            <line x1="24" y1={pivotY} x2="336" y2={pivotY} stroke="#94A3B8" strokeWidth="2.2" />
            <line
              x1={pivotX}
              y1={pivotY}
              x2="322"
              y2={pivotY}
              stroke="#CBD5E1"
              strokeWidth="1.6"
              strokeDasharray="5 4"
            />
            <text x="24" y={pivotY + 16} fill="#94A3B8" fontSize="9.5" fontWeight="600">
              Roof Slab
            </text>
            <text x="332" y={pivotY + 16} fill="#CBD5E1" fontSize="9.5" fontWeight="700" textAnchor="end">
              0° Horizontal Plane (افقی سطح)
            </text>

            {/* Suggested Optimal Angle Shaded Wedge & Outer Arc */}
            <path
              d={`M ${pivotX} ${pivotY} L ${pivotX + optArcRadius} ${pivotY} A ${optArcRadius} ${optArcRadius} 0 0 0 ${optArcEndX.toFixed(1)} ${optArcEndY.toFixed(1)} Z`}
              fill="url(#suggested-arc-fill)"
            />
            <path
              d={`M ${pivotX + optArcRadius} ${pivotY} A ${optArcRadius} ${optArcRadius} 0 0 0 ${optArcEndX.toFixed(1)} ${optArcEndY.toFixed(1)}`}
              fill="none"
              stroke="#10B981"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle cx={pivotX + optArcRadius} cy={pivotY} r="3" fill="#10B981" />
            <circle cx={optArcEndX} cy={optArcEndY} r="3.5" fill="#10B981" />

            {/* Suggested Optimal Panel Vector Line (Always visible vs horizontal) */}
            <line
              x1={pivotX}
              y1={pivotY}
              x2={optTipX}
              y2={optTipY}
              stroke="#10B981"
              strokeWidth={tiltDelta === 0 ? 3 : 2.4}
              strokeDasharray={tiltDelta === 0 ? undefined : '6 4'}
            />
            <circle cx={optTipX} cy={optTipY} r="3.5" fill="#10B981" />

            {/* Suggested Arc Label */}
            <g transform={`translate(${optLabelX.toFixed(1)}, ${optLabelY.toFixed(1)})`}>
              <rect
                x="-36"
                y="-11"
                width="76"
                height="18"
                rx="5"
                fill="#064E3B"
                stroke="#10B981"
                strokeWidth="1.2"
              />
              <text x="2" y="1.5" fill="#6EE7B7" fontSize="9.5" fontWeight="800" textAnchor="middle">
                Opt {activeOptimalTilt}°
              </text>
            </g>

            {/* Steel Support Strut */}
            <line
              x1={strutX}
              y1={pivotY}
              x2={strutX}
              y2={strutTopY}
              stroke="#475569"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Tested Tilt Solar Panel Module */}
            <line
              x1={pivotX}
              y1={pivotY}
              x2={tipX}
              y2={tipY}
              stroke="#38BDF8"
              strokeWidth="7.5"
              strokeLinecap="round"
            />
            <line
              x1={pivotX}
              y1={pivotY}
              x2={tipX}
              y2={tipY}
              stroke="#E0F2FE"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx={pivotX} cy={pivotY} r="5" fill="#F59E0B" stroke="#0F172A" strokeWidth="1.5" />

            {/* Tested Angle Inner Arc (shown when user tests a different angle) */}
            {testTiltDeg > 0 && tiltDelta > 0 && (
              <g>
                <path
                  d={`M ${pivotX + testArcRadius} ${pivotY} A ${testArcRadius} ${testArcRadius} 0 0 0 ${testArcEndX.toFixed(1)} ${testArcEndY.toFixed(1)}`}
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="2.2"
                />
                <text
                  x={testLabelX}
                  y={Math.min(pivotY - 6, testLabelY + 3)}
                  fill="#FBBF24"
                  fontSize="10"
                  fontWeight="800"
                >
                  {testTiltDeg}°
                </text>
              </g>
            )}
          </svg>

          {/* Compact Legend for Side-View Arcs */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] text-slate-300 px-1" dir="ltr">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-1.5 rounded-full bg-emerald-500 inline-block" />
              <span>Suggested Arc ({activeOptimalTilt}°)</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-slate-300 inline-block" />
              <span>Horizontal Plane (0°)</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-1.5 rounded-full bg-sky-400 inline-block" />
              <span>Panel Tilt ({testTiltDeg}°)</span>
            </span>
          </div>

          {/* Energy Production vs Tilt Angle Curve (SVG) */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3 space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-bold text-slate-100 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                <span>زاویہ (0°–60°) کے لحاظ سے بجلی کی پیداوار کا گراف</span>
              </span>
              <span dir="ltr" className="text-[10px] font-mono-tech text-slate-400">
                60% – 100% Yield
              </span>
            </div>

            <svg
              viewBox="0 0 340 128"
              className="w-full h-auto"
              role="img"
              aria-label="سولر پینل زاویے اور پیداوار کی شرح کا گراف"
            >
              <line x1="32" y1="24" x2="308" y2="24" stroke="#475569" strokeOpacity="0.6" strokeDasharray="3 3" />
              <line x1="32" y1="67" x2="308" y2="67" stroke="#475569" strokeOpacity="0.45" strokeDasharray="3 3" />
              <line x1="32" y1="110" x2="308" y2="110" stroke="#64748B" strokeOpacity="0.7" />
              <text x="26" y="27" fill="#94A3B8" fontSize="8.5" textAnchor="end">100%</text>
              <text x="26" y="70" fill="#94A3B8" fontSize="8.5" textAnchor="end">80%</text>
              <text x="26" y="113" fill="#94A3B8" fontSize="8.5" textAnchor="end">60%</text>

              <polyline
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={curvePolyline}
              />

              <line
                x1={optCurveX}
                y1={optCurveY}
                x2={optCurveX}
                y2="110"
                stroke="#10B981"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <circle cx={optCurveX} cy={optCurveY} r="4.5" fill="#10B981" stroke="#0F172A" strokeWidth="1.5" />

              <circle cx={testedCurveX} cy={testedCurveY} r="5.5" fill="#F59E0B" stroke="#0F172A" strokeWidth="1.5" />
              <text
                x={Math.min(295, Math.max(46, testedCurveX))}
                y={Math.max(14, testedCurveY - 9)}
                fill="#FBBF24"
                fontSize="9"
                fontWeight="800"
                textAnchor="middle"
              >
                {testTiltDeg}° ({currentYieldPct.toFixed(0)}%)
              </text>

              {[0, 15, 30, 45, 60].map((deg) => {
                const tickX = 32 + (deg / 60) * 276;
                return (
                  <text key={deg} x={tickX} y="123" fill="#94A3B8" fontSize="8.5" textAnchor="middle">
                    {deg}°
                  </text>
                );
              })}
            </svg>
          </div>
        </div>
      </div>

      {/* City Summary Note */}
      <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/20 px-4 py-3 text-xs text-slate-700 dark:text-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span>
          <strong>مقام کا خلاصہ ({selectedCity ? selectedCity.cityUrdu : `${latitudeDeg.toFixed(1)}° N`}):</strong>{' '}
          سال بھر مستقل زاویہ <strong dir="ltr">{optimalAnnual}°</strong>، گرمیوں میں{' '}
          <strong dir="ltr">{optimalSummer}°</strong> اور سردیوں میں <strong dir="ltr">{optimalWinter}°</strong> بہتر پیداوار دیتا ہے۔
        </span>
        {selectedCity && (
          <span className="text-[11px] font-semibold text-amber-800 dark:text-amber-300 shrink-0">
            سالانہ رینج: {selectedCity.annualAngle}
          </span>
        )}
      </div>
    </div>
  );
};

interface GroundingAuditModuleProps {
  selectedKw: number;
  onSelectKw: (kw: number) => void;
  earthOhmsInput: string;
  onChangeEarthOhmsInput: (val: string) => void;
}

const GroundingAndAuditModule: React.FC<GroundingAuditModuleProps> = ({
  selectedKw,
  onSelectKw,
  earthOhmsInput,
  onChangeEarthOhmsInput,
}) => {
  const activeSpec =
    GROUNDING_PROTECTION_SPECS.find((s) => s.kw === selectedKw) ||
    GROUNDING_PROTECTION_SPECS[2];

  const parsedOhms = Number(earthOhmsInput);
  const hasReading =
    earthOhmsInput.trim() !== '' && Number.isFinite(parsedOhms) && parsedOhms >= 0;
  const isPass = hasReading && parsedOhms <= activeSpec.maxResistanceOhms;

  return (
    <div className="space-y-6">
      {/* 1. Grounding & Lightning Protection Table (1kW, 3kW, 5kW, 10kW, 20kW) */}
      <div
        id="grounding-lightning-table"
        className="scroll-mt-20 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-6 space-y-4"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
              <span>Grounding &amp; Lightning Protection · ارتھنگ راڈ گہرائی اور تار گیج چارٹ (1kW–20kW)</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              1kW، 3kW، 5kW، 10kW اور 20kW سولر سسٹمز کے لیے گراؤنڈ راڈ کی گہرائی (فٹ) اور ارتھنگ کیبل کا معیاری گیج (AWG / mm²)
            </p>
          </div>
          <span
            dir="ltr"
            className="text-[11px] font-mono-tech font-bold px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/70 self-start"
          >
            IEC 62305 / Earthing &lt; 2Ω
          </span>
        </div>

        {/* Visual Depth Comparison Bars */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {GROUNDING_PROTECTION_SPECS.map((spec) => {
            const isSelected = spec.kw === selectedKw;
            const depthPct = Math.round((spec.rodDepthMinFt / 16) * 100);
            return (
              <button
                key={spec.id}
                type="button"
                onClick={() => onSelectKw(spec.kw)}
                className={`rounded-xl border p-3 text-right transition-colors space-y-2 ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 hover:border-emerald-400'
                }`}
              >
                <div className="flex items-center justify-between gap-1" dir="ltr">
                  <span className="text-xs font-mono-tech font-extrabold text-slate-900 dark:text-white">
                    {spec.capacityLabel}
                  </span>
                  <span className="text-[10px] font-mono-tech font-bold text-emerald-700 dark:text-emerald-400">
                    {spec.rodDepthMinFt}ft+
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden" dir="ltr">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all"
                    style={{ width: `${Math.min(100, depthPct)}%` }}
                  />
                </div>
                <p dir="ltr" className="text-[10.5px] font-mono-tech text-slate-600 dark:text-slate-300 truncate">
                  {spec.earthWireMm2.split(' ')[0]} mm² ({spec.earthWireAwg})
                </p>
              </button>
            );
          })}
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-right border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-100">
                <th className="p-3 font-bold whitespace-nowrap">سسٹم گنجائش</th>
                <th className="p-3 font-bold whitespace-nowrap">راڈ کی گہرائی (Feet)</th>
                <th className="p-3 font-bold whitespace-nowrap">ارتھنگ تار (mm² / AWG)</th>
                <th className="p-3 font-bold whitespace-nowrap">لائٹننگ اریسٹر تار</th>
                <th className="p-3 font-bold whitespace-nowrap">زیادہ سے زیادہ مزاحمت</th>
                <th className="p-3 font-bold">پِٹس و فیلڈ نوٹ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
              {GROUNDING_PROTECTION_SPECS.map((row) => {
                const isSelected = row.kw === selectedKw;
                return (
                  <tr
                    key={row.id}
                    id={row.id}
                    onClick={() => onSelectKw(row.kw)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-emerald-50/75 dark:bg-emerald-950/30'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <td dir="ltr" className="p-3 font-mono-tech font-extrabold text-slate-900 dark:text-white whitespace-nowrap">
                      {row.capacityLabel}
                    </td>
                    <td className="p-3 font-semibold text-amber-700 dark:text-amber-400 whitespace-nowrap">
                      {row.rodDepthFt}
                    </td>
                    <td dir="ltr" className="p-3 font-mono-tech font-bold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                      {row.earthWireMm2} ({row.earthWireAwg})
                    </td>
                    <td dir="ltr" className="p-3 font-mono-tech font-bold text-red-700 dark:text-red-400 whitespace-nowrap">
                      {row.lightningWireMm2} ({row.lightningWireAwg})
                    </td>
                    <td dir="ltr" className="p-3 font-mono-tech font-bold text-sky-700 dark:text-sky-400 whitespace-nowrap">
                      ≤ {row.maxResistanceOhms.toFixed(1)} Ω
                    </td>
                    <td className="p-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      <strong>{row.pitCount}:</strong> {row.noteUrdu}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. Interactive System Grounding Audit (Ohms Validator) */}
      <div
        id="system-grounding-audit"
        className="scroll-mt-20 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-6 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Gauge className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
              <span>System Grounding Audit · ارتھ مزاحمت (Ohms) حفاظتی جانچ</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              ارتھ ٹیسٹر پر ماپی گئی مزاحمت (Ω) درج کریں — 1kW تا 20kW حفاظتی معیار کے مطابق فوری Pass / Action Required نتیجہ حاصل کریں
            </p>
          </div>
          <span
            dir="ltr"
            className="text-xs font-mono-tech font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 self-start"
          >
            {activeSpec.capacityLabel} Limit: ≤ {activeSpec.maxResistanceOhms.toFixed(1)} Ω
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
          <div className="md:col-span-6 space-y-3">
            <div>
              <span className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                سسٹم سائز منتخب کریں (1kW–20kW)
              </span>
              <div className="flex flex-wrap gap-1.5" dir="ltr">
                {GROUNDING_PROTECTION_SPECS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onSelectKw(s.kw)}
                    className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-mono-tech font-bold border transition-colors ${
                      selectedKw === s.kw
                        ? 'bg-slate-900 dark:bg-amber-600 text-white border-slate-900 dark:border-amber-500'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-amber-500'
                    }`}
                  >
                    {s.capacityLabel}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="grounding-ohms-input"
                className="block text-xs font-bold text-slate-700 dark:text-slate-200"
              >
                ماپی گئی ارتھ مزاحمت (Measured Earth Resistance in Ohms Ω)
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="grounding-ohms-input"
                  type="number"
                  min={0}
                  max={100}
                  step={0.1}
                  placeholder="مثلاً 1.2"
                  value={earthOhmsInput}
                  onChange={(e) => onChangeEarthOhmsInput(e.target.value)}
                  dir="ltr"
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono-tech font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                {earthOhmsInput && (
                  <button
                    type="button"
                    onClick={() => onChangeEarthOhmsInput('')}
                    className="min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-red-600 shrink-0"
                  >
                    صاف
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1" dir="ltr">
                {[0.8, 1.4, 1.9, 2.8, 4.5].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => onChangeEarthOhmsInput(String(val))}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono-tech font-bold border transition-colors ${
                      earthOhmsInput === String(val)
                        ? 'bg-amber-600 text-white border-amber-500'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-500'
                    }`}
                  >
                    {val} Ω
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-6">
            {!hasReading ? (
              <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/50 p-5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-2">
                <p className="font-bold text-slate-800 dark:text-slate-100">
                  ارتھ ٹیسٹ ریڈنگ درج کریں
                </p>
                <p>
                  {activeSpec.capacityLabel} سولر سسٹم کے لیے محفوظ ارتھنگ کی حد{' '}
                  <strong dir="ltr" className="font-mono-tech text-emerald-700 dark:text-emerald-400">
                    ≤ {activeSpec.maxResistanceOhms.toFixed(1)} Ω
                  </strong>{' '}
                  اور مطلوبہ راڈ گہرائی <strong>{activeSpec.rodDepthFt}</strong> ہے۔
                </p>
              </div>
            ) : (
              <div
                role="status"
                className={`rounded-xl border p-4 sm:p-5 space-y-3 ${
                  isPass
                    ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/85 dark:bg-emerald-950/30'
                    : 'border-red-300 dark:border-red-800 bg-red-50/90 dark:bg-red-950/30'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {isPass ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" aria-hidden="true" />
                    )}
                    <span
                      className={`text-sm sm:text-base font-extrabold ${
                        isPass
                          ? 'text-emerald-800 dark:text-emerald-300'
                          : 'text-red-800 dark:text-red-300'
                      }`}
                    >
                      {isPass
                        ? 'Pass — ارتھنگ سسٹم محفوظ معیار کے مطابق ہے'
                        : 'Action Required — ارتھنگ مزاحمت حد سے زیادہ ہے!'}
                    </span>
                  </div>

                  <span
                    dir="ltr"
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono-tech font-extrabold border ${
                      isPass
                        ? 'bg-emerald-600 text-white border-emerald-500'
                        : 'bg-red-600 text-white border-red-500'
                    }`}
                  >
                    {isPass ? 'PASS' : 'ACTION REQUIRED'} · {parsedOhms.toFixed(1)}Ω
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {isPass ? (
                    <>
                      ماپی گئی ریڈنگ <strong dir="ltr">{parsedOhms.toFixed(1)} Ω</strong> منتخب{' '}
                      <strong dir="ltr">{activeSpec.capacityLabel}</strong> معیار (
                      <strong dir="ltr">≤ {activeSpec.maxResistanceOhms.toFixed(1)} Ω</strong>) پر پورا اترتی ہے۔{' '}
                      <span dir="ltr" className="font-mono-tech font-bold">
                        {activeSpec.earthWireMm2} ({activeSpec.earthWireAwg})
                      </span>{' '}
                      تار اور براس کلیمپس کو چیک کر کے لاگ محفوظ کریں۔
                    </>
                  ) : (
                    <>
                      ماپی گئی ریڈنگ <strong dir="ltr">{parsedOhms.toFixed(1)} Ω</strong>، منتخب{' '}
                      <strong dir="ltr">{activeSpec.capacityLabel}</strong> کی زیادہ سے زیادہ حد (
                      <strong dir="ltr">{activeSpec.maxResistanceOhms.toFixed(1)} Ω</strong>) سے{' '}
                      <strong dir="ltr">{(parsedOhms - activeSpec.maxResistanceOhms).toFixed(1)} Ω</strong>{' '}
                      زیادہ ہے۔ فوراً ارتھ پِٹ میں پانی اور بینٹونائٹ/کیمیکل کمپاؤنڈ شامل کریں، راڈ کو{' '}
                      <strong>{activeSpec.rodDepthFt}</strong> تک گہرا کریں یا متوازی دوسرا ارتھ بور جوڑیں۔
                    </>
                  )}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const SubPanelExpansionGuide: React.FC<{ topology: TopologyMode }> = ({ topology }) => {
  const [subTopology, setSubTopology] = useState<TopologyMode>(topology);
  const [feederBreaker, setFeederBreaker] = useState<25 | 32 | 40>(32);

  useEffect(() => {
    setSubTopology(topology);
  }, [topology]);

  const isThree = subTopology === 'three';
  const feederCable = feederBreaker === 40 ? '10 mm² (8 AWG)' : feederBreaker === 32 ? '6 mm² (10 AWG)' : '4 mm² (12 AWG)';

  return (
    <div
      id="sub-panel-expansion"
      className="scroll-mt-20 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-6 space-y-4"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <GitBranch className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
            <span>Sub-Panel Expansion Guide · اضافی ذیلی DB باکس لگانے کا مکمل خاکہ</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            اوپری منزل یا الگ پورشن کے لیے ذیلی DB باکس لگاتے وقت الگ بیک اپ نیوٹرل بس بار (N2) اور ارتھ بس بار (PE) کے کنکشن دیکھیں
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800" role="group" aria-label="سب پینل فیز منتخب کریں">
            <button
              type="button"
              onClick={() => setSubTopology('single')}
              className={`min-h-[34px] px-3 rounded-lg text-xs font-bold transition-colors ${
                !isThree ? 'bg-amber-600 text-white' : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              Single-Phase (2P)
            </button>
            <button
              type="button"
              onClick={() => setSubTopology('three')}
              className={`min-h-[34px] px-3 rounded-lg text-xs font-bold transition-colors ${
                isThree ? 'bg-sky-600 text-white' : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              Three-Phase (4P)
            </button>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800" dir="ltr">
            {([25, 32, 40] as const).map((amp) => (
              <button
                key={amp}
                type="button"
                onClick={() => setFeederBreaker(amp)}
                className={`min-h-[34px] px-2.5 rounded-lg text-xs font-mono-tech font-bold transition-colors ${
                  feederBreaker === amp ? 'bg-emerald-600 text-white' : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                {amp}A
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Visual Sub-Panel Auxiliary DB Wiring Diagram (SVG) */}
      <figure className="rounded-xl bg-slate-950 border border-slate-800 p-3 sm:p-4 overflow-x-auto">
        <svg
          viewBox="0 0 760 280"
          className="w-full min-w-[640px] h-auto"
          role="img"
          aria-label="مین انورٹر DB سے اضافی سب پینل DB باکس، بیک اپ نیوٹرل بس بار اور ارتھ بس بار کا بصری وائرنگ ڈایاگرام"
        >
          {/* Left: Main Solar / Inverter Distribution DB */}
          <rect x="20" y="24" width="230" height="232" rx="10" fill="#0F172A" stroke="#F59E0B" strokeWidth="2.2" />
          <text x="135" y="48" textAnchor="middle" fill="#FBBF24" fontSize="12" fontWeight="800">
            MAIN SOLAR DB BOX
          </text>
          <text x="135" y="65" textAnchor="middle" fill="#94A3B8" fontSize="9.5">
            ({isThree ? '400V L1/L2/L3 + N2' : '230V L + N2'} Backup Out)
          </text>

          {/* Main Feeder MCB */}
          <rect x="44" y="82" width="182" height="44" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.6" />
          <text x="135" y="102" textAnchor="middle" fill="#E0F2FE" fontSize="10.5" fontWeight="700">
            Feeder MCB: {feederBreaker}A {isThree ? '4P' : '2P'}
          </text>
          <text x="135" y="118" textAnchor="middle" fill="#7DD3FC" fontSize="9">
            Cable: {feederCable}
          </text>

          {/* Main Isolated Backup Neutral N2 Bus-Bar */}
          <rect x="44" y="140" width="182" height="38" rx="6" fill="#064E3B" stroke="#34D399" strokeWidth="1.6" />
          <text x="135" y="157" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontWeight="800">
            Main Backup Neutral (N2)
          </text>
          <text x="135" y="171" textAnchor="middle" fill="#A7F3D0" fontSize="8.5">
            Keep N2 Separate from Grid N1!
          </text>

          {/* Main Earth Bus-Bar (PE) */}
          <rect x="44" y="192" width="182" height="42" rx="6" fill="#022C22" stroke="#10B981" strokeWidth="1.6" />
          <text x="135" y="211" textAnchor="middle" fill="#34D399" fontSize="10" fontWeight="800">
            Main Earth Bus-Bar (PE)
          </text>
          <text x="135" y="226" textAnchor="middle" fill="#6EE7B7" fontSize="8.5">
            To Earth Pit (&lt; 2 Ω)
          </text>

          {/* Interconnecting Trunk Cables */}
          {/* Live Phase(s) */}
          <line x1="250" y1="98" x2="430" y2="98" stroke="#EF4444" strokeWidth="4" />
          <text x="340" y="90" textAnchor="middle" fill="#FCA5A5" fontSize="9.5" fontWeight="700">
            {isThree ? 'L1 + L2 + L3 Live Phases' : 'Live Phase (L)'} · {feederCable}
          </text>

          {/* Isolated N2 Feeder */}
          <line x1="250" y1="159" x2="430" y2="159" stroke="#38BDF8" strokeWidth="3.5" strokeDasharray="6 3" />
          <text x="340" y="150" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontWeight="700">
            Isolated Backup Neutral (N2 Only)
          </text>

          {/* PE Earth Continuity */}
          <line x1="250" y1="213" x2="430" y2="213" stroke="#10B981" strokeWidth="3.5" />
          <text x="340" y="205" textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontWeight="700">
            6–10mm² Green/Yellow Earth (PE)
          </text>

          {/* Right: Auxiliary Sub-Panel DB Box */}
          <rect x="430" y="24" width="310" height="232" rx="10" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.2" />
          <text x="585" y="48" textAnchor="middle" fill="#38BDF8" fontSize="12" fontWeight="800">
            AUXILIARY SUB-PANEL DB BOX
          </text>
          <text x="585" y="65" textAnchor="middle" fill="#94A3B8" fontSize="9.5">
            (اوپری منزل / نیا پورشن — مقامی بیک اپ لوڈز)
          </text>

          {/* Local 30mA RCCB + Branch MCBs */}
          <rect x="452" y="80" width="126" height="52" rx="6" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.6" />
          <text x="515" y="102" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="800">
            {feederBreaker}A {isThree ? '4P' : '2P'} 30mA RCCB
          </text>
          <text x="515" y="119" textAnchor="middle" fill="#CBD5E1" fontSize="8.5">
            Local Shock Protection
          </text>

          <rect x="592" y="80" width="128" height="52" rx="6" fill="#1E293B" stroke="#64748B" strokeWidth="1.4" />
          <text x="656" y="102" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="700">
            Branch MCBs (10A/16A)
          </text>
          <text x="656" y="119" textAnchor="middle" fill="#94A3B8" fontSize="8.5">
            Lights · Fans · Sockets
          </text>
          <line x1="578" y1="106" x2="592" y2="106" stroke="#EF4444" strokeWidth="3" />

          {/* Sub-Panel Neutral Bus-Bar (N2) */}
          <rect x="452" y="144" width="268" height="40" rx="6" fill="#082F49" stroke="#38BDF8" strokeWidth="1.8" />
          <text x="586" y="162" textAnchor="middle" fill="#7DD3FC" fontSize="10.5" fontWeight="800">
            SUB-PANEL NEUTRAL BUS-BAR (N2)
          </text>
          <text x="586" y="177" textAnchor="middle" fill="#BAE6FD" fontSize="8.5">
            RCCB Out Neutral + All Sub-Panel Room Neutrals Bonded Here (Insulated from Box)
          </text>

          {/* Sub-Panel Earth Bus-Bar (PE) */}
          <rect x="452" y="196" width="268" height="42" rx="6" fill="#022C22" stroke="#10B981" strokeWidth="1.8" />
          <text x="586" y="214" textAnchor="middle" fill="#34D399" fontSize="10.5" fontWeight="800">
            SUB-PANEL EARTH BUS-BAR (PE)
          </text>
          <text x="586" y="229" textAnchor="middle" fill="#A7F3D0" fontSize="8.5">
            Bonded to Metal Enclosure + All Room 3-Pin Sockets Earth Wire
          </text>
        </svg>
      </figure>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-3.5 space-y-1">
          <p className="font-bold text-sky-700 dark:text-sky-400">1. علیحدہ نیوٹرل بس بار (N2)</p>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            نئے سب پینل میں مین انورٹر کے بیک اپ نیوٹرل (N2) کو الگ انسولیٹڈ بس بار پر لگائیں؛ پرانے واپڈا نیوٹرل (N1) سے جوڑنے پر 30mA RCCB فوراً ٹرپ ہوگا۔
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-3.5 space-y-1">
          <p className="font-bold text-emerald-700 dark:text-emerald-400">2. ارتھ بس بار (PE) بانڈنگ</p>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            سب پینل کی PE بس بار کو 6mm² گرین/یلو کاپر سے مین ارتھ پِٹ اور نئے باکس کی دھاتی باڈی سے لازمی جوڑیں، اور کبھی N2 کے ساتھ شارٹ نہ کریں۔
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-3.5 space-y-1">
          <p className="font-bold text-amber-700 dark:text-amber-400">3. فیڈر بریکر و تار سائز</p>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            مین DB سے ذیلی DB تک <span dir="ltr" className="font-mono-tech font-bold">{feederBreaker}A {isThree ? '4P' : '2P'}</span> MCB اور کم از کم{' '}
            <span dir="ltr" className="font-mono-tech font-bold">{feederCable}</span> خالص کاپر کیبل استعمال کریں۔
          </p>
        </div>
      </div>
    </div>
  );
};

interface PhaseStepDef {
  id: string;
  stepNum: number;
  titleUrdu: string;
  probeUrdu: string;
  readingDisplay: string;
  readingSub: string;
  resultUrdu: string;
  highlightProbes: 'n-pe' | 'l-n' | 'diff-phase' | 'same-phase';
}

const PHASE_ID_STEPS: PhaseStepDef[] = [
  {
    id: 'step-n-pe',
    stepNum: 1,
    titleUrdu: '1. پہلے نیوٹرل (N) اور ارتھ (PE) کی تصدیق کریں',
    probeUrdu: 'ملٹی میٹر کو 600V AC پر سیٹ کریں: کالی لیڈ (COM) ارتھ بس بار اور لال لیڈ نیوٹرل بس بار پر رکھیں۔',
    readingDisplay: '0.4 V AC',
    readingSub: 'N ↔ PE (< 2V Safe)',
    resultUrdu: 'اگر وولٹیج 2V AC سے کم ہو تو نیوٹرل اور ارتھ درست ہیں (فیز شناخت کا بنیاد بن گیا)۔',
    highlightProbes: 'n-pe',
  },
  {
    id: 'step-l-n',
    stepNum: 2,
    titleUrdu: '2. ہر بریکر کو نیوٹرل (N) کے ساتھ چیک کریں',
    probeUrdu: 'کالی لیڈ نیوٹرل (N) پر رکھیں اور لال لیڈ باری باری L1، L2، L3 کے بریکرز پر لگائیں۔',
    readingDisplay: '230 V AC',
    readingSub: 'L1-N / L2-N / L3-N',
    resultUrdu: 'تینوں فیزز میں سے ہر ایک نیوٹرل کے مقابلے میں ~220V سے 240V AC دکھائے گا۔',
    highlightProbes: 'l-n',
  },
  {
    id: 'step-diff-phase',
    stepNum: 3,
    titleUrdu: '3. دو الگ فیزز کے درمیان وولٹیج ٹیسٹ (400V Check)',
    probeUrdu: 'ایک لیڈ L1 (سرخ) اور دوسری L2 (پیلا) یا L3 (نیلا) پر رکھیں۔',
    readingDisplay: '400 V AC',
    readingSub: 'L1 ↔ L2 (Different Phase)',
    resultUrdu: 'اگر میٹر 380V–415V AC دکھائے تو دونوں تاریں مختلف فیزز ہیں (مثلاً L1 اور L2)۔',
    highlightProbes: 'diff-phase',
  },
  {
    id: 'step-same-phase',
    stepNum: 4,
    titleUrdu: '4. ایک ہی فیز کے بریکرز الگ پہچاننا (0V Check)',
    probeUrdu: 'اگر دو بریکرز پر لیڈز رکھنے سے وولٹیج صفر آئے تو سمجھ لیں دونوں ایک ہی فیز پر ہیں۔',
    readingDisplay: '0.0 V AC',
    readingSub: 'L1 ↔ L1 (Same Phase)',
    resultUrdu: 'اب کلر ٹیپ (Red=L1, Yellow=L2, Blue=L3) لگا کر ACs اور کمروں کا لوڈ برابر تقسیم کریں۔',
    highlightProbes: 'same-phase',
  },
];

const PhaseIdentificationModule: React.FC = () => {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const currentStep = PHASE_ID_STEPS[activeStepIdx] || PHASE_ID_STEPS[0];

  return (
    <div
      id="phase-identification-guide"
      className="scroll-mt-20 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-6 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
            <span>Phase Identification Guide · ملٹی میٹر سے تھری فیز (L1, L2, L3) کی بصری شناخت</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            گھر کے 3-فیز DB باکس میں لوڈ متوازن (Balanced) رکھنے کے لیے ملٹی میٹر سے تینوں فیزز پہچاننے کا مرحلہ وار طریقہ
          </p>
        </div>
        <span
          dir="ltr"
          className="text-[11px] font-mono-tech font-bold px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/70 self-start"
        >
          DMM Mode: AC 600V~
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Step Buttons */}
        <div className="lg:col-span-6 space-y-2.5">
          {PHASE_ID_STEPS.map((st, idx) => {
            const isActive = idx === activeStepIdx;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setActiveStepIdx(idx)}
                className={`w-full text-right rounded-xl border p-3.5 transition-colors space-y-1 ${
                  isActive
                    ? 'border-amber-500 bg-amber-50/75 dark:bg-amber-950/30'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 hover:border-amber-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    {st.titleUrdu}
                  </span>
                  <span
                    dir="ltr"
                    className={`text-[11px] font-mono-tech font-extrabold px-2 py-0.5 rounded ${
                      isActive
                        ? 'bg-amber-600 text-white'
                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {st.readingDisplay}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {st.probeUrdu}
                </p>
              </button>
            );
          })}
        </div>

        {/* Visual Multimeter & 3-Phase DB Probe Diagram */}
        <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-slate-950 p-4 flex flex-col justify-between space-y-3">
          <svg
            viewBox="0 0 420 225"
            className="w-full h-auto rounded-lg bg-slate-900/80 border border-slate-800"
            role="img"
            aria-label={`ملٹی میٹر فیز ٹیسٹ: ${currentStep.readingDisplay} (${currentStep.readingSub})`}
          >
            {/* 3-Phase DB Bus-Bars at Top */}
            <rect x="20" y="16" width="380" height="72" rx="8" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
            <text x="210" y="32" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontWeight="700">
              HOME 3-PHASE DB TERMINALS
            </text>

            {/* L1 Red, L2 Yellow, L3 Blue, Neutral, Earth */}
            {[
              { id: 'L1', x: 58, color: '#EF4444', label: 'L1' },
              { id: 'L2', x: 130, color: '#F59E0B', label: 'L2' },
              { id: 'L3', x: 202, color: '#38BDF8', label: 'L3' },
              { id: 'N', x: 282, color: '#94A3B8', label: 'N' },
              { id: 'PE', x: 356, color: '#10B981', label: 'PE' },
            ].map((term) => (
              <g key={term.id}>
                <circle cx={term.x} cy="56" r="13" fill={term.color} fillOpacity="0.22" stroke={term.color} strokeWidth="2" />
                <text x={term.x} y="60" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="800">
                  {term.label}
                </text>
              </g>
            ))}

            {/* Digital Multimeter Body */}
            <rect x="135" y="114" width="150" height="96" rx="10" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
            <rect x="150" y="126" width="120" height="44" rx="5" fill="#064E3B" stroke="#10B981" strokeWidth="1.2" />
            <text x="210" y="148" textAnchor="middle" fill="#6EE7B7" fontSize="15" fontWeight="800">
              {currentStep.readingDisplay}
            </text>
            <text x="210" y="162" textAnchor="middle" fill="#A7F3D0" fontSize="8.5" fontWeight="700">
              {currentStep.readingSub}
            </text>
            <circle cx="210" cy="188" r="12" fill="#0F172A" stroke="#64748B" strokeWidth="1.6" />
            <line x1="210" y1="188" x2="218" y2="179" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" />
            <text x="210" y="206" textAnchor="middle" fill="#CBD5E1" fontSize="8">V~ AC Mode</text>

            {/* Dynamic Red + Black Test Probe Leads */}
            {currentStep.highlightProbes === 'n-pe' && (
              <g>
                <path d="M162,190 C90,190 282,110 282,70" fill="none" stroke="#EF4444" strokeWidth="3" />
                <path d="M258,190 C360,190 356,110 356,70" fill="none" stroke="#94A3B8" strokeWidth="3" />
              </g>
            )}
            {currentStep.highlightProbes === 'l-n' && (
              <g>
                <path d="M162,190 C60,190 58,110 58,70" fill="none" stroke="#EF4444" strokeWidth="3" />
                <path d="M258,190 C320,190 282,110 282,70" fill="none" stroke="#94A3B8" strokeWidth="3" />
              </g>
            )}
            {currentStep.highlightProbes === 'diff-phase' && (
              <g>
                <path d="M162,190 C60,190 58,110 58,70" fill="none" stroke="#EF4444" strokeWidth="3" />
                <path d="M258,190 C190,160 130,110 130,70" fill="none" stroke="#94A3B8" strokeWidth="3" />
              </g>
            )}
            {currentStep.highlightProbes === 'same-phase' && (
              <g>
                <path d="M162,190 C60,190 52,110 52,70" fill="none" stroke="#EF4444" strokeWidth="3" />
                <path d="M258,190 C90,180 64,110 64,70" fill="none" stroke="#94A3B8" strokeWidth="3" />
              </g>
            )}
          </svg>

          <div className="rounded-lg border border-emerald-800/60 bg-emerald-950/40 p-3 text-xs text-emerald-100 leading-relaxed">
            <strong className="text-emerald-300">نتیجہ و لوڈ بیلنس اصول:</strong> {currentStep.resultUrdu}
          </div>
        </div>
      </div>
    </div>
  );
};

export const ExistingWiringGuide: React.FC<ExistingWiringGuideProps> = ({
  activeTab,
  onChangeTab,
  checkedAudit,
  onToggleAudit,
  onResetAudit,
}) => {
  const [topology, setTopology] = useState<TopologyMode>('single');
  const [wiringLayout, setWiringLayout] = useState<WiringArchitecture>('optimized');
  const [calcPowerKw, setCalcPowerKw] = useState<number>(5);
  const [cableLengthInput, setCableLengthInput] = useState<string>('');
  const [selectedGaugeMm2, setSelectedGaugeMm2] = useState<number>(4);
  const [earthOhmsInput, setEarthOhmsInput] = useState<string>('1.4');
  const [groundingSystemKw, setGroundingSystemKw] = useState<number>(5);

  const [loadFilter, setLoadFilter] = useState<'all' | 'normal' | 'heavy'>('all');
  const [isSafetyModalOpen, setIsSafetyModalOpen] = useState(false);
  const [isolationChecks, setIsolationChecks] = useState<Record<string, boolean>>({
    'main-breaker-off': false,
    'dc-disconnect-open': false,
    'capacitor-bleed': false,
    'zero-volt-test': false,
  });

  const isAuditUnlocked =
    Boolean(isolationChecks['main-breaker-off']) &&
    Boolean(isolationChecks['dc-disconnect-open']);

  const toggleIsolationCheck = (id: string) => {
    setIsolationChecks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handlePrintIsolationChecklist = () => {
    document.body.classList.add('print-isolation-checklist');
    const cleanup = () => document.body.classList.remove('print-isolation-checklist');
    window.addEventListener('afterprint', cleanup, { once: true });
    window.print();
    setTimeout(cleanup, 1500);
  };

  const handlePrintWiringAuditReport = () => {
    const previousTitle = document.title;
    document.title = `SolarGuide-Wiring-Audit-Report-${calcPowerKw}kW-${topology}-phase`;
    document.body.classList.add('print-wiring-audit');
    const cleanup = () => {
      document.body.classList.remove('print-wiring-audit');
      document.title = previousTitle;
    };
    window.addEventListener('afterprint', cleanup, { once: true });
    window.print();
    setTimeout(cleanup, 1800);
  };

  const handleProceedToAudits = () => {
    if (!isAuditUnlocked) return;
    setIsSafetyModalOpen(false);
    onChangeTab('audit');
  };

  useEffect(() => {
    if (activeTab === 'separation') {
      setIsSafetyModalOpen(false);
    }
  }, [activeTab]);

  useEffect(() => {
    if (!isSafetyModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSafetyModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSafetyModalOpen]);

  const auditDoneCount = EXISTING_WIRING_CHECKS.filter((c) => checkedAudit[c.id]).length;
  const filteredLoads =
    loadFilter === 'all'
      ? LOAD_SEPARATION_ITEMS
      : LOAD_SEPARATION_ITEMS.filter((item) => item.loadClass === loadFilter);

  return (
    <section
      id="existing-wiring"
      className="scroll-mt-20 pt-10 pb-8 border-t border-slate-200 dark:border-slate-800 space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-1.5 flex items-center gap-1.5">
            <Cable className="w-4 h-4" aria-hidden="true" />
            <span>پرانے گھر کی وائرنگ کا انضمام · لوڈ تقسیم اور فالٹ ریکوری</span>
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            سولر کو پہلے والی وائرنگ سے جوڑنا، لوڈ الگ کرنا اور خرابیاں دور کرنا
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="پرانی وائرنگ گائیڈ کے حصے"
          className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/90 self-start"
        >
          {([
            { id: 'audit', label: '1. وائرنگ چیکنگ' },
            { id: 'separation', label: '2. نارمل / ہیوی لوڈ' },
            { id: 'faults', label: '3. خرابیاں اور حل' },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => onChangeTab(tab.id)}
              className={`min-h-[42px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === tab.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Single-Phase vs Three-Phase Wiring Topology Visualizer */}
      <InteractiveWiringTopologySVG
        topology={topology}
        onChangeTopology={setTopology}
        wiringLayout={wiringLayout}
        onChangeWiringLayout={setWiringLayout}
        calcPowerKw={calcPowerKw}
        onChangeCalcPowerKw={setCalcPowerKw}
        cableLengthInput={cableLengthInput}
        onChangeCableLengthInput={setCableLengthInput}
        selectedGaugeMm2={selectedGaugeMm2}
        onChangeSelectedGaugeMm2={setSelectedGaugeMm2}
      />

      {/* Tab 1: Pre-Connection Wiring Audit */}
      {activeTab === 'audit' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                انورٹر جوڑنے سے پہلے پرانی وائرنگ کی 6 لازمی جانچیں
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                ہر ٹیسٹ مکمل کرنے پر چیک باکس پر ٹیپ کریں تاکہ سسٹم آن کرتے وقت کوئی بریک ڈاؤن نہ ہو
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <span className="text-sm font-medium tabular-nums text-slate-700 dark:text-slate-300">
                مکمل:{' '}
                <strong className="font-mono-tech text-emerald-700 dark:text-emerald-400">
                  {auditDoneCount}/{EXISTING_WIRING_CHECKS.length}
                </strong>
              </span>
              <button
                type="button"
                onClick={handlePrintWiringAuditReport}
                className="min-h-[38px] px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
              >
                <Printer className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Save Wiring Audit to PDF</span>
              </button>
              {auditDoneCount > 0 && (
                <button
                  type="button"
                  onClick={onResetAudit}
                  className="min-h-[38px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-amber-600 inline-flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>ری سیٹ</span>
                </button>
              )}
            </div>
          </div>

          {/* Grid-Tie Safety Isolation Gate Banner */}
          <div
            className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
              isAuditUnlocked
                ? 'border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/20'
                : 'border-amber-300 dark:border-amber-800/80 bg-amber-50/80 dark:bg-amber-950/30'
            }`}
          >
            <div className="flex items-start sm:items-center gap-2.5">
              {isAuditUnlocked ? (
                <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
              ) : (
                <Lock className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
              )}
              <div>
                <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  {isAuditUnlocked
                    ? 'گرڈ ٹائی آئسولیشن کی تصدیق مکمل (Main Breaker Off + DC Disconnect Open)'
                    : "وائرنگ آڈٹ شروع کرنے سے پہلے 'Main Breaker Off' اور 'DC Disconnect Open' کی تصدیق کریں"}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-300">
                  {isAuditUnlocked
                    ? 'اب آپ محفوظ طریقے سے نیچے دی گئی تمام وائرنگ جانچیں مکمل نشان زد کر سکتے ہیں۔'
                    : 'حفاظتی اصولوں کے مطابق گرڈ ٹائی انورٹر کی Step-by-Step Isolation Checklist کھول کر تصدیق لازمی ہے۔'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsSafetyModalOpen(true)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 shrink-0 transition-colors ${
                isAuditUnlocked
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-amber-600 hover:bg-amber-700 text-white'
              }`}
            >
              <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isAuditUnlocked ? 'آئسولیشن چیک لسٹ دیکھیں' : 'Confirm Isolation Checklist'}</span>
            </button>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {EXISTING_WIRING_CHECKS.map((check) => {
              const isChecked = !!checkedAudit[check.id];
              return (
                <div
                  key={check.id}
                  id={check.id}
                  className={`py-4 first:pt-0 last:pb-0 flex items-start gap-3 transition-opacity ${
                    !isAuditUnlocked ? 'opacity-65' : 'opacity-100'
                  }`}
                >
                  <button
                    type="button"
                    disabled={!isAuditUnlocked}
                    onClick={() => onToggleAudit(check.id)}
                    aria-label={
                      isAuditUnlocked
                        ? `${check.titleUrdu} مکمل نشان زد کریں`
                        : "پہلے Main Breaker Off اور DC Disconnect Open کی تصدیق کریں"
                    }
                    title={
                      isAuditUnlocked
                        ? undefined
                        : "پہلے Isolation Checklist میں 'Main Breaker Off' اور 'DC Disconnect Open' کی تصدیق کریں"
                    }
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-amber-600 dark:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isChecked ? (
                      <CheckSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Square className="w-5 h-5" />
                    )}
                  </button>

                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h4
                        className={`text-sm sm:text-base font-bold ${
                          isChecked
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {check.titleUrdu}
                      </h4>
                      <span className="text-xs font-mono-tech font-medium text-emerald-700 dark:text-emerald-400">
                        معیار: {check.passCriteria}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      <strong>طریقہ کار:</strong> {check.testMethodUrdu}
                    </p>
                    <p className="text-xs text-red-700 dark:text-red-400 leading-relaxed">
                      <strong>اگر ناکام ہو:</strong> {check.dangerIfFailed}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 2: Normal vs Heavy Load Separation */}
      {activeTab === 'separation' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Split className="w-5 h-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                <span>نارمل (بیک اپ) لوڈ اور ہیوی (اسمارٹ) لوڈ الگ کرنے کی گائیڈ</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                پرانے DB باکس سے کون سے آلات کس بس بار اور کتنے ایمپیئر بریکر پر منتقل کرنے ہیں
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {([
                { id: 'all', label: 'تمام آلات' },
                { id: 'normal', label: 'نارمل بیک اپ' },
                { id: 'heavy', label: 'ہیوی / اسمارٹ' },
              ] as const).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setLoadFilter(f.id)}
                  className={`min-h-[38px] px-3 rounded-lg text-xs font-medium transition-colors ${
                    loadFilter === f.id
                      ? 'bg-slate-900 dark:bg-amber-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredLoads.map((item) => {
              const isNormal = item.loadClass === 'normal';
              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 p-5 bg-slate-50/50 dark:bg-slate-950/30 flex flex-col justify-between space-y-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                      <span
                        className={`font-semibold ${
                          isNormal
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-red-700 dark:text-red-400'
                        }`}
                      >
                        {item.loadClassLabelUrdu}
                      </span>
                      <span className="font-mono-tech text-slate-500 dark:text-slate-400">
                        {item.breakerAmp} · {item.wireGauge}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                      {item.applianceUrdu}
                    </h4>
                    <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-2">
                      مقررہ پورٹ: {item.recommendedPort}
                    </p>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 pt-2.5 border-t border-slate-200 dark:border-slate-800 leading-relaxed">
                    {item.mechanicRuleUrdu}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 3: Existing Wiring Faults & Solutions */}
      {activeTab === 'faults' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-red-200 dark:border-red-900/60 bg-red-50/80 dark:bg-red-950/25 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-2.5">
              <ShieldAlert className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  پرانی وائرنگ کے فالٹس چیک کرنے سے پہلے حفاظتی اصول پڑھیں
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  ہائی DC وولٹیج، بیک فیڈنگ اور نیوٹرل آئسولیشن سے بچاؤ کے لازمی ضوابط
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsSafetyModalOpen(true)}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shadow-xs transition-colors shrink-0"
            >
              <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Important Safety Precautions</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXISTING_WIRING_FAULTS.map((fault) => (
              <article
                key={fault.id}
                id={fault.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between space-y-4"
              >
                <div>
                  <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 flex items-center gap-1.5 mb-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>پرانی وائرنگ کا فیلڈ فالٹ</span>
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {fault.titleUrdu}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-2 leading-relaxed">
                    <strong>علامت:</strong> {fault.symptomUrdu}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                    <strong>بنیادی وجہ:</strong> {fault.rootCauseUrdu}
                  </p>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-1.5">
                      <Wrench className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                      <span>مکینک کے لیے مرمت کا طریقہ</span>
                    </h4>
                    <ol className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed">
                      {fault.fixSteps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-start gap-2 text-xs font-medium text-red-700 dark:text-red-400">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{fault.safetyRuleUrdu}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Sub-Panel Expansion Guide & Auxiliary DB Visual Wiring Diagram */}
      <SubPanelExpansionGuide topology={topology} />

      {/* Grounding & Lightning Protection Table (1kW-20kW) + System Grounding Audit */}
      <GroundingAndAuditModule
        selectedKw={groundingSystemKw}
        onSelectKw={setGroundingSystemKw}
        earthOhmsInput={earthOhmsInput}
        onChangeEarthOhmsInput={setEarthOhmsInput}
      />

      {/* Phase Identification Visual Multimeter Guide */}
      <PhaseIdentificationModule />

      {/* Dedicated Optimal Tilt Angle Calculator for Pakistan Cities & Latitudes */}
      <OptimalTiltAngleCalculator />

      {/* #existing-wiring Component Footer with Download Audit Report & Save Wiring Audit to PDF */}
      <footer className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-3 print:hidden">
        <div className="space-y-0.5">
          <p className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
            <span>وائرنگ آڈٹ اور بریکر کیلکولیشن رپورٹ (PDF ایکسپورٹ)</span>
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            موجودہ ٹوپولوجی ({topology === 'three' ? 'Three-Phase 400V' : 'Single-Phase 230V'} · {calcPowerKw}kW), چیک لسٹ ({auditDoneCount}/{EXISTING_WIRING_CHECKS.length}) اور بریکر سیٹنگز محفوظ کریں
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrintWiringAuditReport}
            className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
          >
            <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Save Wiring Audit to PDF</span>
          </button>
          <button
            type="button"
            onClick={handlePrintWiringAuditReport}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 dark:bg-amber-600 hover:bg-slate-800 dark:hover:bg-amber-500 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Download Audit Report</span>
          </button>
        </div>
      </footer>

      {/* Localized Printable Wiring Audit PDF Document (Native Print API via Portal) */}
      <style>{`
        @media print {
          body.print-wiring-audit #root {
            display: none !important;
          }
          body.print-wiring-audit #wiring-audit-printable {
            display: block !important;
            position: static !important;
            width: 100% !important;
            background: #ffffff !important;
            color: #0f172a !important;
            padding: 0 !important;
            margin: 0 !important;
          }
        }
      `}</style>
      {(() => {
        const reportBreaker = calculateBreakerRecommendation(calcPowerKw, topology);
        const parsedLen = Number(cableLengthInput);
        const hasLen = cableLengthInput.trim() !== '' && Number.isFinite(parsedLen) && parsedLen > 0;
        const reportVdrop = hasLen
          ? calculateVoltageDrop(calcPowerKw, parsedLen, selectedGaugeMm2, topology)
          : null;
        const groundSpec =
          GROUNDING_PROTECTION_SPECS.find((g) => g.kw === groundingSystemKw) ||
          GROUNDING_PROTECTION_SPECS[2];
        const parsedOhms = Number(earthOhmsInput);
        const hasOhms = earthOhmsInput.trim() !== '' && Number.isFinite(parsedOhms) && parsedOhms >= 0;
        const groundPass = hasOhms && parsedOhms <= groundSpec.maxResistanceOhms;

        const printableSheet = (
          <div
            id="wiring-audit-printable"
            dir="rtl"
            lang="ur"
            className="hidden bg-white text-slate-900 space-y-5 text-xs leading-relaxed"
          >
            <div className="border-b-2 border-amber-500 pb-3 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  سولر گائیڈ — وائرنگ آڈٹ اور بریکر کیلکولیشن رپورٹ
                </h2>
                <p className="text-xs font-bold text-amber-700 mt-0.5">
                  پیشکش: سولر ملٹی انرجی لنک · کاوش مہر عبدلقیوم
                </p>
                <p className="text-xs font-extrabold text-slate-900 mt-0.5">
                  <span dir="ltr" className="inline-block font-mono-tech">03006243241</span>
                </p>
                <p className="text-[11px] text-slate-700">
                  (اساتذہ اکرام کی راۓ و تجاویز اور رہنمائی کا منتظر) · اور کسٹمر کے لیے رابطہ کا ذریعہ
                </p>
              </div>
              <div className="text-left text-[11px] font-mono-tech text-slate-600" dir="ltr">
                <div>Date: {new Date().toLocaleDateString('en-GB')}</div>
                <div>Audit Score: {auditDoneCount}/{EXISTING_WIRING_CHECKS.length}</div>
              </div>
            </div>

            {/* Selected Topology & Breaker Calculations */}
            <div className="grid grid-cols-2 gap-3 border border-slate-300 rounded-lg p-3 bg-slate-50 pdf-avoid-break">
              <div className="space-y-0.5">
                <p className="font-bold text-slate-900">منتخب وائرنگ ٹوپولوجی</p>
                <p>فیز نظام: {topology === 'three' ? 'Three-Phase (400V L1/L2/L3+N)' : 'Single-Phase (230V L+N)'}</p>
                <p>ڈیزائن آرکیٹیکچر: {wiringLayout === 'optimized' ? 'Optimized Solar-Integrated (Isolated N2)' : 'Standard Home Wiring'}</p>
                <p>سب پینل اصول: علیحدہ N2 نیوٹرل بس بار + 6mm² PE ارتھ بس بار</p>
                <p>آئسولیشن تصدیق: {isAuditUnlocked ? 'تصدیق شدہ (Main Breaker Off + DC Open)' : 'زیر التواء'}</p>
              </div>
              <div className="space-y-0.5">
                <p className="font-bold text-slate-900">بریکر اور کیبل کیلکولیشن ({calcPowerKw}kW)</p>
                <p dir="ltr" className="text-right font-mono-tech">
                  Breaker: {reportBreaker.breakerRating}A {reportBreaker.breakerType} ({reportBreaker.polesLabel})
                </p>
                <p dir="ltr" className="text-right font-mono-tech">
                  Current: {reportBreaker.loadAmps.toFixed(1)}A → Design: {reportBreaker.designAmps.toFixed(1)}A · RCCB: {reportBreaker.rccbLabel}
                </p>
                <p dir="ltr" className="text-right font-mono-tech">
                  Recommended Cable: {reportBreaker.cableMm2} ({reportBreaker.cableAwg})
                  {reportVdrop ? ` · V-Drop (${parsedLen}m @ ${selectedGaugeMm2}mm²): ${reportVdrop.dropPercent.toFixed(2)}%` : ''}
                </p>
              </div>
            </div>

            {/* System Grounding Audit Summary */}
            <div className="border border-slate-300 rounded-lg p-3 pdf-avoid-break">
              <p className="font-bold text-slate-900 mb-1">ارتھنگ آڈٹ خلاصہ ({groundSpec.capacityLabel})</p>
              <p>
                مطلوبہ راڈ گہرائی: {groundSpec.rodDepthFt} · ارتھنگ تار: {groundSpec.earthWireMm2} ({groundSpec.earthWireAwg} / {groundSpec.earthWireSwg}) ·
                لائٹننگ راڈ تار: {groundSpec.lightningWireMm2} ({groundSpec.lightningWireAwg}) ·
                حد مزاحمت: ≤ {groundSpec.maxResistanceOhms.toFixed(1)} Ω ·{' '}
                <strong>
                  ماپی گئی ریڈنگ: {hasOhms ? `${parsedOhms.toFixed(1)} Ω (${groundPass ? 'Pass' : 'Action Required'})` : 'درج نہیں'}
                </strong>
              </p>
            </div>

            {/* Audit Checklist Table */}
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100">
                  <th className="border border-slate-300 p-2 text-right">جانچ (Audit Check)</th>
                  <th className="border border-slate-300 p-2 text-right">معیار</th>
                  <th className="border border-slate-300 p-2 text-right">کیفیت</th>
                </tr>
              </thead>
              <tbody>
                {EXISTING_WIRING_CHECKS.map((chk) => {
                  const done = !!checkedAudit[chk.id];
                  return (
                    <tr key={chk.id} className="pdf-avoid-break">
                      <td className="border border-slate-300 p-2 font-semibold">{chk.titleUrdu}</td>
                      <td className="border border-slate-300 p-2 font-mono-tech">{chk.passCriteria}</td>
                      <td className="border border-slate-300 p-2 font-bold">
                        {done ? '✓ مکمل (Passed)' : '○ زیر التواء (Pending)'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <div className="flex justify-between pt-4 border-t border-slate-300 text-[11px] text-slate-600 pdf-avoid-break">
              <span>ٹیکنیشن دستخط: ________________________</span>
              <span>کسٹمر / سائٹ نام: ________________________</span>
            </div>
          </div>
        );

        return typeof document !== 'undefined'
          ? createPortal(printableSheet, document.body)
          : printableSheet;
      })()}

      {/* Important Safety Precautions Modal + Printable Grid-Tie Isolation Checklist */}
      {isSafetyModalOpen && (
        <div
          id="isolation-modal-backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs print:static print:bg-white print:p-0 print:block"
          role="dialog"
          aria-modal="true"
          aria-labelledby="safety-precautions-modal-title"
          onClick={() => setIsSafetyModalOpen(false)}
        >
          <style>{`
            @media print {
              body.print-isolation-checklist #root > div > header,
              body.print-isolation-checklist #root > div > nav,
              body.print-isolation-checklist #root > div > aside,
              body.print-isolation-checklist #root > div > footer,
              body.print-isolation-checklist #root > div > main > :not(#existing-wiring),
              body.print-isolation-checklist #existing-wiring > :not(#isolation-modal-backdrop) {
                display: none !important;
              }
              body.print-isolation-checklist #isolation-modal-card > :not(#isolation-checklist-printable) {
                display: none !important;
              }
              body.print-isolation-checklist #isolation-modal-card {
                border: none !important;
                box-shadow: none !important;
                max-width: none !important;
                max-height: none !important;
                padding: 0 !important;
                overflow: visible !important;
              }
            }
          `}</style>
          <div
            id="isolation-modal-card"
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900/70 shadow-2xl p-5 sm:p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3
                    id="safety-precautions-modal-title"
                    className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white"
                  >
                    Important Safety Precautions · اہم حفاظتی تدابیر
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    پرانی وائرنگ کے فالٹس درست کرتے وقت مکینک کے لیے لازمی حفاظتی چیک لسٹ
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsSafetyModalOpen(false)}
                aria-label="بند کریں"
                className="min-h-[36px] min-w-[36px] rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Printable Step-by-Step Isolation Checklist for Grid-Tie Inverters */}
            <div
              id="isolation-checklist-printable"
              className="rounded-xl border-2 border-amber-300 dark:border-amber-800/80 bg-amber-50/60 dark:bg-amber-950/20 p-4 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-amber-200 dark:border-amber-900/60">
                <div>
                  <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
                    <span>Step-by-Step Isolation Checklist (Grid-Tie Inverters)</span>
                  </h4>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                    وائرنگ آڈٹ سے قبل گرڈ ٹائی انورٹر کو مکمل آئسولیٹ کرنے کی لازمی تصدیق
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handlePrintIsolationChecklist}
                  className="print:hidden min-h-[34px] px-3 py-1 rounded-lg bg-slate-900 dark:bg-amber-600 hover:bg-slate-800 dark:hover:bg-amber-500 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Print Checklist</span>
                </button>
              </div>

              <div className="space-y-2">
                {GRID_TIE_ISOLATION_STEPS.map((step) => {
                  const checked = !!isolationChecks[step.id];
                  return (
                    <label
                      key={step.id}
                      className={`flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer transition-colors ${
                        checked
                          ? 'bg-emerald-50/90 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleIsolationCheck(step.id)}
                        className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 shrink-0"
                      />
                      <div className="flex-1 min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                            {step.titleUrdu}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              step.required
                                ? checked
                                  ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300'
                                  : 'bg-red-100 dark:bg-red-900/60 text-red-700 dark:text-red-300'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {step.badge}
                          </span>
                        </div>
                        <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {step.instructionUrdu}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>

              <div className="hidden print:flex justify-between pt-3 border-t border-slate-300 text-[11px] text-slate-700">
                <span>Technician Signature: ____________________</span>
                <span>Site / Date: ____________________</span>
              </div>
            </div>

            <div className="space-y-3">
              {SAFETY_PRECAUTIONS.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3.5 space-y-1"
                >
                  <p className="text-xs sm:text-sm font-bold text-red-700 dark:text-red-400">
                    {item.titleUrdu}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {item.detailUrdu}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <p className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
                {isAuditUnlocked
                  ? 'تصدیق مکمل! اب آپ وائرنگ آڈٹ جاری رکھ سکتے ہیں۔'
                  : "آڈٹ کے لیے 'Main Breaker Off' اور 'DC Disconnect Open' چیک کریں۔"}
              </p>
              <div className="flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsSafetyModalOpen(false)}
                  className="min-h-[40px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-bold transition-colors"
                >
                  بند کریں
                </button>
                <button
                  type="button"
                  disabled={!isAuditUnlocked}
                  onClick={handleProceedToAudits}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 disabled:text-slate-500 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors disabled:cursor-not-allowed"
                >
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Proceed to Wiring Audits</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export interface SystemTier {
  id: string;
  kw: number;
  titleUrdu: string;
  subtitleUrdu: string;
  panelSpec: string;
  panelCount: number;
  inverterSpec: string;
  batterySpec: string;
  stringConfig: string;
  dcCable: string;
  acCable: string;
  dcBreaker: string;
  acBreaker: string;
  earthingSpec: string;
  roofAreaSqFt: string;
  dailyUnits: string;
  monthlyUnits: string;
  appliancesSummary: string;
  costSavingTip: string;
}

export interface StructureSpec {
  id: string;
  nameUrdu: string;
  code: string;
  material: string;
  windRating: string;
  tiltAngle: string;
  anchorSpec: string;
  bestFor: string;
  costNote: string;
  steps: string[];
}

export interface BatterySpec {
  id: string;
  nameUrdu: string;
  chemistry: string;
  lifespan: string;
  cycles: string;
  dod: string;
  bulkVoltage12V: string;
  floatVoltage12V: string;
  equalizeVoltage12V: string;
  chargingCurrent: string;
  maintenanceUrdu: string;
  installationNotes: string[];
  costVsValue: string;
}

export interface InverterTypeSpec {
  id: string;
  nameUrdu: string;
  typeCode: string;
  netMetering: string;
  batteryNeeded: string;
  efficiency: string;
  protectionRating: string;
  mpptNote: string;
  pros: string[];
  bestUseCase: string;
}

export interface TroubleshootingItem {
  id: string;
  category: 'inverter' | 'battery' | 'panels' | 'wiring';
  categoryUrdu: string;
  faultTitle: string;
  errorCodes: string;
  severity: 'critical' | 'warning' | 'info';
  severityUrdu: string;
  symptoms: string;
  causes: string[];
  mechanicSteps: string[];
  preventionTip: string;
}

export interface MaintenanceTask {
  id: string;
  intervalUrdu: string;
  intervalDays: number;
  title: string;
  detail: string;
  toolsNeeded: string;
  safetyNote: string;
}

export interface CostEngineeringRule {
  id: string;
  type: 'save' | 'never_compromise';
  title: string;
  detail: string;
  impact: string;
}

export interface AppliancePreset {
  id: string;
  nameUrdu: string;
  watts: number;
  surgeMultiplier: number;
  defaultHours: number;
  category: string;
}

export const IMAGES = {
  hero: '/src/assets/images/solar_hero_rooftop_1795632725421.jpg',
  structure: '/src/assets/images/solar_structure_design_1795632725515.jpg',
  battery: '/src/assets/images/solar_battery_bank_1795632726240.jpg',
  inverter: '/src/assets/images/solar_inverter_wiring_1795632726710.jpg',
  maintenance: '/src/assets/images/solar_maintenance_check_1795632727174.jpg',
};

export const SYSTEM_TIERS_1_TO_20KW: SystemTier[] = [
  {
    id: '1kw',
    kw: 1,
    titleUrdu: '1 کلوواٹ بنیادی سولر سسٹم',
    subtitleUrdu: 'چھوٹے گھر، کمرے یا دکان کے لیے کم بجٹ بیک اپ',
    panelSpec: '2 عدد × 585W N-Type بائی فیشل پینل (کل 1,170W)',
    panelCount: 2,
    inverterSpec: '1kW / 1.2kVA MPPT انورٹر (12V سنگل بیٹری)',
    batterySpec: '1 عدد × 180Ah یا 200Ah ٹال ٹیوبلر بیٹری (12V)',
    stringConfig: '2 پینل سیریز میں (Voc ~102V — MPPT رینج چیک کریں)',
    dcCable: '4mm² ٹنڈ کاپر ڈبل انسولیٹڈ UV سولر کیبل',
    acCable: '2.5mm² خالص کاپر 3-کور کیبل',
    dcBreaker: '20A DC MCB + 500V DC SPD (ٹائپ 2)',
    acBreaker: '16A AC MCB ان پٹ اور آؤٹ پٹ پر',
    earthingSpec: '1 کاپر راڈ ارتھ بور (مزاحمت < 5 اوہم)',
    roofAreaSqFt: '65 مربع فٹ',
    dailyUnits: '4 تا 4.5 یونٹس روزانہ',
    monthlyUnits: '120 تا 135 یونٹس ماہانہ',
    appliancesSummary: '3 تا 4 پنکھے، 6 ایل ای ڈی بلب، وائی فائی راؤٹر، موبائل چارجنگ اور چھوٹا ٹی وی',
    costSavingTip: '12V پر PWM کے بجائے 40A/60A MPPT انورٹر لیں تاکہ سردیوں میں بھی 25% اضافی کرنٹ ملے۔',
  },
  {
    id: '2kw',
    kw: 2,
    titleUrdu: '2 کلوواٹ سولر سسٹم',
    subtitleUrdu: 'درمیانے گھر کے پنکھے، لائٹس اور فریج کے لیے بہترین',
    panelSpec: '4 عدد × 585W N-Type پینل (کل 2,340W)',
    panelCount: 4,
    inverterSpec: '2kW یا 2.5kW ہائبرڈ MPPT انورٹر (24V سسٹم)',
    batterySpec: '2 عدد × 180Ah/200Ah ٹیوبلر بیٹریاں سیریز میں (24V)',
    stringConfig: '4 پینل 1 اسٹرنگ سیریز میں (Voc ~204V)',
    dcCable: '4mm² ٹنڈ کاپر UV سولر کیبل',
    acCable: '4mm² خالص کاپر کیبل',
    dcBreaker: '25A DC MCB + 600V DC SPD',
    acBreaker: '20A AC MCB + 30mA RCCB',
    earthingSpec: 'علیحدہ DC اور AC ارتھنگ (مزاحمت < 4 اوہم)',
    roofAreaSqFt: '130 مربع فٹ',
    dailyUnits: '8 تا 9 یونٹس روزانہ',
    monthlyUnits: '240 تا 270 یونٹس ماہانہ',
    appliancesSummary: '5 پنکھے، 10 ایل ای ڈی لائٹس، 1 انورٹر فریج، کمپیوٹر اور واشنگ مشین (دن میں)',
    costSavingTip: 'L2 اسٹینڈرڈ گیلوانائزڈ (GI) اسٹرکچر استعمال کریں، دو پینلز فی فریم سے لوہے کا خرچ کم ہوتا ہے۔',
  },
  {
    id: '3kw',
    kw: 3,
    titleUrdu: '3 کلوواٹ سولر سسٹم',
    subtitleUrdu: 'عام گھریلو ضروریات اور ایک انورٹر اے سی (دن کے وقت) کے لیے',
    panelSpec: '6 عدد × 585W بائی فیشل پینل (کل 3,510W)',
    panelCount: 6,
    inverterSpec: '3kW یا 3.6kW ہائبرڈ MPPT انورٹر (24V یا 48V)',
    batterySpec: '2 عدد ٹیوبلر (24V) یا 1 عدد 24V/48V لیتھیم بیٹری',
    stringConfig: '6 پینل 1 اسٹرنگ سیریز میں (Voc ~306V)',
    dcCable: '4mm² (اگر فاصلہ >20 میٹر ہو تو 6mm²)',
    acCable: '4mm² یا 6mm² خالص کاپر',
    dcBreaker: '32A DC MCB + 600V DC SPD',
    acBreaker: '25A AC MCB + وولٹیج پروٹیکٹر + RCCB',
    earthingSpec: '2 علیحدہ ارتھ بور (AC/انورٹر باڈی + DC SPD)',
    roofAreaSqFt: '195 مربع فٹ',
    dailyUnits: '12 تا 14 یونٹس روزانہ',
    monthlyUnits: '360 تا 420 یونٹس ماہانہ',
    appliancesSummary: '1 عدد 1.5 ٹن انورٹر اے سی (دن میں)، 1 فریج، 6 پنکھے، 12 لائٹس، واٹر پمپ (باری باری)',
    costSavingTip: 'اگر لوڈ شیڈنگ کم ہے تو 3kW آن گرڈ یا بغیر بیٹری ہائبرڈ (Battery-less Ready) لگوا کر فوری لاگت 35% کم کریں۔',
  },
  {
    id: '4kw',
    kw: 4,
    titleUrdu: '4 کلوواٹ درمیانہ ہائبرڈ سسٹم',
    subtitleUrdu: '1 انورٹر اے سی، فریج، موٹر اور مکمل گھریلو بیک اپ کے لیے',
    panelSpec: '7 عدد × 585W N-Type بائی فیشل پینل (کل 4,095W)',
    panelCount: 7,
    inverterSpec: '4kW / 4.2kW IP21 ہائبرڈ MPPT انورٹر (24V)',
    batterySpec: '2 عدد × 200Ah ٹال ٹیوبلر (24V) یا 1 عدد 25.6V 100Ah LiFePO4',
    stringConfig: '7 پینل 1 اسٹرنگ سیریز میں (Voc ~357V — 450V/500V MPPT کے لیے بہترین)',
    dcCable: '4mm² یا 6mm² ٹنڈ کاپر سولر کیبل',
    acCable: '6mm² خالص کاپر کیبل',
    dcBreaker: '32A DC MCB + 600V DC SPD',
    acBreaker: '32A AC MCB + VA پروٹیکٹر + 30mA RCCB',
    earthingSpec: '2 علیحدہ ارتھ پِٹس (< 3 اوہم)',
    roofAreaSqFt: '230 مربع فٹ',
    dailyUnits: '16 تا 18 یونٹس روزانہ',
    monthlyUnits: '480 تا 540 یونٹس ماہانہ',
    appliancesSummary: '1 عدد 1.5 ٹن انورٹر اے سی، فریج، 6 پنکھے، 12 لائٹس اور 0.5HP واٹر پمپ',
    costSavingTip: 'اگر بیٹری خرچ کم رکھنا ہو تو 4kW/24V سسٹم 2 بیٹریوں پر چلتا ہے جبکہ 5kW/48V میں 4 بیٹریاں لگانی پڑتی ہیں۔',
  },
  {
    id: '5kw',
    kw: 5,
    titleUrdu: '5 کلوواٹ مقبول گھریلو سسٹم',
    subtitleUrdu: 'نیٹ میٹرنگ اور 1–2 انورٹر اے سی چلانے کا سب سے کامیاب سائز',
    panelSpec: '9 یا 10 عدد × 585W N-Type بائی فیشل (5,265W–5,850W)',
    panelCount: 10,
    inverterSpec: '5kW / 6kW IP21 یا IP65 ہائبرڈ / آن گرڈ (48V سسٹم)',
    batterySpec: '4 عدد ٹیوبلر بیٹریاں (48V) یا 1 عدد 51.2V 100Ah LiFePO4',
    stringConfig: '10 پینل 1 اسٹرنگ (Voc ~510V — 550V انورٹر پر 9 پینل محفوظ ہیں) یا 5+5 دو MPPT',
    dcCable: '6mm² ٹنڈ کاپر UV سولر کیبل',
    acCable: '6mm² خالص کاپر (ہیوی لوڈ اور گرڈ)',
    dcBreaker: '32A فی اسٹرنگ DC MCB + 600V/800V DC SPD',
    acBreaker: '40A AC MCB + 40A RCCB + اوور/انڈر وولٹیج پروٹیکٹر',
    earthingSpec: '2 سے 3 ارتھ پوائنٹس (DC، AC باڈی، اور لائٹننگ اریسٹر)',
    roofAreaSqFt: '310 مربع فٹ',
    dailyUnits: '20 تا 24 یونٹس روزانہ',
    monthlyUnits: '600 تا 720 یونٹس ماہانہ',
    appliancesSummary: '2 عدد 1.5 ٹن انورٹر اے سی، فریج، ڈیپ فریزر، واٹر موٹر، استری، پنکھے اور مکمل لائٹنگ',
    costSavingTip: '6kW IP21 ڈبل آؤٹ پٹ انورٹر (Smart Load) لیں؛ 10 پینل کو 5+5 دو MPPT پر تقسیم کریں تاکہ سایہ یا گرم موسم میں نقصان نہ ہو۔',
  },
  {
    id: '6kw',
    kw: 6,
    titleUrdu: '6 کلوواٹ ڈبل آؤٹ پٹ ہائبرڈ سسٹم',
    subtitleUrdu: 'اسمارٹ لوڈ پورٹ، IP65 واٹر پروف اور 2 اے سی چلانے کا جدید حل',
    panelSpec: '11 یا 12 عدد × 585W N-Type بائی فیشل (6,435W–7,020W)',
    panelCount: 11,
    inverterSpec: '6kW IP65 یا 6kW ڈبل آؤٹ پٹ ہائبرڈ (48V)',
    batterySpec: '4 عدد ٹیوبلر یا 1 عدد 51.2V 100Ah LiFePO4',
    stringConfig: '2 اسٹرنگز: 6 پینل + 5 پینل دو الگ MPPT پر (Voc ~306V)',
    dcCable: '6mm² ٹنڈ کاپر (ہر اسٹرنگ کی علیحدہ جوڑی)',
    acCable: '6mm² یا 10mm² خالص کاپر',
    dcBreaker: '2× 32A DC MCB + 2× 600V DC SPD + 160A بیٹری MCCB',
    acBreaker: '40A AC MCB + 40A RCCB + VA پروٹیکٹر',
    earthingSpec: '3 ارتھ پوائنٹس (DC، AC و انورٹر باڈی < 2.5 اوہم)',
    roofAreaSqFt: '355 مربع فٹ',
    dailyUnits: '24 تا 28 یونٹس روزانہ',
    monthlyUnits: '720 تا 840 یونٹس ماہانہ',
    appliancesSummary: '2 عدد 1.5 ٹن انورٹر اے سی، فریج، ڈیپ فریزر، واٹر پمپ اور تمام گھریلو بیک اپ',
    costSavingTip: '6kW انورٹر پر 11–12 پینلز لگانے سے ابر آلود دنوں اور سردیوں میں بھی پوری 6kW پاور ملتی رہتی ہے۔',
  },
  {
    id: '8kw',
    kw: 8,
    titleUrdu: '8 کلوواٹ ہیوی ریزیڈنشل سسٹم',
    subtitleUrdu: 'بڑے گھر یا دو منزلہ عمارت کے لیے سنگل/تھری فیز حل',
    panelSpec: '14 عدد × 585W N-Type بائی فیشل (کل 8,190W)',
    panelCount: 14,
    inverterSpec: '8kW ہائبرڈ IP65 (ڈبل MPPT، 48V لیتھیم سپورٹ)',
    batterySpec: '1 سے 2 عدد 51.2V 100Ah LiFePO4 (5kWh–10kWh)',
    stringConfig: '2 اسٹرنگز: 7 پینل + 7 پینل (ہر MPPT پر Voc ~357V)',
    dcCable: '6mm² ٹنڈ کاپر (ہر اسٹرنگ کی علیحدہ تار)',
    acCable: '10mm² خالص کاپر سنگل فیز (یا 6mm² تھری فیز)',
    dcBreaker: '2× 32A DC MCB + 2× 1000V DC SPD + 160A بیٹری MCCB',
    acBreaker: '63A AC MCB + 63A RCCB + چینج اوور سوئچ',
    earthingSpec: '3 علیحدہ ارتھ پٹ (مزاحمت < 2 اوہم)',
    roofAreaSqFt: '440 مربع فٹ',
    dailyUnits: '32 تا 38 یونٹس روزانہ',
    monthlyUnits: '960 تا 1,140 یونٹس ماہانہ',
    appliancesSummary: '3 عدد 1.5 ٹن انورٹر اے سی، 2 فریج، واٹر پمپ، مائیکروویو، استری اور تمام گھریلو لوڈ',
    costSavingTip: '8kW کے بجائے اگر گرین میٹر لگوانا ہو تو 10kW تھری فیز آن گرڈ انورٹر اور تھوڑے پینل لگانا مستقبل میں توسیع کے لیے زیادہ سستا پڑتا ہے۔',
  },
  {
    id: '10kw',
    kw: 10,
    titleUrdu: '10 کلوواٹ تھری فیز نیٹ میٹرنگ سسٹم',
    subtitleUrdu: 'بڑے گھروں، فارم ہاؤسز اور دفاتر کا معیاری کمرشل نظام',
    panelSpec: '18 عدد × 585W N-Type بائی فیشل (کل 10,530W)',
    panelCount: 18,
    inverterSpec: '10kW تھری فیز آن گرڈ یا ہائبرڈ (380V–400V)',
    batterySpec: 'آن گرڈ میں صفر بیٹری؛ ہائبرڈ میں 10kWh LiFePO4 (48V)',
    stringConfig: '2 اسٹرنگز: 9+9 پینل یا 10+8 پینل (Voc ~460V–510V)',
    dcCable: '6mm² ٹنڈ کاپر سولر کیبل',
    acCable: '10mm² 4-کور یا 5-کور خالص کاپر آرمرڈ/PVC کیبل',
    dcBreaker: '2× 32A 1000V DC MCB + 1000V DC SPD',
    acBreaker: '4-Pole 32A AC MCB + 4-Pole 40A RCCB + فیز فیلئر ریلے',
    earthingSpec: '3 کاپر ارتھ راڈ + کیمیکل ارتھنگ (< 2 اوہم) + LA',
    roofAreaSqFt: '560 مربع فٹ',
    dailyUnits: '40 تا 48 یونٹس روزانہ',
    monthlyUnits: '1,200 تا 1,440 یونٹس ماہانہ',
    appliancesSummary: '4 انورٹر اے سی، مکمل گھر/آفس کا لوڈ، کمرشل فریج اور واٹر پمپ',
    costSavingTip: 'اگر دن کا بل زیادہ ہے اور لوڈ شیڈنگ کم ہے تو 10kW آن گرڈ + نیٹ میٹرنگ لگوائیں؛ بیٹریوں کا خرچ بچا کر پی بیک 2.5 سال میں پورا ہو جاتا ہے۔',
  },
  {
    id: '12kw',
    kw: 12,
    titleUrdu: '12 کلوواٹ تھری فیز ہائبرڈ سسٹم',
    subtitleUrdu: 'پورے گھر کے اے سی، موٹرز اور نیٹ میٹرنگ کے لیے طاقتور تھری فیز ہائبرڈ',
    panelSpec: '21 یا 22 عدد × 585W N-Type بائی فیشل (12,285W–12,870W)',
    panelCount: 22,
    inverterSpec: '12kW تھری فیز IP65 ہائبرڈ انورٹر (ڈبل MPPT، 48V)',
    batterySpec: '2 عدد 51.2V 100Ah LiFePO4 (10kWh) یا 4+4 ٹیوبلر بینک',
    stringConfig: '2 اسٹرنگز: 11 پینل + 11 پینل (Voc ~561V — 800V/1000V MPPT)',
    dcCable: '6mm² ٹنڈ کاپر + علیحدہ UV کنڈیوٹ',
    acCable: '10mm² یا 16mm² 4-کور خالص کاپر',
    dcBreaker: '2× 32A 1000V DC MCB + 1000V DC SPD + 250A بیٹری MCCB',
    acBreaker: '4-Pole 40A AC MCB + 4-Pole 40A RCCB + تھری فیز پروٹیکٹر',
    earthingSpec: '3 علیحدہ کیمیکل ارتھ پِٹس (< 2 اوہم) + LA',
    roofAreaSqFt: '680 مربع فٹ',
    dailyUnits: '48 تا 56 یونٹس روزانہ',
    monthlyUnits: '1,440 تا 1,680 یونٹس ماہانہ',
    appliancesSummary: '4 تا 5 انورٹر اے سی، 2 فریج، واٹر پمپ، استری اور مکمل تین فیز بیک اپ',
    costSavingTip: '12kW تھری فیز ہائبرڈ کے ساتھ کم از کم 10kWh LiFePO4 لگائیں؛ ایک 5kWh لیتھیم بیٹری 12kW کے پورے لوڈ پر کرنٹ لِمٹ کی وجہ سے ٹرپ ہو سکتی ہے۔',
  },
  {
    id: '15kw',
    kw: 15,
    titleUrdu: '15 کلوواٹ کمرشل و رہائشی سسٹم',
    subtitleUrdu: 'بڑے بنگلوں، پلازوں، کلینکس اور چھوٹے کارخانوں کے لیے',
    panelSpec: '26 عدد × 585W N-Type بائی فیشل (کل 15,210W)',
    panelCount: 26,
    inverterSpec: '15kW تھری فیز آن گرڈ یا 15kW ہائبرڈ انورٹر',
    batterySpec: 'آن گرڈ: کوئی نہیں | ہائبرڈ: 15kWh (3× 5kWh) LiFePO4',
    stringConfig: '2 MPPT: 13+13 پینل (Voc ~663V — 1000V/1100V انورٹر پر)',
    dcCable: '6mm² ٹنڈ کاپر (تین اسٹرنگز ہوں تو 4mm²/6mm²)',
    acCable: '16mm² 4-کور کاپر کیبل',
    dcBreaker: '32A فی اسٹرنگ 1000V DC MCB + 1000V SPD',
    acBreaker: '4-Pole 40A AC MCB + RCCB + ڈیجیٹل تھری فیز پروٹیکٹر',
    earthingSpec: 'کیمیکل کاپر بانڈڈ ارتھنگ + ایلیویٹڈ لائٹننگ اریسٹر',
    roofAreaSqFt: '820 مربع فٹ',
    dailyUnits: '60 تا 72 یونٹس روزانہ',
    monthlyUnits: '1,800 تا 2,150 یونٹس ماہانہ',
    appliancesSummary: '5 سے 6 اے سی، لفٹ/موٹر، آفس کمپیوٹرز اور کمرشل مشینری',
    costSavingTip: '15kW ہائبرڈ کے بجائے 15kW آن گرڈ + ایک الگ 3kW/5kW سنگل فیز بیک اپ انورٹر لگانا اکثر سستا اور مرمت میں آسان رہتا ہے۔',
  },
  {
    id: '20kw',
    kw: 20,
    titleUrdu: '20 کلوواٹ انڈسٹریل و ایگریکلچر سسٹم',
    subtitleUrdu: 'اسکولز، اسپتال، مارکیٹیں، گودام اور بڑے کمرشل یونٹس',
    panelSpec: '34 سے 36 عدد × 585W N-Type بائی فیشل (19,890W–21,060W)',
    panelCount: 35,
    inverterSpec: '20kW تھری فیز آن گرڈ / ہائبرڈ (2–3 MPPT ٹریکرز)',
    batterySpec: 'آن گرڈ: صفر | ہائبرڈ: 20kWh تا 30kWh LiFePO4 ریک',
    stringConfig: '2 یا 3 اسٹرنگز (مثلاً 12+12+11 یا 18+17 ہائی وولٹیج 1000V MPPT)',
    dcCable: '6mm² ٹنڈ کاپر + PVC/GI کیبل ٹرے',
    acCable: '25mm² 4-کور خالص کاپر کیبل',
    dcBreaker: '1000V DC آئسولیٹرز + سٹرنگ فیوز 15A/20A + Type-II SPD',
    acBreaker: '4-Pole 63A MCCB + 100mA/30mA RCCB + سرج اریسٹر',
    earthingSpec: '3 علیحدہ کیمیکل ارتھ پٹ (< 1.5 اوہم) تمام فریم باہمی جوڑ (Equipotential Bonding)',
    roofAreaSqFt: '1,100 مربع فٹ',
    dailyUnits: '80 تا 95 یونٹس روزانہ',
    monthlyUnits: '2,400 تا 2,850 یونٹس ماہانہ',
    appliancesSummary: '7 سے 8 اے سی، ٹیوب ویل/چکی، ورکشاپ مشینری، مکمل کمرشل بلڈنگ لوڈ',
    costSavingTip: '20kW پر لوہے کے اینگل کے بجائے ہاٹ ڈپ GI C-چینل اور ایلومینیم ریلز استعمال کریں؛ وزن کم اور عمر 25 سال تک پکی رہتی ہے۔',
  },
];

export const STRUCTURE_GUIDES: StructureSpec[] = [
  {
    id: 'l2-standard',
    nameUrdu: 'L2 اسٹینڈرڈ فریم اسٹرکچر',
    code: '14-Gauge Hot-Dip GI',
    material: 'ہاٹ ڈپ گیلوانائزڈ آئرن (14 گیج، زنگ سے محفوظ)',
    windRating: '130 کلومیٹر فی گھنٹہ ہوا کا دباؤ برداشت',
    tiltAngle: '25° سے 30° (جنوب کی طرف رخ — True South)',
    anchorSpec: '10mm یا 12mm ہلٹی/راول بولٹ + ربر واشر + بٹومین سیلنٹ',
    bestFor: '1kW سے 10kW کھلی چھتیں جہاں سائے کا مسئلہ نہ ہو',
    costNote: 'سب سے کم لاگت اور مضبوط ترین حل؛ ہر L2 جوڑی پر 2 پینل لگتے ہیں۔',
    steps: [
      'کمپاس یا سولر ایپ سے درست جنوب (True South — مقناطیسی انحراف نکال کر) نشان لگائیں۔',
      'چھت کی سطح کو صاف کریں اور ڈرلنگ کے بعد سوراخ میں ایپوکسی یا واٹر پروف سیلیکون/بٹومین لازمی بھریں۔',
      'اگلی قطار اور پچھلی قطار کے درمیان کم از کم پینل کی اونچائی کا 1.8 گنا فاصلہ رکھیں تاکہ سردیوں میں سایہ نہ پڑے۔',
      'تمام نٹ بولٹ ایس ایس 304 (Stainless Steel) استعمال کریں تاکہ بارش میں زنگ نہ لگے۔',
    ],
  },
  {
    id: 'l3-elevated',
    nameUrdu: 'ایلیویٹڈ / اونچا ٹرس اسٹرکچر (L3 / Custom Shed)',
    code: '12-Gauge I-Beam / C-Channel',
    material: '12 گیج H-بیم یا باکس پائپ + GI پرلن (Purlins)',
    windRating: '160 کلومیٹر فی گھنٹہ (کراس بریسنگ X-راڈز لازمی)',
    tiltAngle: '15° سے 22° (اونچائی کی وجہ سے ہوا کا دباؤ کم رکھنے کے لیے)',
    anchorSpec: 'بیس پلیٹ (8×8 انچ، 6mm موٹی) + 4 عدد 12mm اینکر بولٹ + کنکریٹ پیڈ',
    bestFor: 'جہاں چھت استعمال کرنی ہو، پانی کی ٹینکی یا دیوار کا سایہ آتا ہو (5kW–20kW)',
    costNote: 'L2 سے لاگت تقریباً 2.2 گنا زیادہ ہوتی ہے، مگر نیچے کی پوری چھت بیٹھنے یا پارکنگ کے کام آتی ہے۔',
    steps: [
      'ستونوں (Columns) کی بنیاد پر 12×12 انچ کا کنکریٹ پیڈ بنائیں یا کیمیکل اینکر استعمال کریں۔',
      'کالمز کے درمیان زیادہ سے زیادہ 8 سے 10 فٹ کا فاصلہ رکھیں؛ زیادہ فاصلہ رکھنے سے لچک (Sagging) آتی ہے۔',
      'پچھلے اور سائیڈ کے کالمز پر ترچھی سپورٹ (Wind Bracing) لازمی لگائیں ورنہ آندھی میں فریم ہل سکتا ہے۔',
      'ہر ویلڈنگ والے جوڑ پر فوری زنک پرائمر (Cold Galvanizing Spray) لگائیں ورنہ زنگ وہیں سے شروع ہوتا ہے۔',
    ],
  },
  {
    id: 'rail-roof',
    nameUrdu: 'ٹین شیڈ / ایلومینیم ریل سسٹم',
    code: 'Anodized 6005-T5 Rail',
    material: 'اینوڈائزڈ ایلومینیم ریلز + EPDM واشر کلپس',
    windRating: '150 کلومیٹر فی گھنٹہ (شیڈ کے پرلن سے جڑا ہوا)',
    tiltAngle: 'چھت کی ڈھلوان کے مطابق (کم از کم 10° صفائی کے لیے)',
    anchorSpec: 'L-Foot بریکٹ + سیلف ڈرلنگ EPDM اسکرو سیدھا لوہے کے پرلن میں',
    bestFor: 'فیکٹری شیڈز، گودام اور ترچھی کنکریٹ چھتیں (10kW–20kW)',
    costNote: 'بھاری لوہے کے مقابلے میں چھت پر وزن 60% کم پڑتا ہے اور انسٹالیشن آدھے وقت میں ہو جاتی ہے۔',
    steps: [
      'صرف ٹین کی چادر میں اسکرو نہ کسیں، نیچے موجود لوہے کے بیم (Purlin) میں فکس کریں۔',
      'مڈ کلیمپ (Mid-clamp) اور اینڈ کلیمپ (End-clamp) کو ٹارک رینچ سے کسیں تاکہ پینل کا فریم ٹیڑھا نہ ہو۔',
      'بائی فیشل پینلز کے نیچے کم از کم 6 انچ ہوا کا راستہ چھوڑیں تاکہ پینل ٹھنڈے رہیں۔',
    ],
  },
];

export const BATTERY_GUIDES: BatterySpec[] = [
  {
    id: 'tall-tubular',
    nameUrdu: 'ٹال ٹیوبلر لیڈ ایسڈ بیٹری (Tall Tubular)',
    chemistry: 'Flooded Lead-Acid (Thick Tubular Plate)',
    lifespan: '3.5 سے 5 سال',
    cycles: '1,200 تا 1,500 سائیکل (50% DoD پر)',
    dod: '50% محفوظ (11.8V–12.0V سے نیچے ہرگز نہ اتاریں)',
    bulkVoltage12V: '14.4V – 14.8V',
    floatVoltage12V: '13.6V – 13.8V',
    equalizeVoltage12V: '15.2V – 15.5V (ہر 60 دن بعد)',
    chargingCurrent: 'بیٹری Ah کا 10% تا 15% (مثلاً 200Ah کے لیے 20A–25A)',
    maintenanceUrdu: 'ہر 30 سے 45 دن بعد صرف ڈسٹلڈ (تیزاب کے بغیر خالص) پانی چیک کریں۔ پلیٹس ہمیشہ ڈوبی رہنی چاہئیں۔',
    installationNotes: [
      'بیٹریوں کو ہوادار اور ٹھنڈی جگہ پر لکڑی یا پلاسٹک ریک پر رکھیں، سیدھا فرش پر نہ رکھیں۔',
      'سیریز میں لگاتے وقت تمام بیٹریوں کی کمپنی، تاریخ اور Ah ایک جیسا ہونا لازمی ہے۔',
      'ٹرمینل پر ویزلین یا اینٹی آکسیڈنٹ گریس لگائیں تاکہ کاربن/سلفیشن نہ جمے۔',
    ],
    costVsValue: 'کم ابتدائی بجٹ (1kW–5kW) کے لیے موزوں، مگر پانی اور وزن کی دیکھ بھال ضروری ہے۔',
  },
  {
    id: 'agm-gel',
    nameUrdu: 'جیل اور اے جی ایم ڈرائی بیٹری (GEL / AGM Deep Cycle)',
    chemistry: 'VRLA Sealed Lead-Acid',
    lifespan: '4 سے 6 سال',
    cycles: '1,000 تا 1,400 سائیکل (50% DoD پر)',
    dod: '50% سے 60% محفوظ',
    bulkVoltage12V: '14.1V – 14.4V (اس سے زیادہ وولٹیج بیٹری خشک کر دیتا ہے)',
    floatVoltage12V: '13.5V – 13.7V',
    equalizeVoltage12V: 'بند رکھیں (Equalization ہرگز نہ چلائیں)',
    chargingCurrent: 'بیٹری Ah کا 10% تا 15% زیادہ سے زیادہ',
    maintenanceUrdu: 'زیرو مینٹیننس (پانی ڈالنے کی ضرورت نہیں)، البتہ کمرے کا درجہ حرارت 35°C سے کم رکھنا عمر بڑھاتا ہے۔',
    installationNotes: [
      'انورٹر سیٹنگ میں لازماً "AGM" یا "USE" منتخب کر کے Bulk وولٹیج 14.2V (24V پر 28.4V) سیٹ کریں۔',
      'ہوا بند الماری میں نہ رکھیں اور ہائی ایمپیئر چارجنگ سے گریز کریں ورنہ بیٹری پھول سکتی ہے۔',
    ],
    costVsValue: 'اندرونی کمروں یا جہاں پانی چیک کرنا مشکل ہو، وہاں اچھی ہے مگر گرمی میں LiFePO4 سے کمزور ہے۔',
  },
  {
    id: 'lifepo4',
    nameUrdu: 'لیتھیم آئرن فاسفیٹ بیٹری (LiFePO4 / LFP)',
    chemistry: 'Lithium Iron Phosphate (16S 51.2V / 8S 25.6V)',
    lifespan: '10 سے 15 سال',
    cycles: '4,000 تا 6,000+ سائیکل (80% DoD پر)',
    dod: '80% سے 90% محفوظ (گہرا بیک اپ)',
    bulkVoltage12V: '14.2V – 14.4V (48V/51.2V پیک پر 56.0V – 56.8V)',
    floatVoltage12V: '13.5V – 13.6V (51.2V پیک پر 54.0V – 54.4V)',
    equalizeVoltage12V: 'مکمل بند (Disabled)',
    chargingCurrent: '0.5C تک تیز چارجنگ (100Ah کو 50A سے 2 گھنٹے میں چارج)',
    maintenanceUrdu: 'کوئی پانی یا تیزاب نہیں؛ بلٹ ان BMS سیلز کو خود بیلنس رکھتا ہے۔ صرف سال میں ایک بار کنکشن اور BMS لاگ چیک کریں۔',
    installationNotes: [
      'انورٹر اور بیٹری کے درمیان BMS کمیونیکیشن کیبل (CAN یا RS485) لازماً لگائیں۔',
      'متوازی (Parallel) بیٹریوں کے لیے تمام کیبلز برابر لمبائی کی رکھیں یا کامن کاپر بس بار استعمال کریں۔',
      'کم از کم 125A–200A DC MCCB یا NH-Fuse بیٹری اور انورٹر کے بیچ لازمی لگائیں۔',
    ],
    costVsValue: 'شروع میں مہنگی مگر فی سائیکل لاگت سب سے کم؛ 5kW سے 20kW ہائبرڈ میں طویل مدتی بچت کا بہترین ذریعہ۔',
  },
  {
    id: 'flat-plate',
    nameUrdu: 'فلیٹ پلیٹ لیڈ ایسڈ بیٹری (Flat-Plate / Automotive)',
    chemistry: 'Flooded Flat-Plate Lead-Acid',
    lifespan: '1.5 سے 2.5 سال',
    cycles: '400 تا 600 سائیکل (50% DoD پر)',
    dod: '40% محفوظ (گہرے ڈسچارج سے پلیٹس جلد جھڑ جاتی ہیں)',
    bulkVoltage12V: '14.2V – 14.5V',
    floatVoltage12V: '13.5V – 13.7V',
    equalizeVoltage12V: '14.8V – 15.0V (صرف ضرورت پر)',
    chargingCurrent: 'Ah کا 10% (زیادہ ایمپیئر دینے سے پانی جلدی خشک ہوتا ہے)',
    maintenanceUrdu: 'ہر 15 تا 20 دن میں ڈسٹلڈ واٹر چیک کریں کیونکہ فلیٹ پلیٹ میں بخارات زیادہ اڑتے ہیں۔',
    installationNotes: [
      'یہ بیٹریاں کمزور لوڈ اور صرف ہلکے ایمرجنسی بیک اپ (1kW تک) کے لیے ہوتی ہیں۔',
      'سولر پر روزانہ چارج/ڈسچارج کے لیے فلیٹ پلیٹ کے بجائے ٹال ٹیوبلر لگانا طویل مدت میں سستا رہتا ہے۔',
    ],
    costVsValue: 'سب سے سستی ابتدا، مگر 2 سال بعد تبدیلی کی وجہ سے کل لاگت زیادہ پڑتی ہے۔',
  },
  {
    id: 'hv-lifepo4',
    nameUrdu: 'ہائی وولٹیج لیتھیم ریک (HV LiFePO4 · 15kW–20kW)',
    chemistry: 'High-Voltage Stacked LFP (200V–500V DC)',
    lifespan: '12 سے 15 سال',
    cycles: '6,000+ سائیکل (90% DoD پر)',
    dod: '90% محفوظ (High-Efficiency کم کرنٹ نقصان)',
    bulkVoltage12V: 'HV BMS کنٹرولڈ (پیک ماڈیولز کے مطابق 200V–450V)',
    floatVoltage12V: 'خودکار HV BMS مینجمنٹ',
    equalizeVoltage12V: 'مکمل بند (Active Cell Balancing اندر موجود ہے)',
    chargingCurrent: '0.5C–1C (ہائی وولٹیج پر کم ایمپیئر سے تار گرم نہیں ہوتی)',
    maintenanceUrdu: 'زیرو مینٹیننس؛ ماسٹر HV کنٹرولر باکس تمام اسٹیکڈ ماڈیولز کو خود بیلنس رکھتا ہے۔',
    installationNotes: [
      '15kW تا 20kW تھری فیز ہائی وولٹیج ہائبرڈ انورٹرز کے لیے موٹی 50mm² تار کی جگہ 6mm²/10mm² ہائی وولٹیج کیبل کافی رہتی ہے۔',
      'ہر ماڈیول کو ریک میں لاک کر کے CAN کمیونیکیشن اور HV انٹرلاک کیبل لازماً چیک کریں۔',
    ],
    costVsValue: 'بڑے کمرشل، اسکول اور اسپتال کے 15kW–20kW بیک اپ پراجیکٹس کے لیے جدید اور کم وائرنگ لاس والا نظام۔',
  },
];

export const INVERTER_GUIDES: InverterTypeSpec[] = [
  {
    id: 'on-grid',
    nameUrdu: 'آن گرڈ انورٹر (On-Grid / Grid-Tied)',
    typeCode: 'بغیر بیٹری · نیٹ میٹرنگ',
    netMetering: 'مکمل سپورٹ (اضافی بجلی واپڈا/گرڈ کو فروخت کریں)',
    batteryNeeded: 'کوئی بیٹری نہیں لگتی',
    efficiency: '97.5% سے 98.6% (سب سے زیادہ کارکردگی)',
    protectionRating: 'IP65 / IP66 (بارش اور دھوپ برداشت، بیرونی دیوار پر لگ سکتا ہے)',
    mpptNote: 'ہائی وولٹیج MPPT (200V–1000V DC)؛ تار کا نقصان نہ ہونے کے برابر',
    pros: [
      'بیٹری کا خرچ اور ہر 4 سال بعد تبدیلی کی جھنجھٹ بالکل ختم۔',
      'سب سے تیز ROI (2.5 سے 3.5 سال میں پوری لاگت وصول)۔',
      '10kW، 15kW اور 20kW کے لیے سب سے کم خرچ اور پائیدار نظام۔',
    ],
    bestUseCase: 'وہ علاقے جہاں لوڈ شیڈنگ بہت کم ہو اور تھری فیز گرین میٹر لگوانا مقصود ہو۔',
  },
  {
    id: 'hybrid',
    nameUrdu: 'ہائبرڈ انورٹر (Hybrid Solar Inverter)',
    typeCode: 'سولر + بیٹری + گرڈ + نیٹ میٹرنگ',
    netMetering: 'سپورٹ موجود (5kW سے 20kW ماڈلز میں گرین میٹر کی سہولت)',
    batteryNeeded: 'اختیاری (بغیر بیٹری بھی چلتے ہیں اور ٹیوبلر/لیتھیم دونوں لگتے ہیں)',
    efficiency: '95% سے 97.2%',
    protectionRating: 'IP21 (کمرے کے اندر، پنکھے والا) یا IP65 (باہر، بغیر آواز کے)',
    mpptNote: 'ڈبل MPPT (Dual MPPT) تاکہ دو مختلف رخ کے پینلز لگ سکیں',
    pros: [
      'لوڈ شیڈنگ میں زیرو ٹائم (10ms) پر UPS کی طرح چلتا رہتا ہے۔',
      'Smart Load پورٹ سے اضافی سولر بجلی پر اے سی یا موٹر خود چلایا جا سکتا ہے۔',
      'رات کو بیٹری استعمال اور دن میں اضافی بجلی گرڈ کو ایکسپورٹ کرنے کی سہولت۔',
    ],
    bestUseCase: 'گھر اور دفاتر جہاں بجلی کی لوڈ شیڈنگ بھی ہو اور بل زیرو بھی کرنا ہو۔',
  },
  {
    id: 'off-grid',
    nameUrdu: 'آف گرڈ انورٹر (Off-Grid Inverter)',
    typeCode: 'صرف سولر اور بیٹری (بغیر ایکسپورٹ)',
    netMetering: 'نہیں ہوتی (گرڈ کو بجلی واپس نہیں بھیجتا)',
    batteryNeeded: 'تقریباً تمام ماڈلز میں بیٹری ضروری ہے (کچھ بیٹری لیس بھی آتے ہیں)',
    efficiency: '92% سے 94%',
    protectionRating: 'IP20 / IP21 (صاف اور ہوادار کمرے کے اندر لگائیں)',
    mpptNote: 'MPPT (120V–450V) لیں؛ سستے PWM انورٹر سے 25% بجلی ضائع ہوتی ہے',
    pros: [
      'دیہات، فارم ہاؤس یا جہاں گرڈ کی بجلی میسر نہ ہو یا بہت خراب ہو، وہاں بہترین۔',
      '1kW سے 5kW میں سب سے کم قیمت میں مکمل بیک اپ فراہم کرتا ہے۔',
    ],
    bestUseCase: 'چھوٹے گھر (1kW–3kW) اور دور دراز علاقے جہاں نیٹ میٹرنگ نہ کرانی ہو۔',
  },
];

export const TROUBLESHOOTING_ITEMS: TroubleshootingItem[] = [
  {
    id: 'err-pv-overvoltage',
    category: 'inverter',
    categoryUrdu: 'انورٹر',
    faultTitle: 'ہائی پی وی وولٹیج (PV Overvoltage Error)',
    errorCodes: 'Error 09 / 11 / F18 / Over-PV',
    severity: 'critical',
    severityUrdu: 'فوری خطرہ',
    symptoms: 'صبح سرد موسم میں انورٹر ٹرپ کر جاتا ہے یا PV ان پٹ بند کر دیتا ہے۔',
    causes: [
      'ایک اسٹرنگ میں پینلز کی تعداد انورٹر کی زیادہ سے زیادہ Voc حد سے بڑھ گئی ہے۔',
      'سرد موسم میں پینل کے وولٹیج (Voc) 10% تا 15% بڑھ جاتے ہیں۔',
    ],
    mechanicSteps: [
      'فوراً DC بریکر بند کریں اور ملٹی میٹر سے اسٹرنگ کے اوپن سرکٹ وولٹیج (Voc) ناپیں۔',
      'اگر Voc انورٹر کی ریٹنگ (مثلاً 450V یا 500V) کے قریب یا اوپر ہے تو 1 یا 2 پینل اسٹرنگ سے کم کر کے دوسری MPPT پر منتقل کریں۔',
      'ہمیشہ 15% سیفٹی مارجن رکھیں (500V حد والے انورٹر پر 430V Voc سے اوپر نہ جائیں)۔',
    ],
    preventionTip: '585W پینل کا Voc تقریباً 51V ہوتا ہے؛ 500V حد والے MPPT پر زیادہ سے زیادہ 8 پینل لگائیں۔',
  },
  {
    id: 'err-overload',
    category: 'inverter',
    categoryUrdu: 'انورٹر',
    faultTitle: 'اوور لوڈ یا شارٹ سرکٹ ٹرپ (Overload / Output Short)',
    errorCodes: 'Error 07 / 51 / F56 / Overload',
    severity: 'critical',
    severityUrdu: 'فوری خطرہ',
    symptoms: 'موٹر، استری یا اے سی چلاتے ہی انورٹر بیپ دے کر بند ہو جاتا ہے۔',
    causes: [
      'چلنے والے آلات کی مجموعی واٹ یا سرج (Starting Surge) انورٹر کی صلاحیت سے زیادہ ہے۔',
      'گھر کی وائرنگ میں نیوٹرل اور ارتھ آپس میں مل رہے ہیں یا موٹر کا کپیسیٹر خراب ہے۔',
    ],
    mechanicSteps: [
      'انورٹر کا آؤٹ پٹ بریکر بند کر کے چیک کریں کہ انورٹر بغیر لوڈ کے نارمل آن ہوتا ہے یا نہیں۔',
      'کلیمپ میٹر سے AC آؤٹ پٹ ایمپیئر چیک کریں؛ نان-انورٹر واٹر پمپ شروع میں 3 گنا کرنٹ لیتا ہے۔',
      'ہیوی لوڈ (گیزر، استری، غیر ضروری پمپ) کو انورٹر کے بیک اپ کے بجائے گرڈ/اسمارٹ لوڈ پر منتقل کریں۔',
    ],
    preventionTip: 'انورٹر کے کل لوڈ کو اس کی ریٹنگ کے 80% سے کم رکھیں تاکہ گرمی میں انورٹر دیرپا چلے۔',
  },
  {
    id: 'err-battery-drain',
    category: 'battery',
    categoryUrdu: 'بیٹری',
    faultTitle: 'بیٹری جلدی چارج اور جلدی ڈسچارج ہونا (False Full / Rapid Drain)',
    errorCodes: 'Error 04 / Low Batt',
    severity: 'warning',
    severityUrdu: 'توجہ طلب',
    symptoms: 'بیٹری 1 گھنٹے میں 100% دکھاتی ہے اور لوڈ پڑتے ہی 10 منٹ میں خالی ہو جاتی ہے۔',
    causes: [
      'ٹیوبلر بیٹری کے سیلز میں سلفیشن جم گئی ہے یا تیزاب/پانی کی سطح کم ہو چکی ہے۔',
      'غلط چارجنگ وولٹیج (Bulk بہت کم سیٹ تھا) یا 2 میں سے 1 بیٹری کا سیل خراب ہے۔',
      'بیٹری کے تار ڈھیلے یا پتلے ہونے سے وولٹیج ڈراپ ہو رہا ہے۔',
    ],
    mechanicSteps: [
      'لوڈ ڈال کر ہر بیٹری کے وولٹیج الگ الگ ناپیں؛ جو بیٹری فوراً 11V سے نیچے گرے اس کا سیل خراب ہے۔',
      'ہائیڈرومیٹر سے ہر سیل کی گریویٹی چیک کریں (فل چارج پر 1.250–1.275 ہونی چاہیے)۔',
      'ٹرمینل اور لگز کو ریگمار سے صاف کر کے 35mm² یا 50mm² کاپر تار سے کسیں۔',
    ],
    preventionTip: 'ٹال ٹیوبلر بیٹری میں ہر 2 ماہ بعد Equalize چارجنگ (15.2V فی بیٹری) چلائیں۔',
  },
  {
    id: 'err-bms-comm',
    category: 'battery',
    categoryUrdu: 'بیٹری',
    faultTitle: 'لیتھیم BMS کمیونیکیشن ایرر (BMS Comms Fail)',
    errorCodes: 'Error 61 / BMS Fault / Li-Comms',
    severity: 'warning',
    severityUrdu: 'توجہ طلب',
    symptoms: 'انورٹر اسکرین پر بیٹری کا فیصد (SOC) غائب یا چارجنگ رک جاتی ہے۔',
    causes: [
      'CAT5/RJ45 کیبل کی پِن آؤٹ (Pinout) انورٹر اور بیٹری کے مطابق نہیں ہے۔',
      'بیٹری کے DIP سوئچز غلط سیٹ ہیں یا انورٹر مینو میں غلط پروٹوکول منتخب ہے۔',
    ],
    mechanicSteps: [
      'انورٹر اور بیٹری مینوئل میں CAN/RS485 کی پِن ترتیب (اکثر Pin 4-5 CAN-H/L یا 1-2 RS485) میچ کریں۔',
      'اگر ایک سے زیادہ لیتھیم بیٹریاں متوازی ہیں تو ماسٹر بیٹری کا Address 1 پر سیٹ کریں۔',
      'انورٹر سیٹنگ میں Battery Type کو "Lithium" اور درست پروٹوکول (مثلاً PYLON / LFP) پر رکھیں۔',
    ],
    preventionTip: 'کمیونیکیشن کیبل کے بغیر لیتھیم بیٹری چلانے میں وولٹیج بیسڈ کٹ آف درست سیٹ کرنا لازمی ہے۔',
  },
  {
    id: 'err-low-gen',
    category: 'panels',
    categoryUrdu: 'سولر پینلز',
    faultTitle: 'دوپہر کے وقت بھی پینلز سے کم بجلی بننا (Low Generation)',
    errorCodes: 'Low Amps / Low Wattage',
    severity: 'info',
    severityUrdu: 'کارکردگی',
    symptoms: 'تیز دھوپ میں 5kW سسٹم صرف 1,500W سے 2,000W بنا رہا ہے۔',
    causes: [
      'پینلز پر دھول، پرندوں کی بیٹ یا کسی ڈش/پانی کی ٹینکی کا چھوٹا سا سایہ۔',
      'بغیر لوڈ یا بیٹری فل ہونے کی وجہ سے انورٹر پاور کم کر رہا ہے (اگر نیٹ میٹرنگ نہ ہو)۔',
      'MC4 کنیکٹر ڈھیلا یا اندر سے جلا ہوا ہے۔',
    ],
    mechanicSteps: [
      'پہلے کنفرم کریں کہ گھر کا لوڈ یا ایکسپورٹ آن ہے، کیونکہ آف گرڈ انورٹر صرف طلب کے مطابق بجلی بناتا ہے۔',
      'ہر اسٹرنگ کا شارٹ سرکٹ کرنٹ (Isc) اور وولٹیج کلیمپ میٹر سے ناپیں۔',
      'تھرمومیٹر یا ہاتھ سے MC4 کنیکٹرز اور جنکشن باکس کی گرمائش چیک کریں؛ گرم کنیکٹر فوراً بدلیں۔',
    ],
    preventionTip: 'ایک پینل کے کونے پر پڑا معمولی سایہ پوری سیریز اسٹرنگ کی پاور 40% تک گرا سکتا ہے۔',
  },
  {
    id: 'err-earth-leak',
    category: 'wiring',
    categoryUrdu: 'وائرنگ و ارتھنگ',
    faultTitle: 'انورٹر باڈی یا نلکوں میں ہلکا کرنٹ / جھٹکا (Earth Leakage)',
    errorCodes: 'Ground Fault / ISO Fault',
    severity: 'critical',
    severityUrdu: 'فوری خطرہ',
    symptoms: 'پینلز کے فریم یا انورٹر کی باڈی کو چھونے پر ہلکا کرنٹ محسوس ہوتا ہے۔',
    causes: [
      'انورٹر یا پینل فریم کی ارتھنگ موجود نہیں یا ارتھ تار ٹوٹا ہوا ہے۔',
      'کسی DC تار کی انسولیشن کٹ کر لوہے کے اسٹرکچر سے چھو رہی ہے۔',
      'بارش میں MC4 کنیکٹر پانی میں ڈوبا ہوا ہے۔',
    ],
    mechanicSteps: [
      'فوری طور پر تمام پینل فریمز کو 6mm² گرین/یلو کاپر تار سے جوڑ کر ارتھ راڈ سے منسلک کریں۔',
      'PV+ سے ارتھ اور PV- سے ارتھ کے درمیان DC وولٹیج چیک کریں؛ اگر مستحکم ہائی وولٹیج آئیں تو چھت پر تار کٹی ہوئی ہے۔',
      'انورٹر اور AC بکس میں 30mA RCCB لازمی لگائیں۔',
    ],
    preventionTip: 'MC4 کنیکٹرز کو کبھی چھت کے فرش پر نہ چھوڑیں، کیبل ٹائی سے فریم کے نیچے ہوا میں باندھیں۔',
  },
];

export const MAINTENANCE_TASKS: MaintenanceTask[] = [
  {
    id: 'm-clean',
    intervalUrdu: 'ہر 10 تا 15 دن',
    intervalDays: 14,
    title: 'سولر پینلز کی دھلائی اور صفائی',
    detail: 'گرد و غبار اور پرندوں کی بیٹ سے بجلی کی پیداوار 15% تا 30% کم ہو جاتی ہے۔ صبح سویرے (سورج نکلنے سے پہلے) یا شام کو پینلز ٹھنڈے ہونے پر سادہ پانی اور نرم وائپر سے دھوئیں۔',
    toolsNeeded: 'نرم کپڑا/سپنج وائپر، سادہ پانی (سخت کھارا پانی یا تیز صابن استعمال نہ کریں)',
    safetyNote: 'تپتی دوپہر میں گرم شیشے پر ٹھنڈا پانی ہرگز نہ ڈالیں ورنہ پینل میں مائیکرو کریکس پڑ سکتے ہیں۔',
  },
  {
    id: 'm-battery-water',
    intervalUrdu: 'ہر 30 دن (ماہانہ)',
    intervalDays: 30,
    title: 'ٹیوبلر بیٹری پانی اور ٹرمینل معائنہ',
    detail: 'فلوٹ انڈیکیٹر چیک کریں اور ضرورت کے مطابق صرف ڈسٹلڈ واٹر (Distilled Water) ڈالیں۔ ٹرمینلز پر سفید کاربن جمے تو گرم پانی سے دھو کر ویزلین لگائیں۔',
    toolsNeeded: 'ڈسٹلڈ واٹر، 10/13mm رینچ، صاف کپڑا، ویزلین',
    safetyNote: 'بیٹری کے پاس ماچس یا اسپارک سے بچیں؛ ہائیڈروجن گیس آگ پکڑ سکتی ہے۔',
  },
  {
    id: 'm-inverter-fan',
    intervalUrdu: 'ہر 90 دن (سہ ماہی)',
    intervalDays: 90,
    title: 'انورٹر ڈسٹ فلٹر اور پنکھوں کی صفائی',
    detail: 'IP21 انورٹرز کے نیچے لگے جالی فلٹر کھول کر صاف کریں۔ پنکھوں پر مٹی جمنے سے انورٹر گرم ہو کر آؤٹ پٹ کم کر دیتا ہے (Derating)۔',
    toolsNeeded: 'بلوئر (کم پریشر)، نرم برش، اسکرو ڈرائیور',
    safetyNote: 'صفائی سے پہلے AC، DC اور بیٹری تینوں بریکرز مکمل بند کر کے 5 منٹ انتظار کریں۔',
  },
  {
    id: 'm-torque-earth',
    intervalUrdu: 'ہر 180 دن (ششماہی)',
    intervalDays: 180,
    title: 'اسٹرکچر نٹ بولٹ، MC4 اور ارتھنگ چیک',
    detail: 'آندھی/موسمی تبدیلی کے بعد L2/ایلیویٹڈ اسٹرکچر کے بولٹس، بریکرز کے ٹرمینل اسکروز اور SPD کا سبز انڈیکیٹر چیک کریں (اگر SPD لال ہو جائے تو فوراً تبدیل کریں)۔',
    toolsNeeded: 'کلیمپ میٹر، انسولیٹڈ ٹول کٹ، رینچ سیٹ',
    safetyNote: 'DC بریکر آن حالت میں کبھی MC4 کنیکٹر الگ نہ کریں ورنہ خطرناک DC آرک (شعلہ) لگ سکتا ہے۔',
  },
];

export const COST_ENGINEERING_RULES: CostEngineeringRule[] = [
  {
    id: 'save-1',
    type: 'save',
    title: 'درست سسٹم سائزنگ (بغیر اوور سائزنگ)',
    detail: 'گزشتہ 12 ماہ کے بجلی بلوں کی اوسط یونٹس دیکھ کر پینلز لگوائیں۔ بلاوجہ اضافی بیٹریاں لگانے سے لاگت دگنی ہو جاتی ہے۔',
    impact: '25% سے 35% ابتدائی بچت',
  },
  {
    id: 'save-2',
    type: 'save',
    title: 'L2 ہاٹ ڈپ GI فریم بمقابلہ بھاری ایلیویٹڈ شیڈ',
    detail: 'اگر چھت پر چلنے پھرنے کی ضرورت نہیں تو ایلیویٹڈ گارڈر کے بجائے 14-گیج L2 فریم لگوائیں۔ ہوا کا دباؤ بھی کم پڑے گا اور لوہا آدھا لگے گا۔',
    impact: 'اسٹرکچر کی لاگت میں 55% بچت',
  },
  {
    id: 'save-3',
    type: 'save',
    title: 'کم لوڈ شیڈنگ میں آن گرڈ یا بیٹری-لیس ہائبرڈ',
    detail: 'اگر آپ کے علاقے میں 1–2 گھنٹے سے کم لوڈ شیڈنگ ہے تو 10kW آن گرڈ لگوائیں، یا ہائبرڈ انورٹر بغیر بیٹری لگوا کر صرف ایک پرانا 12V UPS بیک اپ پر رکھیں۔',
    impact: 'لاگت میں 3 لاکھ تا 6 لاکھ روپے بچت',
  },
  {
    id: 'save-4',
    type: 'save',
    title: 'انورٹر کو پینلز اور مین DB کے قریب رکھیں',
    detail: 'انورٹر کو بالکل اوپر چھت کے دروازے یا شیڈ کے نیچے لگانے سے مہنگی 6mm² DC اور 10mm² AC کاپر کیبل کی لمبائی آدھی رہ جاتی ہے اور وولٹیج لاس بھی کم ہوتا ہے۔',
    impact: 'وائرنگ لاگت میں 30% کمی + زیادہ بجلی',
  },
  {
    id: 'never-1',
    type: 'never_compromise',
    title: 'DC بریکرز، SPD اور ارتھنگ پر ہرگز بچت نہ کریں',
    detail: 'سستے AC بریکر کو DC پر لگانا آگ لگنے کا سب سے بڑا سبب ہے۔ اصل DC MCB، Type-II DC SPD اور 2 علیحدہ ارتھ راڈ ہر حال میں لگوائیں۔',
    impact: 'انورٹر اور گھر کی آگ سے حفاظت',
  },
  {
    id: 'never-2',
    type: 'never_compromise',
    title: 'سلور/مکس کاپر تار اور ہلکا L2 لوہا ہرگز نہ لگوائیں',
    detail: 'ہلکا رنگدار MS لوہا 2 سال میں زنگ کھا کر آندھی میں اڑ جاتا ہے۔ ہمیشہ ہاٹ ڈپ GI اور خالص ٹنڈ کاپر سولر کیبل استعمال کریں۔',
    impact: '25 سالہ مضبوطی اور وولٹیج استحکام',
  },
];

export const APPLIANCE_PRESETS: AppliancePreset[] = [
  { id: 'fan', nameUrdu: 'چھت والا پنکھا (AC/DC Fan)', watts: 70, surgeMultiplier: 1.2, defaultHours: 10, category: 'ہوا و روشنی' },
  { id: 'led', nameUrdu: 'ایل ای ڈی بلب / ٹیوب لائٹ', watts: 15, surgeMultiplier: 1.0, defaultHours: 8, category: 'ہوا و روشنی' },
  { id: 'fridge', nameUrdu: 'انورٹر ریفریجریٹر / فریج', watts: 180, surgeMultiplier: 2.0, defaultHours: 12, category: 'کچن' },
  { id: 'ac15', nameUrdu: '1.5 ٹن انورٹر اے سی (AC)', watts: 1450, surgeMultiplier: 1.35, defaultHours: 7, category: 'کولنگ' },
  { id: 'ac10', nameUrdu: '1 ٹن انورٹر اے سی (AC)', watts: 1050, surgeMultiplier: 1.35, defaultHours: 7, category: 'کولنگ' },
  { id: 'pump', nameUrdu: 'واٹر موٹر / پمپ (0.5 HP)', watts: 550, surgeMultiplier: 2.5, defaultHours: 1, category: 'موٹر' },
  { id: 'iron', nameUrdu: 'استری (Electric Iron)', watts: 1000, surgeMultiplier: 1.0, defaultHours: 0.5, category: 'گھریلو' },
  { id: 'washing', nameUrdu: 'واشنگ مشین', watts: 450, surgeMultiplier: 1.8, defaultHours: 1, category: 'گھریلو' },
  { id: 'tv_wifi', nameUrdu: 'ایل ای ڈی ٹی وی + وائی فائی راؤٹر', watts: 95, surgeMultiplier: 1.0, defaultHours: 6, category: 'الیکٹرانکس' },
  { id: 'pc', nameUrdu: 'کمپیوٹر / لیپ ٹاپ سیٹ اپ', watts: 180, surgeMultiplier: 1.1, defaultHours: 6, category: 'الیکٹرانکس' },
];

export interface TechnicalGuideStep {
  id: string;
  stepNumber: string;
  titleUrdu: string;
  summaryUrdu: string;
  bullets: string[];
  durabilityNote: string;
  diagramType:
    | 'sys-ongrid'
    | 'sys-offgrid'
    | 'sys-hybrid'
    | 'struct-survey'
    | 'struct-waterproof'
    | 'struct-bracing'
    | 'struct-grounding'
    | 'batt-water'
    | 'batt-equalize'
    | 'batt-torque'
    | 'batt-bms'
    | 'fault-voc'
    | 'fault-mc4'
    | 'fault-clamp'
    | 'fault-earth';
  diagramCaption: string;
}

export interface TechnicalGuideChapter {
  id: 'systems-arch' | 'structure-steps' | 'battery-cycles' | 'troubleshoot-durability';
  titleUrdu: string;
  subtitleUrdu: string;
  steps: TechnicalGuideStep[];
}

export const TECHNICAL_GUIDE_CHAPTERS: TechnicalGuideChapter[] = [
  {
    id: 'systems-arch',
    titleUrdu: 'باب 1: سسٹم کی اقسام (1 تا 20 کلوواٹ)',
    subtitleUrdu: 'آن گرڈ، آف گرڈ اور ہائبرڈ نظام کی سادہ ساخت، وائرنگ فلو اور پائیداری کے اصول',
    steps: [
      {
        id: 'bp-ongrid',
        stepNumber: '01',
        titleUrdu: 'آن گرڈ سسٹم (On-Grid System · 3kW تا 20kW)',
        summaryUrdu: 'بغیر بیٹری براہِ راست واپڈا/گرڈ کے ساتھ منسلک نظام، جو دن کی اضافی بجلی گرین میٹر کے ذریعے واپس بھیجتا ہے۔',
        bullets: [
          'سولر پینلز (DC) -> DC SPD و آئسولیٹر -> آن گرڈ انورٹر -> AC بریکر/RCCB -> بائی ڈائریکشنل گرین میٹر۔',
          'بجلی جانے پر حفاظتی نظام (Anti-Islanding) کے تحت انورٹر خودکار بند ہو جاتا ہے تاکہ لائن مین محفوظ رہے۔',
          '10kW، 15kW اور 20kW کمرشل یا بڑے گھروں کے لیے سب سے کم خرچ اور تیز واپسی والا نظام ہے۔',
        ],
        durabilityNote: 'پائیداری کا اصول: 1000V DC SPD اور تھری فیز وولٹیج پروٹیکٹر لازمی لگائیں تاکہ گرڈ سرج سے انورٹر نہ جلے۔',
        diagramType: 'sys-ongrid',
        diagramCaption: 'تصویری خاکہ 1.1: آن گرڈ سسٹم بلاک ڈایاگرام (پینل -> DC پروٹیکشن -> انورٹر -> گرین میٹر)',
      },
      {
        id: 'bp-offgrid',
        stepNumber: '02',
        titleUrdu: 'آف گرڈ سسٹم (Off-Grid System · 1kW تا 5kW)',
        summaryUrdu: 'گرڈ سے مکمل آزاد سسٹم جو سولر پینلز سے دن کو لوڈ چلاتا اور رات کے لیے بیٹری چارج کرتا ہے۔',
        bullets: [
          'سولر پینلز -> MPPT چارج کنٹرولر / انورٹر -> بیٹری بینک (12V/24V/48V) -> گھریلو بیک اپ لوڈ۔',
          'دیہات، ٹیوب ویل، فارم ہاؤس یا ان گھروں کے لیے بہترین جہاں بجلی نہ ہو یا نیٹ میٹرنگ نہ کرانی ہو۔',
          'ہمیشہ PWM کے بجائے MPPT ماڈل منتخب کریں تاکہ ابر آلود یا سرد موسم میں بھی 25% زیادہ چارجنگ ملے۔',
        ],
        durabilityNote: 'پائیداری کا اصول: انورٹر پر لوڈ اس کی ریٹنگ کے 80% سے کم رکھیں اور بیٹری کو 50% (11.9V) سے نیچے ڈسچارج نہ ہونے دیں۔',
        diagramType: 'sys-offgrid',
        diagramCaption: 'تصویری خاکہ 1.2: آف گرڈ سسٹم (سولر پینلز + بیٹری بینک -> انورٹر -> ہوم لوڈ)',
      },
      {
        id: 'bp-hybrid',
        stepNumber: '03',
        titleUrdu: 'ہائبرڈ سسٹم (Hybrid System · 3kW تا 20kW)',
        summaryUrdu: 'آن گرڈ اور آف گرڈ کا مجموعہ: لوڈ شیڈنگ میں زیرو ٹائم بیک اپ اور اضافی بجلی کی گرڈ ایکسپورٹ۔',
        bullets: [
          'دو آؤٹ پٹ: Heavy/Smart Load (گرڈ موجودگی پر اے سی/موٹر) اور Essential Backup Load (پنکھے، لائٹس، فریج)۔',
          'ٹیوبلر اور لیتھیم (LiFePO4) دونوں بیٹریوں کے ساتھ چلتا ہے اور 5kW+ میں نیٹ میٹرنگ بھی سپورٹ کرتا ہے۔',
          'بیٹری کے بغیر (Battery-less) لگا کر بعد میں بجٹ بننے پر بیٹری شامل کرنے کی سہولت بھی موجود ہوتی ہے۔',
        ],
        durabilityNote: 'پائیداری کا اصول: IP21 انورٹر کو ہوا دار کمرے میں لگائیں اور دیوار سے چاروں طرف کم از کم 12 انچ جگہ خالی چھوڑیں۔',
        diagramType: 'sys-hybrid',
        diagramCaption: 'تصویری خاکہ 1.3: ہائبرڈ انورٹر کنکشن (پینلز + بیٹری + گرڈ + اسمارٹ بیک اپ لوڈ)',
      },
    ],
  },
  {
    id: 'structure-steps',
    titleUrdu: 'باب 2: اسٹرکچر انسٹالیشن کے مرحلہ وار اصول',
    subtitleUrdu: 'مضبوطی، آندھی سے تحفظ اور چھت کو سیم سے بچانے کے 4 بنیادی عملی مراحل',
    steps: [
      {
        id: 'bp-struct-1',
        stepNumber: '01',
        titleUrdu: 'مرحلہ 1: درست رخ (True South) اور سائے کا سروے',
        summaryUrdu: 'پینلز کو درست جنوب کی سمت اور 25° تا 30° جھکاؤ پر رکھنا سال بھر زیادہ بجلی دیتا ہے۔',
        bullets: [
          'پانی کی ٹینکی، ممٹی یا پڑوسی دیوار کے سائے سے بچاؤ کے لیے دو قطاروں کے بیچ پینل کی اونچائی کا 1.8 گنا فاصلہ چھوڑیں۔',
          'چاک لائن سے چھت پر سیدھی لائن لگائیں تاکہ تمام اینکر بولٹ بالکل ایک سیدھ میں آئیں۔',
        ],
        durabilityNote: 'معیار کا نکتہ: 15° سے کم جھکاؤ رکھنے سے بارش کا پانی مٹی صاف نہیں کر پاتا اور دھول جمتی ہے۔',
        diagramType: 'struct-survey',
        diagramCaption: 'تصویری خاکہ 2.1: پینل کا 28° جھکاؤ اور دو قطاروں کے درمیان سائے سے بچاؤ کا فاصلہ',
      },
      {
        id: 'bp-struct-2',
        stepNumber: '02',
        titleUrdu: 'مرحلہ 2: اینکر بولٹ ڈرلنگ اور واٹر پروفنگ',
        summaryUrdu: 'چھت میں ڈرل کیے گئے سوراخ کو مکمل سیل کرنا تاکہ بارش میں لینٹر کو سیم نہ لگے۔',
        bullets: [
          'کم از کم 10mm یا 12mm ہلٹی/کیمیکل اینکر بولٹ استعمال کریں، پلاسٹک گٹی ہرگز نہ لگائیں۔',
          'بولٹ لگانے سے پہلے سوراخ کی دھول صاف کر کے ایپوکسی یا پولی یوریتھین سیلنٹ بھریں اور بیس پلیٹ کے نیچے EPDM ربر پیڈ رکھیں۔',
        ],
        durabilityNote: 'معیار کا نکتہ: کنکریٹ بلاک یا کیمیکل اینکر کے گرد بٹومین/اسمارٹ کیم کوٹنگ لگانا چھت کی عمر 20 سال بڑھاتا ہے۔',
        diagramType: 'struct-waterproof',
        diagramCaption: 'تصویری خاکہ 2.2: راول بولٹ، EPDM واشر اور واٹر پروف ایپوکسی سیل کا کراس سیکشن',
      },
      {
        id: 'bp-struct-3',
        stepNumber: '03',
        titleUrdu: 'مرحلہ 3: ہاٹ ڈپ GI فریم اور ونڈ بریسنگ (X-Bracing)',
        summaryUrdu: 'تیز آندھی (130–160 km/h) برداشت کرنے کے لیے 14-گیج GI اور ترچھی سپورٹ کی تنصیب۔',
        bullets: [
          'عام پینٹ کیے ہوئے لوہے (MS) کے بجائے ہاٹ ڈپ گیلوانائزڈ (GI) چینل لگائیں جو 25 سال زنگ نہیں پکڑتا۔',
          'پچھلے ستونوں اور سائیڈز پر کراس بریسنگ (X-Bracing) اور تمام جوڑوں پر SS-304 اسٹینلیس اسٹیل نٹ بولٹ لگائیں۔',
        ],
        durabilityNote: 'معیار کا نکتہ: اگر سائٹ پر ویلڈنگ کی جائے تو فوری طور پر کولڈ گیلوانائزنگ زنک پرائمر اسپرے کریں۔',
        diagramType: 'struct-bracing',
        diagramCaption: 'تصویری خاکہ 2.3: L2 اور ایلیویٹڈ فریم میں X-بریسنگ اور پرلن سپورٹ ڈیزائن',
      },
      {
        id: 'bp-struct-4',
        stepNumber: '04',
        titleUrdu: 'مرحلہ 4: پینل کلیمپنگ، ارتھنگ اور کیبل ٹرے',
        summaryUrdu: 'پینلز کو فریم پر محفوظ کسنا، تمام فریمز کو ارتھ کرنا اور تاروں کو دھوپ سے بچانا۔',
        bullets: [
          'پینل کے فریم میں موجود مقررہ سوراخوں یا ایلومینیم مڈ/اینڈ کلیمپس کا استعمال کریں؛ فریم میں نیا سوراخ ڈرل نہ کریں۔',
          'تمام پینل فریمز کو 6mm² گرین/یلو کاپر تار سے جوڑ کر ارتھ راڈ سے منسلک کریں اور DC تاروں کو UV پائپ/کیبل ٹرے میں گزاریں۔',
        ],
        durabilityNote: 'معیار کا نکتہ: کوئی بھی DC تار یا MC4 کنیکٹر چھت کے فرش پر نہ چھوڑے؛ کیبل ٹائی سے ہوا میں باندھیں۔',
        diagramType: 'struct-grounding',
        diagramCaption: 'تصویری خاکہ 2.4: پینل فریم ارتھنگ بانڈنگ اور UV کنڈیوٹ کیبل روٹنگ',
      },
    ],
  },
  {
    id: 'battery-cycles',
    titleUrdu: 'باب 3: بیٹری دیکھ بھال کے ادوار (Maintenance Cycles)',
    subtitleUrdu: 'ٹیوبلر، AGM اور لیتھیم بیٹری کی عمر دوگنی کرنے کا ٹائم ٹیبل',
    steps: [
      {
        id: 'bp-batt-1',
        stepNumber: '01',
        titleUrdu: 'ماہانہ دور (ہر 30 دن): ڈسٹلڈ واٹر اور گریویٹی چیک',
        summaryUrdu: 'ٹیوبلر بیٹری کی پلیٹس خشک ہونے سے بچانے کے لیے پانی کی سطح برقرار رکھیں۔',
        bullets: [
          'تمام فلوٹ انڈیکیٹرز دیکھیں؛ اگر سرخ نشان نیچے ہو تو صرف خالص ڈسٹلڈ واٹر (بغیر تیزاب) بھریں۔',
          'تیزاب یا نلکے کا کھارا پانی ہرگز نہ ڈالیں ورنہ پلیٹس گل جائیں گی۔ ہائیڈرومیٹر سے گریویٹی 1.250–1.275 چیک کریں۔',
        ],
        durabilityNote: 'عمر بڑھانے کا راز: پانی ہمیشہ بیٹری فل چارج ہونے کے بعد ڈالیں تاکہ ابل کر باہر نہ گرے۔',
        diagramType: 'batt-water',
        diagramCaption: 'تصویری خاکہ 3.1: ٹیوبلر سیل میں ڈسٹلڈ واٹر کی درست سطح اور فلوٹ انڈیکیٹر چیک',
      },
      {
        id: 'bp-batt-2',
        stepNumber: '02',
        titleUrdu: 'دو ماہی دور (ہر 60 دن): ایکوالائزیشن (Equalization) اور سلفیشن صفائی',
        summaryUrdu: 'لیڈ ایسڈ بیٹری کے تمام سیلز کو برابر چارج کر کے پلیٹس سے سلفیٹ اتارنا۔',
        bullets: [
          'ٹال ٹیوبلر بیٹری پر ہر دو ماہ بعد 2 گھنٹے کے لیے 15.2V فی بیٹری (48V پر 60.8V) Equalize چارج چلائیں۔',
          'خبردار: جیل (GEL)، AGM یا لیتھیم (LiFePO4) بیٹری میں Equalization ہمیشہ بند (Disable) رکھیں۔',
        ],
        durabilityNote: 'عمر بڑھانے کا راز: سیریز میں لگی ہر بیٹری کے وولٹیج الگ ناپیں؛ اگر 0.4V سے زیادہ فرق ہو تو الگ چارج کر کے بیلنس کریں۔',
        diagramType: 'batt-equalize',
        diagramCaption: 'تصویری خاکہ 3.2: 3-اسٹیج چارجنگ وولٹیج گراف (Bulk -> Absorption -> Float -> Equalize)',
      },
      {
        id: 'bp-batt-3',
        stepNumber: '03',
        titleUrdu: 'سہ ماہی دور (ہر 90 دن): ٹرمینل صفائی، گریس اور ٹارک چیک',
        summaryUrdu: 'ڈھیلے ٹرمینل اسپارکنگ اور وولٹیج ڈراپ کا باعث بنتے ہیں جن سے بیٹری گرم ہوتی ہے۔',
        bullets: [
          'اگر ٹرمینل پر سفید یا نیلا کاربن جمع ہو تو گرم پانی اور بیکنگ سوڈا سے دھو کر خشک کریں۔',
          'ہائیڈرولک کریمپڈ لگز کو 10/13mm رینچ سے مضبوط کسیں اور اوپر ہلکی پیٹرولیم جیلی (ویزلین) لگائیں۔',
        ],
        durabilityNote: 'عمر بڑھانے کا راز: متوازی (Parallel) بیٹریوں میں تمام کیبلز برابر لمبائی کی رکھیں یا کاپر بس بار لگائیں۔',
        diagramType: 'batt-torque',
        diagramCaption: 'تصویری خاکہ 3.3: کاپر بس بار، برابر لمبائی کیبلز اور ٹرمینل پروٹیکشن',
      },
      {
        id: 'bp-batt-4',
        stepNumber: '04',
        titleUrdu: 'ششماہی دور (ہر 180 دن): لیتھیم BMS لاگ اور ڈسچارج حد کا معائنہ',
        summaryUrdu: 'لیتھیم LiFePO4 بیٹری کے BMS سیل وولٹیج اور کٹ آف سیٹنگز کی تصدیق۔',
        bullets: [
          'انورٹر اور لیتھیم بیٹری کے درمیان CAN/RS485 کمیونیکیشن اسٹیٹس اور سیل بیلنس (فرق < 0.03V) چیک کریں۔',
          'یقینی بنائیں کہ بیٹری روم کا درجہ حرارت 35°C سے کم اور ہوادار ہو؛ گرمی لیتھیم سیلز کی زندگی کم کرتی ہے۔',
        ],
        durabilityNote: 'عمر بڑھانے کا راز: روزانہ 10% سے 90% کے درمیان سائیکل چلانا LiFePO4 کو 6,000+ سائیکل تک لے جاتا ہے۔',
        diagramType: 'batt-bms',
        diagramCaption: 'تصویری خاکہ 3.4: 48V LiFePO4 BMS کمیونیکیشن (CAN/RS485) اور 160A DC MCCB حفاظت',
      },
    ],
  },
  {
    id: 'troubleshoot-durability',
    titleUrdu: 'باب 4: ٹربل شوٹنگ اور پائیداری کے فیلڈ ٹیسٹ',
    subtitleUrdu: 'ملٹی میٹر اور کلیمپ میٹر سے فوری خرابی پکڑنے کے محفوظ طریقے',
    steps: [
      {
        id: 'bp-fault-1',
        stepNumber: '01',
        titleUrdu: 'اسٹرنگ وولٹیج (Voc) اور سرد موسم مارجن چیک',
        summaryUrdu: 'انورٹر کو جلنے یا Error 09/11 سے بچانے کے لیے صبح سویرے اسٹرنگ Voc کی جانچ۔',
        bullets: [
          'سردیوں میں دھوپ نکلتے وقت پینلز کے وولٹیج (Voc) 12% تک بڑھ جاتے ہیں۔',
          'DC بریکر آف کر کے ملٹی میٹر کو 1000V DC پر رکھیں اور اسٹرنگ وولٹیج ناپیں؛ یہ انورٹر کی حد سے کم از کم 15% کم ہونا چاہیے۔',
        ],
        durabilityNote: 'حفاظتی اصول: 500V MPPT انورٹر پر 585W کے 8 پینل سے زیادہ ایک سیریز میں نہ جوڑیں۔',
        diagramType: 'fault-voc',
        diagramCaption: 'تصویری خاکہ 4.1: ملٹی میٹر سے DC اسٹرنگ Voc ٹیسٹ اور 15% سیفٹی مارجن',
      },
      {
        id: 'bp-fault-2',
        stepNumber: '02',
        titleUrdu: 'MC4 کنیکٹر ہیٹنگ اور ڈھیلی کریمپنگ کی تشخیص',
        summaryUrdu: 'سستے یا ڈھیلے MC4 کنیکٹر چھت پر آگ لگنے اور بجلی ضائع ہونے کی بڑی وجہ ہیں۔',
        bullets: [
          'کبھی بھی مختلف برانڈز کے MC4 آپس میں نہ جوڑیں اور پلائر کے بجائے اصل MC4 کریمپنگ ٹول استعمال کریں۔',
          'دوپہر کو فل لوڈ پر ہر کنیکٹر کی گرمائش چیک کریں؛ جو کنیکٹر گرم یا رنگ بدلا ہوا ہو فوراً تبدیل کریں۔',
        ],
        durabilityNote: 'حفاظتی اصول: لوڈ چلتے وقت DC کنیکٹر کبھی نہ کھولیں، پہلے DC آئسولیٹر بند کریں۔',
        diagramType: 'fault-mc4',
        diagramCaption: 'تصویری خاکہ 4.2: معیاری MC4 کریمپنگ بمقابلہ ڈھیلے کنیکٹر میں آرک فالٹ',
      },
      {
        id: 'bp-fault-3',
        stepNumber: '03',
        titleUrdu: 'کلیمپ میٹر سے اسٹرنگ کرنٹ (Impp) اور سایہ چیک',
        summaryUrdu: 'یہ پتہ لگانا کہ کون سی اسٹرنگ یا پینل کم بجلی بنا رہا ہے۔',
        bullets: [
          'تیز دھوپ میں DC کلیمپ میٹر سے ہر اسٹرنگ کے مثبت (+) تار پر ایمپیئر ناپیں۔',
          'اگر ایک اسٹرنگ 12A اور دوسری 5A دے رہی ہو تو کم کرنٹ والی قطار میں سایہ، گندگی یا جلا ہوا بائی پاس ڈائیوڈ موجود ہے۔',
        ],
        durabilityNote: 'کارکردگی کا نکتہ: 6 ماہ بعد تمام پینلز کا کرنٹ ریکارڈ کر کے موازنہ کرنا مستقبل کے نقصان سے بچاتا ہے۔',
        diagramType: 'fault-clamp',
        diagramCaption: 'تصویری خاکہ 4.3: DC کلیمپ میٹر کے ذریعے دو متوازی اسٹرنگز کے ایمپیئر کا موازنہ',
      },
      {
        id: 'bp-fault-4',
        stepNumber: '04',
        titleUrdu: 'ارتھ لیکیج، SPD انڈیکیٹر اور RCCB ٹرپ ٹیسٹ',
        summaryUrdu: 'برقی جھٹکے، آسمانی بجلی اور وائرنگ لیکیج سے گھر اور انورٹر کی مکمل حفاظت۔',
        bullets: [
          'ملٹی میٹر سے PV+ سے Earth اور PV- سے Earth وولٹیج چیک کریں؛ مستقل ہائی وولٹیج کا مطلب تار کا کٹا ہونا ہے۔',
          'ہر AC/DC SPD کا سبز ڈسپلے چیک کریں؛ لال رنگ نظر آئے تو کارتوس (Cartridge) فوراً بدلیں۔',
        ],
        durabilityNote: 'حفاظتی اصول: 30mA RCCB کا TEST بٹن ہر 3 ماہ بعد دبا کر چیک کریں کہ وہ فوری ٹرپ کرتا ہے۔',
        diagramType: 'fault-earth',
        diagramCaption: 'تصویری خاکہ 4.4: PV-to-Earth لیکیج ٹیسٹ، SPD اسٹیٹس ونڈو اور RCCB ٹرپ چیک',
      },
    ],
  },
];

export interface ProjectDepartment {
  id: string;
  code: string;
  shortTitleUrdu: string;
  fullTitleUrdu: string;
  phaseUrdu: string;
  overviewUrdu: string;
  planningChecklist: string[];
  technicalSpecs: { label: string; value: string }[];
  executionSteps: string[];
  costAndDurabilityTip: string;
  diagramType:
    | 'dept-material'
    | 'dept-prefab'
    | 'dept-custom-mix'
    | 'dept-angle-wind'
    | 'dept-wiring'
    | 'dept-dbbox'
    | 'dept-earthing'
    | 'dept-modes'
    | 'dept-gridfeed';
  diagramCaption: string;
}

export const SOLAR_PROJECT_DEPARTMENTS: ProjectDepartment[] = [
  {
    id: 'dept-material',
    code: '01',
    shortTitleUrdu: 'سامان کا چناؤ',
    fullTitleUrdu: 'شعبہ 1: پلاننگ اور معیاری سامان کا چناؤ (Material Selection)',
    phaseUrdu: 'شروع · سائٹ سروے اور خریداری',
    overviewUrdu:
      'سولر پراجیکٹ کی کامیابی اور 25 سالہ عمر کا انحصار درست سامان کے چناؤ پر ہے۔ خریداری سے پہلے پینلز، انورٹر، تار، بریکرز اور لوہے کے گیج کی تصدیق لازمی ہے۔',
    planningChecklist: [
      'بل کی پچھلے 12 ماہ کی اوسط یونٹس اور زیادہ سے زیادہ رننگ لوڈ نوٹ کریں۔',
      'پینل: A-Grade Tier-1 N-Type TOPCon / Bifacial (580W–595W) لیں؛ فریم کی موٹائی اور بارکوڈ/EL ٹیسٹ چیک کریں۔',
      'کیبل: خالص ٹنڈ کاپر (Tinned Copper XLPE Double-Insulated UV) تار چنیں؛ مکس یا سلور کاپر تار ہرگز نہ لیں۔',
      'حفاظتی آلات: اصل DC MCB (500V/1000V)، Type-II DC/AC SPD، 30mA/100mA RCCB اور اصل MC4 کنیکٹر۔',
    ],
    technicalSpecs: [
      { label: 'پینل معیار', value: 'N-Type TOPCon / Mono PERC (22%+ Efficiency)' },
      { label: 'DC تار', value: '4mm² / 6mm² Tinned Copper EN 50618 (H1Z2Z2-K)' },
      { label: 'فاسٹنرز', value: 'SS-304 Stainless Steel (زنگ سے پاک)' },
      { label: 'لوہے کا گیج', value: 'Hot-Dip GI 14-Gauge یا 12-Gauge' },
    ],
    executionSteps: [
      'چمک دار اسٹیکر والی جعلی کاپی یا ری فربشڈ پینلز سے بچنے کے لیے شیشے کے اندر موجود سیل بارکوڈ اسکین کریں۔',
      'DC تار کو چھیل کر چیک کریں: اندر سے چمکدار چاندی رنگ کی تانبے کی تار (Tinned Copper) ہونی چاہیے، نہ کہ سخت ایلومینیم۔',
      'تمام بریکرز پر برانڈ کی اصل مہر اور DC پولیَرٹی (+ / -) نشان لازماً چیک کریں۔',
    ],
    costAndDurabilityTip:
      'کم لاگت مگر پائیدار اصول: انورٹر اور پینلز پر درمیانی رینج کی اچھی برانڈ چن کر بچت ہو سکتی ہے، مگر کیبل، بریکرز، SPD اور ارتھنگ میں ہمیشہ نمبر 1 معیار رکھیں۔',
    diagramType: 'dept-material',
    diagramCaption: 'شعبہ 1 خاکہ: مکمل سولر کٹ کے بنیادی پرزوں کی جانچ اور کوالٹی چیک لسٹ',
  },
  {
    id: 'dept-prefab',
    code: '02',
    shortTitleUrdu: 'آرٹیفیشل اسٹرکچر',
    fullTitleUrdu: 'شعبہ 2: آرٹیفیشل / ریڈی میڈ اسٹرکچر انسٹالیشن (L2، L3 و ریل)',
    phaseUrdu: 'مرحلہ 2 · چھت کی تیاری اور فریم تنصیب',
    overviewUrdu:
      'ریڈی میڈ (پری فاب) گیلوانائزڈ L2 اور L3 اسٹرکچرز فیکٹری میں پنچ اور ہاٹ ڈپ گیلوانائزڈ ہوتے ہیں، جن کی تنصیب تیز، صاف ستھری اور کم لاگت ہوتی ہے۔',
    planningChecklist: [
      'صاف اور بغیر سائے والی چھت پر L2 (دو پینلز فی فریم) سب سے کم خرچ اور مضبوط انتخاب ہے۔',
      'دیوار یا چھوٹی رکاوٹ سے اوپر اٹھانے کے لیے L3 یا ہائی ٹلٹ ریڈی میڈ اسٹینڈ استعمال کریں۔',
      'ٹین کی چادر والی فیکٹری چھت پر اینوڈائزڈ ایلومینیم ریلز (6005-T5) لگائیں تاکہ چھت پر بوجھ کم رہے۔',
    ],
    technicalSpecs: [
      { label: 'L2 فریم موٹائی', value: '14-Gauge (2.0mm) یا 12-Gauge (2.5mm) GI' },
      { label: 'اینکر بولٹ', value: '10mm / 12mm Hilti یا Chemical Epoxy Anchor' },
      { label: 'واٹر پروفنگ', value: 'EPDM Rubber Pad + Polyurethane Sealant' },
      { label: 'قطاروں کا فاصلہ', value: 'پینل اونچائی × 1.8 (کم از کم)' },
    ],
    executionSteps: [
      'چاک لائن سے سیدھ نکال کر ڈرلنگ کریں اور ہر سوراخ کو بلور سے صاف کر کے کیمیکل/ایپوکسی بھریں۔',
      'بیس پلیٹ کے نیچے ربر واشر رکھیں اور بولٹ کسنے کے بعد اوپر بٹومین یا واٹر پروف سیلنٹ کی کوٹنگ کریں۔',
      'نئے L2 اسٹرکچر پر اگلی اور پچھلی ٹانگوں کے بیچ دی گئی بریسنگ پٹی لازمی کسیں۔',
    ],
    costAndDurabilityTip:
      'بچت کا نکتہ: 14-گیج پری پنچڈ ہاٹ ڈپ GI فریم، سائٹ پر ویلڈنگ کرائے گئے رنگدار لوہے کے مقابلے میں 30% سستا اور زنگ سے 5 گنا زیادہ محفوظ رہتا ہے۔',
    diagramType: 'dept-prefab',
    diagramCaption: 'شعبہ 2 خاکہ: ریڈی میڈ L2/L3 گیلوانائزڈ فریم، ربر پیڈ اور راول بولٹ اسمبلی',
  },
  {
    id: 'dept-custom-mix',
    code: '03',
    shortTitleUrdu: 'کسٹم مکس اسٹرکچر',
    fullTitleUrdu: 'شعبہ 3: خود ڈیزائن کردہ کسٹم اسٹرکچر (اینگل، پائپ، U/C چینل، H-بیم مکس)',
    phaseUrdu: 'مرحلہ 3 · ہیوی فیبریکیشن و مکس اسٹیل انجینئرنگ',
    overviewUrdu:
      'جب چھت کو بیٹھنے یا پارکنگ کے لیے کھلا رکھنا ہو یا 8 تا 12 فٹ اونچا شیڈ بنانا ہو تو مکینک خود لوہے کے مختلف سیکشنز ملا کر (Hybrid Steel Mix) مضبوط اور کم لاگت اسٹرکچر تیار کرتے ہیں۔',
    planningChecklist: [
      'H-Beam / I-Beam (4×4 یا 5×3 انچ): لمبے اسپین (12 تا 16 فٹ) اور کونے کے مرکزی ستونوں کے لیے تاکہ لچک نہ آئے۔',
      'Square/Round GI Pipe (3×3 انچ، 12 یا 14 گیج): درمیانے کالمز اور سائیڈ سپورٹ کے لیے ہلکا اور پائیدار متبادل۔',
      'U-Channel / C-Channel (4×2 اور 3×1.5 انچ): مین رافٹرز اور پینل پرلنز (Purlins) کے لیے بہترین لوڈ بیئرنگ سیکشن۔',
      'Angle Iron (1.5×1.5 انچ، 3–4mm موٹا): گسَٹ پلیٹس (Gusset)، گھٹنے کی سپورٹ (Knee Braces) اور X-بریسنگ کے لیے۔',
    ],
    technicalSpecs: [
      { label: 'ستون (Columns)', value: '4×4 H-Beam یا 3×3 GI باکس پائپ (11/12G) ہر 8–10 فٹ پر' },
      { label: 'مین شہتیر (Rafters)', value: '4×2 یا 3×1.5 انچ C-Channel / I-Beam' },
      { label: 'پرلنز (Purlins)', value: '1.5×1.5 انچ U-Channel یا 14G GI C-Channel' },
      { label: 'جوائنٹ مضبوطی', value: 'Angle Iron Knee Brace + 8×8 انچ 6mm بیس پلیٹ' },
    ],
    executionSteps: [
      'مکس ڈیزائن فارمولا: ستونوں میں 3×3 پائپ یا 4×4 H-بیم لگائیں، اوپر 4×2 C-چینل بطور مین بیم ویلڈ کریں اور اس پر 1.5 انچ U-چینل/GI پرلنز بچھائیں۔',
      'ہر ستون کے نیچے 6mm موٹی 8×8 انچ بیس پلیٹ 4 عدد 12mm اینکر بولٹس اور کنکریٹ پیڈ کے ساتھ فکس کریں۔',
      'کالم اور بیم کے ہر کونے پر اینگل آئرن کا 45° ٹکڑا (Knee Brace) اور پچھلے حصے میں کراس X-بریسنگ ویلڈ کریں۔',
      'ویلڈنگ کا سلیگ (Slag) ہتھوڑی اور وائر برش سے اتار کر ہر جوڑ پر فوری Zinc Primer + 2 کوٹ Epoxy Enamel پینٹ کریں۔',
    ],
    costAndDurabilityTip:
      'لاگت کنٹرول فارمولا: پورے شیڈ میں مہنگا H-بیم لگانے کے بجائے صرف مین کالم/شہتیر میں H-بیم یا موٹا باکس پائپ اور اوپر پرلنز میں ہلکا GI C-چینل مکس کرنے سے 35% لوہا اور پیسہ بچتا ہے، اور مضبوطی 100% رہتی ہے۔',
    diagramType: 'dept-custom-mix',
    diagramCaption: 'شعبہ 3 خاکہ: مکس اسٹرکچر انجینئرنگ (H-Beam ستون + C-Channel بیم + U-Channel پرلن + Angle X-Brace)',
  },
  {
    id: 'dept-angle-wind',
    code: '04',
    shortTitleUrdu: 'زاویہ و موسمی دباؤ',
    fullTitleUrdu: 'شعبہ 4: پینل کا ڈگری زاویہ اور موسمی دباؤ (Wind & Weather Load)',
    phaseUrdu: 'مرحلہ 4 · سولر جیومیٹری اور طوفان سے تحفظ',
    overviewUrdu:
      'درست ڈگری زاویہ سالانہ بجلی 10% تا 15% بڑھا دیتا ہے، جبکہ غلط زاویہ اور کمزور ہوائی گنجائش تیز آندھی میں پورے فریم کو اکھاڑ سکتی ہے۔',
    planningChecklist: [
      'سمت (Azimuth): تمام پینلز کا رخ درست جنوب (True South 180°) رکھیں؛ پاکستان/جنوبی ایشیا میں مقناطیسی کمپاس سے 1°–3° فرق ایڈجسٹ کریں۔',
      'سالانہ بہترین زاویہ (L2 / زمینی فریم): عرض بلد (Latitude) کے برابر یعنی 25° سے 30°۔',
      'ایلیویٹڈ / اونچا شیڈ (10+ فٹ): ہوا کے پیراشوٹ دباؤ (Wind Uplift) سے بچنے کے لیے زاویہ کم کر کے 14° سے 20° رکھیں۔',
      'دو پینلز کے درمیان 12mm تا 15mm تھرمل گیپ رکھیں تاکہ گرمی میں پھیلاؤ اور ہوا گزرنے کا راستہ (Ventilation) ملے۔',
    ],
    technicalSpecs: [
      { label: 'گرمیوں کا زاویہ', value: '15° تا 20° (پیک سمر جنریشن)' },
      { label: 'سالانہ متوازن زاویہ', value: '25° تا 30° (L2 اسٹینڈرڈ)' },
      { label: 'سردیوں کا زاویہ', value: '35° تا 40° (ونٹر پیک)' },
      { label: 'آندھی برداشت', value: '130–160 km/h (2.4 kPa Wind Load)' },
    ],
    executionSteps: [
      'ڈیجیٹل انکلینومیٹر (Inclinometer) یا موبائل ٹلٹ میٹر ایپ پرلنز پر رکھ کر بالکل درست ڈگری سیٹ کریں۔',
      'موسمی دباؤ کم کرنے کے لیے ہر 4 سے 6 پینلز کے بعد 1 تا 2 انچ کا ایئر گیپ چھوڑیں تاکہ طوفانی ہوا کا دباؤ نکل سکے۔',
      'بائی فیشل پینل کے نیچے سفید یا ہلکے رنگ کا واٹر پروف چھت کا فرش رکھیں اور نیچے سے 25% تک اضافی انعکاسی بجلی حاصل کریں۔',
    ],
    costAndDurabilityTip:
      'پائیداری کا اصول: اونچے ایلیویٹڈ اسٹرکچر پر کبھی 30° جھکاؤ نہ رکھیں؛ 15°–18° جھکاؤ سے سالانہ بجلی صرف 3% کم ہوتی ہے مگر آندھی کا دباؤ 45% گھٹ جاتا ہے۔',
    diagramType: 'dept-angle-wind',
    diagramCaption: 'شعبہ 4 خاکہ: موسمی زاویہ (15°–35°)، ہوا کے دباؤ کا رخ اور پینلز کے درمیان ایئر ریلیف گیپ',
  },
  {
    id: 'dept-wiring',
    code: '05',
    shortTitleUrdu: 'وائرنگ ڈیزائن',
    fullTitleUrdu: 'شعبہ 5: مکمل DC اور AC وائرنگ ڈیزائن و اسٹرنگ کیلکولیشن',
    phaseUrdu: 'مرحلہ 5 · کیبل سائزنگ، اسٹرنگز اور روٹنگ',
    overviewUrdu:
      'کمزور یا غلط سائز کی تاریں بجلی ضائع (Voltage Drop) کرتی ہیں اور پگھل کر آگ لگاتی ہیں۔ وائرنگ ڈیزائن میں Voc، Impp، فاصلہ اور علیحدہ کنڈیوٹ لازمی دیکھے جاتے ہیں۔',
    planningChecklist: [
      'اسٹرنگ Voc فارمولا: (پینل کی تعداد × پینل Voc × 1.15 سردی کا فیکٹر) ہمیشہ انورٹر کی Max PV Input سے کم ہونا چاہیے۔',
      'DC کیبل سائزنگ: 20 میٹر تک 4mm² کافی ہے؛ 20 تا 45 میٹر فاصلے پر وولٹیج ڈراپ <2% رکھنے کے لیے 6mm² لگائیں۔',
      'بیٹری کیبل سائزنگ: 12V پر کم از کم 25mm²، 24V پر 35mm² اور 48V 5kW–10kW پر 35mm² سے 50mm² کاپر مع ہائیڈرولک لگز۔',
      'DC اور AC تاروں کو کبھی ایک ہی پائپ میں نہ گزاریں؛ ہمیشہ علیحدہ UV PVC پائپ یا ڈبل کمپارٹمنٹ کیبل ٹرے استعمال کریں۔',
    ],
    technicalSpecs: [
      { label: 'DC اسٹرنگ وولٹیج', value: '200V–430V (500V MPPT) · 600V–850V (1000V MPPT)' },
      { label: 'زیادہ سے زیادہ ڈراپ', value: 'DC < 2% · AC < 2.5% وولٹیج لاس' },
      { label: 'AC کیبل (1–5kW)', value: '4mm² تا 6mm² خالص کاپر' },
      { label: 'AC کیبل (10–20kW)', value: '10mm² تا 25mm² 4-Core کاپر' },
    ],
    executionSteps: [
      'چھت پر مثبت (Red) اور منفی (Black) تاروں کے درمیان بڑا لوپ نہ بنائیں؛ دونوں تاریں ساتھ ساتھ چلائیں تاکہ آسمانی بجلی کا انڈکشن کم ہو۔',
      'ہر تار کے سرے پر فیریولز (Cable Markers: S1+, S1-, S2+, S2-) لگائیں تاکہ مستقبل میں مرمت آسان ہو۔',
      'انورٹر کے نیچے یا دیوار پر ڈرپ لوپ (Drip Loop) بنائیں تاکہ بارش کا پانی تار کے ساتھ چل کر کنڈیوٹ میں نہ جائے۔',
    ],
    costAndDurabilityTip:
      'لاگت میں بچت: اگر پینلز کو ہائی وولٹیج سیریز اسٹرنگ (مثلاً 8–12 پینل سیریز میں) بنایا جائے تو کرنٹ کم رہتا ہے اور 4mm²/6mm² تار سے کام چل جاتا ہے، مہنگی موٹی تاروں کی ضرورت نہیں پڑتی۔',
    diagramType: 'dept-wiring',
    diagramCaption: 'شعبہ 5 خاکہ: علیحدہ DC/AC کنڈیوٹ روٹنگ، اسٹرنگ مارکنگ، اور ڈرپ لوپ ڈیزائن',
  },
  {
    id: 'dept-dbbox',
    code: '06',
    shortTitleUrdu: 'انورٹر، بیٹری و DB باکس',
    fullTitleUrdu: 'شعبہ 6: سولر انورٹر، بیٹری بینک اور DB Box کی مکمل ترتیب',
    phaseUrdu: 'مرحلہ 6 · پاور ہب اور پروٹیکشن باکس اسمبلی',
    overviewUrdu:
      'DB Box سولر سسٹم کا محافظ ہے۔ درست ترتیب سے لگے DC/AC بریکرز، SPD، RCCB اور چینج اوور سوئچ انورٹر اور گھر دونوں کو برقی جھٹکوں اور شارٹ سرکٹ سے بچاتے ہیں۔',
    planningChecklist: [
      'DC DB Box: ہر MPPT اسٹرنگ کے لیے 2-Pole DC MCB (32A) + Type-II DC SPD (600V/1000V) + 3+ اسٹرنگز پر 15A/20A DC فیوز۔',
      'بیٹری پروٹیکشن: بیٹری اور انورٹر کے بیچ 125A–250A DC MCCB یا NH-Fuse ڈس کنیکٹر۔',
      'AC DB Box: گرڈ ان پٹ MCB + اوور/انڈر وولٹیج پروٹیکٹر (VA Protector) + Type-II AC SPD + 30mA RCCB + بائی پاس چینج اوور سوئچ۔',
      'انورٹر ماؤنٹنگ: آنکھوں کی سطح پر مضبوط دیوار پر لگائیں، لکڑی کے تختے پر نہیں؛ اوپر نیچے 12–18 انچ ہوا کا فاصلہ چھوڑیں۔',
    ],
    technicalSpecs: [
      { label: 'DC SPD ریٹنگ', value: '500V/600V (سنگل فیز) · 1000V DC (تھری فیز)' },
      { label: 'AC پروٹیکشن', value: 'VA Protector (170V–265V) + 30mA RCCB' },
      { label: 'بیٹری بریکر', value: '125A (3kW) · 160A (5–8kW) · 250A (10kW+)' },
      { label: 'چینج اوور سوئچ', value: '1-0-2 Manual Bypass (مرمت میں گھر چالو رکھنے کو)' },
    ],
    executionSteps: [
      'DB باکس کے اندر تمام تاروں کو کاپر پن تھمبلز (Ferrules/Lugs) لگا کر ڈِن ریل بریکرز میں کسیں تاکہ تار ڈھیلی ہو کر اسپارک نہ کرے۔',
      'AC ان پٹ پر لازماً وولٹیج پروٹیکٹر لگائیں تاکہ واپڈا کے 280V+ سرج یا نیوٹرل بریک ہونے پر انورٹر محفوظ رہے۔',
      'بائی پاس چینج اوور سوئچ لگائیں تاکہ انورٹر بند ہونے یا مرمت کے وقت ایک بٹن سے گھر سیدھا گرڈ پر منتقل ہو سکے۔',
    ],
    costAndDurabilityTip:
      'معیار کا اصول: پلاسٹک کے چھوٹے باکس کے بجائے IP65 واٹر پروف ڈبل ڈور DB باکس اور ڈِن ریل کاپر بس بار استعمال کریں؛ ہیٹنگ اور آگ لگنے کا خطرہ صفر ہو جاتا ہے۔',
    diagramType: 'dept-dbbox',
    diagramCaption: 'شعبہ 6 خاکہ: معیاری DC اور AC ڈسٹری بیوشن باکس (DB Box) کا اندرونی وائرنگ لے آؤٹ',
  },
  {
    id: 'dept-earthing',
    code: '07',
    shortTitleUrdu: 'ارتھنگ (Earthing)',
    fullTitleUrdu: 'شعبہ 7: سولر ارتھنگ اور لائٹننگ اریسٹر (Earthing & LA System)',
    phaseUrdu: 'مرحلہ 7 · زمینی حفاظت (< 2 اوہم مزاحمت)',
    overviewUrdu:
      'سولر سسٹم میں ہائی DC وولٹیج اور دھاتی چھت فریم کی وجہ سے معیاری ارتھنگ زندگی اور انورٹر کے بورڈ کی حفاظت کے لیے انتہائی ضروری ہے۔',
    planningChecklist: [
      'پِٹ 1 (DC & Structure Earth): تمام پینل فریمز، GI ریلز اور DC SPD کا ارتھ ٹرمینل اس سے جوڑیں (6mm² کاپر تار)۔',
      'پِٹ 2 (AC & Inverter Earth): انورٹر کی میٹل باڈی، AC SPD اور مین AC DB کا ارتھ بار اس سے منسلک کریں۔',
      'پِٹ 3 (Lightning Arrestor - LA): بلند عمارت یا کھلے علاقے میں الگ ایلیویٹڈ LA راڈ لگائیں، اور اس کا ارتھ پِٹ دیگر دو پِٹس سے کم از کم 10–15 فٹ دور رکھیں۔',
    ],
    technicalSpecs: [
      { label: 'ارتھ راڈ', value: 'کاپر بانڈڈ راڈ 8–10 فٹ لمبا (16mm/17.2mm موٹا)' },
      { label: 'کیمیکل مرکب', value: 'Bentonite / Marconite یا کوئلہ + نمک کا متبادل' },
      { label: 'مطلوبہ مزاحمت', value: 'گھریلو < 3 Ohm · تھری فیز/نیٹ میٹرنگ < 2 Ohm' },
      { label: 'ارتھنگ کیبل', value: '6mm² تا 16mm² Green/Yellow یا Bare Copper Strip' },
    ],
    executionSteps: [
      'نرم اور نم زمین میں 8 تا 10 فٹ گہرا بور کر کے کاپر بانڈڈ راڈ اتاریں اور گرد ارتھ انہانسمنٹ کیمیکل (یا نمی برقرار رکھنے والا مرکب) بھریں۔',
      'راڈ کے اوپر پیتل (Brass) کا کلیمپ اور معائنہ چیمبر (Inspection Pit) بنائیں تاکہ گرمیوں میں پانی ڈالا جا سکے۔',
      'ارتھ میٹر یا لائٹ ٹیسٹ کے بعد یقینی بنائیں کہ نیوٹرل اور ارتھ کے درمیان وولٹیج 2V سے کم ہوں۔',
    ],
    costAndDurabilityTip:
      'اہم احتیاط: اگر DC/AC ارتھنگ کو اور لائٹننگ اریسٹر کو ایک ہی راڈ پر جوڑ دیا جائے تو آسمانی بجلی گرنے پر کرنٹ زمین میں جانے کے بجائے الٹا انورٹر میں گھس کر اسے جلا دے گا۔ دونوں ہمیشہ الگ رکھیں۔',
    diagramType: 'dept-earthing',
    diagramCaption: 'شعبہ 7 خاکہ: DC، AC اور لائٹننگ اریسٹر کے تین علیحدہ ارتھ پِٹس اور فاصلہ',
  },
  {
    id: 'dept-modes',
    code: '08',
    shortTitleUrdu: 'آن لائن/آف لائن/ہائبرڈ',
    fullTitleUrdu: 'شعبہ 8: آن لائن، آف لائن اور ہائبرڈ انورٹر موڈز کی پروگرامنگ',
    phaseUrdu: 'مرحلہ 8 · انورٹر سافٹ ویئر اور بیٹری سیٹنگز',
    overviewUrdu:
      'بہترین ہارڈویئر لگانے کے بعد اگر انورٹر کے آپریٹنگ موڈز (SBU, SUB, UTI, Zero Export) غلط سیٹ ہوں تو یا تو بل کم نہیں ہوتا یا بیٹریاں جلد خراب ہو جاتی ہیں۔',
    planningChecklist: [
      'آن لائن / گرڈ-ٹائیڈ موڈ (Grid-Tie / SUB): دن کو پہلے سولر لوڈ چلاتا ہے، کمی ہو تو گرڈ سے لیتا ہے اور بیٹری صرف ایمرجنسی کے لیے محفوظ رکھتا ہے۔',
      'آف لائن / سولر ترجیح موڈ (SBU - Solar Battery Utility): پہلے سولر، پھر بیٹری اور بالکل آخر میں گرڈ استعمال کرتا ہے (بل بچانے اور آف گرڈ کے لیے بہترین)۔',
      'یو پی ایس / گرڈ ترجیح (UTI / UPS Mode): اگر برسات یا دھند میں بیک اپ ہر حال میں فل رکھنا ہو تو عارضی طور پر استعمال کریں۔',
      'وائی فائی ڈونگل و آف لائن اسکرین: آن لائن مانیٹرنگ ایپ (Solarman/SmartESS) کے ساتھ انورٹر کی لوکل LCD سیٹنگز پر بھی مکمل کنٹرول رکھیں تاکہ بغیر نیٹ بھی چل سکے۔',
    ],
    technicalSpecs: [
      { label: 'SUB Mode', value: 'Solar -> Utility -> Battery (کم بیٹری سائیکل، لمبی عمر)' },
      { label: 'SBU Mode', value: 'Solar -> Battery -> Utility (کم گرڈ بل، زیادہ بیٹری استعمال)' },
      { label: 'Back-to-Grid (48V)', value: '47.5V (ٹیوبلر) · 20% SOC (لیتھیم BMS)' },
      { label: 'Back-to-Discharge', value: '52.0V–54.0V (ٹیوبلر) · 40%–50% SOC (لیتھیم)' },
    ],
    executionSteps: [
      'کمیشننگ کرتے وقت پہلے صرف بیٹری بریکر آن کر کے انورٹر کی Battery Type، Bulk، Float اور Cut-off وولٹیج سیٹ کریں۔',
      'اس کے بعد PV (DC) بریکر آن کر کے دیکھیں کہ MPPT وولٹیج اور کرنٹ مستحکم آ رہے ہیں۔',
      'آخر میں AC Input اور AC Output بریکرز آن کریں اور Smart Load / Backup پورٹس کی علیحدہ ٹیسٹنگ کریں۔',
    ],
    costAndDurabilityTip:
      'بیٹری کی عمر بچانے کا راز: جہاں لوڈ شیڈنگ کم ہو وہاں ہائبرڈ انورٹر کو "SUB" موڈ پر رکھیں تاکہ روزانہ رات کو بیٹری بلاوجہ ڈسچارج نہ ہو اور اس کی زندگی دوگنی ہو جائے۔',
    diagramType: 'dept-modes',
    diagramCaption: 'شعبہ 8 خاکہ: SBU، SUB اور Zero-Export موڈز میں توانائی کے بہاؤ کا موازنہ',
  },
  {
    id: 'dept-gridfeed',
    code: '09',
    shortTitleUrdu: 'گرڈ فیڈنگ و نیٹ میٹرنگ',
    fullTitleUrdu: 'شعبہ 9: گرڈ فیڈنگ، زیرو ایکسپورٹ CT اور نیٹ میٹرنگ کمیشننگ',
    phaseUrdu: 'آخری مرحلہ · ایکسپورٹ سیٹنگ اور گرین میٹر ٹیسٹ',
    overviewUrdu:
      'گرڈ فیڈنگ (Grid Feeding) وہ عمل ہے جس میں سولر انورٹر گرڈ کی فریکوئنسی (50Hz) اور فیز اینگل سے ہم آہنگ ہو کر اضافی بجلی گرڈ میں بھیجتا ہے یا CT سینسر کے ذریعے ایکسپورٹ روکتا ہے۔',
    planningChecklist: [
      'اصل گرڈ فیڈنگ (Export Enabled): صرف بائی ڈائریکشنل گرین میٹر لگنے کے بعد آن کریں۔ عام سنگل ڈائریکشن پرانا میٹر ریورس یونٹس کو بھی بل میں جمع (Add) کر دیتا ہے!',
      'زیرو ایکسپورٹ (Zero Export with CT): جب تک گرین میٹر نہ لگے، مین واپڈا تار پر CT کوائل لگائیں تاکہ انورٹر اتنی ہی بجلی بنائے جتنا گھر کا لوڈ ہے۔',
      'CT سینسر کی سمت: CT پر موجود تیر (Arrow -> Grid یا House) انورٹر مینوئل کے عین مطابق لگائیں ورنہ الٹی ریڈنگ سے سولر بجلی گرڈ سے خریدی ہوئی دکھائی دے گی۔',
      'اینٹی آئی لینڈنگ ٹیسٹ: مین گرڈ بریکر بند کر کے تصدیق کریں کہ آن گرڈ انورٹر 2 سیکنڈ کے اندر فیڈنگ روک دیتا ہے۔',
    ],
    technicalSpecs: [
      { label: 'گرڈ سنک شرائط', value: '50Hz (±0.5Hz) · 220V–240V فی فیز (380–415V L-L)' },
      { label: 'ایکسپورٹ وولٹیج', value: 'گرڈ سے تقریباً +2V سے +4V اوپر پش' },
      { label: 'CT سینسر کیبل', value: 'شیلڈڈ ٹوئسٹڈ پیئر (زیادہ لمبائی پر کٹ جوڑ نہ لگائیں)' },
      { label: 'ڈسکوم ارتھنگ شرط', value: '3 الگ ارتھ پِٹس (< 2 Ohm) + 4-Pole AC آئسولیٹر' },
    ],
    executionSteps: [
      'گرین میٹر لگنے سے پہلے انورٹر میں "Grid Export = OFF" یا "Zero Export to CT" فعال رکھیں تاکہ صارف کو اضافی بل نہ آئے۔',
      'گرین میٹر نصب ہونے پر انورٹر کا Country Code (مثلاً IEC61727 / Pak Grid 50Hz) منتخب کر کے Export Power 100% پر سیٹ کریں۔',
      'تھری فیز سسٹم میں تینوں فیز (L1, L2, L3) پر گھریلو لوڈ برابر تقسیم کریں اور کلیمپ میٹر سے ایکسپورٹ ایمپیئر کی تصدیق کریں۔',
    ],
    costAndDurabilityTip:
      'بل بچانے کا اہم نکتہ: نیٹ میٹرنگ کی منظوری تک پرانے میٹر پر ہرگز فیڈنگ آن نہ کریں؛ CT کوائل لگا کر Zero-Export چلانے سے دن کی پوری بجلی مفت ملتی ہے اور پرانے میٹر کا ریورس چارج بھی نہیں پڑتا۔',
    diagramType: 'dept-gridfeed',
    diagramCaption: 'شعبہ 9 خاکہ: گرین میٹر فیڈنگ، CT کوائل کی سمت (Arrow)، اور اینٹی آئی لینڈنگ سرکٹ',
  },
];

export interface MechanicToolItem {
  id: string;
  nameUrdu: string;
  spec: string;
}

export interface StageChecklistItem {
  id: string;
  category: 'tool' | 'safety';
  labelUrdu: string;
  specUrdu: string;
}

export interface MechanicAtoZStep {
  id: string;
  letter: string;
  titleUrdu: string;
  goalUrdu: string;
  practicalSteps: string[];
  toolsAndSafetyChecklist: StageChecklistItem[];
  commonMistakeUrdu: string;
  safetyWarningUrdu: string;
  diagramType:
    | 'az-a'
    | 'az-b'
    | 'az-c'
    | 'az-d'
    | 'az-e'
    | 'az-f'
    | 'az-g'
    | 'az-h'
    | 'az-i'
    | 'az-j';
  diagramCaption: string;
}

export interface GroundingProtectionSpec {
  id: string;
  kw: number;
  capacityLabel: string;
  rodDepthFt: string;
  rodDepthMinFt: number;
  pitCount: string;
  earthWireMm2: string;
  earthWireAwg: string;
  earthWireSwg: string;
  lightningWireMm2: string;
  lightningWireAwg: string;
  maxResistanceOhms: number;
  rodSpecUrdu: string;
  pitBackfillUrdu: string;
  noteUrdu: string;
}

export const GROUNDING_PROTECTION_SPECS: GroundingProtectionSpec[] = [
  {
    id: 'gnd-1kw',
    kw: 1,
    capacityLabel: '1kW',
    rodDepthFt: '8 فٹ (Copper-Bonded)',
    rodDepthMinFt: 8,
    pitCount: '2 الگ ارتھ پِٹس (DC + AC)',
    earthWireMm2: '6 mm² (Green/Yellow)',
    earthWireAwg: '10 AWG',
    earthWireSwg: '7/044 Cu',
    lightningWireMm2: '10 mm²',
    lightningWireAwg: '8 AWG',
    maxResistanceOhms: 2.0,
    rodSpecUrdu: '5/8 انچ (14–16mm) خالص کاپر بانڈڈ راڈ',
    pitBackfillUrdu: 'بینٹونائٹ پاؤڈر + لکڑی کا کوئلہ + نمک + پانی کا پائپ',
    noteUrdu: 'سنگل فیز انورٹر باڈی، پینل فریم اور AC/DC SPD کو 6mm² کاپر سے جوڑیں۔',
  },
  {
    id: 'gnd-3kw',
    kw: 3,
    capacityLabel: '3kW',
    rodDepthFt: '10 فٹ (Copper-Bonded)',
    rodDepthMinFt: 10,
    pitCount: '2 الگ ارتھ پِٹس (DC + AC)',
    earthWireMm2: '6 mm² – 10 mm²',
    earthWireAwg: '10 – 8 AWG',
    earthWireSwg: '7/044 – 7/052 Cu',
    lightningWireMm2: '16 mm²',
    lightningWireAwg: '6 AWG',
    maxResistanceOhms: 2.0,
    rodSpecUrdu: '5/8 انچ (16mm) 10 فٹ کاپر راڈ + براس کلیمپ',
    pitBackfillUrdu: 'کیمیائی ارتھ کمپاؤنڈ (25kg) یا کوئلہ/نمک تہہ در تہہ',
    noteUrdu: 'DC اسٹرنگ SPD اور پینل ریلز کو الگ پِٹ اور انورٹر AC ارتھ کو دوسرے پِٹ سے جوڑیں۔',
  },
  {
    id: 'gnd-5kw',
    kw: 5,
    capacityLabel: '5kW',
    rodDepthFt: '10–12 فٹ (Solid/Bonded Cu)',
    rodDepthMinFt: 10,
    pitCount: '2–3 الگ ارتھ پِٹس (LA 15ft دور)',
    earthWireMm2: '10 mm² (Pure Cu)',
    earthWireAwg: '8 AWG',
    earthWireSwg: '7/052 Cu',
    lightningWireMm2: '16 mm² – 25 mm²',
    lightningWireAwg: '6 – 4 AWG',
    maxResistanceOhms: 2.0,
    rodSpecUrdu: '16mm × 10–12 فٹ کاپر راڈ یا 1×1 فٹ کاپر پلیٹ',
    pitBackfillUrdu: '2× 25kg کیمیکل ارتھ بیگز + معائنہ چیمبر',
    noteUrdu: '5kW ہائبرڈ انورٹر اور 500V DC SPD کے لیے N-E وولٹیج 2V AC سے کم رکھنا لازمی ہے۔',
  },
  {
    id: 'gnd-10kw',
    kw: 10,
    capacityLabel: '10kW',
    rodDepthFt: '12–15 فٹ (Dual / Chemical Bore)',
    rodDepthMinFt: 12,
    pitCount: '3 الگ ارتھ پِٹس (DC + AC + LA)',
    earthWireMm2: '16 mm² (Pure Cu)',
    earthWireAwg: '6 AWG',
    earthWireSwg: '19/044 Cu (یا 7/064 Cu)',
    lightningWireMm2: '25 mm² – 35 mm²',
    lightningWireAwg: '4 – 2 AWG',
    maxResistanceOhms: 1.5,
    rodSpecUrdu: '17.2mm × 12–15 فٹ کاپر راڈ + ہائی کنڈکٹیو کاپر پٹی',
    pitBackfillUrdu: 'ڈیپ بور کیمیکل ارتھنگ (بینٹونائٹ + گریفائٹ کمپاؤنڈ)',
    noteUrdu: '3-Phase 1000V سسٹم میں لائٹننگ اریسٹر (LA) پِٹ کو انورٹر ارتھ سے 15 فٹ دور رکھیں۔',
  },
  {
    id: 'gnd-20kw',
    kw: 20,
    capacityLabel: '20kW',
    rodDepthFt: '15–20 فٹ (Deep Bore Grid)',
    rodDepthMinFt: 15,
    pitCount: '3–4 الگ ارتھ پِٹس (Interlinked Mesh)',
    earthWireMm2: '25 mm² (Pure Cu)',
    earthWireAwg: '4 AWG',
    earthWireSwg: '19/052 Cu',
    lightningWireMm2: '35 mm² – 50 mm²',
    lightningWireAwg: '2 – 1/0 AWG',
    maxResistanceOhms: 1.0,
    rodSpecUrdu: '20mm کاپر راڈ / کاپر پلیٹ 2×2 فٹ + کاپر بس بار (5×25mm)',
    pitBackfillUrdu: 'ڈیپ بور (20ft) + کثیر کیمیکل ارتھ بیگز + ٹیسٹنگ بس بار',
    noteUrdu: 'کمرشل 20kW سسٹم کے لیے ارتھ مزاحمت ≤ 1.0Ω لازمی ہے؛ لائٹننگ ڈاؤن کنڈکٹر سیدھا نیچے لے جائیں۔',
  },
];

export const MECHANIC_TOOLKIT: MechanicToolItem[] = [
  { id: 'tool-clamp', nameUrdu: 'DC/AC ڈیجیٹل کلیمپ میٹر اور ملٹی میٹر', spec: '1000V DC True-RMS' },
  { id: 'tool-mc4', nameUrdu: 'اصل MC4 کریمپنگ پلائر اور اوپنر اسپینر', spec: '2.5 / 4 / 6mm² Die' },
  { id: 'tool-lug', nameUrdu: 'ہائیڈرولک لگ کریمپر (Hydraulic Lug Crimper)', spec: '16mm² تا 50mm² کاپر' },
  { id: 'tool-drill', nameUrdu: 'ہلٹی ہیمر ڈرل + SDS بٹس', spec: '10mm / 12mm / 14mm' },
  { id: 'tool-level', nameUrdu: 'اسپرٹ لیول / ڈیجیٹل زاویہ میٹر + چاک لائن', spec: '15°–35° ٹلٹ' },
  { id: 'tool-insul', nameUrdu: '1000V انسولیٹڈ پیچ کس اور کیبل کٹر', spec: 'IEC 60900' },
  { id: 'tool-ppe', nameUrdu: 'سیفٹی گلوز، ربر سول جوتے اور سیفٹی ہارنس', spec: 'الیکٹریکل سیفٹی' },
  { id: 'tool-earth', nameUrdu: 'ارتھنگ ٹیسٹر + ہائیڈرومیٹر (ٹیوبلر کے لیے)', spec: '< 2Ω / SG 1.26' },
];

export const MECHANIC_ATOZ_STEPS: MechanicAtoZStep[] = [
  {
    id: 'az-a',
    letter: 'A',
    titleUrdu: 'سامان کی جانچ اور ٹولز کی تیاری (Pre-Work Audit)',
    goalUrdu: 'چھت پر چڑھنے سے پہلے یقینی بنائیں کہ پینلز، تار، بریکرز اور نٹ بولٹ مکمل اور اصل ہیں۔',
    practicalSteps: [
      'تمام پینلز کے کارٹن کھول کر شیشہ اور بیک شیٹ چیک کریں کہ ٹرانسپورٹ میں کوئی کونا یا شیشہ ٹوٹا تو نہیں۔',
      'انورٹر کے ماڈل کے مطابق زیادہ سے زیادہ PV وولٹیج (Max Voc) اور بیٹری وولٹیج (12V/24V/48V) نوٹ کر لیں۔',
      'تمام DC/AC تاروں کے بنڈل، MC4 جوڑے، کاپر تھمبلز، فیریولز، بریکرز اور ایپوکسی سیلنٹ گِن کر سائیڈ پر رکھیں۔',
    ],
    toolsAndSafetyChecklist: [
      { id: 'az-a-t1', category: 'tool', labelUrdu: 'True-RMS 1000V DC ملٹی میٹر و کلیمپ میٹر تیار', specUrdu: 'بیٹری سیل چیک شدہ' },
      { id: 'az-a-t2', category: 'tool', labelUrdu: 'اصل MC4 کریمپر، کیبل کٹر اور فیریول باکس موجود', specUrdu: '4/6mm² Die' },
      { id: 'az-a-s1', category: 'safety', labelUrdu: 'پینلز کا شیشہ، بیک شیٹ اور بارکوڈ معائنہ مکمل', specUrdu: 'کوئی کریک نہیں' },
      { id: 'az-a-s2', category: 'safety', labelUrdu: 'انورٹر Max Voc اور DC بریکرز کی ریٹنگ کی تصدیق', specUrdu: 'میچنگ ویریفائیڈ' },
    ],
    commonMistakeUrdu: 'بغیر گنتی اور بغیر Voc چیک کیے کام شروع کر دینا، جس سے آدھے کام میں پرزہ کم پڑ جاتا ہے۔',
    safetyWarningUrdu: 'ہلکے پلاسٹک یا عام الیکٹریشن پلائر سے MC4 کبھی نہ دبائیں؛ صرف اصل MC4 کریمپر استعمال کریں۔',
    diagramType: 'az-a',
    diagramCaption: 'فیلڈ خاکہ A: پینل بارکوڈ/فریم جانچ، انورٹر Voc ریٹنگ اور ٹنڈ کاپر کیبل ٹیسٹ',
  },
  {
    id: 'az-b',
    letter: 'B',
    titleUrdu: 'چھت کا سروے، سمت بندی اور لے آؤٹ مارکنگ (Layout & Marking)',
    goalUrdu: 'پینلز کو سائے سے بچا کر درست جنوب کی طرف سیدھی قطاروں میں سیٹ کرنا۔',
    practicalSteps: [
      'کمپاس سے درست جنوب (True South 180°) معلوم کریں اور صبح 9 بجے سے شام 4 بجے تک پانی کی ٹینکی یا دیوار کا سایہ چیک کریں۔',
      'چاک لائن (Chalk Line) سے چھت پر اگلی اور پچھلی قطار کے نشان لگائیں؛ دو قطاروں کے بیچ پینل اونچائی کا 1.8 گنا فاصلہ رکھیں۔',
      'انورٹر لگانے کی جگہ طے کریں: خشک، ہوادار دیوار جو دھوپ، بارش اور کچن کے دھوئیں سے دور ہو۔',
    ],
    toolsAndSafetyChecklist: [
      { id: 'az-b-t1', category: 'tool', labelUrdu: 'مقناطیسی کمپاس / چاک لائن اور مارکر تیار', specUrdu: 'True South 180°' },
      { id: 'az-b-t2', category: 'tool', labelUrdu: 'پیمائشی فیتہ اور ڈیجیٹل زاویہ میٹر موجود', specUrdu: '1.8× Row Gap' },
      { id: 'az-b-s1', category: 'safety', labelUrdu: 'منڈیر/کنارے کے پاس سیفٹی بیلٹ اور ربر سول جوتے پہنے', specUrdu: 'گِرنے سے بچاؤ' },
      { id: 'az-b-s2', category: 'safety', labelUrdu: 'قریبی واپڈا اوور ہیڈ تاروں سے محفوظ فاصلہ چیک کیا', specUrdu: 'کم از کم 10 فٹ' },
    ],
    commonMistakeUrdu: 'چھت کی ٹیڑھی منڈیر کے ساتھ فریم لگا دینا جس سے پینلز کا رخ جنوب کے بجائے مشرق یا مغرب ہو جاتا ہے۔',
    safetyWarningUrdu: 'چھت کے کنارے (Parapet) کے بالکل ساتھ کام کرتے وقت سیفٹی بیلٹ اور ربر سول جوتے لازمی پہنیں۔',
    diagramType: 'az-b',
    diagramCaption: 'فیلڈ خاکہ B: درست جنوب (180°) سمت، چاک لائن مارکنگ اور قطاروں کے درمیان 1.8× فاصلہ',
  },
  {
    id: 'az-c',
    letter: 'C',
    titleUrdu: 'اسٹرکچر ڈرلنگ، واٹر پروفنگ اور فریم کھڑا کرنا (Structure Mounting)',
    goalUrdu: 'آندھی برداشت کرنے والا مضبوط ڈھانچہ لگانا اور چھت کو سیم سے 100% محفوظ رکھنا۔',
    practicalSteps: [
      '10mm/12mm ڈرل بٹ سے 3 سے 3.5 انچ گہرا سوراخ کریں اور بلور سے تمام مٹی باہر نکالیں۔',
      'سوراخ میں ایپوکسی/کیمیکل سیلنٹ بھریں، بیس پلیٹ کے نیچے EPDM ربر واشر رکھیں اور اینکر بولٹ ٹارک سے کسیں۔',
      'اگر کسٹم شیڈ بنا رہے ہیں تو H-بیم یا 3×3 پائپ ستون + 4×2 C-چینل بیم + 1.5 انچ U-چینل پرلنز + Angle X-بریسنگ ویلڈ کریں۔',
      'ہر ویلڈنگ جوائنٹ پر سلیگ صاف کر کے زنک پرائمر اور ایپوکسی پینٹ لگائیں؛ فوٹ پلیٹس کے گرد واٹر پروف گولا بنائیں۔',
    ],
    toolsAndSafetyChecklist: [
      { id: 'az-c-t1', category: 'tool', labelUrdu: 'ہلٹی ہیمر ڈرل (10/12mm SDS بٹ) + ایئر ڈسٹ بلور', specUrdu: '3–3.5 انچ سوراخ' },
      { id: 'az-c-t2', category: 'tool', labelUrdu: 'گوٹی ٹارک رینچ + ایپوکسی کیمیکل سیلنٹ و EPDM پیڈ', specUrdu: '12mm اینکر بولٹ' },
      { id: 'az-c-s1', category: 'safety', labelUrdu: 'ڈرلنگ و گرینڈنگ کے دوران سیفٹی گلاسز، ماسک و گلوز', specUrdu: 'PPE لازمی' },
      { id: 'az-c-s2', category: 'safety', labelUrdu: 'چھت کے سریے یا پوشیدہ بجلی پائپ سے بچاؤ و واٹر پروف گولا', specUrdu: 'صفر لیکیج' },
    ],
    commonMistakeUrdu: 'پلاسٹک کی گٹی لگانا یا ڈرلنگ کے بعد بغیر سیلیکون/ایپوکسی کے بولٹ کس دینا جس سے پہلی بارش میں چھت ٹپکنے لگتی ہے۔',
    safetyWarningUrdu: 'ریبار (سریا) کٹنے سے بچیں؛ اگر ڈرل سخت سریا پر رکے تو 2 انچ ہٹا کر نیا سوراخ کریں۔',
    diagramType: 'az-c',
    diagramCaption: 'فیلڈ خاکہ C: 12mm اینکر بولٹ، EPDM واشر، ایپوکسی سیلنگ اور ونڈ بریسنگ فریم',
  },
  {
    id: 'az-d',
    letter: 'D',
    titleUrdu: 'پینلز چڑھانا، کلیمپنگ اور فریم ارتھنگ (Panel Mounting & Bonding)',
    goalUrdu: 'پینلز کو بغیر مائیکرو کریک کے فریم پر کسنا اور تمام فریمز کو آپس میں ارتھ کرنا۔',
    practicalSteps: [
      'پینل کو ہمیشہ دو کاریگر سائیڈ کے ایلومینیم فریم سے پکڑ کر اٹھائیں؛ کبھی پچھلے جنکشن باکس کی تاروں سے نہ پکڑیں۔',
      'ہر پینل کے درمیان 12mm سے 15mm تھرمل گیپ رکھیں اور مڈ/اینڈ کلیمپس یا SS-304 بولٹس کو برابر طاقت سے کسیں۔',
      '6mm² گرین/یلو کاپر تار سے تمام پینل فریمز اور GI ریلز کو آپس میں جوڑ کر (Equipotential Bonding) ارتھ بور تک لے جائیں۔',
    ],
    toolsAndSafetyChecklist: [
      { id: 'az-d-t1', category: 'tool', labelUrdu: 'ایلن کی (Allen Key) / اسپینر + 15mm تھرمل گیپ سپیسر', specUrdu: 'SS-304 کلیمپس' },
      { id: 'az-d-t2', category: 'tool', labelUrdu: '6mm² گرین/یلو کاپر ارتھنگ تار اور رِنگ لگز', specUrdu: 'Frame Bonding' },
      { id: 'az-d-s1', category: 'safety', labelUrdu: 'پینلز دو افراد سائیڈ فریم سے اٹھائیں (شیشے پر دباؤ نہیں)', specUrdu: 'مائیکرو کریک فری' },
      { id: 'az-d-s2', category: 'safety', labelUrdu: 'دھوپ میں کھلے DC سروں پر انسولیٹڈ کیپ / ٹیپ لگائی', specUrdu: 'DC شاک سے بچاؤ' },
    ],
    commonMistakeUrdu: 'پینل کے اوپر گھٹنا یا پاؤں رکھنا، یا پینل کے ایلومینیم فریم میں خود نیا سوراخ ڈرل کرنا (اس سے وارنٹی ختم ہوتی ہے)۔',
    safetyWarningUrdu: 'دھوپ میں پینل کے پیچھے وولٹیج موجود ہوتے ہیں؛ وائرنگ مکمل ہونے تک تاروں کے سرے کھلے نہ چھوڑیں۔',
    diagramType: 'az-d',
    diagramCaption: 'فیلڈ خاکہ D: مڈ/اینڈ کلیمپس، 15mm ہوائی گیپ اور 6mm² کاپر فریم ارتھنگ بانڈ',
  },
  {
    id: 'az-e',
    letter: 'E',
    titleUrdu: 'اسٹرنگ وائرنگ، MC4 کریمپنگ اور پائپ روٹنگ (DC Stringing)',
    goalUrdu: 'صفر وولٹیج لاس اور محفوظ MC4 کنیکٹرز کے ساتھ DC تاریں انورٹر تک لانا۔',
    practicalSteps: [
      'پینل کے پیچھے (+) کو اگلے پینل کے (-) سے جوڑ کر اسٹرنگ بنائیں؛ انورٹر میں جانے سے پہلے ہر اسٹرنگ کا Voc ملٹی میٹر سے چیک کریں۔',
      'MC4 لگانے کے لیے تار کی انسولیشن 7–8mm چھیلیں، کاپر پِن کو MC4 کریمپر سے دبائیں اور پُل ٹیسٹ کر کے کنیکٹر میں کلک کی آواز سنیں۔',
      'DC تاروں کو UV PVC پائپ یا ڈھکی ہوئی GI ٹرے میں ڈالیں اور انورٹر کے پاس ڈرپ لوپ (U-موڑ) بنا کر اندر داخل کریں۔',
    ],
    toolsAndSafetyChecklist: [
      { id: 'az-e-t1', category: 'tool', labelUrdu: 'MC4 کریمپنگ پلائر + MC4 اوپنر اسپینر و وائر اسٹریپر', specUrdu: '7–8mm اسٹِرپ' },
      { id: 'az-e-t2', category: 'tool', labelUrdu: 'UV PVC پائپ / GI ٹرے، سیڈلز اور زپ ٹائیز تیار', specUrdu: 'ڈرپ لوپ U-موڑ' },
      { id: 'az-e-s1', category: 'safety', labelUrdu: 'ہر اسٹرنگ کا Voc اور پولیَرٹی (+ / -) ملٹی میٹر سے چیک', specUrdu: 'Max PV سے کم' },
      { id: 'az-e-s2', category: 'safety', labelUrdu: 'MC4 کنیکٹرز فرش سے اونچے اور گلوز پہن کر لاک کیے', specUrdu: 'کلک + پُل ٹیسٹ' },
    ],
    commonMistakeUrdu: 'MC4 کنیکٹرز کو چھت کے فرش پر کھلا چھوڑ دینا جہاں بارش کا پانی جمع ہو کر گراؤنڈ فالٹ پیدا کرتا ہے۔',
    safetyWarningUrdu: 'سرد موسم کے 15% اضافے کے ساتھ اسٹرنگ Voc انورٹر کی حد سے کم رکھیں؛ (+) اور (-) پر ٹیپ/فیریول سے صاف نشان لگائیں۔',
    diagramType: 'az-e',
    diagramCaption: 'فیلڈ خاکہ E: سیریز اسٹرنگ (+ سے -)، معیاری MC4 کلک لاک اور واٹر ڈرپ لوپ',
  },
  {
    id: 'az-f',
    letter: 'F',
    titleUrdu: 'ارتھنگ بور اور لائٹننگ اریسٹر کی تنصیب (Earthing & LA)',
    goalUrdu: '< 2 اوہم زمینی مزاحمت حاصل کرنا تاکہ کرنٹ لیکیج اور آسمانی بجلی سے مکمل تحفظ ملے۔',
    practicalSteps: [
      'نرم نم زمین میں 8 سے 10 فٹ گہرا بور کر کے 16mm کاپر بانڈڈ راڈ اتاریں اور گرد کیمیکل ارتھ پاؤڈر (Bentonite) و پانی بھریں۔',
      'DC و فریم ارتھ، اور AC و انورٹر باڈی ارتھ کے لیے دو الگ پِٹس بنائیں اور دونوں کے اوپر معائنہ ڈھکن رکھیں۔',
      'اگر لائٹننگ اریسٹر (LA) لگا رہے ہیں تو اس کا بور دیگر ارتھ پِٹس سے کم از کم 10–15 فٹ دور رکھیں۔',
    ],
    toolsAndSafetyChecklist: [
      { id: 'az-f-t1', category: 'tool', labelUrdu: 'ڈیجیٹل ارتھنگ ٹیسٹر (Earth Meter) اور کلیمپ براس کلپ', specUrdu: '< 2Ω ریڈنگ' },
      { id: 'az-f-t2', category: 'tool', labelUrdu: '16mm کاپر بانڈڈ راڈ، کیمیکل پاؤڈر اور معائنہ پِٹ کور', specUrdu: '8–10 فٹ بور' },
      { id: 'az-f-s1', category: 'safety', labelUrdu: 'DC، AC اور لائٹننگ اریسٹر (LA) کے بور آپس میں الگ رکھے', specUrdu: '10–15 فٹ دوری' },
      { id: 'az-f-s2', category: 'safety', labelUrdu: 'نیوٹرل تا ارتھ وولٹیج < 2V AC ہونے کی تصدیق مکمل', specUrdu: 'شاک فری باڈی' },
    ],
    commonMistakeUrdu: 'سولر فریم ارتھ اور لائٹننگ اریسٹر کو ایک ہی راڈ پر جوڑ دینا، یا محض 2 فٹ کا سریا گاڑ کر ارتھنگ سمجھ لینا۔',
    safetyWarningUrdu: 'نیوٹرل اور ارتھ کے بیچ وولٹیج ملٹی میٹر سے چیک کریں؛ 2V AC سے زیادہ فرق ہو تو ارتھ بور بہتر کریں۔',
    diagramType: 'az-f',
    diagramCaption: 'فیلڈ خاکہ F: 8–10 فٹ کاپر راڈ کیمیکل ارتھ بور اور LA کا 15 فٹ محفوظ فاصلہ',
  },
  {
    id: 'az-g',
    letter: 'G',
    titleUrdu: 'انورٹر ماؤنٹنگ اور DC/AC DB Box کی اسمبلی (DB Box & Inverter)',
    goalUrdu: 'صاف ستھرا، لیبل شدہ اور ڈِن ریل پروٹیکشن سے لیس پاور کنٹرول بورڈ بنانا۔',
    practicalSteps: [
      'انورٹر کی اسٹیل پلیٹ کو مضبوط اینٹ یا کنکریٹ دیوار میں راول بولٹس سے لگائیں؛ اوپر نیچے کم از کم 15 انچ ہوا کا راستہ چھوڑیں۔',
      'DC DB میں ہر اسٹرنگ کے لیے 2-Pole DC MCB + Type-II DC SPD (600V/1000V) لگائیں اور SPD کا ارتھ سیدھا ارتھ بس بار میں دیں۔',
      'AC DB میں Grid Input MCB + VA وولٹیج پروٹیکٹر + AC SPD + 30mA RCCB + Manual Bypass Changeover Switch ترتیب سے لگائیں۔',
      'ہر تار کے سرے پر کاپر پن تھمبل (Ferrule) لگا کر بریکر کے ٹرمینل مکمل ٹائٹ کریں تاکہ اسپارکنگ نہ ہو۔',
    ],
    toolsAndSafetyChecklist: [
      { id: 'az-g-t1', category: 'tool', labelUrdu: '1000V انسولیٹڈ اسکریو ڈرائیور سیٹ + کاپر پن فیریول کریمپر', specUrdu: 'ٹائٹ ٹرمینلز' },
      { id: 'az-g-t2', category: 'tool', labelUrdu: 'اسپرٹ لیول، راول بولٹ سیٹ اور ہول سا / کٹر', specUrdu: '15 انچ ایئر گیپ' },
      { id: 'az-g-s1', category: 'safety', labelUrdu: 'DC لائن پر اصل DC MCB + Type-II DC SPD کی تصدیق', specUrdu: 'AC بریکر ممنوع' },
      { id: 'az-g-s2', category: 'safety', labelUrdu: 'بائی پاس چینج اوور اور N1 ≠ N2 نیوٹرل آئسولیشن ٹیسٹ', specUrdu: 'بیک فیڈ سے بچاؤ' },
    ],
    commonMistakeUrdu: 'DC سپلائی پر سستا AC بریکر لگا دینا، یا وائرنگ کے لیے پورا لوڈ بیک اپ آؤٹ پٹ پر ڈال کر انورٹر اوور لوڈ کرنا۔',
    safetyWarningUrdu: 'بائی پاس چینج اوور سوئچ کے کنکشن چیک کریں کہ گرڈ اور انورٹر آؤٹ پٹ آپس میں کبھی شارٹ (Back-feed) نہ ہوں۔',
    diagramType: 'az-g',
    diagramCaption: 'فیلڈ خاکہ G: DC DB (MCB + SPD) اور AC DB (VA Protector + RCCB + Bypass Switch)',
  },
  {
    id: 'az-h',
    letter: 'H',
    titleUrdu: 'بیٹری بینک، بس بار اور BMS کی تنصیب (Battery Bank Setup)',
    goalUrdu: 'کم مزاحمت، برابر وولٹیج اور محفوظ فائر پروٹیکشن کے ساتھ بیٹری بینک جوڑنا۔',
    practicalSteps: [
      'بیٹریوں کو ٹھنڈے اور ہوادار کمرے میں لکڑی یا پلاسٹک ریک پر رکھیں؛ ہر بیٹری کے بیچ 1 انچ ہوا کا فاصلہ چھوڑیں۔',
      'سیریز (24V/48V) کے لیے تمام جمپرز اور مین تاریں 35mm²–50mm² خالص کاپر اور ہائیڈرولک کریمپڈ لگز کے ساتھ لگائیں۔',
      'بیٹری اور انورٹر کے مثبت (+) راستے میں 125A–250A DC MCCB یا NH-Fuse لازماً لگائیں۔',
      'اگر لیتھیم LiFePO4 ہو تو CAN/RS485 کمیونیکیشن کیبل (RJ45) انورٹر کے BMS پورٹ میں لگائیں؛ ٹیوبلر ٹرمینلز پر ویزلین لگائیں۔',
    ],
    toolsAndSafetyChecklist: [
      { id: 'az-h-t1', category: 'tool', labelUrdu: 'ہائیڈرولک لگ کریمپر (35–50mm²) اور ہیٹ شرنک سلیو', specUrdu: 'کاپر لگز' },
      { id: 'az-h-t2', category: 'tool', labelUrdu: 'ٹیوبلر ہائیڈرومیٹر / RJ45 BMS کیبل ٹیسٹر و رینچ', specUrdu: 'SG 1.26 / BMS' },
      { id: 'az-h-s1', category: 'safety', labelUrdu: 'بیٹری رینچ پر انسولیشن ٹیپ لپیٹی + گلوز و چشمہ پہنا', specUrdu: 'شارٹ سرکٹ سے بچاؤ' },
      { id: 'az-h-s2', category: 'safety', labelUrdu: 'مثبت (+) تار پر 125A–250A DC MCCB / NH-Fuse نصب', specUrdu: 'فائر سیفٹی' },
    ],
    commonMistakeUrdu: 'پتلی تار لگانا، یا ایک پرانی اور ایک نئی بیٹری کو سیریز میں جوڑ دینا جس سے نئی بیٹری بھی 6 ماہ میں خراب ہو جاتی ہے۔',
    safetyWarningUrdu: 'بیٹری رینچ استعمال کرتے وقت رینچ پر انسولیشن ٹیپ لپیٹیں تاکہ غلطی سے دونوں ٹرمینلز شارٹ نہ ہوں۔',
    diagramType: 'az-h',
    diagramCaption: 'فیلڈ خاکہ H: 48V بیٹری بینک، 160A DC MCCB بریکر، ہائیڈرولک لگز اور CAN/RS485 کیبل',
  },
  {
    id: 'az-i',
    letter: 'I',
    titleUrdu: 'پاور آن اور سافٹ ویئر کمیشننگ (Safe Power-On Sequence)',
    goalUrdu: 'محفوظ ترتیب سے بریکرز آن کرنا اور انورٹر موڈز، وولٹیج اور CT سینسر کی تصدیق کرنا۔',
    practicalSteps: [
      'پہلے یقینی بنائیں کہ تمام بریکرز OFF ہیں؛ ملٹی میٹر سے بیٹری اور PV کی پولیَرٹی (+ / -) آخری بار کنفرم کریں۔',
      'مرحلہ 1: صرف بیٹری بریکر ON کریں؛ انورٹر آن ہونے پر Battery Type، Bulk/Float وولٹیج، SBU/SUB موڈ اور گرڈ کوڈ سیٹ کریں۔',
      'مرحلہ 2: DC PV بریکر ON کریں اور LCD پر PV وولٹیج و ایمپیئر چڑھتے دیکھیں۔',
      'مرحلہ 3: AC Input بریکر ON کر کے گرڈ سنک (50Hz / 230V) دیکھیں؛ گرین میٹر نہ ہو تو Zero-Export CT لازمی آن کریں۔',
      'مرحلہ 4: AC Output / Backup بریکر ON کریں، گھر کا لوڈ چلائیں اور RCCB کا TEST بٹن دبا کر ٹرپ چیک کریں۔',
    ],
    toolsAndSafetyChecklist: [
      { id: 'az-i-t1', category: 'tool', labelUrdu: 'ملٹی میٹر و LCD پروگرام چارٹ (P01–P29 سیٹنگز) پاس موجود', specUrdu: 'Voltage/Mode' },
      { id: 'az-i-t2', category: 'tool', labelUrdu: 'CT کوائل کا تیر گرڈ/میٹر کی سمت میں لگا کر چیک کیا', specUrdu: 'Zero-Export آن' },
      { id: 'az-i-s1', category: 'safety', labelUrdu: 'پاور آن سے قبل پولیَرٹی (+ / -) اور 1→2→3→4 ترتیب فالو کی', specUrdu: 'صفر ریورس' },
      { id: 'az-i-s2', category: 'safety', labelUrdu: '30mA RCCB کا TEST بٹن دبا کر ٹرپنگ اور ایرر فری رن چیک کیا', specUrdu: 'لائیو پروٹیکشن' },
    ],
    commonMistakeUrdu: 'بیٹری یا انورٹر سیٹنگز سے پہلے ہی تمام بریکرز اکٹھے آن کر دینا، یا پرانے میٹر پر Grid Export کھلا چھوڑ دینا۔',
    safetyWarningUrdu: 'اگر کسی بھی مرحلے پر اسکرین پر Error کوڈ آئے تو فوراً تمام بریکرز بند کر کے ٹربل شوٹنگ گائیڈ دیکھیں۔',
    diagramType: 'az-i',
    diagramCaption: 'فیلڈ خاکہ I: محفوظ 4 مرحلہ بریکر آن ترتیب (Battery -> PV -> Grid -> Load)',
  },
  {
    id: 'az-j',
    letter: 'J',
    titleUrdu: 'فائنل انسپیکشن اور کسٹمر ہینڈ اوور (Final QA & Handover)',
    goalUrdu: 'مکمل چیک اپ کے بعد صارف کو سسٹم کے استعمال اور دیکھ بھال کی سادہ تربیت دینا۔',
    practicalSteps: [
      'کلیمپ میٹر سے دوپہر کی دھوپ میں ہر اسٹرنگ کے ایمپیئر، انورٹر آؤٹ پٹ لوڈ اور بیٹری چارجنگ ایمپیئر نوٹ کریں۔',
      'تمام DC/AC بریکرز، اسٹرنگز اور بائی پاس سوئچ پر صاف اردو/انگریزی اسٹیکر لگائیں۔',
      'گھر کے مالک کو بتائیں: ایمرجنسی میں بریکرز کیسے بند کرنے ہیں، پینلز صبح ٹھنڈے وقت کیسے دھونے ہیں اور ٹیوبلر پانی کب چیک کرنا ہے۔',
    ],
    toolsAndSafetyChecklist: [
      { id: 'az-j-t1', category: 'tool', labelUrdu: 'کلیمپ میٹر سے دوپہر کے PV ایمپیئر و لوڈ ریڈنگ لاگ کی', specUrdu: 'اسٹرنگ بیلنس' },
      { id: 'az-j-t2', category: 'tool', labelUrdu: 'تمام DC/AC بریکرز اور بائی پاس سوئچ پر اسٹیکر لیبل لگائے', specUrdu: 'واضح لیبلنگ' },
      { id: 'az-j-s1', category: 'safety', labelUrdu: 'مالک کو ایمرجنسی آف طریقہ اور صبح پینل دھلائی کی ہدایت دی', specUrdu: 'صارف تربیت' },
      { id: 'az-j-s2', category: 'safety', labelUrdu: 'سیریل نمبرز، وارنٹی کارڈ اور فائنل ٹیسٹ ڈیٹا محفوظ کر دیا', specUrdu: 'ہینڈ اوور مکمل' },
    ],
    commonMistakeUrdu: 'بغیر لیبلنگ اور بغیر صارف کو سمجھائے سائٹ چھوڑ آنا، جس سے معمولی ٹرپ پر بھی گاہک پریشان ہوتا ہے۔',
    safetyWarningUrdu: 'سیریل نمبرز، وارنٹی کارڈز اور سسٹم کی آخری ٹیسٹ ریڈنگ اس ایپ کے بیک اپ/تخمینہ میں محفوظ کر دیں۔',
    diagramType: 'az-j',
    diagramCaption: 'فیلڈ خاکہ J: اسٹرنگ ایمپیئر لاگنگ، DB لیبلنگ اور کسٹمر سیفٹی بریفنگ',
  },
];

export interface InverterProgramCode {
  code: string;
  nameUrdu: string;
  tubular48v: string;
  lithium48v: string;
  purposeUrdu: string;
}

export const INVERTER_PROGRAM_CODES: InverterProgramCode[] = [
  {
    code: '01',
    nameUrdu: 'آؤٹ پٹ سورس ترجیح (Output Source Priority)',
    tubular48v: 'SBU (یا کم لوڈ شیڈنگ میں SUB)',
    lithium48v: 'SBU / SUB',
    purposeUrdu: 'SBU: پہلے سولر پھر بیٹری؛ SUB: پہلے سولر پھر واپڈا (بیٹری بچانے کے لیے)',
  },
  {
    code: '02',
    nameUrdu: 'مجموعی چارجنگ کرنٹ (Max Charging Current)',
    tubular48v: '30A – 40A (200Ah کا 15%–20%)',
    lithium48v: '50A – 80A (BMS کے مطابق)',
    purposeUrdu: 'زیادہ کرنٹ دینے سے ٹیوبلر بیٹری گرم ہو کر پانی خشک کرتی ہے',
  },
  {
    code: '05',
    nameUrdu: 'بیٹری کی قسم (Battery Type)',
    tubular48v: 'FLD (Flooded) یا USE',
    lithium48v: 'LiB / PYL / LFP (یا USE)',
    purposeUrdu: 'غلط قسم چننے سے چارجنگ وولٹیج غلط ہو جاتے ہیں',
  },
  {
    code: '11',
    nameUrdu: 'واپڈا سے چارجنگ کرنٹ (Max Utility Charging)',
    tubular48v: '20A (یا سولر دستیاب ہو تو 10A)',
    lithium48v: '20A – 30A',
    purposeUrdu: 'واپڈا بل کم رکھنے کے لیے گرڈ چارجنگ کم یا رات کو محدود رکھیں',
  },
  {
    code: '12',
    nameUrdu: 'واپڈا پر شفٹ وولٹیج (Back to Grid)',
    tubular48v: '47.5V – 48.0V (24V پر 23.8V)',
    lithium48v: '20% SOC (یا 49.0V)',
    purposeUrdu: 'اس حد سے نیچے بیٹری جانے پر لوڈ خودکار گرڈ پر چلا جائے گا',
  },
  {
    code: '13',
    nameUrdu: 'واپس بیٹری موڈ (Back to Battery)',
    tubular48v: '53.0V – 54.0V (24V پر 27.0V)',
    lithium48v: '45% – 50% SOC (یا 52.5V)',
    purposeUrdu: 'سولر سے بیٹری اس حد تک چارج ہونے پر دوبارہ سولر/بیٹری شروع ہو گی',
  },
  {
    code: '16',
    nameUrdu: 'چارجر ترجیح (Charger Source Priority)',
    tubular48v: 'OSO (صرف سولر) یا SNU',
    lithium48v: 'SNU / CSO (سولر اولین)',
    purposeUrdu: 'OSO میں صرف دھوپ سے چارج ہوتی ہے اور گرڈ بل صفر رہتا ہے',
  },
  {
    code: '26 / 27',
    nameUrdu: 'Bulk اور Float چارجنگ وولٹیج',
    tubular48v: 'Bulk 58.4V · Float 54.8V',
    lithium48v: 'Bulk 56.4V · Float 54.4V',
    purposeUrdu: '12V پر Bulk 14.6V/14.4V اور 24V پر 29.2V/28.8V رکھیں',
  },
  {
    code: '29',
    nameUrdu: 'کم از کم کٹ آف (Low DC Cut-off)',
    tubular48v: '45.5V – 46.0V (24V پر 22.8V)',
    lithium48v: '10% SOC (یا 46.5V)',
    purposeUrdu: 'بیٹری کو مکمل ڈیڈ (Deep Discharge) ہونے سے بچاتا ہے',
  },
];

export const COMMISSIONING_SEQUENCE = [
  { step: '1', title: 'تمام بریکرز OFF + پولیَرٹی ٹیسٹ', detail: 'ملٹی میٹر سے Battery (+) (-) اور PV Voc چیک کریں۔' },
  { step: '2', title: 'پہلے Battery Breaker ON', detail: 'انورٹر بوٹ ہو تو Battery Type، چارجنگ وولٹیج اور موڈ سیٹ کریں۔' },
  { step: '3', title: 'پھر DC PV Breaker ON', detail: 'MPPT وولٹیج اور سولر چارجنگ کرنٹ کی تصدیق کریں۔' },
  { step: '4', title: 'پھر AC Grid Input ON', detail: 'گرڈ سنک (50Hz) اور Zero-Export / Green Meter سیٹنگ چیک کریں۔' },
  { step: '5', title: 'آخر میں AC Output + RCCB ٹیسٹ', detail: 'لوڈ چلا کر ایمپیئر ناپیں اور RCCB ٹیسٹ بٹن دبائیں۔' },
];

export interface ExistingWiringCheckItem {
  id: string;
  titleUrdu: string;
  testMethodUrdu: string;
  passCriteria: string;
  dangerIfFailed: string;
}

export interface LoadSeparationItem {
  id: string;
  applianceUrdu: string;
  loadClass: 'normal' | 'heavy';
  loadClassLabelUrdu: string;
  recommendedPort: string;
  breakerAmp: string;
  wireGauge: string;
  mechanicRuleUrdu: string;
}

export interface ExistingWiringFaultItem {
  id: string;
  titleUrdu: string;
  symptomUrdu: string;
  rootCauseUrdu: string;
  fixSteps: string[];
  safetyRuleUrdu: string;
}

export const EXISTING_WIRING_CHECKS: ExistingWiringCheckItem[] = [
  {
    id: 'ewc-common-neutral',
    titleUrdu: '1. مشترکہ نیوٹرل (Common Neutral) کی جانچ',
    testMethodUrdu:
      'مین DB میں بیک اپ سرکٹ کی نیوٹرل اتار کر ملٹی میٹر (Continuity / Buzzer) سے مین واپڈا نیوٹرل بار کے ساتھ چیک کریں۔',
    passCriteria: 'بریک یا صفر کنٹینیوٹی (کوئی بیپ نہ آئے)',
    dangerIfFailed:
      'اگر نیوٹرلز آپس میں ملی ہوں گی تو سولر آن کرتے ہی RCCB فوراً ٹرپ کرے گی یا انورٹر Back-feed ایرر دے گا۔',
  },
  {
    id: 'ewc-neutral-earth',
    titleUrdu: '2. نیوٹرل تا ارتھ وولٹیج اور ارتھنگ ٹیسٹ',
    testMethodUrdu:
      'AC ملٹی میٹر کو 600V AC پر رکھ کر مین ساکٹ میں Phase-Neutral، Phase-Earth اور Neutral-Earth ناپیں۔',
    passCriteria: 'N-to-E وولٹیج < 2V AC · P-to-E ≈ P-to-N (220V–235V)',
    dangerIfFailed:
      'اگر N-to-E وولٹیج 5V سے زیادہ ہو تو پرانی وائرنگ میں نیوٹرل کمزور یا لیکیج ہے، جس سے بیک اپ پر لائٹس ٹمٹمائیں گی۔',
  },
  {
    id: 'ewc-1wire-ups',
    titleUrdu: '3. پرانے دیسی UPS والی "صرف 1 تار" کی پہچان',
    testMethodUrdu:
      'چیک کریں کہ آیا پہلے گھر میں صرف فیز (1 تار) گھوم رہی تھی اور نیوٹرل مین واپڈا سے مشترک تھی۔',
    passCriteria: 'انورٹر آؤٹ پٹ کے لیے مکمل 2-وائر (Separate Phase + Separate Neutral)',
    dangerIfFailed:
      'ہائبرڈ انورٹر پر سنگل تار UPS وائرنگ لگانے سے نیوٹرل کرنٹ واپڈا میٹر یا انورٹر کے بورڈ کو جلا سکتا ہے۔',
  },
  {
    id: 'ewc-insulation',
    titleUrdu: '4. سیم زدہ دیوار اور لیکیج کرنٹ (Leakage Check)',
    testMethodUrdu:
      'تمام آلات بند کر کے کلیمپ میٹر کو سب سے کم رینج (یا مِلی ایمپیئر) پر رکھ کر مین فیز اور نیوٹرل دونوں کو ایک ساتھ کلیمپ میں پکڑیں۔',
    passCriteria: 'لیکیج کرنٹ < 10mA (زیادہ سے زیادہ 15mA)',
    dangerIfFailed:
      'اگر 30mA سے زیادہ لیکیج ہو تو سولر DB میں لگا 30mA RCCB ہر بار ٹرپ ہو گا — پہلے خراب کمرہ/تار الگ کریں۔',
  },
  {
    id: 'ewc-gauge-joints',
    titleUrdu: '5. پرانی مین کیبل کا گیج اور جلے جوڑ',
    testMethodUrdu:
      'مین DB کھول کر پاور پلگ، AC اور مین ان کمنگ تار چیک کریں کہ آیا تار 7/29 (2.5mm²)، 7/36 (4mm²) یا 7/44 (6mm²) ہے۔',
    passCriteria: 'نارمل لوڈ کم از کم 2.5mm² · ہیوی AC/موٹر 4mm² · مین فیڈ 6mm²/10mm²',
    dangerIfFailed:
      'پرانی پتلی یا جلی ہوئی تار پر 5kW–10kW سولر لوڈ ڈالنے سے DB باکس پگھل سکتا ہے۔',
  },
  {
    id: 'ewc-twoway',
    titleUrdu: '6. ٹو-وے سوئچ (Two-Way) اور کچن پاور ساکٹ چیک',
    testMethodUrdu:
      'سیڑھی، کوریڈور کے ٹو-وے سوئچز اور کچن/واش روم کے بڑے ساکٹس کو ٹیسٹر سے چیک کریں کہ کہیں دونوں فیز (WAPDA + Backup) مل تو نہیں رہے۔',
    passCriteria: 'ہر سوئچ بورڈ میں Backup اور WAPDA لائنیں مکمل الگ',
    dangerIfFailed:
      'بجلی بند ہونے پر بھی ٹو-وے سوئچ کے ذریعے وولٹیج واپڈا لائن میں جا سکتے ہیں (Back-feed خطرہ)۔',
  },
];

export const LOAD_SEPARATION_ITEMS: LoadSeparationItem[] = [
  {
    id: 'ls-fans-lights',
    applianceUrdu: 'تمام کمروں کے پنکھے، ایل ای ڈی بلب اور وائی فائی راؤٹر',
    loadClass: 'normal',
    loadClassLabelUrdu: 'نارمل / بیک اپ لوڈ',
    recommendedPort: 'Inverter Backup / Essential Output',
    breakerAmp: '10A یا 16A AC MCB (فی زون)',
    wireGauge: '1.5mm² / 2.5mm² خالص کاپر',
    mechanicRuleUrdu:
      'ان سرکٹس کا فیز اور نیوٹرل دونوں مین واپڈا بار سے اتار کر علیحدہ Backup Sub-DB میں لگائیں۔',
  },
  {
    id: 'ls-fridge-tv',
    applianceUrdu: 'انورٹر فریج، ڈیپ فریزر، ایل ای ڈی ٹی وی اور کمپیوٹر',
    loadClass: 'normal',
    loadClassLabelUrdu: 'نارمل / بیک اپ لوڈ',
    recommendedPort: 'Inverter Backup Output (3kW+ سسٹم پر)',
    breakerAmp: '16A AC MCB + 30mA RCCB',
    wireGauge: '2.5mm² خالص کاپر',
    mechanicRuleUrdu:
      '1kW–2kW چھوٹے سسٹم پر فریج کو علیحدہ بریکر پر رکھیں تاکہ رات کو بیٹری جلدی خالی نہ ہو۔',
  },
  {
    id: 'ls-ac',
    applianceUrdu: '1 ٹن / 1.5 ٹن انورٹر اے سی (AC)',
    loadClass: 'heavy',
    loadClassLabelUrdu: 'ہیوی / اسمارٹ لوڈ',
    recommendedPort: 'Smart Load Port (یا Grid Non-Backup)',
    breakerAmp: '20A / 25A C-Curve AC MCB',
    wireGauge: '4mm² خالص کاپر (سیدھا DB سے)',
    mechanicRuleUrdu:
      'اے سی کو کبھی چھوٹے بیک اپ بس بار میں نہ ڈالیں؛ Smart Load پر رکھیں تاکہ لوڈ شیڈنگ میں بیٹری نہ نچڑے۔',
  },
  {
    id: 'ls-pump',
    applianceUrdu: 'واٹر موٹر / بور پمپ (0.5HP تا 1HP)',
    loadClass: 'heavy',
    loadClassLabelUrdu: 'ہیوی / اسمارٹ لوڈ',
    recommendedPort: 'Grid Non-Backup یا Smart Load (5kW+)',
    breakerAmp: '20A C/D-Curve MCB',
    wireGauge: '4mm² خالص کاپر',
    mechanicRuleUrdu:
      'موٹر شروع ہوتے وقت 3 گنا کرنٹ (Surge) لیتی ہے؛ پرانے گھر میں اسے نارمل UPS لائن سے نکال کر ہیوی بار پر منتقل کریں۔',
  },
  {
    id: 'ls-kitchen-iron',
    applianceUrdu: 'استری، مائیکروویو، الیکٹرک کیٹل اور ڈسپنسر ہیٹر',
    loadClass: 'heavy',
    loadClassLabelUrdu: 'ہیوی لوڈ',
    recommendedPort: 'Grid / Heavy Power Busbar (یا 6kW+ Smart Load)',
    breakerAmp: '20A AC MCB',
    wireGauge: '4mm² خالص کاپر',
    mechanicRuleUrdu:
      'پرانے گھروں میں استری یا کچن پاور ساکٹ اکثر کمرے کی لائٹس کے ساتھ جڑا ہوتا ہے؛ ٹیسٹ کر کے اسے ہیوی لائن میں الگ کریں۔',
  },
  {
    id: 'ls-geyser-washer',
    applianceUrdu: 'الیکٹرک گیزر، ہیٹر اور آٹومیٹک واشنگ مشین',
    loadClass: 'heavy',
    loadClassLabelUrdu: 'ہیوی لوڈ',
    recommendedPort: 'صرف Grid Non-Backup / Smart Load',
    breakerAmp: '25A AC MCB + 30mA RCCB',
    wireGauge: '4mm² / 6mm² خالص کاپر',
    mechanicRuleUrdu:
      'پانی اور ہیٹر کے سرکٹ پر 30mA RCCB لازمی لگائیں؛ بجلی جانے پر یہ بیک اپ بیٹری پر ہرگز نہیں چلنا چاہیے۔',
  },
];

export const EXISTING_WIRING_FAULTS: ExistingWiringFaultItem[] = [
  {
    id: 'ewf-rccb-trip',
    titleUrdu: 'سولر جوڑتے ہی RCCB / ELCB کا بار بار ٹرپ ہونا',
    symptomUrdu: 'انورٹر یا لوڈ آن کرتے ہی 30mA RCCB فوری گر جاتا ہے، چاہے لوڈ کم ہو۔',
    rootCauseUrdu:
      'پرانے گھر کے کسی کمرے میں انورٹر کی Backup Neutral اور مین واپڈا Neutral آپس میں جڑی ہوئی ہیں (Common Neutral Loop) یا کسی پرانے پنکھے/موٹر میں ارتھ لیکیج ہے۔',
    fixSteps: [
      'Backup DB کی نیوٹرل بس بار سے تمام کمروں کی نیوٹرل تاریں کھول دیں۔',
      'اب ایک ایک کر کے ہر کمرے کی نیوٹرل لگائیں اور ساتھ سوئچ آن کریں؛ جس کمرے کی تار لگاتے ہی RCCB گرے، اسی سرکٹ میں کامن نیوٹرل یا لیکیج ہے۔',
      'اس کمرے کا بورڈ کھول کر واپڈا کی پرانی نیوٹرل الگ کریں اور صرف Backup Neutral سے جوڑیں، یا خراب تار تبدیل کریں۔',
    ],
    safetyRuleUrdu: 'RCCB کو کبھی بائی پاس یا ڈائریکٹ نہ کریں؛ اصل خرابی دور کریں کیونکہ RCCB جان بچانے والا آلہ ہے۔',
  },
  {
    id: 'ewf-1wire-backfeed',
    titleUrdu: 'مین واپڈا بند کرنے پر بھی ساکٹس میں الٹا کرنٹ (Back-Feed)',
    symptomUrdu: 'واپڈا کا مین بریکر آف کرنے کے باوجود کسی بورڈ یا مین فیز پر ٹیسٹر جلتا ہے۔',
    rootCauseUrdu:
      'پرانے دیسی UPS کی سنگل وائر کنکشن، کسی کمرے کا ٹو-وے سوئچ، یا مین چینج اوور سوئچ میں WAPDA Phase اور Inverter Phase آپس میں شارٹ ہو رہے ہیں۔',
    fixSteps: [
      'پہلے مین DB سے پرانی UPS والی سنگل تار کو ٹریس کر کے تمام بورڈز سے چیک کریں۔',
      'انورٹر Output سے Backup DB تک مکمل 2 تاریں (Phase اور Neutral دونوں) لے آئیں اور پرانے دیسی UPS کی سنگل وائر جمپر ختم کریں۔',
      'بائی پاس کے لیے 1-0-2 Break-Before-Make چینج اوور سوئچ لگائیں تاکہ WAPDA اور Solar Output ایک ساتھ کبھی نہ مل سکیں۔',
    ],
    safetyRuleUrdu: 'Back-feed نہ صرف انورٹر کا آؤٹ پٹ بورڈ جلا دیتا ہے بلکہ مین لائن پر کام کرنے والے الیکٹریشن کے لیے بھی جان لیوا ہے۔',
  },
  {
    id: 'ewf-hidden-heavy',
    titleUrdu: 'کچن ساکٹ یا واٹر موٹر پر انورٹر کا Overload ایرر (Error 07 / 51)',
    symptomUrdu: 'نارمل لوڈ پر سسٹم ٹھیک چلتا ہے مگر کچن ساکٹ یا پمپ لگاتے ہی انورٹر ٹرپ ہو جاتا ہے۔',
    rootCauseUrdu:
      'پرانے گھر کی وائرنگ میں کسی کچن ساکٹ، واش روم پاور پلگ یا موٹر کی تار غلطی سے نارمل پنکھے/لائٹس والے سرکٹ میں جڑی ہوئی ہے۔',
    fixSteps: [
      'Backup DB میں ہر سرکٹ کے بریکر کو باری باری بند کر کے پاور پلگ اور موٹر ٹیسٹ کریں کہ کون سا بریکر کس کمرے کو جا رہا ہے۔',
      'جس سرکٹ میں پاور پلگ یا موٹر شامل ہو، اگر ممکن ہو تو سوئچ بورڈ سے ساکٹ کی تار الگ کر کے قریبی ہیوی/AC لائن میں ڈالیں یا وہ پورا بریکر Smart Load / Grid بار پر منتقل کریں۔',
    ],
    safetyRuleUrdu: 'کچن، استری اور واٹر موٹر پر کم از کم 4mm² تار اور علیحدہ 20A بریکر لگانا آگ سے بچاؤ کے لیے ضروری ہے۔',
  },
  {
    id: 'ewf-dim-glow',
    titleUrdu: 'بیک اپ موڈ میں LED بلب مدہم جلنا یا ٹیسٹر پر کرنٹ آنا',
    symptomUrdu: 'سوئچ بند ہونے کے باوجود بلب ہلکا ٹمٹماتا ہے یا دونوں سوراخوں میں ٹیسٹر ہلکا جلتا ہے۔',
    rootCauseUrdu:
      'پرانے گھر میں ارتھنگ نہ ہونے یا Neutral-Earth بانڈنگ نہ ہونے سے انورٹر کا Neutral فلوٹ (Float) کر رہا ہے (N-to-E وولٹیج 40V–110V تک آ جانا)۔',
    fixSteps: [
      'انورٹر کی باڈی اور AC DB کے ارتھ بار کو معیاری < 2 اوہم ارتھ بور سے منسلک کریں۔',
      'انورٹر مینو میں چیک کریں کہ Auto Neutral-to-Earth Relay آن ہے (یا آف گرڈ انورٹر میں مینوئل N-E بانڈنگ صرف بیک اپ موڈ میں محفوظ طریقے سے ہو)۔',
      'اگر سوئچ میں Neutral کٹ رہی ہے (Phase کی جگہ سوئچ پر Neutral لگی ہو) تو سوئچ بورڈ میں Phase اور Neutral کی جگہ درست کریں۔',
    ],
    safetyRuleUrdu: 'یاد رکھیں: گھریلو سوئچ میں ہمیشہ Phase (Live) کٹنی چاہیے، Neutral نہیں — ورنہ بلب بند حالت میں بھی کرنٹ رہتا ہے۔',
  },
  {
    id: 'ewf-loose-neutral',
    titleUrdu: 'وولٹیج کا اچانک کم زیادہ ہونا اور جلا ہوا نیوٹرل لنک',
    symptomUrdu: 'ہیوی لوڈ چلنے پر گھر کی لائٹس تیز یا مدہم ہوتی ہیں اور مین DB سے چرچراہٹ کی آواز آتی ہے۔',
    rootCauseUrdu:
      'پرانے DB میں 4–5 نیوٹرل تاروں کو ایک ساتھ مروڑ کر چھوٹے پلاسٹک کنیکٹر یا اسکرو میں کسا گیا ہے جو کاربن آ کر گرم ہو چکا ہے۔',
    fixSteps: [
      'مین سپلائی بند کر کے تمام جلے ہوئے یا آکسیڈائزڈ تاروں کے سرے کاٹ کر نئی چمکدار کاپر تار نکالیں۔',
      'تاریں آپس میں مروڑنے کے بجائے ڈِن ریل کاپر نیوٹرل بس بار (Brass Neutral Link) لگائیں اور ہر تار پر فیریول/تھمبل لگا کر الگ الگ اسکرو سے کسیں۔',
    ],
    safetyRuleUrdu: 'تھری فیز گھر میں اگر کامن نیوٹرل ڈھیلی ہو جائے تو ایک فیز پر 350V+ آ کر گھر کے تمام آلات جل سکتے ہیں۔',
  },
];

export interface WireAmpacitySpec {
  id: string;
  metricSize: string;
  imperialSwg: string;
  maxAmps: number;
  maxWatts230V: string;
  dcUse48V: string;
  recommendedBreaker: string;
  primaryUseUrdu: string;
}

export interface BrandErrorCodeItem {
  id: string;
  brandGroup: 'voltronic' | 'deye' | 'ongrid';
  brandLabelUrdu: string;
  code: string;
  titleUrdu: string;
  meaningUrdu: string;
  meterTestUrdu: string;
  fixStepsUrdu: string[];
}

export interface BmsPinoutSpec {
  id: string;
  inverterBrand: string;
  batteryBrand: string;
  protocol: string;
  cableType: string;
  pinMapping: { pin: string; colorT568B: string; signal: string; note: string }[];
  dipSwitchRuleUrdu: string;
  warningUrdu: string;
}

export interface CityTiltSpec {
  id: string;
  cityUrdu: string;
  latitude: string;
  annualAngle: string;
  summerAngle: string;
  winterAngle: string;
  elevatedShedSafeAngle: string;
}

export interface SteelFabricationSpec {
  id: string;
  sectionNameUrdu: string;
  gaugeMm: string;
  maxSpanFt: string;
  weldingRodAmp: string;
  bestRoleUrdu: string;
}

export interface FieldTestingProcedure {
  id: string;
  titleUrdu: string;
  instrumentUrdu: string;
  targetReadingUrdu: string;
  stepsUrdu: string[];
  dangerNoteUrdu: string;
}

export interface PanelVocPreset {
  id: string;
  label: string;
  watts: number;
  voc: number;
  vmp: number;
  imp: number;
  isc: number;
  tempCoeffPctPerC: number;
  waferFormat: string;
  minMpptAmps: number;
  recommendedDcCable: string;
  dimensionMm: string;
  marketTierUrdu: string;
}

export interface PanelWattVoltStepRule {
  stepNumber: number;
  titleUrdu: string;
  ruleUrdu: string;
  formulaOrThreshold: string;
}

export interface PanelWattVoltGuideline {
  id: string;
  presetId: string;
  orderRank: number;
  wattClass: string;
  titleUrdu: string;
  cellFormatUrdu: string;
  vmpVocStc: string;
  coldVoc2C: string;
  impIscRange: string;
  minMpptAmpsUrdu: string;
  maxPanels150V: string;
  maxPanels500V: string;
  maxPanels1000V: string;
  dcCableAndBreaker: string;
  structureAndInstallRuleUrdu: string;
}

export const PANEL_VOC_PRESETS: PanelVocPreset[] = [
  {
    id: 'p550',
    label: '550W Mono PERC',
    watts: 550,
    voc: 49.8,
    vmp: 41.9,
    imp: 13.13,
    isc: 14.0,
    tempCoeffPctPerC: -0.28,
    waferFormat: '144 Cell · 182mm',
    minMpptAmps: 15,
    recommendedDcCable: '4 mm² (7/36)',
    dimensionMm: '2278 × 1134 mm',
    marketTierUrdu: 'پرانا معیار',
  },
  {
    id: 'p585',
    label: '585W N-Type TOPCon',
    watts: 585,
    voc: 51.4,
    vmp: 43.2,
    imp: 13.55,
    isc: 14.35,
    tempCoeffPctPerC: -0.25,
    waferFormat: '144 Cell · 182mm',
    minMpptAmps: 15,
    recommendedDcCable: '4 mm² / 6 mm²',
    dimensionMm: '2278 × 1134 mm',
    marketTierUrdu: 'معیاری گھریلو',
  },
  {
    id: 'p615',
    label: '615W N-Type Bifacial',
    watts: 615,
    voc: 52.6,
    vmp: 44.1,
    imp: 13.95,
    isc: 14.8,
    tempCoeffPctPerC: -0.25,
    waferFormat: '156 Cell · 182mm+',
    minMpptAmps: 16,
    recommendedDcCable: '4 mm² / 6 mm²',
    dimensionMm: '2382 × 1134 mm',
    marketTierUrdu: 'ہائی وولٹ رہائشی',
  },
  {
    id: 'p650',
    label: '650W N-Type 210mm',
    watts: 650,
    voc: 47.4,
    vmp: 39.8,
    imp: 16.33,
    isc: 17.3,
    tempCoeffPctPerC: -0.25,
    waferFormat: '132 Cell · 210mm G12',
    minMpptAmps: 18,
    recommendedDcCable: '6 mm² (7/44)',
    dimensionMm: '2384 × 1303 mm',
    marketTierUrdu: 'ہائی ایمپ کمرشل',
  },
  {
    id: 'p700',
    label: '700W N-Type HJT / 210mm',
    watts: 700,
    voc: 48.6,
    vmp: 40.8,
    imp: 17.16,
    isc: 18.2,
    tempCoeffPctPerC: -0.24,
    waferFormat: '132 Cell · 210mm G12',
    minMpptAmps: 20,
    recommendedDcCable: '6 mm² (7/44)',
    dimensionMm: '2384 × 1303 mm',
    marketTierUrdu: 'ہیوی N-Type',
  },
  {
    id: 'p725',
    label: '725W Ultra N-Type G12',
    watts: 725,
    voc: 49.4,
    vmp: 41.5,
    imp: 17.47,
    isc: 18.55,
    tempCoeffPctPerC: -0.24,
    waferFormat: '132 Cell · 210mm G12',
    minMpptAmps: 20,
    recommendedDcCable: '6 mm² (7/44)',
    dimensionMm: '2384 × 1303 mm',
    marketTierUrdu: 'انڈسٹریل گریڈ',
  },
  {
    id: 'p750',
    label: '750W+ Mega Bifacial G12',
    watts: 750,
    voc: 50.2,
    vmp: 42.2,
    imp: 17.78,
    isc: 18.9,
    tempCoeffPctPerC: -0.24,
    waferFormat: '132+ Cell · 210mm+',
    minMpptAmps: 22,
    recommendedDcCable: '6 mm² / 10 mm²',
    dimensionMm: '2384 × 1303+ mm',
    marketTierUrdu: 'میگا کمرشل',
  },
];

export const PANEL_WATT_VOLT_ORDERED_STEPS: PanelWattVoltStepRule[] = [
  {
    stepNumber: 1,
    titleUrdu: 'مرحلہ 1: واٹ کے لحاظ سے پینل فیملی پہچانیں (182mm بمقابلہ 210mm)',
    ruleUrdu:
      '585W تا 620W پینلز عام طور پر 182mm سیل کے ہوتے ہیں جن کا وولٹیج زیادہ (Voc ~51–53V) مگر کرنٹ کم (~13.5–14A) ہوتا ہے۔ جبکہ 650W سے 750W+ بڑے پینلز 210mm G12 سیل کے ہوتے ہیں جن کا Voc کم (~47–50V) مگر کرنٹ بہت زیادہ (~16.3–18.9A) ہوتا ہے۔',
    formulaOrThreshold: '585–620W: High-Voc | 650–750W+: High-Amp',
  },
  {
    stepNumber: 2,
    titleUrdu: 'مرحلہ 2: سردیوں کے زیادہ سے زیادہ وولٹیج (Cold Voc) کا حساب لگائیں',
    ruleUrdu:
      'سردیوں کی صبح (0°C تا 4°C) میں پینل کا Voc تقریباً 6% سے 8% بڑھ جاتا ہے۔ ہمیشہ انورٹر کی حد (مثلاً 450V، 500V یا 1000V) سے کم از کم 4% تا 6% محفوظ مارجن رکھیں۔ کم Voc والے 700W پینلز 500V MPPT پر 9 عدد تک لگ سکتے ہیں جبکہ 615W کے صرف 8 لگتے ہیں۔',
    formulaOrThreshold: 'Cold Voc = STC Voc × 1.06 تا 1.08',
  },
  {
    stepNumber: 3,
    titleUrdu: 'مرحلہ 3: انورٹر کی MPPT کرنٹ گنجائش (Amps) لازمی میچ کریں',
    ruleUrdu:
      'یہ فیلڈ کی سب سے بڑی غلطی ہے: اگر آپ پرانے 13A یا 15A والے MPPT انورٹر پر 700W یا 750W+ پینل (17.2A–18.9A Isc) لگائیں گے تو انورٹر فاضل کرنٹ کاٹ (Clip) دے گا اور 700W پینل صرف 550W جتنی بجلی بنائے گا! 650W–750W+ کے لیے ہمیشہ 18A–26A MPPT والا جدید انورٹر لیں۔',
    formulaOrThreshold: 'MPPT Rated Current ≥ Panel Isc (18A–22A+)',
  },
  {
    stepNumber: 4,
    titleUrdu: 'مرحلہ 4: واٹ بڑھنے کے ساتھ کیبل، بریکر اور چوڑے اسٹرکچر کا اصول',
    ruleUrdu:
      '650W سے 750W+ پینلز کی چوڑائی 1303mm (تقریباً 4.3 فٹ) اور وزن 32–38 کلوگرام ہوتا ہے۔ ان کے لیے 4mm² کے بجائے 6mm² ٹنڈ کاپر سولر کیبل، کم از کم 25A–32A DC MCB، اور 14-Gauge یا C-Channel اسٹرکچر میں اضافی مِڈ-اسپین سپورٹ و X-Bracing لازمی لگائیں۔',
    formulaOrThreshold: '6mm² DC Wire · 25A–32A MCB · 14G GI',
  },
];

export const PANEL_WATT_VOLT_GUIDELINES: PanelWattVoltGuideline[] = [
  {
    id: 'pw-585',
    presetId: 'p585',
    orderRank: 1,
    wattClass: '585W',
    titleUrdu: '585W N-Type TOPCon (معیاری گھریلو پینل)',
    cellFormatUrdu: '144 Half-Cell (182mm)',
    vmpVocStc: 'Vmp 43.2V / Voc 51.4V',
    coldVoc2C: '~54.4V فی پینل (2°C)',
    impIscRange: 'Imp 13.55A / Isc 14.35A',
    minMpptAmpsUrdu: '15A+ MPPT (تقریباً تمام جدید و پرانے انورٹرز سے مطابقت)',
    maxPanels150V: '2 پینلز (109V)',
    maxPanels500V: '8 پینلز (435V سردی)',
    maxPanels1000V: '17 پینلز (925V)',
    dcCableAndBreaker: '4mm² یا 6mm² DC · 20A/25A DC MCB',
    structureAndInstallRuleUrdu:
      'گھریلو 1kW–10kW اور پرانے 15A MPPT انورٹرز کے لیے سب سے متوازن انتخاب؛ ہلکا وزن (~28 kg) اور معیاری L2 اسٹرکچر پر آسانی سے فٹ آتا ہے۔',
  },
  {
    id: 'pw-615',
    presetId: 'p615',
    orderRank: 2,
    wattClass: '605W–620W',
    titleUrdu: '615W N-Type Bifacial (ہائی وولٹیج کلاس)',
    cellFormatUrdu: '156 Half-Cell (182mm+)',
    vmpVocStc: 'Vmp 44.1V / Voc 52.6V',
    coldVoc2C: '~55.6V فی پینل (2°C)',
    impIscRange: 'Imp 13.95A / Isc 14.80A',
    minMpptAmpsUrdu: '16A+ MPPT (اسٹرنگ میں کم ایمپیئر مگر زیادہ وولٹیج)',
    maxPanels150V: '2 پینلز (111V)',
    maxPanels500V: '8 پینلز (445V — 9 نہ لگائیں!)',
    maxPanels1000V: '16 پینلز (890V)',
    dcCableAndBreaker: '4mm² (<15m) یا 6mm² · 25A DC MCB',
    structureAndInstallRuleUrdu:
      'چونکہ اس کا Voc سب سے زیادہ (52.6V+) ہوتا ہے، اس لیے 450V انورٹر پر 7 سے زیادہ اور 500V انورٹر پر 8 سے زیادہ پینل ہرگز سیریز نہ کریں۔',
  },
  {
    id: 'pw-650',
    presetId: 'p650',
    orderRank: 3,
    wattClass: '650W–660W',
    titleUrdu: '650W N-Type G12R / 210mm (درمیانی کمرشل)',
    cellFormatUrdu: '132 Half-Cell (210mm ویفر)',
    vmpVocStc: 'Vmp 39.8V / Voc 47.4V',
    coldVoc2C: '~50.1V فی پینل (2°C)',
    impIscRange: 'Imp 16.33A / Isc 17.30A',
    minMpptAmpsUrdu: '18A سے 20A+ فی MPPT چینل درکار',
    maxPanels150V: '2 پینلز (100V)',
    maxPanels500V: '9 پینلز (451V محفوظ)',
    maxPanels1000V: '18 پینلز (902V)',
    dcCableAndBreaker: '6mm² ٹنڈ کاپر لازمی · 25A/32A DC MCB',
    structureAndInstallRuleUrdu:
      'کم Voc کی وجہ سے 500V MPPT پر 9 پینل باآسانی لگ جاتے ہیں (تقریباً 5.85kW سنگل اسٹرنگ)، مگر پرانے 13A انورٹر پر پاور کلپنگ سے بچنے کے لیے 18A+ MPPT لازمی ہے۔',
  },
  {
    id: 'pw-700',
    presetId: 'p700',
    orderRank: 4,
    wattClass: '700W',
    titleUrdu: '700W N-Type TOPCon / HJT (بڑا مارکیٹ پینل)',
    cellFormatUrdu: '132 Half-Cell (210mm G12)',
    vmpVocStc: 'Vmp 40.8V / Voc 48.6V',
    coldVoc2C: '~51.3V فی پینل (2°C)',
    impIscRange: 'Imp 17.16A / Isc 18.20A',
    minMpptAmpsUrdu: '20A تا 26A فی MPPT (پینل متوازی ہرگز نہ جوڑیں اگر MPPT < 36A ہو)',
    maxPanels150V: '2 پینلز (103V)',
    maxPanels500V: '9 پینلز (462V — 6.3kW ایک اسٹرنگ!)',
    maxPanels1000V: '18 پینلز (923V)',
    dcCableAndBreaker: '6mm² (7/44) ٹنڈ کاپر · 32A DC MCB + 1000V SPD',
    structureAndInstallRuleUrdu:
      'کم چھت جگہ میں زیادہ واٹ دیتا ہے؛ مگر دو 700W اسٹرنگز کو ایک 25A MPPT پر متوازی (Parallel) نہ جوڑیں ورنہ کرنٹ 34A ہو کر انورٹر اوورکرنٹ کرے گا۔ ہیوی 14G/C-Channel ریلز استعمال کریں۔',
  },
  {
    id: 'pw-750',
    presetId: 'p725',
    orderRank: 5,
    wattClass: '720W–750W+',
    titleUrdu: '725W تا 750W+ میگا بائی فیشل G12 (سپر ہائی پاور)',
    cellFormatUrdu: '132+ Half-Cell (210mm+ G12 میگا ویفر)',
    vmpVocStc: 'Vmp 41.5–42.2V / Voc 49.4–50.2V',
    coldVoc2C: '~52.1V–53.0V فی پینل (2°C)',
    impIscRange: 'Imp 17.5–17.8A / Isc 18.5–19.0A',
    minMpptAmpsUrdu: '22A تا 30A MPPT (سنگل اسٹرنگ فی MPPT لازمی)',
    maxPanels150V: '2 پینلز (106V)',
    maxPanels500V: '8 سے 9 پینلز (8 محفوظ: 424V)',
    maxPanels1000V: '17 سے 18 پینلز (900V–954V)',
    dcCableAndBreaker: '6mm² (<25m) یا 10mm² (>25m) · 32A DC MCB / 25A فیوز',
    structureAndInstallRuleUrdu:
      'بائی فیشل بیک سائیڈ گین (10%–20%) کے ساتھ ایک پینل سے کرنٹ 20A+ تک جا سکتا ہے؛ 2 انچ اونچے اسٹرکچر پر سفید رفلیکٹیو فرش اور ہر پینل کے لیے 6 بولٹنگ پوائنٹس (3 ریلز) استعمال کریں۔',
  },
];

export const WIRE_AMPACITY_TABLE: WireAmpacitySpec[] = [
  {
    id: 'w-1.5',
    metricSize: '1.5 mm²',
    imperialSwg: '3/29 (پرانا 3/029)',
    maxAmps: 14,
    maxWatts230V: '2,800W',
    dcUse48V: 'صرف کنٹرول / CT سگنل',
    recommendedBreaker: '10A AC MCB',
    primaryUseUrdu: 'کمروں کی ایل ای ڈی لائٹس اور چھت کے پنکھوں کے پوائنٹ',
  },
  {
    id: 'w-2.5',
    metricSize: '2.5 mm²',
    imperialSwg: '7/29 (یا 7/029)',
    maxAmps: 21,
    maxWatts230V: '4,200W',
    dcUse48V: '1kW سولر شارٹ رن (<10m)',
    recommendedBreaker: '16A AC MCB',
    primaryUseUrdu: 'کمروں کے نارمل ساکٹ، فریج، 1kW–2kW بیک اپ سرکٹ',
  },
  {
    id: 'w-4',
    metricSize: '4.0 mm²',
    imperialSwg: '7/36 (سولر DC معیاری)',
    maxAmps: 30,
    maxWatts230V: '6,000W',
    dcUse48V: 'DC اسٹرنگ (18A تک)',
    recommendedBreaker: '20A–25A AC / 25A–32A DC',
    primaryUseUrdu: '1.5 ٹن انورٹر AC، واٹر موٹر، استری، اور 1–5kW سولر DC تار',
  },
  {
    id: 'w-6',
    metricSize: '6.0 mm²',
    imperialSwg: '7/44 (ٹنڈ کاپر سولر)',
    maxAmps: 40,
    maxWatts230V: '8,200W',
    dcUse48V: 'طویل DC اسٹرنگ و 6mm² ارتھ',
    recommendedBreaker: '32A AC / 32A DC MCB',
    primaryUseUrdu: '5kW–20kW DC اسٹرنگز، لمبا فاصلہ (>20m)، مین DB ارتھنگ لنک',
  },
  {
    id: 'w-10',
    metricSize: '10.0 mm²',
    imperialSwg: '7/52 یا 7/64',
    maxAmps: 56,
    maxWatts230V: '11,500W (1Ø) / 34kW (3Ø)',
    dcUse48V: '3kW 48V بیٹری شارٹ (<1m)',
    recommendedBreaker: '40A–50A MCB',
    primaryUseUrdu: '6kW–8kW سنگل فیز AC انورٹر فیڈ اور 10kW–12kW تھری فیز کیبل',
  },
  {
    id: 'w-16',
    metricSize: '16.0 mm²',
    imperialSwg: '19/44 (بھاری کاپر)',
    maxAmps: 76,
    maxWatts230V: '15,500W (1Ø) / 46kW (3Ø)',
    dcUse48V: '12V–24V 2kW بیٹری تار',
    recommendedBreaker: '63A MCB / MCCB',
    primaryUseUrdu: '15kW تھری فیز AC کیبل، مین لیسکو/واپڈا فیڈ اور لائٹننگ اریسٹر',
  },
  {
    id: 'w-25',
    metricSize: '25.0 mm²',
    imperialSwg: '19/52',
    maxAmps: 100,
    maxWatts230V: '20kW+ (3Ø کمرشل)',
    dcUse48V: '24V 3kW–4kW بیٹری تار',
    recommendedBreaker: '80A–100A MCCB',
    primaryUseUrdu: '20kW تھری فیز مین AC کیبل اور 24V بیٹری بینک جمپر',
  },
  {
    id: 'w-35',
    metricSize: '35.0 mm²',
    imperialSwg: '19/64 (بیٹری ہیوی کیبل)',
    maxAmps: 130,
    maxWatts230V: 'کمرشل مین فیڈ',
    dcUse48V: '48V 5kW–6kW بیٹری بینک',
    recommendedBreaker: '125A–160A DC MCCB',
    primaryUseUrdu: '5kW–8kW ہائبرڈ بیٹری تار اور ٹیوبلر سیریز لنکس (مع ہائیڈرولک لگ)',
  },
  {
    id: 'w-50',
    metricSize: '50.0 mm²',
    imperialSwg: '19/83 (فلیگ شپ DC بیٹری)',
    maxAmps: 170,
    maxWatts230V: 'مین ٹرانسفارمر / بڑا لوڈ',
    dcUse48V: '48V 8kW–12kW ہائبرڈ بیٹری',
    recommendedBreaker: '200A–250A DC MCCB',
    primaryUseUrdu: '8kW–12kW ہائبرڈ لیتھیم/ٹیوبلر بیٹری بس بار اور متوازی لنکس',
  },
];

export const MULTI_BRAND_ERROR_CODES: BrandErrorCodeItem[] = [
  // Voltronic / Inverex / Crown / Fronus / Tesla
  {
    id: 'err-v01',
    brandGroup: 'voltronic',
    brandLabelUrdu: 'Voltronic / Inverex / Fronus',
    code: 'Error 01 / F01',
    titleUrdu: 'کولنگ فین جام یا لاک (Fan Locked)',
    meaningUrdu: 'انورٹر کے نیچے یا اندر لگا کوئی پنکھا مٹی، مکڑی یا بیرنگ خراب ہونے سے بند ہے یا سست چل رہا ہے۔',
    meterTestUrdu: 'انورٹر بند کر کے ہاتھ سے پنکھا گھما کر دیکھیں کہ فری گھومتا ہے یا جام ہے؛ 12V سپلائی پر پنکھا چیک کریں۔',
    fixStepsUrdu: [
      'بلوئر سے تمام دھول صاف کریں اور پنکھے کا گرپ کنیکٹر بورڈ پر دوبارہ لگائیں۔',
      'اگر پنکھا جام یا جل چکا ہو تو اصل 3-وائر یا 4-وائر (RPM سینسر والا) نیا کولنگ فین لگائیں؛ 2-وائر سستا فین لگانے سے Error 01 دوبارہ آتا ہے۔',
    ],
  },
  {
    id: 'err-v02',
    brandGroup: 'voltronic',
    brandLabelUrdu: 'Voltronic / Inverex / Fronus',
    code: 'Error 02 / F02',
    titleUrdu: 'اندرونی ہیٹ سنک گرم ہونا (Over Temperature)',
    meaningUrdu: 'انورٹر کا درجہ حرارت 85°C–95°C سے بڑھ گیا ہے جس سے IGBT یا ٹرانسفارمر محفوظ رکھنے کو بند ہو گیا۔',
    meterTestUrdu: 'تھرمل میٹر سے انورٹر باڈی اور کمرے کا درجہ حرارت دیکھیں؛ آؤٹ پٹ ایمپیئر چیک کریں۔',
    fixStepsUrdu: [
      'نیچے لگے ڈسٹ فلٹرز کھول کر دھوئیں اور خشک کر کے لگائیں۔',
      'یقینی بنائیں کہ انورٹر کے اوپر، نیچے اور سائیڈوں پر کم از کم 15 انچ کھلی جگہ ہے۔ کچن یا تنگ الماری سے انورٹر باہر منتقل کریں۔',
    ],
  },
  {
    id: 'err-v03',
    brandGroup: 'voltronic',
    brandLabelUrdu: 'Voltronic / Inverex / Fronus',
    code: 'Error 03 / 04',
    titleUrdu: 'بیٹری اوور وولٹیج (03) یا لو بیٹری (04)',
    meaningUrdu: '03: بیٹری وولٹیج حد سے زیادہ (48V پر >62V)۔ 04: بیٹری بالکل خالی (48V پر <44V)۔',
    meterTestUrdu: 'بیٹری ٹرمینلز پر سیدھا DC وولٹیج ناپیں اور ہر 12V بیٹری کا الگ الگ وولٹیج چیک کریں۔',
    fixStepsUrdu: [
      'Error 03 میں پروگرام P26/P27 چیک کریں کہ کہیں 12V/24V سیٹنگ میں غلط ہائی وولٹیج یا 48V پر 63V تو سیٹ نہیں۔ لیتھیم BMS ٹرپ ہو تو بھی چارجنگ spike سے Error 03 آتا ہے۔',
      'Error 04 میں لوڈ کم کر کے بیٹری کو واپڈا/سولر سے فل چارج ہونے دیں؛ اگر 1 بیٹری فوراً گرے تو وہ سیل خراب ہے۔',
    ],
  },
  {
    id: 'err-v05',
    brandGroup: 'voltronic',
    brandLabelUrdu: 'Voltronic / Inverex / Fronus',
    code: 'Error 05 / 51',
    titleUrdu: 'آؤٹ پٹ شارٹ سرکٹ (05) یا کرنٹ سرج (51)',
    meaningUrdu: 'گھر کی وائرنگ میں فیز-نیوٹرل شارٹ ہے، یا موٹر/کمپریسر شروع ہوتے وقت اچانک بہت زیادہ کرنٹ لے رہا ہے۔',
    meterTestUrdu: 'انورٹر کا AC Output بریکر آف کر کے گھر کے آؤٹ پٹ تاروں پر ملٹی میٹر سے Resistance (Ω) چیک کریں۔',
    fixStepsUrdu: [
      'اگر آؤٹ پٹ بریکر گرانے پر انورٹر نارمل آن ہو جائے تو خرابی گھر کی وائرنگ یا کسی آلے میں ہے، انورٹر میں نہیں۔',
      'بیک اپ بس بار سے تمام کمرے ایک ایک کر کے آن کریں؛ واٹر موٹر، فریج یا خراب چوک والا کمرہ الگ کر کے مرمت کریں۔',
    ],
  },
  {
    id: 'err-v08',
    brandGroup: 'voltronic',
    brandLabelUrdu: 'Voltronic / Inverex / Fronus',
    code: 'Error 08 / 09 / 52',
    titleUrdu: 'اندرونی DC بس وولٹیج فالٹ (Bus High / Soft Start Fail)',
    meaningUrdu: 'اندرونی 400V DC بس کپیسیٹر یا IGBT/DC-DC بورڈ میں وولٹیج یا تو بہت زیادہ ہیں (08) یا بوٹ ہی نہیں ہو رہے (09/52)۔',
    meterTestUrdu: 'تمام PV اور Grid بند کر کے صرف بیٹری پر انورٹر آن کریں؛ اگر پھر بھی Error 09 آئے تو ہارڈویئر فالٹ ہے۔',
    fixStepsUrdu: [
      'سب سے پہلے PV اور AC بریکرز بند کر کے انورٹر کو مکمل 10 منٹ ڈسچارج ہونے دیں اور صرف بیٹری سے اسٹارٹ کر کے دیکھیں۔',
      'Error 08 اگر PV آن کرنے پر آئے تو اسٹرنگ Voc کم کریں؛ اگر صرف بیٹری پر Error 09/52 مستقل آئے تو اندرونی DC-DC IGBT/Bus کپیسیٹر ورکشاپ میں تبدیل کروائیں۔',
    ],
  },
  {
    id: 'err-v55',
    brandGroup: 'voltronic',
    brandLabelUrdu: 'Voltronic / Inverex / Fronus',
    code: 'Error 55 / 57',
    titleUrdu: 'AC آؤٹ پٹ میں DC وولٹیج یا کرنٹ سینسر خرابی',
    meaningUrdu: 'آؤٹ پٹ سائن ویو میں DC لیکیج آ گئی ہے یا اندرونی کرنٹ سینسر (CT/Hall Sensor) کی ریڈنگ غلط ہے۔',
    meterTestUrdu: 'ملٹی میٹر کو DC وولٹ پر رکھ کر AC آؤٹ پٹ چیک کریں (نارمل 0V DC ہونا چاہیے)۔',
    fixStepsUrdu: [
      'گھر کے کسی آلے (جیسے سستا ڈمر، ہیئر ڈرائر یا ہیٹر ڈائیوڈ) کی وجہ سے ہاف ویو لوڈ پڑنے پر بھی Error 55 آتا ہے — پہلے آؤٹ پٹ بریکر بند کر کے ٹیسٹ کریں۔',
      'اگر بغیر لوڈ کے Error 55 برقرار رہے تو انورٹر کے H-Bridge IGBT یا کرنٹ سینسر کی مرمت ضروری ہے۔',
    ],
  },
  {
    id: 'err-v61',
    brandGroup: 'voltronic',
    brandLabelUrdu: 'Voltronic / Inverex / Fronus',
    code: 'Error 61 / 60 / 69',
    titleUrdu: 'لیتھیم BMS کمیونیکیشن منقطع (BMS Comm Fail)',
    meaningUrdu: 'انورٹر کو لیتھیم بیٹری کے BMS سے CAN یا RS485 سگنل نہیں مل رہا۔',
    meterTestUrdu: 'RJ45 کیبل کی کنٹینیوٹی اور پِن آؤٹ چیک کریں؛ بیٹری پر RS485 بمقابلہ CAN پورٹ تصدیق کریں۔',
    fixStepsUrdu: [
      'عام انٹرنیٹ پیچ کیبل کی جگہ اس انورٹر/بیٹری کے مطابق درست Pin 3-5 / 4-5 کیبل استعمال کریں۔',
      'انورٹر مینو P05 میں درست پروٹوکول (PYL / LiB / LFP) منتخب کریں اور ماسٹر بیٹری کا DIP سوئچ Addr 1 پر رکھیں۔',
    ],
  },
  // Deye / Nitrox / SunSynk / Solis
  {
    id: 'err-d18',
    brandGroup: 'deye',
    brandLabelUrdu: 'Deye / Nitrox / SunSynk',
    code: 'F18 / F20',
    titleUrdu: 'AC یا DC اوور کرنٹ ہارڈویئر پروٹیکشن',
    meaningUrdu: 'اچانک بہت تیز سرج کرنٹ آنے یا اندرونی شارٹ ہونے پر سسٹم نے خود کو لاک کیا۔',
    meterTestUrdu: 'AC ان پٹ، بیک اپ آؤٹ پٹ اور PV اسٹرنگز الگ کر کے ایک ایک پورٹ کی شارٹ/لیکیج ٹیسٹ کریں۔',
    fixStepsUrdu: [
      'انورٹر کو مکمل پاور ڈاؤن (PV + Grid + Battery سب OFF) کر کے 5 منٹ بعد ری اسٹارٹ کریں۔',
      'بیک اپ پورٹ پر کسی خراب موٹر، کچن ہیوی لوڈ یا ڈبل فیز بیک فیڈ کی جانچ کریں؛ اگر خالی حالت میں F18/F20 رہے تو سروس سینٹر بھیجیں۔',
    ],
  },
  {
    id: 'err-d24',
    brandGroup: 'deye',
    brandLabelUrdu: 'Deye / Nitrox / SunSynk',
    code: 'F24 (DC Insulation)',
    titleUrdu: 'سولر پینل ارتھ لیکیج / انسولیشن فالٹ',
    meaningUrdu: 'چھت پر کسی PV+ یا PV- تار کی انسولیشن کٹ کر لوہے کے فریم سے چھو رہی ہے یا MC4 میں بارش کا پانی بھر گیا ہے۔',
    meterTestUrdu: 'DC بریکر آف کر کے ملٹی میٹر سے (PV+ تا Earth) اور (PV- تا Earth) وولٹیج ناپیں؛ اگر مستقل >50V یا میگر <1MΩ ہو تو فالٹ ہے۔',
    fixStepsUrdu: [
      'ایک وقت میں صرف ایک اسٹرنگ لگا کر پتہ چلائیں کہ خرابی PV1 میں ہے یا PV2 میں۔',
      'چھت پر جا کر پینلز کے نیچے تمام MC4 کنیکٹرز اور گیلی/دبی ہوئی تاروں کا معائنہ کریں اور پانی میں ڈوبے کنیکٹر بدلیں۔',
    ],
  },
  {
    id: 'err-d56',
    brandGroup: 'deye',
    brandLabelUrdu: 'Deye / Nitrox / SunSynk',
    code: 'F56 (DC Bus Low)',
    titleUrdu: 'بیٹری وولٹیج یا DC بس بہت کم (BMS Cutoff)',
    meaningUrdu: 'زیادہ تر لیتھیم بیٹری مکمل خالی ہونے یا ہائی کرنٹ ڈسچارج پر خود کو بند کر دیتی ہے اور انورٹر F56 دکھاتا ہے۔',
    meterTestUrdu: 'انورٹر کے بیٹری ٹرمینلز پر DC وولٹیج چیک کریں (اگر 0V آئیں تو لیتھیم BMS نے آؤٹ پٹ بند کیا ہوا ہے)۔',
    fixStepsUrdu: [
      'لیتھیم بیٹری کا پاور بٹن ری سیٹ کریں اور انورٹر میں "Activate Battery / Wake-up" یا گرڈ چارجنگ چالو کریں۔',
      'مستقبل میں F56 سے بچنے کے لیے انورٹر میں Low Batt Shutdown 15%–20% پر سیٹ کریں تاکہ BMS پہلے کٹ آف نہ کرے۔',
    ],
  },
  {
    id: 'err-dct',
    brandGroup: 'deye',
    brandLabelUrdu: 'Deye / Nitrox / SunSynk',
    code: 'W01 / CT Reverse',
    titleUrdu: 'غلط CT ریڈنگ / منفی لوڈ (CT Polarity Error)',
    meaningUrdu: 'ڈسپلے پر گھر کا لوڈ منفی (-) دکھائی دیتا ہے یا بیٹری سولر سے چارج ہونے کے بجائے الٹا گرڈ کو جا رہی ہے۔',
    meterTestUrdu: 'اسکرین پر CT Watts دیکھیں؛ بھاری لوڈ (مثلاً استری 1000W) آن کر کے دیکھیں کہ Grid ریڈنگ مثبت +1000W بڑھتی ہے یا منفی -1000W۔',
    fixStepsUrdu: [
      'CT کوائل پر بنا تیر (Arrow -> Inverter یا Grid مینوئل کے مطابق) الٹی سمت میں لگا ہے — کوائل کھول کر پلٹ دیں۔',
      'تھری فیز میں L1 CT کو L1 تار پر، L2 کو L2 اور L3 کو L3 پر ہی لگائیں (فیز مکس ہونے سے ریڈنگ غلط آتی ہے)۔',
    ],
  },
  // On-Grid (Growatt, Huawei, Sungrow, Solis, GoodWe)
  {
    id: 'err-og-grid',
    brandGroup: 'ongrid',
    brandLabelUrdu: 'Growatt / Huawei / Sungrow / Solis',
    code: 'Grid OV / AC V Outrange',
    titleUrdu: 'واپڈا وولٹیج بہت زیادہ یا کم (Grid Over/Under Voltage)',
    meaningUrdu: 'گرڈ کا فیز وولٹیج 255V–265V سے اوپر یا 180V سے نیچے چلا گیا ہے، جس پر آن گرڈ انورٹر خودکار ایکسپورٹ روک دیتا ہے۔',
    meterTestUrdu: 'انورٹر کے AC ٹرمینل اور مین DB دونوں پر L-to-N وولٹیج ناپیں؛ اگر انورٹر پر 258V اور مین پر 245V ہو تو AC تار پتلی ہے۔',
    fixStepsUrdu: [
      'پہلے کنفرم کریں کہ AC کیبل کا گیج مناسب ہے (10kW پر 10mm²، 15–20kW پر 16–25mm²) کیونکہ پتلی تار پر Voltage Rise بہت ہوتا ہے۔',
      'اگر واپڈا ٹرانسفارمر خود 255V+ دے رہا ہے تو انورٹر Grid Code میں Upper Voltage Limit کو محفوظ حد (260V–264V) تک ایڈجسٹ کریں یا فیز بدلیں۔',
    ],
  },
  {
    id: 'err-og-arc',
    brandGroup: 'ongrid',
    brandLabelUrdu: 'Growatt / Huawei / Sungrow / Solis',
    code: 'AFCI / Arc Fault',
    titleUrdu: 'DC اسٹرنگ میں چنگاری یا ڈھیلا جوڑ (DC Arc Detected)',
    meaningUrdu: 'چھت پر کسی MC4 کنیکٹر، سولر پینل جنکشن باکس یا DC بریکر میں ڈھیلا جوڑ گرم ہو کر اندرونی اسپارکنگ کر رہا ہے۔',
    meterTestUrdu: 'تھرمو گن سے تمام MC4 کنیکٹرز اور DC DB ٹرمینلز کا درجہ حرارت چیک کریں؛ اسٹرنگ کرنٹ کا موازنہ کریں۔',
    fixStepsUrdu: [
      'فوراً DC آئسولیٹر بند کریں اور ایک ایک کر کے پینل کے MC4 کنیکٹرز کھول کر دیکھیں؛ جو اندر سے کالا یا پگھلا ہو اسے نیا اصل MC4 لگائیں۔',
      'انورٹر کے اندر لگنے والے MC4 پلگز بھی چیک کریں کہ تار پوری اندر کریمپ ہے یا نہیں۔',
    ],
  },
  {
    id: 'err-og-relay',
    brandGroup: 'ongrid',
    brandLabelUrdu: 'Growatt / Huawei / Sungrow / Solis',
    code: 'Relay Check Fail / Island',
    titleUrdu: 'گرڈ ریلے فالٹ یا نیوٹرل تا ارتھ زیادہ وولٹیج',
    meaningUrdu: 'انورٹر کی اندرونی AC ریلے چپک گئی ہے یا Neutral-to-Earth وولٹیج 15V–50V تک جا پہنچا ہے۔',
    meterTestUrdu: 'انورٹر AC کنیکٹر پر Neutral اور Earth کے درمیان AC وولٹیج ناپیں (< 2V ہونا ضروری ہے)۔',
    fixStepsUrdu: [
      'زیادہ تر کیسز میں ارتھنگ نہ ہونے یا مین DB میں نیوٹرل لوز ہونے پر آن گرڈ انورٹر "Relay Fault / PE Fault" دیتا ہے؛ پہلے ارتھ راڈ چیک کریں۔',
      'اگر N-to-E وولٹیج 0.5V سے کم ہیں پھر بھی Relay Check Fail آئے تو انورٹر ریلے بورڈ کی مرمت کروائیں۔',
    ],
  },
];

export const BMS_PINOUT_GUIDES: BmsPinoutSpec[] = [
  {
    id: 'bms-deye-lfp',
    inverterBrand: 'Deye / Nitrox / SunSynk / Solis',
    batteryBrand: 'Pylontech / Dyness / Narada / FoxESS / Shoto (CAN)',
    protocol: 'CAN Bus (500kbps) · Protocol 00 / Lithium Mode',
    cableType: 'سیدھی T568B CAT5e/CAT6 کیبل (PIN 4 و 5 اہم ہیں)',
    pinMapping: [
      { pin: 'Pin 4', colorT568B: 'نیلا (Blue)', signal: 'CAN-H', note: 'لازمی جڑا ہو (Data High)' },
      { pin: 'Pin 5', colorT568B: 'نیلا-سفید (Blue/White)', signal: 'CAN-L', note: 'لازمی جڑا ہو (Data Low)' },
      { pin: 'Pin 2 / 6', colorT568B: 'نارنجی / سبز', signal: 'GND', note: 'کچھ ماڈلز میں مشترکہ گراؤنڈ' },
      { pin: 'Pin 1, 3, 7, 8', colorT568B: 'خالی رکھیں (No Connect)', signal: 'RS485 / NC', note: 'اگر کنفلکٹ آئے تو یہ تاریں کاٹ دیں!' },
    ],
    dipSwitchRuleUrdu: 'ماسٹر بیٹری (جو انورٹر سے جڑی ہے) کا Address = 1، دوسری بیٹری = 2۔ آخری بیٹری پر 120Ω Termination ON رکھیں۔',
    warningUrdu: 'اگر عام مکمل 8-تار والی LAN کیبل لگانے سے Error آئے تو صرف Pin 4 اور Pin 5 جوڑ کر باقی 6 تاریں کٹی ہوئی کیبل بنائیں — فوراً BMS کنیکٹ ہو جائے گا۔',
  },
  {
    id: 'bms-voltronic-lfp',
    inverterBrand: 'Inverex (Nitrox/Veyron) / Voltronic / Fronus / Tesla',
    batteryBrand: 'Pylontech / Narada / Sacred Sun (RS485)',
    protocol: 'RS485 (9600bps) · Program 05 = PYL / LiB',
    cableType: 'خصوصی کراس/کسٹم پِن کیبل (عام سیدھی LAN کیبل کام نہیں کرتی!)',
    pinMapping: [
      { pin: 'Inverter Pin 3 ↔ Batt Pin 8', colorT568B: 'سبز-سفید ↔ بھورا', signal: 'RS485-B', note: 'Voltronic میں Pin 3 و 5 مین ہیں' },
      { pin: 'Inverter Pin 5 ↔ Batt Pin 7', colorT568B: 'نیلا-سفید ↔ بھورا-سفید', signal: 'RS485-A', note: 'کراس کنکشن لازمی چیک کریں' },
      { pin: 'Inverter Pin 8 ↔ Batt Pin 6', colorT568B: 'بھورا ↔ سبز', signal: 'GND / Ref', note: 'سگنل اسٹیبلٹی کے لیے' },
    ],
    dipSwitchRuleUrdu: 'انورٹر مینو P05 میں PYL منتخب کر کے انورٹر کو ایک بار پاور آف کر کے دوبارہ آن (Reboot) کریں۔',
    warningUrdu: 'بیٹری کے ساتھ ڈبے میں آنے والی اصل BMS کیبل کبھی ضائع نہ کریں اور غلطی سے بیٹری کے Link Port کو Inverter BMS Port میں نہ لگائیں۔',
  },
];

export const CITY_TILT_ANGLES: CityTiltSpec[] = [
  { id: 'c-khi', cityUrdu: 'کراچی / حیدرآباد / ٹھٹھہ', latitude: '24.8° N', annualAngle: '22° – 25°', summerAngle: '12° – 15°', winterAngle: '35° – 38°', elevatedShedSafeAngle: '12° – 16° (تیز سمندری ہوا)' },
  { id: 'c-mux', cityUrdu: 'ملتان / بہاولپور / سکھر', latitude: '30.2° N', annualAngle: '27° – 30°', summerAngle: '16° – 20°', winterAngle: '40° – 42°', elevatedShedSafeAngle: '15° – 18°' },
  { id: 'c-qta', cityUrdu: 'کوئٹہ / ژوب / قلات', latitude: '30.1° N', annualAngle: '28° – 30°', summerAngle: '16° – 20°', winterAngle: '42° – 45°', elevatedShedSafeAngle: '14° – 18° (برف و آندھی)' },
  { id: 'c-lhe', cityUrdu: 'لاہور / فیصل آباد / ساہیوال', latitude: '31.5° N', annualAngle: '28° – 31°', summerAngle: '16° – 20°', winterAngle: '42° – 45°', elevatedShedSafeAngle: '15° – 20°' },
  { id: 'c-skt', cityUrdu: 'سیالکوٹ / گوجرانوالہ / گجرات', latitude: '32.5° N', annualAngle: '30° – 32°', summerAngle: '18° – 22°', winterAngle: '43° – 46°', elevatedShedSafeAngle: '16° – 20°' },
  { id: 'c-isb', cityUrdu: 'اسلام آباد / راولپنڈی / جہلم', latitude: '33.6° N', annualAngle: '30° – 33°', summerAngle: '18° – 22°', winterAngle: '45° – 48°', elevatedShedSafeAngle: '15° – 20°' },
  { id: 'c-pew', cityUrdu: 'پشاور / مردان / نوشہرہ / کوہاٹ', latitude: '34.0° N', annualAngle: '31° – 34°', summerAngle: '18° – 22°', winterAngle: '45° – 48°', elevatedShedSafeAngle: '15° – 20°' },
  { id: 'c-glt', cityUrdu: 'ایبٹ آباد / سوات / گلگت', latitude: '35.0° N', annualAngle: '32° – 35°', summerAngle: '20° – 24°', winterAngle: '48° – 50°', elevatedShedSafeAngle: '18° – 22° (برف پھسلنے کے لیے)' },
];

export const STEEL_FABRICATION_SPECS: SteelFabricationSpec[] = [
  {
    id: 'st-hbeam',
    sectionNameUrdu: 'H-Beam / I-Beam (4×4 یا 5×3 انچ)',
    gaugeMm: 'Web 5mm · Flange 7mm',
    maxSpanFt: '12 تا 16 فٹ بغیر درمیانی ستون',
    weldingRodAmp: 'E6013 10# راڈ (115A–135A)',
    bestRoleUrdu: 'بڑے کمرشل شیڈز اور کار پارکنگ کے مین ستون و شہتیر',
  },
  {
    id: 'st-boxpipe',
    sectionNameUrdu: 'GI اسکوائر باکس پائپ (3×3 انچ)',
    gaugeMm: '12G (2.5mm) یا 11G (3.0mm)',
    maxSpanFt: '8 تا 10 فٹ کالم فاصلہ',
    weldingRodAmp: 'E6013 12# راڈ (80A–95A)',
    bestRoleUrdu: 'گھریلو ایلیویٹڈ شیڈ کے ستون (مضبوط، ہلکا اور پینٹ/زنگ سے محفوظ)',
  },
  {
    id: 'st-cchannel',
    sectionNameUrdu: 'GI C-Channel (4×2 انچ / 3×1.5 انچ)',
    gaugeMm: '14G (2.0mm) یا 12G (2.5mm)',
    maxSpanFt: '8 تا 11 فٹ بطور رافٹر',
    weldingRodAmp: 'E6013 12# راڈ (75A–90A)',
    bestRoleUrdu: 'مین رافٹرز (شہتیر) اور بھاری پینل ریلز کے لیے سب سے کم خرچ انتخاب',
  },
  {
    id: 'st-uchannel',
    sectionNameUrdu: 'U-Channel / Z-Purlin (1.5×1.5 انچ)',
    gaugeMm: '14G (2.0mm Hot-Dip GI)',
    maxSpanFt: '5 تا 6.5 فٹ (رافٹر سے رافٹر)',
    weldingRodAmp: 'ٹیک ویلڈ / SS نٹ بولٹ',
    bestRoleUrdu: 'پینلز کو تھامنے والے اوپری پرلنز (Purlins) جن پر کلپس لگتے ہیں',
  },
  {
    id: 'st-angle',
    sectionNameUrdu: 'MS / GI اینگل آئرن (1.5×1.5 انچ)',
    gaugeMm: '3.0mm یا 4.0mm سوتر',
    maxSpanFt: '4 تا 5 فٹ (صرف بریسنگ/گسَٹ)',
    weldingRodAmp: 'E6013 12# راڈ (80A–95A)',
    bestRoleUrdu: 'X-بریسنگ، 45° کونے کی سپورٹ (Knee Brace) اور L2 فریم لیگز',
  },
];

export const FIELD_TESTING_PROCEDURES: FieldTestingProcedure[] = [
  {
    id: 'ft-bypass-diode',
    titleUrdu: '1. سولر پینل کا خراب بائی پاس ڈائیوڈ ٹیسٹ (1/3rd Drop Test)',
    instrumentUrdu: 'ڈیجیٹل ملٹی میٹر (1000V DC)',
    targetReadingUrdu: 'پینل Voc کا پورا 100% آنا چاہیے (نہ کہ 66% یا 33%)',
    stepsUrdu: [
      'اگر ایک 585W پینل (Voc ~51V) تیز دھوپ میں صرف ~34V یا ~17V دکھا رہا ہو تو اس کے جنکشن باکس کے 3 میں سے 1 یا 2 بائی پاس ڈائیوڈ شارٹ ہو چکے ہیں۔',
      'پینل کو اسٹرنگ سے الگ کر کے دھوپ میں Voc اور Isc الگ ناپیں؛ جنکشن باکس کھول کر ہر ڈائیوڈ کو Diode Mode میں چیک کریں (ایک طرف ~0.45V–0.55V اور دوسری طرف OL آنا چاہیے؛ دونوں طرف 0.00V ہو تو ڈائیوڈ شارٹ ہے)۔',
    ],
    dangerNoteUrdu: 'ایک پینل کا شارٹ ڈائیوڈ پوری اسٹرنگ کے وولٹیج 17V گرا دیتا ہے اور جنکشن باکس آگ پکڑ سکتا ہے۔',
  },
  {
    id: 'ft-earth-bulb',
    titleUrdu: '2. ارتھنگ کا فیلڈ ٹیسٹ (100W بلب + ملٹی میٹر)',
    instrumentUrdu: 'AC ملٹی میٹر + 100W فلامنٹ بلب ہولڈر',
    targetReadingUrdu: 'N-to-E < 2.0V AC · L-to-E = L-to-N (پوری روشنی یا RCCB فوری ٹرپ)',
    stepsUrdu: [
      'ملٹی میٹر سے Phase-Neutral، Phase-Earth اور Neutral-Earth ناپیں۔ بہترین ارتھنگ پر P-E اور P-N برابر ہوں گے اور N-E 2V سے کم ہو گا۔',
      '100W بلب کا ایک تار Phase اور دوسرا تار نئے ارتھ پِٹ سے لگائیں: اگر بلب تیز پورا جلے (یا RCCB لگا ہے تو فوراً ٹرپ کرے) تو ارتھنگ مضبوط ہے۔ مدہم جلنے کا مطلب ارتھ بور خشک یا کمزور ہے۔',
    ],
    dangerNoteUrdu: 'کبھی بھی ننگی تاریں ہاتھ سے جوڑ کر ارتھ ٹیسٹ نہ کریں؛ ہمیشہ انسولیٹڈ ٹیسٹ لیڈز یا ہولڈر استعمال کریں۔',
  },
  {
    id: 'ft-hydrometer',
    titleUrdu: '3. ٹیوبلر بیٹری سیل گریویٹی اور لوڈ ڈراپ ٹیسٹ',
    instrumentUrdu: 'ہائیڈرومیٹر + DC ملٹی میٹر',
    targetReadingUrdu: 'Specific Gravity: 1.255–1.275 (فل) · 1.150 سے کم = ڈیڈ/سلفیٹڈ سیل',
    stepsUrdu: [
      'فل چارج کے بعد ہر 12V بیٹری کے تمام 6 سیلز کا تیزاب ہائیڈرومیٹر سے چیک کریں۔ اگر 5 سیل 1.265 اور 1 سیل 1.120 ہو تو وہ سیل کمزور یا شارٹ ہے۔',
      'اب گھر پر بھاری لوڈ (مثلاً استری/موٹر) چلا کر ہر بیٹری کے وولٹیج 1 منٹ تک دیکھیں؛ تمام بیٹریاں 11.8V سے اوپر یکساں رہنی چاہئیں۔ جو فوراً 10.5V پر گرے اور اس کا ایک سیل تیزی سے ابلے، وہ بیٹری ناکارہ ہے۔',
    ],
    dangerNoteUrdu: 'ہائیڈرومیٹر استعمال کرتے وقت آنکھوں کا چشمہ اور دستانے پہنیں؛ بیٹری کا تیزاب کپڑے اور جلد جلا دیتا ہے۔',
  },
  {
    id: 'ft-cold-mosfet',
    titleUrdu: '4. جلے یا بند انورٹر کا کولڈ شارٹ ٹیسٹ (پاور آن کیے بغیر)',
    instrumentUrdu: 'ملٹی میٹر (Diode / Continuity Mode)',
    targetReadingUrdu: 'Battery + / - ٹرمینل پر کوئی مستقل بیپ (0Ω شارٹ) نہ ہو',
    stepsUrdu: [
      'کسی ٹرپ ہوئے یا مرمت شدہ انورٹر کا بیٹری بریکر آن کرنے سے پہلے تمام تاریں اتار کر ملٹی میٹر کو Diode Mode پر رکھیں۔',
      'انورٹر کے Battery (+) اور (-) ٹرمینلز پر چیک کریں (کپیسیٹر کی وجہ سے ایک سیکنڈ بیپ آ کر اوپر جانا نارمل ہے؛ اگر مستقل 0.00V بیپ رہے تو DC سائیڈ کے MOSFETs شارٹ ہیں — ہرگز بیٹری نہ جوڑیں ورنہ دھماکہ ہو گا!)۔',
    ],
    dangerNoteUrdu: 'شارٹ انورٹر پر 48V لیتھیم یا ٹیوبلر جوڑنے سے آہنی چنگاری اور بیٹری ٹرمینل پگھلنے کا شدید خطرہ ہوتا ہے۔',
  },
  {
    id: 'ft-gen-solar',
    titleUrdu: '5. جنریٹر + واپڈا + سولر ہائبرڈ کا محفوظ کنکشن (ATS / GEN Port)',
    instrumentUrdu: '4-Pole ATS / انورٹر GEN پورٹ + کلیمپ میٹر',
    targetReadingUrdu: '50Hz مستحکم فریکوئنسی · جنریٹر اور واپڈا میں مکمل انٹرلاک',
    stepsUrdu: [
      'سستے انورٹر کے AC Grid Input پر کبھی پرانا کھٹارہ جنریٹر سیدھا نہ لگائیں کیونکہ غیر مستحکم RPM سے انورٹر کے IGBT جل سکتے ہیں؛ صرف اس انورٹر کے مخصوص "GEN Port" یا بیرونی 4-Pole ATS چینج اوور استعمال کریں۔',
      'ہائبرڈ انورٹر (جیسے Deye/Nitrox) میں جنریٹر کے لیے dedicated GEN Port کو فعال کریں، Gen Max Charge Current کو جنریٹر کی طاقت کے 60% تک محدود رکھیں اور فریکوئنسی رینج 45Hz–55Hz سیٹ کریں۔',
    ],
    dangerNoteUrdu: 'جنریٹر چلتے وقت کبھی نیٹ میٹرنگ/گرین میٹر ایکسپورٹ ان پٹ سے کنیکٹ نہ رہنے دیں ورنہ انورٹر کا ریورس کرنٹ جنریٹر کے AVR کو جلا دے گا۔',
  },
];

export interface SearchableItem {
  id: string;
  section: string;
  sectionLabelUrdu: string;
  title: string;
  snippet: string;
  keywords: string;
}

export function buildSearchIndex(): SearchableItem[] {
  const items: SearchableItem[] = [];

  for (const err of MULTI_BRAND_ERROR_CODES) {
    items.push({
      id: err.id,
      section: 'ustad-masterclass',
      sectionLabelUrdu: `انورٹر ایرر کوڈز (${err.brandLabelUrdu})`,
      title: `${err.code} — ${err.titleUrdu}`,
      snippet: err.meaningUrdu,
      keywords: `${err.code} ${err.brandLabelUrdu} ${err.titleUrdu} ${err.meaningUrdu} ${err.fixStepsUrdu.join(' ')}`,
    });
  }

  for (const w of WIRE_AMPACITY_TABLE) {
    items.push({
      id: w.id,
      section: 'ustad-masterclass',
      sectionLabelUrdu: 'تار گیج و SWG چارٹ',
      title: `${w.metricSize} / ${w.imperialSwg} (${w.maxAmps}A)`,
      snippet: w.primaryUseUrdu,
      keywords: `${w.metricSize} ${w.imperialSwg} ${w.recommendedBreaker} ${w.primaryUseUrdu} تار گیج ایمپیئر`,
    });
  }

  for (const bms of BMS_PINOUT_GUIDES) {
    items.push({
      id: bms.id,
      section: 'ustad-masterclass',
      sectionLabelUrdu: 'BMS RJ45 پن آؤٹ',
      title: `${bms.inverterBrand} ↔ ${bms.batteryBrand}`,
      snippet: `${bms.protocol} · ${bms.cableType}`,
      keywords: `BMS CAN RS485 RJ45 Pin 4 Pin 5 Pin 3 ${bms.inverterBrand} ${bms.batteryBrand} ${bms.dipSwitchRuleUrdu}`,
    });
  }

  for (const city of CITY_TILT_ANGLES) {
    items.push({
      id: city.id,
      section: 'ustad-masterclass',
      sectionLabelUrdu: 'شہر وار پینل زاویہ',
      title: `${city.cityUrdu} — سالانہ زاویہ ${city.annualAngle}`,
      snippet: `گرمی: ${city.summerAngle} · سردی: ${city.winterAngle} · شیڈ: ${city.elevatedShedSafeAngle}`,
      keywords: `${city.cityUrdu} tilt angle degree زاویہ ڈگری`,
    });
  }

  for (const st of STEEL_FABRICATION_SPECS) {
    items.push({
      id: st.id,
      section: 'ustad-masterclass',
      sectionLabelUrdu: 'لوہا و فیبریکیشن چارٹ',
      title: st.sectionNameUrdu,
      snippet: `${st.gaugeMm} · اسپین: ${st.maxSpanFt} · راڈ: ${st.weldingRodAmp}`,
      keywords: `${st.sectionNameUrdu} ${st.gaugeMm} ${st.weldingRodAmp} ${st.bestRoleUrdu} ویلڈنگ ہینڈ بک`,
    });
  }

  for (const ft of FIELD_TESTING_PROCEDURES) {
    items.push({
      id: ft.id,
      section: 'ustad-masterclass',
      sectionLabelUrdu: 'ملٹی میٹر ٹیسٹنگ لیب',
      title: ft.titleUrdu,
      snippet: `${ft.instrumentUrdu} · معیار: ${ft.targetReadingUrdu}`,
      keywords: `${ft.titleUrdu} ${ft.instrumentUrdu} ${ft.stepsUrdu.join(' ')} ڈائیوڈ جنریٹر ہائیڈرومیٹر`,
    });
  }

  for (const check of EXISTING_WIRING_CHECKS) {
    items.push({
      id: check.id,
      section: 'existing-wiring',
      sectionLabelUrdu: 'پرانی وائرنگ و لوڈ تقسیم',
      title: check.titleUrdu,
      snippet: check.testMethodUrdu,
      keywords: `پہلے والی وائرنگ پرانی وائرنگ ${check.titleUrdu} ${check.passCriteria} ${check.dangerIfFailed}`,
    });
  }

  for (const fault of EXISTING_WIRING_FAULTS) {
    items.push({
      id: fault.id,
      section: 'existing-wiring',
      sectionLabelUrdu: 'پرانی وائرنگ کی خرابیاں',
      title: fault.titleUrdu,
      snippet: fault.symptomUrdu,
      keywords: `پرانی وائرنگ خرابی RCCB Back-feed کامن نیوٹرل ${fault.titleUrdu} ${fault.rootCauseUrdu}`,
    });
  }

  for (const step of MECHANIC_ATOZ_STEPS) {
    items.push({
      id: step.id,
      section: 'mechanic-atoz',
      sectionLabelUrdu: 'کاریگر A to Z گائیڈ',
      title: `${step.letter}. ${step.titleUrdu}`,
      snippet: step.goalUrdu,
      keywords: `${step.letter} ${step.titleUrdu} ${step.goalUrdu} ${step.practicalSteps.join(' ')} ${step.safetyWarningUrdu}`,
    });
  }

  for (const dept of SOLAR_PROJECT_DEPARTMENTS) {
    items.push({
      id: dept.id,
      section: 'departments',
      sectionLabelUrdu: 'شعبہ وار مکمل منصوبہ',
      title: dept.fullTitleUrdu,
      snippet: dept.overviewUrdu,
      keywords: `${dept.shortTitleUrdu} ${dept.fullTitleUrdu} ${dept.overviewUrdu} ${dept.planningChecklist.join(' ')} ${dept.executionSteps.join(' ')} ${dept.costAndDurabilityTip}`,
    });
  }

  for (const tier of SYSTEM_TIERS_1_TO_20KW) {
    items.push({
      id: `tier-${tier.id}`,
      section: 'systems',
      sectionLabelUrdu: '1–20 کلوواٹ سسٹم',
      title: tier.titleUrdu,
      snippet: `${tier.panelSpec} · ${tier.inverterSpec} · ${tier.dailyUnits}`,
      keywords: `${tier.kw}kw ${tier.titleUrdu} ${tier.panelSpec} ${tier.inverterSpec} ${tier.dcCable} ${tier.acCable} ${tier.costSavingTip}`,
    });
  }

  for (const pg of PANEL_WATT_VOLT_GUIDELINES) {
    items.push({
      id: pg.id,
      section: 'systems',
      sectionLabelUrdu: 'پینل واٹ و وولٹ گائیڈ (585W–750W+)',
      title: pg.titleUrdu,
      snippet: `${pg.vmpVocStc} · ${pg.impIscRange} · ${pg.maxPanels500V}`,
      keywords: `${pg.wattClass} ${pg.titleUrdu} ${pg.cellFormatUrdu} ${pg.vmpVocStc} ${pg.impIscRange} ${pg.minMpptAmpsUrdu} ${pg.dcCableAndBreaker} 585 615 650 700 725 750 بڑے پینل واٹ وولٹ`,
    });
  }

  for (const s of STRUCTURE_GUIDES) {
    items.push({
      id: `struct-${s.id}`,
      section: 'structure',
      sectionLabelUrdu: 'اسٹرکچر ڈیزائن',
      title: s.nameUrdu,
      snippet: `${s.material} · جھکاؤ: ${s.tiltAngle}`,
      keywords: `${s.nameUrdu} ${s.code} ${s.material} ${s.anchorSpec} ${s.bestFor} ${s.steps.join(' ')}`,
    });
  }

  for (const b of BATTERY_GUIDES) {
    items.push({
      id: `batt-${b.id}`,
      section: 'batteries',
      sectionLabelUrdu: 'بیٹری و چارجنگ',
      title: b.nameUrdu,
      snippet: `${b.cycles} · Bulk: ${b.bulkVoltage12V} · ${b.dod}`,
      keywords: `${b.nameUrdu} ${b.chemistry} ${b.bulkVoltage12V} ${b.floatVoltage12V} ${b.maintenanceUrdu}`,
    });
  }

  for (const inv of INVERTER_GUIDES) {
    items.push({
      id: `inv-${inv.id}`,
      section: 'inverters',
      sectionLabelUrdu: 'انورٹر کی اقسام',
      title: inv.nameUrdu,
      snippet: `${inv.typeCode} · کارکردگی: ${inv.efficiency}`,
      keywords: `${inv.nameUrdu} ${inv.typeCode} ${inv.netMetering} ${inv.mpptNote}`,
    });
  }

  for (const t of TROUBLESHOOTING_ITEMS) {
    items.push({
      id: `fault-${t.id}`,
      section: 'troubleshooting',
      sectionLabelUrdu: 'ٹربل شوٹنگ',
      title: `${t.faultTitle} (${t.errorCodes})`,
      snippet: t.symptoms,
      keywords: `${t.faultTitle} ${t.errorCodes} ${t.symptoms} ${t.causes.join(' ')} ${t.mechanicSteps.join(' ')}`,
    });
  }

  for (const m of MAINTENANCE_TASKS) {
    items.push({
      id: `maint-${m.id}`,
      section: 'maintenance',
      sectionLabelUrdu: 'دیکھ بھال اور بچت',
      title: `${m.title} (${m.intervalUrdu})`,
      snippet: m.detail,
      keywords: `${m.title} ${m.detail} ${m.toolsNeeded} ${m.safetyNote}`,
    });
  }

  for (const ch of TECHNICAL_GUIDE_CHAPTERS) {
    for (const st of ch.steps) {
      items.push({
        id: `blueprint-${st.id}`,
        section: 'blueprint',
        sectionLabelUrdu: ch.titleUrdu,
        title: st.titleUrdu,
        snippet: st.summaryUrdu,
        keywords: `${st.titleUrdu} ${st.summaryUrdu} ${st.bullets.join(' ')} ${st.durabilityNote}`,
      });
    }
  }

  for (const gnd of GROUNDING_PROTECTION_SPECS) {
    items.push({
      id: gnd.id,
      section: 'existing-wiring',
      sectionLabelUrdu: 'ارتھنگ اور لائٹننگ پروٹیکشن',
      title: `${gnd.capacityLabel} سولر ارتھنگ و لائٹننگ تحفظ (${gnd.earthWireMm2} / ${gnd.earthWireAwg})`,
      snippet: `راڈ گہرائی: ${gnd.rodDepthFt} · مزاحمت ≤ ${gnd.maxResistanceOhms}Ω`,
      keywords: `${gnd.capacityLabel} grounding lightning earthing pit rod awg mm2 swg ${gnd.earthWireMm2} ${gnd.earthWireAwg} ${gnd.earthWireSwg} ${gnd.lightningWireMm2} ارتھنگ لائٹننگ`,
    });
  }

  items.push(
    {
      id: 'sub-panel-expansion',
      section: 'existing-wiring',
      sectionLabelUrdu: 'سب پینل DB باکس گائیڈ',
      title: 'Sub-Panel Expansion Guide — اضافی ذیلی DB باکس، N2 اور PE بس بار',
      snippet: 'مین انورٹر DB سے اضافی سب پینل کے لیے فیڈر بریکر، 30mA RCCB، الگ بیک اپ نیوٹرل (N2) اور ارتھ (PE) کا خاکہ',
      keywords: 'sub-panel auxiliary DB box neutral N2 earth busbar PE RCCB فیڈر سب پینل',
    },
    {
      id: 'system-grounding-audit',
      section: 'existing-wiring',
      sectionLabelUrdu: 'سسٹم ارتھنگ آڈٹ (Ohms)',
      title: 'System Grounding Audit — ارتھ مزاحمت (Ohms) Pass / Action Required جانچ',
      snippet: '1kW تا 20kW کے مطابق ماپی گئی اوہمز ریڈنگ کی خودکار حفاظتی تصدیق',
      keywords: 'grounding audit ohms resistance pass action required ارتھ مزاحمت ٹیسٹ',
    },
    {
      id: 'phase-identification-guide',
      section: 'existing-wiring',
      sectionLabelUrdu: 'تھری فیز ملٹی میٹر شناخت',
      title: 'Phase Identification Guide — ملٹی میٹر سے L1, L2, L3 فیزز کی شناخت',
      snippet: '600V AC ملٹی میٹر سے 230V/400V/0V ٹیسٹ کے ذریعے 3-Phase DB لوڈ بیلنس کرنا',
      keywords: 'phase identification multimeter three phase L1 L2 L3 400V 230V balanced load ملٹی میٹر فیز',
    },
    {
      id: 'mechanic-grounding-protection',
      section: 'mechanic-atoz',
      sectionLabelUrdu: 'مکینک ارتھنگ و لائٹننگ گائیڈ',
      title: 'Grounding & Lightning Protection — مکینک پِٹ اور راڈ وائر گیج چارٹ (1kW–20kW)',
      snippet: 'ارتھ پِٹ اور لائٹننگ اریسٹر راڈ کے لیے کاپر کیبل گیج (mm² / AWG / SWG)',
      keywords: 'mechanic grounding lightning pit wire gauge 1kw 20kw مکینک ارتھنگ پٹ',
    }
  );

  return items;
}

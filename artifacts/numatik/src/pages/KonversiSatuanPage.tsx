import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { Calculator, ArrowRight, RefreshCw } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import { useTranslation } from "react-i18next";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";

type UnitCategory = {
  id: string;
  icon: string;
  units: {
    nameKey: UnitNameKey;
    symbol: string;
    toBase: number; // Factor to convert to base unit
  }[];
};

const idUnitNames = {
  kilometer: "Kilometer",
  hectometer: "Hektometer",
  decameter: "Dekameter",
  meter: "Meter",
  decimeter: "Desimeter",
  centimeter: "Sentimeter",
  millimeter: "Milimeter",
  inch: "Inci",
  foot: "Kaki",
  yard: "Yard",
  mile: "Mil",
  kilogram: "Kilogram",
  hectogram: "Hektogram",
  dekagram: "Dekagram",
  gram: "Gram",
  decigram: "Desigram",
  centigram: "Sentigram",
  milligram: "Miligram",
  metricTon: "Ton",
  quintal: "Kuintal",
  indonesian100Gram: "Ons (100 g)",
  pound: "Pon",
  year: "Tahun",
  thirtyDayMonth: "Bulan (30 hari)",
  week: "Minggu",
  day: "Hari",
  hour: "Jam",
  minute: "Menit",
  second: "Detik",
  millisecond: "Milidetik",
  squareKilometer: "Kilometer persegi",
  hectare: "Hektare",
  are: "Are",
  squareMeter: "Meter persegi",
  squareDecimeter: "Desimeter persegi",
  squareCentimeter: "Sentimeter persegi",
  squareMillimeter: "Milimeter persegi",
  acre: "Acre",
  kiloliter: "Kiloliter",
  hectoliter: "Hektoliter",
  decaliter: "Dekaliter",
  liter: "Liter",
  deciliter: "Desiliter",
  centiliter: "Sentiliter",
  milliliter: "Mililiter",
  cubicMeter: "Meter kubik",
  cubicDecimeter: "Desimeter kubik",
  cubicCentimeter: "Sentimeter kubik",
  usGallon: "Galon (US)",
  celsius: "Celsius",
  fahrenheit: "Fahrenheit",
  kelvin: "Kelvin",
  reaumur: "Reamur",
  metersPerSecond: "Meter per detik",
  kilometersPerHour: "Kilometer per jam",
  milesPerHour: "Mil per jam",
  knot: "Knot",
  degree: "Derajat",
  radian: "Radian",
  gradian: "Gradian",
  arcMinute: "Menit busur",
  arcSecond: "Detik busur",
  bit: "Bit",
  byte: "Byte",
  kilobyte: "Kilobyte",
  megabyte: "Megabyte",
  gigabyte: "Gigabyte",
  terabyte: "Terabyte",
};

type UnitNameKey = keyof typeof idUnitNames;

const UNIT_NAMES = {
  id: idUnitNames,
  en: {
    kilometer: "Kilometer", hectometer: "Hectometer", decameter: "Decameter", meter: "Meter",
    decimeter: "Decimeter", centimeter: "Centimeter", millimeter: "Millimeter", inch: "Inch",
    foot: "Foot", yard: "Yard", mile: "Mile", kilogram: "Kilogram", hectogram: "Hectogram",
    dekagram: "Decagram", gram: "Gram", decigram: "Decigram", centigram: "Centigram",
    milligram: "Milligram", metricTon: "Metric ton", quintal: "Quintal",
    indonesian100Gram: "Indonesian 100-gram unit", pound: "Pound", year: "Year",
    thirtyDayMonth: "Month (30 days)", week: "Week", day: "Day", hour: "Hour",
    minute: "Minute", second: "Second", millisecond: "Millisecond",
    squareKilometer: "Square kilometer", hectare: "Hectare", are: "Are",
    squareMeter: "Square meter", squareDecimeter: "Square decimeter",
    squareCentimeter: "Square centimeter", squareMillimeter: "Square millimeter", acre: "Acre",
    kiloliter: "Kiloliter", hectoliter: "Hectoliter", decaliter: "Decaliter", liter: "Liter",
    deciliter: "Deciliter", centiliter: "Centiliter", milliliter: "Milliliter",
    cubicMeter: "Cubic meter", cubicDecimeter: "Cubic decimeter",
    cubicCentimeter: "Cubic centimeter", usGallon: "US gallon", celsius: "Celsius",
    fahrenheit: "Fahrenheit", kelvin: "Kelvin", reaumur: "Réaumur",
    metersPerSecond: "Meter per second", kilometersPerHour: "Kilometer per hour",
    milesPerHour: "Mile per hour", knot: "Knot", degree: "Degree", radian: "Radian",
    gradian: "Gradian", arcMinute: "Arcminute", arcSecond: "Arcsecond", bit: "Bit",
    byte: "Byte", kilobyte: "Kilobyte", megabyte: "Megabyte", gigabyte: "Gigabyte",
    terabyte: "Terabyte",
  },
  "ms-MY": {
    kilometer: "Kilometer", hectometer: "Hektometer", decameter: "Dekameter", meter: "Meter",
    decimeter: "Desimeter", centimeter: "Sentimeter", millimeter: "Milimeter", inch: "Inci",
    foot: "Kaki", yard: "Yard", mile: "Batu", kilogram: "Kilogram", hectogram: "Hektogram",
    dekagram: "Dekagram", gram: "Gram", decigram: "Desigram", centigram: "Sentigram",
    milligram: "Miligram", metricTon: "Tan metrik", quintal: "Kuintal",
    indonesian100Gram: "Unit 100 gram Indonesia", pound: "Paun", year: "Tahun",
    thirtyDayMonth: "Bulan (30 hari)", week: "Minggu", day: "Hari", hour: "Jam",
    minute: "Minit", second: "Saat", millisecond: "Milisaat",
    squareKilometer: "Kilometer persegi", hectare: "Hektar", are: "Are",
    squareMeter: "Meter persegi", squareDecimeter: "Desimeter persegi",
    squareCentimeter: "Sentimeter persegi", squareMillimeter: "Milimeter persegi", acre: "Ekar",
    kiloliter: "Kiloliter", hectoliter: "Hektoliter", decaliter: "Dekaliter", liter: "Liter",
    deciliter: "Desiliter", centiliter: "Sentiliter", milliliter: "Mililiter",
    cubicMeter: "Meter padu", cubicDecimeter: "Desimeter padu",
    cubicCentimeter: "Sentimeter padu", usGallon: "Gelen AS", celsius: "Celsius",
    fahrenheit: "Fahrenheit", kelvin: "Kelvin", reaumur: "Réaumur",
    metersPerSecond: "Meter sesaat", kilometersPerHour: "Kilometer sejam",
    milesPerHour: "Batu sejam", knot: "Knot", degree: "Darjah", radian: "Radian",
    gradian: "Gradian", arcMinute: "Minit arka", arcSecond: "Saat arka", bit: "Bit",
    byte: "Bait", kilobyte: "Kilobait", megabyte: "Megabait", gigabyte: "Gigabait",
    terabyte: "Terabait",
  },
  ja: {
    kilometer: "キロメートル", hectometer: "ヘクトメートル", decameter: "デカメートル",
    meter: "メートル", decimeter: "デシメートル", centimeter: "センチメートル",
    millimeter: "ミリメートル", inch: "インチ", foot: "フィート", yard: "ヤード", mile: "マイル",
    kilogram: "キログラム", hectogram: "ヘクトグラム", dekagram: "デカグラム", gram: "グラム",
    decigram: "デシグラム", centigram: "センチグラム", milligram: "ミリグラム",
    metricTon: "メートルトン", quintal: "キンタル", indonesian100Gram: "インドネシアの100グラム単位",
    pound: "ポンド", year: "年", thirtyDayMonth: "月（30日）", week: "週", day: "日",
    hour: "時間", minute: "分", second: "秒", millisecond: "ミリ秒",
    squareKilometer: "平方キロメートル", hectare: "ヘクタール", are: "アール",
    squareMeter: "平方メートル", squareDecimeter: "平方デシメートル",
    squareCentimeter: "平方センチメートル", squareMillimeter: "平方ミリメートル", acre: "エーカー",
    kiloliter: "キロリットル", hectoliter: "ヘクトリットル", decaliter: "デカリットル",
    liter: "リットル", deciliter: "デシリットル", centiliter: "センチリットル",
    milliliter: "ミリリットル", cubicMeter: "立方メートル", cubicDecimeter: "立方デシメートル",
    cubicCentimeter: "立方センチメートル", usGallon: "米ガロン", celsius: "摂氏",
    fahrenheit: "華氏", kelvin: "ケルビン", reaumur: "列氏",
    metersPerSecond: "メートル毎秒", kilometersPerHour: "キロメートル毎時",
    milesPerHour: "マイル毎時", knot: "ノット", degree: "度", radian: "ラジアン",
    gradian: "グラード", arcMinute: "分角", arcSecond: "秒角", bit: "ビット", byte: "バイト",
    kilobyte: "キロバイト", megabyte: "メガバイト", gigabyte: "ギガバイト", terabyte: "テラバイト",
  },
  "zh-CN": {
    kilometer: "千米", hectometer: "百米", decameter: "十米", meter: "米", decimeter: "分米",
    centimeter: "厘米", millimeter: "毫米", inch: "英寸", foot: "英尺", yard: "码", mile: "英里",
    kilogram: "千克", hectogram: "百克", dekagram: "十克", gram: "克", decigram: "分克",
    centigram: "厘克", milligram: "毫克", metricTon: "公吨", quintal: "公担",
    indonesian100Gram: "印度尼西亚的100克单位", pound: "磅", year: "年", thirtyDayMonth: "月（30天）",
    week: "周", day: "天", hour: "小时", minute: "分钟", second: "秒", millisecond: "毫秒",
    squareKilometer: "平方千米", hectare: "公顷", are: "公亩", squareMeter: "平方米",
    squareDecimeter: "平方分米", squareCentimeter: "平方厘米", squareMillimeter: "平方毫米", acre: "英亩",
    kiloliter: "千升", hectoliter: "百升", decaliter: "十升", liter: "升", deciliter: "分升",
    centiliter: "厘升", milliliter: "毫升", cubicMeter: "立方米", cubicDecimeter: "立方分米",
    cubicCentimeter: "立方厘米", usGallon: "美制加仑", celsius: "摄氏度", fahrenheit: "华氏度",
    kelvin: "开尔文", reaumur: "列氏度", metersPerSecond: "米/秒", kilometersPerHour: "千米/小时",
    milesPerHour: "英里/小时", knot: "节", degree: "度", radian: "弧度", gradian: "百分度",
    arcMinute: "角分", arcSecond: "角秒", bit: "比特", byte: "字节", kilobyte: "千字节",
    megabyte: "兆字节", gigabyte: "吉字节", terabyte: "太字节",
  },
  ru: {
    kilometer: "Километр", hectometer: "Гектометр", decameter: "Декаметр", meter: "Метр",
    decimeter: "Дециметр", centimeter: "Сантиметр", millimeter: "Миллиметр", inch: "Дюйм",
    foot: "Фут", yard: "Ярд", mile: "Миля", kilogram: "Килограмм", hectogram: "Гектограмм",
    dekagram: "Декаграмм", gram: "Грамм", decigram: "Дециграмм", centigram: "Сантиграмм",
    milligram: "Миллиграмм", metricTon: "Метрическая тонна", quintal: "Центнер",
    indonesian100Gram: "Индонезийская единица массы 100 г", pound: "Фунт", year: "Год",
    thirtyDayMonth: "Месяц (30 дней)", week: "Неделя", day: "День", hour: "Час",
    minute: "Минута", second: "Секунда", millisecond: "Миллисекунда",
    squareKilometer: "Квадратный километр", hectare: "Гектар", are: "Ар",
    squareMeter: "Квадратный метр", squareDecimeter: "Квадратный дециметр",
    squareCentimeter: "Квадратный сантиметр", squareMillimeter: "Квадратный миллиметр", acre: "Акр",
    kiloliter: "Килолитр", hectoliter: "Гектолитр", decaliter: "Декалитр", liter: "Литр",
    deciliter: "Децилитр", centiliter: "Сантилитр", milliliter: "Миллилитр",
    cubicMeter: "Кубический метр", cubicDecimeter: "Кубический дециметр",
    cubicCentimeter: "Кубический сантиметр", usGallon: "Галлон США", celsius: "Цельсий",
    fahrenheit: "Фаренгейт", kelvin: "Кельвин", reaumur: "Реомюр",
    metersPerSecond: "Метр в секунду", kilometersPerHour: "Километр в час",
    milesPerHour: "Миля в час", knot: "Узел", degree: "Градус", radian: "Радиан",
    gradian: "Град", arcMinute: "Угловая минута", arcSecond: "Угловая секунда", bit: "Бит",
    byte: "Байт", kilobyte: "Килобайт", megabyte: "Мегабайт", gigabyte: "Гигабайт",
    terabyte: "Терабайт",
  },
} satisfies Record<Language, typeof idUnitNames>;

const unitCategories: UnitCategory[] = [
  {
    id: "panjang",
    icon: "📏",
    units: [
      { nameKey: "kilometer", symbol: "km", toBase: 1000 },
      { nameKey: "hectometer", symbol: "hm", toBase: 100 },
      { nameKey: "decameter", symbol: "dam", toBase: 10 },
      { nameKey: "meter", symbol: "m", toBase: 1 },
      { nameKey: "decimeter", symbol: "dm", toBase: 0.1 },
      { nameKey: "centimeter", symbol: "cm", toBase: 0.01 },
      { nameKey: "millimeter", symbol: "mm", toBase: 0.001 },
      { nameKey: "inch", symbol: "in", toBase: 0.0254 },
      { nameKey: "foot", symbol: "ft", toBase: 0.3048 },
      { nameKey: "yard", symbol: "yd", toBase: 0.9144 },
      { nameKey: "mile", symbol: "mi", toBase: 1609.344 },
    ]
  },
  {
    id: "massa",
    icon: "⚖️",
    units: [
      { nameKey: "kilogram", symbol: "kg", toBase: 1000 },
      { nameKey: "hectogram", symbol: "hg", toBase: 100 },
      { nameKey: "dekagram", symbol: "dag", toBase: 10 },
      { nameKey: "gram", symbol: "g", toBase: 1 },
      { nameKey: "decigram", symbol: "dg", toBase: 0.1 },
      { nameKey: "centigram", symbol: "cg", toBase: 0.01 },
      { nameKey: "milligram", symbol: "mg", toBase: 0.001 },
      { nameKey: "metricTon", symbol: "ton", toBase: 1000000 },
      { nameKey: "quintal", symbol: "kw", toBase: 100000 },
      { nameKey: "indonesian100Gram", symbol: "ons", toBase: 100 },
      { nameKey: "pound", symbol: "lb", toBase: 453.592 },
    ]
  },
  {
    id: "waktu",
    icon: "⏱️",
    units: [
      { nameKey: "year", symbol: "yr", toBase: 31536000 },
      { nameKey: "thirtyDayMonth", symbol: "mo", toBase: 2592000 },
      { nameKey: "week", symbol: "wk", toBase: 604800 },
      { nameKey: "day", symbol: "d", toBase: 86400 },
      { nameKey: "hour", symbol: "h", toBase: 3600 },
      { nameKey: "minute", symbol: "min", toBase: 60 },
      { nameKey: "second", symbol: "s", toBase: 1 },
      { nameKey: "millisecond", symbol: "ms", toBase: 0.001 },
    ]
  },
  {
    id: "luas",
    icon: "⬛",
    units: [
      { nameKey: "squareKilometer", symbol: "km²", toBase: 1000000 },
      { nameKey: "hectare", symbol: "ha", toBase: 10000 },
      { nameKey: "are", symbol: "a", toBase: 100 },
      { nameKey: "squareMeter", symbol: "m²", toBase: 1 },
      { nameKey: "squareDecimeter", symbol: "dm²", toBase: 0.01 },
      { nameKey: "squareCentimeter", symbol: "cm²", toBase: 0.0001 },
      { nameKey: "squareMillimeter", symbol: "mm²", toBase: 0.000001 },
      { nameKey: "acre", symbol: "ac", toBase: 4046.86 },
    ]
  },
  {
    id: "volume",
    icon: "🧊",
    units: [
      { nameKey: "kiloliter", symbol: "kL", toBase: 1000 },
      { nameKey: "hectoliter", symbol: "hL", toBase: 100 },
      { nameKey: "decaliter", symbol: "daL", toBase: 10 },
      { nameKey: "liter", symbol: "L", toBase: 1 },
      { nameKey: "deciliter", symbol: "dL", toBase: 0.1 },
      { nameKey: "centiliter", symbol: "cL", toBase: 0.01 },
      { nameKey: "milliliter", symbol: "mL", toBase: 0.001 },
      { nameKey: "cubicMeter", symbol: "m³", toBase: 1000 },
      { nameKey: "cubicDecimeter", symbol: "dm³", toBase: 1 },
      { nameKey: "cubicCentimeter", symbol: "cm³", toBase: 0.001 },
      { nameKey: "usGallon", symbol: "gal", toBase: 3.78541 },
    ]
  },
  {
    id: "suhu",
    icon: "🌡️",
    units: [
      { nameKey: "celsius", symbol: "°C", toBase: 1 },
      { nameKey: "fahrenheit", symbol: "°F", toBase: 1 },
      { nameKey: "kelvin", symbol: "K", toBase: 1 },
      { nameKey: "reaumur", symbol: "°R", toBase: 1 },
    ]
  },
  {
    id: "kecepatan",
    icon: "🚀",
    units: [
      { nameKey: "metersPerSecond", symbol: "m/s", toBase: 1 },
      { nameKey: "kilometersPerHour", symbol: "km/h", toBase: 0.277778 },
      { nameKey: "milesPerHour", symbol: "mph", toBase: 0.44704 },
      { nameKey: "knot", symbol: "kn", toBase: 0.514444 },
    ]
  },
  {
    id: "sudut",
    icon: "📐",
    units: [
      { nameKey: "degree", symbol: "°", toBase: 1 },
      { nameKey: "radian", symbol: "rad", toBase: 57.2958 },
      { nameKey: "gradian", symbol: "grad", toBase: 0.9 },
      { nameKey: "arcMinute", symbol: "'", toBase: 1/60 },
      { nameKey: "arcSecond", symbol: "\"", toBase: 1/3600 },
    ]
  },
  {
    id: "data",
    icon: "💾",
    units: [
      { nameKey: "bit", symbol: "bit", toBase: 0.125 },
      { nameKey: "byte", symbol: "B", toBase: 1 },
      { nameKey: "kilobyte", symbol: "KB", toBase: 1024 },
      { nameKey: "megabyte", symbol: "MB", toBase: 1048576 },
      { nameKey: "gigabyte", symbol: "GB", toBase: 1073741824 },
      { nameKey: "terabyte", symbol: "TB", toBase: 1099511627776 },
    ]
  },
];

const NUMBER_LOCALES: Record<Language, string> = {
  id: "id-ID",
  en: "en-US",
  "ms-MY": "ms-MY",
  ja: "ja-JP",
  "zh-CN": "zh-CN",
  ru: "ru-RU",
};

const formatNumber = (value: number, locale: string) => {
  const formatted = Math.abs(value) < 0.000001 || Math.abs(value) > 999999999
    ? new Intl.NumberFormat(locale, { notation: "scientific", maximumFractionDigits: 6 }).format(value)
    : new Intl.NumberFormat(locale, { maximumFractionDigits: 10 }).format(value);

  return locale === "ru-RU" ? formatted.replace(/\u00a0/g, "\u202f") : formatted;
};

// Special temperature conversion functions
const convertTemperature = (value: number, from: string, to: string): number => {
  // First convert to Celsius
  let celsius: number;
  switch (from) {
    case "°C":
      celsius = value;
      break;
    case "°F":
      celsius = (value - 32) * 5/9;
      break;
    case "K":
      celsius = value - 273.15;
      break;
    case "°R":
      celsius = value * 5/4;
      break;
    default:
      celsius = value;
  }

  // Then convert from Celsius to target
  switch (to) {
    case "°C":
      return celsius;
    case "°F":
      return (celsius * 9/5) + 32;
    case "K":
      return celsius + 273.15;
    case "°R":
      return celsius * 4/5;
    default:
      return celsius;
  }
};

const KonversiSatuanPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { language } = useLanguage();
  const localizedUnitNames = pickLang(UNIT_NAMES, language);
  const numberLocale = pickLang(NUMBER_LOCALES, language);
  const [selectedCategory, setSelectedCategory] = useState<string>("panjang");
  const [inputValue, setInputValue] = useState<string>("1");
  const [fromUnit, setFromUnit] = useState<string>("m");
  const [toUnit, setToUnit] = useState<string>("cm");
  const [result, setResult] = useState<string>("");

  // Update units when category changes
  useEffect(() => {
    const category = unitCategories.find(c => c.id === selectedCategory);
    if (category) {
      setFromUnit(category.units[0].symbol);
      setToUnit(category.units[1]?.symbol || category.units[0].symbol);
      setInputValue("1");
      setResult("");
    }
  }, [selectedCategory]);

  // Calculate conversion
  useEffect(() => {
    const value = parseFloat(inputValue);
    if (isNaN(value)) {
      setResult("");
      return;
    }

    const category = unitCategories.find(c => c.id === selectedCategory);
    if (!category) return;

    let convertedValue: number;

    // Special handling for temperature
    if (selectedCategory === "suhu") {
      convertedValue = convertTemperature(value, fromUnit, toUnit);
    } else {
      const fromUnitData = category.units.find(u => u.symbol === fromUnit);
      const toUnitData = category.units.find(u => u.symbol === toUnit);

      if (!fromUnitData || !toUnitData) return;

      // Convert: input -> base -> target
      const baseValue = value * fromUnitData.toBase;
      convertedValue = baseValue / toUnitData.toBase;
    }

    setResult(formatNumber(convertedValue, numberLocale));
  }, [inputValue, fromUnit, toUnit, selectedCategory, numberLocale]);

  const swapUnits = () => {
    playPopSound();
    const temp = fromUnit;
    setFromUnit(toUnit);
    setToUnit(temp);
  };

  const currentCategory = unitCategories.find(c => c.id === selectedCategory);

  return (
    <div className="relative min-h-screen flex flex-col items-center gradient-space overflow-hidden">
      <Starfield />
      <PageNavigation />
      
      <div className="relative z-10 max-w-3xl w-full px-4 py-10">
        <Calculator className="w-12 h-12 text-accent mx-auto mb-4" />
        <h1 className="font-display text-2xl md:text-3xl font-bold text-primary text-glow-cyan mb-2 text-center">
          {t("unitConverter.title")}
        </h1>
        <p className="text-white/60 text-sm text-center mb-6 font-body">
          {t("unitConverter.subtitle")}
        </p>

        {/* Category Selector */}
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-6">
          {unitCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => { playPopSound(); setSelectedCategory(category.id); }}
              aria-pressed={selectedCategory === category.id}
              className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                selectedCategory === category.id
                  ? "bg-accent/20 border-accent text-white"
                  : "bg-card/80 border-border text-white/60 hover:border-white/30"
              }`}
            >
              <span className="text-xl mb-1">{category.icon}</span>
              <span className="text-[10px] font-medium">{t(`unitConverter.categories.${category.id}`)}</span>
            </button>
          ))}
        </div>

        {/* Converter */}
        <div className="bg-card/80 backdrop-blur border border-border rounded-xl p-6">
          {/* Input */}
          <div className="mb-4">
            <label htmlFor="unit-converter-input" className="text-xs text-white/60 mb-2 block">
              {t("unitConverter.inputLabel")}
            </label>
            <input
              id="unit-converter-input"
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full bg-slate-800/50 border border-white/10 rounded-lg px-4 py-3 text-2xl text-white font-mono focus:outline-none focus:border-accent/60"
              placeholder={t("unitConverter.inputPlaceholder")}
            />
          </div>

          {/* From/To Units */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1">
              <label htmlFor="unit-converter-from" className="text-xs text-white/60 mb-2 block">
                {t("unitConverter.fromLabel")}
              </label>
              <select
                id="unit-converter-from"
                value={fromUnit}
                onChange={(e) => { playPopSound(); setFromUnit(e.target.value); }}
                className="w-full bg-slate-800/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent/60"
              >
                {currentCategory?.units.map((unit) => (
                  <option key={unit.symbol} value={unit.symbol}>
                    {localizedUnitNames[unit.nameKey]} ({unit.symbol})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={swapUnits}
              aria-label={t("unitConverter.swapUnits")}
              title={t("unitConverter.swapUnits")}
              className="mt-6 p-3 bg-accent/20 border border-accent/30 rounded-lg hover:bg-accent/30 transition-colors"
            >
              <RefreshCw className="w-5 h-5 text-accent" />
            </button>

            <div className="flex-1">
              <label htmlFor="unit-converter-to" className="text-xs text-white/60 mb-2 block">
                {t("unitConverter.toLabel")}
              </label>
              <select
                id="unit-converter-to"
                value={toUnit}
                onChange={(e) => { playPopSound(); setToUnit(e.target.value); }}
                className="w-full bg-slate-800/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent/60"
              >
                {currentCategory?.units.map((unit) => (
                  <option key={unit.symbol} value={unit.symbol}>
                    {localizedUnitNames[unit.nameKey]} ({unit.symbol})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Result */}
          <div className="bg-gradient-to-br from-accent/10 to-primary/10 border border-accent/30 rounded-xl p-6">
            <div className="text-center">
              <div className="text-sm text-white/60 mb-2">{t("unitConverter.resultLabel")}</div>
              <div className="flex items-center justify-center gap-3">
                <span className="text-lg text-white/70">{inputValue || "0"} {fromUnit}</span>
                <ArrowRight className="w-5 h-5 text-accent" />
                <span className="text-3xl font-bold text-accent font-mono">
                  {result || "0"}
                </span>
                <span className="text-lg text-white/70">{toUnit}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Reference */}
        <div className="mt-6 bg-card/80 backdrop-blur border border-border rounded-xl p-4">
          <h3 className="text-sm font-bold text-white mb-3">{t("unitConverter.conversionLadder")} {t(`unitConverter.categories.${currentCategory?.id}`)}</h3>
          <div className="flex flex-wrap gap-2">
            {currentCategory?.units.slice(0, 8).map((unit) => (
              <div
                key={unit.symbol}
                className="bg-slate-800/50 border border-white/10 rounded-lg px-3 py-2 text-xs"
              >
                <span className="text-white font-medium">{unit.symbol}</span>
                <span className="text-white/40 ml-1">({localizedUnitNames[unit.nameKey]})</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => { playPopSound(); navigate("/menu"); }}
            className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body"
          >
            {t("unitConverter.backToMenu")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default KonversiSatuanPage;

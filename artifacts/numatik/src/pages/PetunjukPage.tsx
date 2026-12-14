import { pickLang } from "@/lib/pickLang";
import { Capacitor } from "@capacitor/core";
import { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { playPopSound } from "@/hooks/useAudio";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { markGuideSeen } from "@/lib/guideVisit";
import Snowfall from "@/components/Snowfall";
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  ClipboardList,
  Gamepad2,
  Calculator,
  Trophy,
  BookMarked,
  ArrowLeftRight,
  PlayCircle,
  Award,
  FileText,
  MessageCircle,
  Brain,
  Settings,
  Heart,
  User,
  Info,
  Home,
  ArrowLeft,
  X,
  Star,
  CheckCircle2,
  Lightbulb,
  GraduationCap,
  ClipboardCheck,
} from "lucide-react";

interface Slide {
  id: number;
  title: string;
  icon: React.ReactNode;
  color: string;
  bgGradient: string;
  description: string;
  steps: string[];
  submenus?: string[];
  mockup: React.ReactNode;
}

/* ─────────────────────────────────────────────────────────────
   UI-CHROME TRANSLATIONS  (9 strings)
───────────────────────────────────────────────────────────── */
const uiTrans = {
  id: {
    pageTitle: "PETUNJUK PENGGUNAAN",
    slideCounterFmt: (n: number, total: number) =>
      `Slide ${n} dari ${total} — gunakan tombol atau ← → keyboard`,
    menuCounterFmt: (n: number, total: number) => `Menu ${n}/${total}`,
    aboutSection: "Tentang Menu Ini",
    howToUseSection: "Cara Penggunaan",
    subMenuSection: "Sub Menu / Fitur",
    prevBtn: "Sebelumnya",
    nextBtn: "Selanjutnya",
    backToMenu: "← Kembali ke Menu",
  },
  en: {
    pageTitle: "USER GUIDE",
    slideCounterFmt: (n: number, total: number) =>
      `Slide ${n} of ${total} — use buttons or ← → keyboard`,
    menuCounterFmt: (n: number, total: number) => `Menu ${n}/${total}`,
    aboutSection: "About This Menu",
    howToUseSection: "How to Use",
    subMenuSection: "Sub Menu / Features",
    prevBtn: "Previous",
    nextBtn: "Next",
    backToMenu: "← Back to Menu",
  },
  ja: {
    pageTitle: "使い方ガイド",
    slideCounterFmt: (n: number, total: number) =>
      `スライド ${n} / ${total} — ボタンまたは ← → キーで操作`,
    menuCounterFmt: (n: number, total: number) => `メニュー ${n}/${total}`,
    aboutSection: "このメニューについて",
    howToUseSection: "使い方",
    subMenuSection: "サブメニュー・機能",
    prevBtn: "前へ",
    nextBtn: "次へ",
    backToMenu: "← メニューに戻る",
  },
  "ms-MY": {
    pageTitle: "PANDUAN PENGGUNAAN",
    slideCounterFmt: (n: number, total: number) =>
      `Slaid ${n} daripada ${total} — gunakan butang atau kekunci ← →`,
    menuCounterFmt: (n: number, total: number) => `Menu ${n}/${total}`,
    aboutSection: "Tentang Menu Ini",
    howToUseSection: "Cara Penggunaan",
    subMenuSection: "Submenu / Ciri",
    prevBtn: "Sebelumnya",
    nextBtn: "Seterusnya",
    backToMenu: "← Kembali ke Menu",
  },
  "zh-CN": {
    pageTitle: "使用指南",
    slideCounterFmt: (n: number, total: number) =>
      `第 ${n} 页，共 ${total} 页 — 使用按钮或 ← → 键`,
    menuCounterFmt: (n: number, total: number) => `菜单 ${n}/${total}`,
    aboutSection: "关于此菜单",
    howToUseSection: "使用方法",
    subMenuSection: "子菜单 / 功能",
    prevBtn: "上一页",
    nextBtn: "下一页",
    backToMenu: "← 返回菜单",
  },
  ru: {
    pageTitle: "РУКОВОДСТВО ПОЛЬЗОВАТЕЛЯ",
    slideCounterFmt: (n: number, total: number) =>
      `Слайд ${n} из ${total} — кнопки или клавиши ← →`,
    menuCounterFmt: (n: number, total: number) => `Меню ${n}/${total}`,
    aboutSection: "Об этом разделе",
    howToUseSection: "Как пользоваться",
    subMenuSection: "Подразделы и функции",
    prevBtn: "Назад",
    nextBtn: "Далее",
    backToMenu: "← Вернуться в меню",
  },
} as const;

/* ─────────────────────────────────────────────────────────────
   MOCKUP COMPONENTS
   • Slides 1-4: use useLanguage() internally → trilingual ✅
   • Slides 5-17: unchanged (next phases)
───────────────────────────────────────────────────────────── */

const MockupFrame = ({ children, title, accentColor = "text-cyan-400" }: { children: React.ReactNode; title: string; accentColor?: string }) => (
  <div className="relative w-full max-w-xs mx-auto rounded-xl overflow-hidden shadow-2xl" style={{ aspectRatio: "16/10", background: "var(--bg-secondary)", border: "1px solid var(--border)" }}>
    <div className="absolute top-0 left-0 right-0 h-7 flex items-center px-3 gap-2" style={{ background: "var(--bg-card)", borderBottom: "1px solid var(--border)" }}>
      <div className="flex gap-1">
        <div className="w-2 h-2 rounded-full bg-red-500/70" />
        <div className="w-2 h-2 rounded-full bg-yellow-500/70" />
        <div className="w-2 h-2 rounded-full bg-green-500/70" />
      </div>
      <span className={`text-[9px] font-mono ${accentColor} ml-1 opacity-80`}>{title}</span>
    </div>
    <div className="pt-7 h-full overflow-hidden">{children}</div>
  </div>
);

/* ── SLIDE 1 MOCKUP: Menu Utama ── */
const MenuMockup = () => {
  const { language } = useLanguage();
  const frameTitle = pickLang({ id: "MENU UTAMA", en: "MAIN MENU", ja: "メインメニュー",
  "ms-MY": "MENU UTAMA",
  "zh-CN": "主菜单",
  ru: "ГЛАВНОЕ МЕНЮ" }, language);
  const items = pickLang({
    id: ["PETUNJUK PENGGUNAAN", "MATERI", "LATIHAN", "GAME", "KALKULATOR", "OLIMPIADE", "RUMUS", "KONVERSI", "VIDEO", "PERINGKAT", "BANK SOAL", "AI CHAT"],
    en: ["USER GUIDE", "SUBJECTS", "PRACTICE", "GAME", "CALCULATOR", "OLYMPIAD", "FORMULAS", "CONVERTER", "VIDEO", "RANKING", "PROBLEM BANK", "AI CHAT"],
    ja: ["使い方ガイド", "教材", "練習", "ゲーム", "計算機", "数学五輪", "数式", "変換", "動画", "ランキング", "問題集", "AI チャット"],
  "ms-MY": ["PANDUAN PENGGUNAAN", "MATA PELAJARAN", "LATIHAN", "GAME", "KALKULATOR", "OLIMPIAD", "FORMULA", "PENUKAR", "VIDEO", "KEDUDUKAN", "BANK SOALAN", "SEMBANG AI"],
  "zh-CN": ["使用指南", "教材", "练习", "GAME", "计算器", "奥林匹克", "公式", "换算", "视频", "排行榜", "题库", "AI 对话"],
  ru: ["РУКОВОДСТВО ПОЛЬЗОВАТЕЛЯ", "ПРЕДМЕТЫ", "ПРАКТИКА", "GAME", "КАЛЬКУЛЯТОР", "ОЛИМПИАДА", "ФОРМУЛЫ", "КОНВЕРТЕР", "ВИДЕО", "РЕЙТИНГ", "БАНК ЗАДАНИЙ", "ЧАТ С ИИ"],
  }, language);
  return (
    <MockupFrame title={frameTitle}>
      <div className="p-2 grid grid-cols-3 gap-1">
        {items.map((m) => (
          <div key={m} className="bg-white/5 border border-white/10 rounded p-1 text-center">
            <div className="w-3 h-3 rounded-sm bg-cyan-400/40 mx-auto mb-1" />
            <p className="text-[5px] text-white/60 leading-tight">{m}</p>
          </div>
        ))}
      </div>
    </MockupFrame>
  );
};

/* ── SLIDE 4 MOCKUP: Materi Matematika ── */
const MateriMockup = () => {
  const { language } = useLanguage();
  const m = pickLang({
    id: { frameTitle: "BUKU ANIMASI MATEMATIKA", title: "BUKU ANIMASI MATEMATIKA", grades: ["KELAS 7", "KELAS 8", "KELAS 9"], action: "BELAJAR" },
    en: { frameTitle: "ANIMATED MATH BOOK",       title: "ANIMATED MATH BOOK",       grades: ["GRADE 7", "GRADE 8", "GRADE 9"], action: "LEARN" },
    ja: { frameTitle: "アニメーション数学",         title: "アニメーション数学",         grades: ["中学1年",  "中学2年",  "中学3年"],  action: "学習" },
  "ms-MY": { frameTitle: "BUKU MATEMATIK ANIMASI",       title: "BUKU MATEMATIK ANIMASI",       grades: ["TINGKATAN 7", "TINGKATAN 8", "TINGKATAN 9"], action: "BELAJAR" },
  "zh-CN": { frameTitle: "动画数学书",       title: "动画数学书",       grades: ["七年级", "八年级", "九年级"], action: "学习" },
  ru: { frameTitle: "АНИМИРОВАННЫЙ УЧЕБНИК",       title: "АНИМИРОВАННЫЙ УЧЕБНИК",       grades: ["7 КЛАСС", "8 КЛАСС", "9 КЛАСС"], action: "УЧИТЬ" },
  }, language);
  return (
    <MockupFrame title={m.frameTitle} accentColor="text-cyan-400">
      <div className="p-3 space-y-2">
        <p className="text-[9px] text-cyan-300 font-bold text-center">{m.title}</p>
        {m.grades.map((k) => (
          <div key={k} className="flex items-center justify-between bg-white/5 border border-white/10 rounded px-2 py-1.5">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-cyan-400/40" />
              <span className="text-[8px] text-white/70">{k}</span>
            </div>
            <span className="text-[7px] text-cyan-400">{m.action}</span>
          </div>
        ))}
      </div>
    </MockupFrame>
  );
};

/* ── SLIDES 5-17 MOCKUPS: Unchanged (next phases) ── */
/* ── SLIDE 5 MOCKUP: Latihan Mandiri ── */
const LatihanMockup = () => {
  const { language } = useLanguage();
  const m = pickLang({
    id: { frameTitle: "TUGAS-LATIHAN MANDIRI", sectionTitle: "TUGAS-LATIHAN MANDIRI", grades: ["KELAS 7", "KELAS 8", "KELAS 9"], action: "BUKA" },
    en: { frameTitle: "PRACTICE TASKS",          sectionTitle: "PRACTICE TASKS",          grades: ["GRADE 7", "GRADE 8", "GRADE 9"], action: "OPEN" },
    ja: { frameTitle: "練習課題",                  sectionTitle: "練習課題",                  grades: ["中学1年",  "中学2年",  "中学3年"],  action: "開く" },
  "ms-MY": { frameTitle: "TUGASAN LATIHAN",          sectionTitle: "TUGASAN LATIHAN",          grades: ["TINGKATAN 7", "TINGKATAN 8", "TINGKATAN 9"], action: "BUKA" },
  "zh-CN": { frameTitle: "练习任务",          sectionTitle: "练习任务",          grades: ["七年级", "八年级", "九年级"], action: "打开" },
  ru: { frameTitle: "ЗАДАНИЯ",          sectionTitle: "ЗАДАНИЯ",          grades: ["7 КЛАСС", "8 КЛАСС", "9 КЛАСС"], action: "ОТКРЫТЬ" },
  }, language);
  return (
    <MockupFrame title={m.frameTitle} accentColor="text-yellow-400">
      <div className="p-3 space-y-2">
        <p className="text-[9px] text-yellow-300 font-bold text-center">{m.sectionTitle}</p>
        {m.grades.map((k) => (
          <div key={k} className="flex items-center justify-between bg-white/5 border border-white/10 rounded px-2 py-1.5">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-yellow-400/40" />
              <span className="text-[8px] text-white/70">{k}</span>
            </div>
            <span className="text-[7px] text-yellow-400">{m.action}</span>
          </div>
        ))}
      </div>
    </MockupFrame>
  );
};

/* ── SLIDE 7 MOCKUP: Numatik Gamez ── */
const GameMockup = () => {
  const { language } = useLanguage();
  const m = pickLang({
    id: { grades: ["KELAS 7", "KELAS 8", "KELAS 9"], action: "MAIN" },
    en: { grades: ["GRADE 7", "GRADE 8", "GRADE 9"], action: "PLAY" },
    ja: { grades: ["中学1年",  "中学2年",  "中学3年"],  action: "プレイ" },
  "ms-MY": { grades: ["TINGKATAN 7", "TINGKATAN 8", "TINGKATAN 9"], action: "MAIN" },
  "zh-CN": { grades: ["七年级", "八年级", "九年级"], action: "开始玩" },
  ru: { grades: ["7 КЛАСС", "8 КЛАСС", "9 КЛАСС"], action: "ИГРАТЬ" },
  }, language);
  return (
    <MockupFrame title="NUMATIK GAMEZ" accentColor="text-orange-400">
      <div className="p-3 space-y-2">
        <p className="text-[9px] text-orange-300 font-bold text-center">NUMATIK GAMEZ</p>
        {m.grades.map((k) => (
          <div key={k} className="flex items-center justify-between bg-white/5 border border-white/10 rounded px-2 py-1.5">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-orange-400/40" />
              <span className="text-[8px] text-white/70">{k}</span>
            </div>
            <span className="text-[7px] text-orange-400">{m.action}</span>
          </div>
        ))}
      </div>
    </MockupFrame>
  );
};

/* ── SLIDE 8 MOCKUP: Kalkulator Scientific ── */
const KalkulatorMockup = () => {
  const { language } = useLanguage();
  const frameTitle = pickLang({ id: "KALKULATOR SCIENTIFIC", en: "SCIENTIFIC CALCULATOR", ja: "関数電卓",
  "ms-MY": "KALKULATOR SAINTIFIK",
  "zh-CN": "科学计算器",
  ru: "ИНЖЕНЕРНЫЙ КАЛЬКУЛЯТОР" }, language);
  return (
  <MockupFrame title={frameTitle} accentColor="text-purple-400">
    <div className="p-2">
      <div className="bg-white/5 rounded mb-2 h-8 flex items-end justify-end pr-2">
        <span className="text-[10px] text-white/80">0</span>
      </div>
      <div className="grid grid-cols-4 gap-0.5">
        {["sin","cos","tan","log","√","x²","xʸ","|x|","7","8","9","DEL","4","5","6","×","1","2","3","−","0",".","Ans","="].map((k) => (
          <div key={k} className={`rounded text-center py-0.5 text-[6px] ${
            k === "=" ? "bg-orange-500/60 text-white" :
            k === "DEL" ? "bg-red-500/60 text-white" :
            ["sin","cos","tan","log","√","x²","xʸ","|x|"].includes(k) ? "bg-purple-600/40 text-purple-200" :
            "bg-white/10 text-white/70"
          }`}>{k}</div>
        ))}
      </div>
    </div>
  </MockupFrame>
  );
};

/* ── SLIDE 9 MOCKUP: Olimpiade Matematika ── */
const OlimpiadeMockup = () => {
  const { language } = useLanguage();
  const m = pickLang({
    id: { frameTitle: "OLIMPIADE MATEMATIKA",  sectionTitle: "OLIMPIADE MATEMATIKA",  action: "BUKA" },
    en: { frameTitle: "MATH OLYMPIAD",          sectionTitle: "MATH OLYMPIAD",          action: "OPEN" },
    ja: { frameTitle: "数学オリンピック",         sectionTitle: "数学オリンピック",         action: "開く" },
  "ms-MY": { frameTitle: "OLIMPIAD MATEMATIK",          sectionTitle: "OLIMPIAD MATEMATIK",          action: "BUKA" },
  "zh-CN": { frameTitle: "数学奥林匹克",          sectionTitle: "数学奥林匹克",          action: "打开" },
  ru: { frameTitle: "МАТЕМАТИЧЕСКАЯ ОЛИМПИАДА",          sectionTitle: "МАТЕМАТИЧЕСКАЯ ОЛИМПИАДА",          action: "ОТКРЫТЬ" },
  }, language);
  const topics = pickLang({
    id: ["Bilangan Bulat","Bilangan Rasional","Bilangan Berpangkat","KPK dan FPB","Himpunan"],
    en: ["Integers","Rational Numbers","Exponents","LCM & GCF","Sets"],
    ja: ["整数","有理数","累乗","最小公倍数・最大公約数","集合"],
  "ms-MY": ["Integer","Nombor Nisbah","Indeks","GSTK & FSTB","Set"],
  "zh-CN": ["整数","有理数","指数","最小公倍数与最大公因数","集合"],
  ru: ["Целые числа","Рациональные числа","Степени","НОК и НОД","Множества"],
  }, language);
  return (
    <MockupFrame title={m.frameTitle} accentColor="text-yellow-400">
      <div className="p-3 space-y-1.5">
        <p className="text-[9px] text-yellow-300 font-bold text-center">{m.sectionTitle}</p>
        {topics.map((t) => (
          <div key={t} className="flex items-center justify-between bg-white/5 border border-yellow-400/20 rounded px-2 py-1">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 text-yellow-400">🏆</div>
              <span className="text-[7px] text-white/70">{t}</span>
            </div>
            <span className="text-[6px] text-yellow-400">{m.action}</span>
          </div>
        ))}
      </div>
    </MockupFrame>
  );
};

/* ── SLIDE 10 MOCKUP: Kumpulan Rumus ── */
const RumusMockup = () => {
  const { language } = useLanguage();
  const m = pickLang({
    id: { frameTitle: "KUMPULAN RUMUS",    sectionTitle: "KUMPULAN RUMUS" },
    en: { frameTitle: "FORMULA COLLECTION", sectionTitle: "FORMULA COLLECTION" },
    ja: { frameTitle: "数式集",              sectionTitle: "数式集" },
  "ms-MY": { frameTitle: "KOLEKSI FORMULA", sectionTitle: "KOLEKSI FORMULA" },
  "zh-CN": { frameTitle: "公式大全", sectionTitle: "公式大全" },
  ru: { frameTitle: "СБОРНИК ФОРМУЛ", sectionTitle: "СБОРНИК ФОРМУЛ" },
  }, language);
  const categories = pickLang({
    id: ["Aljabar","Geometri","Statistika","Trigonometri"],
    en: ["Algebra","Geometry","Statistics","Trigonometry"],
    ja: ["代数","図形","統計","三角法"],
  "ms-MY": ["Algebra","Geometri","Statistik","Trigonometri"],
  "zh-CN": ["代数","几何","统计","三角学"],
  ru: ["Алгебра","Геометрия","Статистика","Тригонометрия"],
  }, language);
  return (
    <MockupFrame title={m.frameTitle} accentColor="text-green-400">
      <div className="p-3 space-y-1.5">
        <p className="text-[9px] text-green-300 font-bold text-center">{m.sectionTitle}</p>
        {categories.map((t) => (
          <div key={t} className="bg-white/5 border border-green-400/20 rounded px-2 py-1.5">
            <p className="text-[8px] text-green-300">{t}</p>
            <p className="text-[6px] text-white/40 mt-0.5">L = π × r²  |  A = ½bh</p>
          </div>
        ))}
      </div>
    </MockupFrame>
  );
};

/* ── SLIDE 11 MOCKUP: Konversi Satuan ── */
const KonversiMockup = () => {
  const { language } = useLanguage();
  const m = pickLang({
    id: { frameTitle: "KONVERSI SATUAN", sectionTitle: "KONVERSI SATUAN", units: ["Panjang","Berat","Suhu","Waktu","Luas","Volume"] },
    en: { frameTitle: "UNIT CONVERTER",  sectionTitle: "UNIT CONVERTER",  units: ["Length","Weight","Temperature","Time","Area","Volume"] },
    ja: { frameTitle: "単位変換",          sectionTitle: "単位変換",          units: ["長さ","重さ","温度","時間","面積","体積"] },
  "ms-MY": { frameTitle: "PENUKARAN UNIT",  sectionTitle: "PENUKARAN UNIT",  units: ["Panjang","Berat","Suhu","Masa","Luas","Isi Padu"] },
  "zh-CN": { frameTitle: "单位换算",  sectionTitle: "单位换算",  units: ["长度","重量","温度","时间","面积","体积"] },
  ru: { frameTitle: "ПЕРЕВОД ЕДИНИЦ",  sectionTitle: "ПЕРЕВОД ЕДИНИЦ",  units: ["Длина","Масса","Температура","Время","Площадь","Объём"] },
  }, language);
  return (
    <MockupFrame title={m.frameTitle} accentColor="text-blue-400">
      <div className="p-3 space-y-2">
        <p className="text-[9px] text-blue-300 font-bold text-center">{m.sectionTitle}</p>
        <div className="grid grid-cols-2 gap-1">
          {m.units.map((t) => (
            <div key={t} className="bg-white/5 border border-blue-400/20 rounded p-1 text-center">
              <p className="text-[7px] text-blue-300">{t}</p>
            </div>
          ))}
        </div>
        <div className="bg-white/5 rounded px-2 py-1.5 flex items-center gap-1">
          <div className="flex-1 bg-white/10 rounded text-[6px] text-white/50 px-1 py-0.5">1 km</div>
          <span className="text-[8px] text-blue-400">⇄</span>
          <div className="flex-1 bg-white/10 rounded text-[6px] text-white/50 px-1 py-0.5">1000 m</div>
        </div>
      </div>
    </MockupFrame>
  );
};

/* ── SLIDE 12 MOCKUP: Video Pembelajaran ── */
const VideoMockup = () => {
  const { language } = useLanguage();
  const m = pickLang({
    id: { frameTitle: "VIDEO PEMBELAJARAN", sectionTitle: "VIDEO PEMBELAJARAN", grades: ["Kelas 7","Kelas 8","Kelas 9"], subtitle: "Video Materi" },
    en: { frameTitle: "LEARNING VIDEOS",    sectionTitle: "LEARNING VIDEOS",    grades: ["Grade 7","Grade 8","Grade 9"], subtitle: "Learning Materials" },
    ja: { frameTitle: "学習動画",             sectionTitle: "学習動画",             grades: ["中学1年", "中学2年", "中学3年"], subtitle: "学習教材" },
  "ms-MY": { frameTitle: "VIDEO PEMBELAJARAN",    sectionTitle: "VIDEO PEMBELAJARAN",    grades: ["Kelas 7","Kelas 8","Kelas 9"], subtitle: "Bahan Pembelajaran" },
  "zh-CN": { frameTitle: "学习视频",    sectionTitle: "学习视频",    grades: ["七年级","八年级","九年级"], subtitle: "学习教材" },
  ru: { frameTitle: "ОБУЧАЮЩИЕ ВИДЕО",    sectionTitle: "ОБУЧАЮЩИЕ ВИДЕО",    grades: ["7 класс","8 класс","9 класс"], subtitle: "Учебные материалы" },
  }, language);
  return (
    <MockupFrame title={m.frameTitle} accentColor="text-pink-400">
      <div className="p-3 space-y-2">
        <p className="text-[9px] text-pink-300 font-bold text-center">{m.sectionTitle}</p>
        {m.grades.map((k) => (
          <div key={k} className="flex items-center gap-2 bg-white/5 border border-pink-400/20 rounded px-2 py-1.5">
            <div className="w-5 h-5 rounded bg-pink-500/30 flex items-center justify-center">
              <div className="w-0 h-0 border-t-[3px] border-t-transparent border-l-[6px] border-l-pink-300 border-b-[3px] border-b-transparent ml-0.5" />
            </div>
            <p className="text-[8px] text-white/70">{k} — {m.subtitle}</p>
          </div>
        ))}
      </div>
    </MockupFrame>
  );
};

const PerigkatMockup = () => (
  <MockupFrame title="PAPAN PERINGKAT" accentColor="text-yellow-400">
    <div className="p-3 space-y-1.5">
      <p className="text-[9px] text-yellow-300 font-bold text-center">🏅 PAPAN PERINGKAT</p>
      {[["🥇","Andi Pratama","9.850"],["🥈","Siti Rahayu","9.200"],["🥉","Budi Santoso","8.750"],["4","Dewi Lestari","8.100"]].map(([rank, name, score]) => (
        <div key={name} className="flex items-center gap-2 bg-white/5 rounded px-2 py-1">
          <span className="text-[8px]">{rank}</span>
          <span className="text-[7px] text-white/70 flex-1">{name}</span>
          <span className="text-[7px] text-yellow-400">{score}</span>
        </div>
      ))}
    </div>
  </MockupFrame>
);

const BankSoalMockup = () => {
  const { language } = useLanguage();
  const m = pickLang({
    id: { frameTitle: "BANK SOAL",     topics: ["Bilangan Bulat","Aljabar","Geometri","Perbandingan","Statistika","Himpunan","Persamaan","Fungsi"] },
    en: { frameTitle: "QUESTION BANK", topics: ["Integers","Algebra","Geometry","Ratios","Statistics","Sets","Equations","Functions"] },
    ja: { frameTitle: "問題バンク",      topics: ["整数","代数","図形","比","統計","集合","方程式","関数"] },
  "ms-MY": { frameTitle: "BANK SOALAN", topics: ["Integer","Algebra","Geometri","Nisbah","Statistik","Set","Persamaan","Fungsi"] },
  "zh-CN": { frameTitle: "题库", topics: ["整数","代数","几何","比例","统计","集合","方程","函数"] },
  ru: { frameTitle: "БАНК ЗАДАНИЙ", topics: ["Целые числа","Алгебра","Геометрия","Отношения","Статистика","Множества","Уравнения","Функции"] },
  }, language);
  return (
    <MockupFrame title={m.frameTitle} accentColor="text-cyan-400">
      <div className="p-2">
        <p className="text-[9px] text-cyan-300 font-bold text-center mb-2">{m.frameTitle}</p>
        <div className="grid grid-cols-2 gap-1">
          {m.topics.map((t) => (
            <div key={t} className="bg-white/5 border border-cyan-400/20 rounded p-1 text-center">
              <div className="w-3 h-3 rounded-sm bg-cyan-400/30 mx-auto mb-0.5" />
              <p className="text-[5.5px] text-white/60">{t}</p>
            </div>
          ))}
        </div>
      </div>
    </MockupFrame>
  );
};

const ChatMockup = () => {
  const { language } = useLanguage();
  const m = pickLang({
    id: {
      greeting: "Halo Sobat Numatik! 🚀 Ada yang bisa aku bantu?",
      userQ: "Bagaimana cara menghitung luas lingkaran?",
      aiReply: "L = π × r² dimana r adalah jari-jari lingkaran...",
      placeholder: "Ketik pertanyaan...",
    },
    en: {
      greeting: "Hello! 🚀 How can I help you?",
      userQ: "How do you calculate the area of a circle?",
      aiReply: "A = π × r² where r is the radius of the circle...",
      placeholder: "Type your question...",
    },
    ja: {
      greeting: "こんにちは！🚀 何かお手伝いできますか？",
      userQ: "円の面積はどうやって計算しますか？",
      aiReply: "A = π × r²（rは円の半径）...",
      placeholder: "質問を入力...",
    },
  "ms-MY": {
      greeting: "Helo! 🚀 Apa yang boleh saya bantu?",
      userQ: "Bagaimanakah cara mengira luas bulatan?",
      aiReply: "A = π × r² dengan r ialah jejari bulatan...",
      placeholder: "Taip soalan anda...",
    },
  "zh-CN": {
      greeting: "你好！🚀 需要我帮什么忙？",
      userQ: "圆的面积怎么计算？",
      aiReply: "A = π × r²，其中 r 是圆的半径……",
      placeholder: "输入你的问题……",
    },
  ru: {
      greeting: "Привет! 🚀 Чем могу помочь?",
      userQ: "Как вычислить площадь круга?",
      aiReply: "A = π × r², где r — радиус круга...",
      placeholder: "Введите вопрос...",
    },
  }, language);
  return (
    <MockupFrame title="NUMATIK AI" accentColor="text-purple-400">
      <div className="p-2 flex flex-col h-full">
        <p className="text-[8px] text-purple-300 font-bold text-center mb-1.5">NUMATIK AI 🤖</p>
        <div className="flex-1 space-y-1 overflow-hidden">
          <div className="flex gap-1">
            <div className="w-4 h-4 rounded-full bg-purple-500/50 shrink-0 mt-0.5" />
            <div className="bg-purple-900/40 border border-purple-500/20 rounded px-1.5 py-1 max-w-[80%]">
              <p className="text-[6px] text-white/70">{m.greeting}</p>
            </div>
          </div>
          <div className="flex gap-1 justify-end">
            <div className="bg-blue-900/40 border border-blue-500/20 rounded px-1.5 py-1 max-w-[80%]">
              <p className="text-[6px] text-white/70">{m.userQ}</p>
            </div>
          </div>
          <div className="flex gap-1">
            <div className="w-4 h-4 rounded-full bg-purple-500/50 shrink-0 mt-0.5" />
            <div className="bg-purple-900/40 border border-purple-500/20 rounded px-1.5 py-1 max-w-[80%]">
              <p className="text-[6px] text-white/70">{m.aiReply}</p>
            </div>
          </div>
        </div>
        <div className="flex gap-1 mt-1">
          <div className="flex-1 bg-white/10 rounded px-1.5 py-1">
            <p className="text-[6px] text-white/30">{m.placeholder}</p>
          </div>
          <div className="w-5 h-5 rounded bg-gradient-to-r from-purple-600 to-blue-500 flex items-center justify-center">
            <div className="w-2 h-2 text-white text-[8px]">→</div>
          </div>
        </div>
      </div>
    </MockupFrame>
  );
};

const TKAMockup = () => {
  const { language } = useLanguage();
  const m = pickLang({
    id: {
      sectionTitle: "TES KEMAMPUAN AKADEMIK",
      questionNo: "Soal No. 1 dari 20",
      question: "Jika x² + 5x + 6 = 0, maka nilai x adalah...",
      optA: "A. x = -2 dan x = -3",
      optB: "B. x = 2 dan x = 3",
      answered: "12/20 dijawab",
    },
    en: {
      sectionTitle: "ACADEMIC ABILITY TEST",
      questionNo: "Question No. 1 of 20",
      question: "If x² + 5x + 6 = 0, then the values of x are...",
      optA: "A. x = -2 and x = -3",
      optB: "B. x = 2 and x = 3",
      answered: "12/20 answered",
    },
    ja: {
      sectionTitle: "学力テスト（TKA）",
      questionNo: "問題 1 / 20",
      question: "x² + 5x + 6 = 0 のとき、xの値は...",
      optA: "A. x = -2 と x = -3",
      optB: "B. x = 2 と x = 3",
      answered: "12/20 回答済み",
    },
  "ms-MY": {
      sectionTitle: "UJIAN KEUPAYAAN AKADEMIK",
      questionNo: "Soalan No. 1 daripada 20",
      question: "Jika x² + 5x + 6 = 0, maka nilai x ialah...",
      optA: "A. x = -2 dan x = -3",
      optB: "B. x = 2 dan x = 3",
      answered: "12/20 dijawab",
    },
  "zh-CN": {
      sectionTitle: "学业能力测试",
      questionNo: "第 1 题，共 20 题",
      question: "如果 x² + 5x + 6 = 0，那么 x 的值是……",
      optA: "A. x = -2 和 x = -3",
      optB: "B. x = 2 和 x = 3",
      answered: "已答 12/20",
    },
  ru: {
      sectionTitle: "ТЕСТ АКАДЕМИЧЕСКИХ СПОСОБНОСТЕЙ",
      questionNo: "Вопрос № 1 из 20",
      question: "Если x² + 5x + 6 = 0, то значения x равны...",
      optA: "A. x = -2 и x = -3",
      optB: "B. x = 2 и x = 3",
      answered: "Отвечено 12/20",
    },
  }, language);
  const frameLabel = pickLang({ id: "TES KEMAMPUAN AKADEMIK", en: "ACADEMIC ABILITY TEST", ja: "学力テスト", "ms-MY": "UJIAN KEUPAYAAN AKADEMIK", "zh-CN": "学业能力测试", ru: "ТЕСТ СПОСОБНОСТЕЙ" }, language);
  return (
    <MockupFrame title={frameLabel} accentColor="text-indigo-400">
      <div className="p-3 space-y-2">
        <p className="text-[8px] text-indigo-300 font-bold text-center">{m.sectionTitle}</p>
        <div className="bg-white/5 rounded px-2 py-2 border border-indigo-400/20">
          <p className="text-[7px] text-white/70 mb-1.5">{m.questionNo}</p>
          <p className="text-[6px] text-white/60">{m.question}</p>
          {[m.optA, m.optB].map((o) => (
            <div key={o} className="mt-1 bg-white/5 rounded px-1.5 py-0.5">
              <p className="text-[5.5px] text-white/50">{o}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-between">
          <div className="bg-indigo-500/20 rounded px-2 py-0.5">
            <p className="text-[6px] text-indigo-300">⏱ 45:00</p>
          </div>
          <div className="bg-indigo-500/20 rounded px-2 py-0.5">
            <p className="text-[6px] text-indigo-300">{m.answered}</p>
          </div>
        </div>
      </div>
    </MockupFrame>
  );
};

const PengaturanMockup = () => {
  const { language } = useLanguage();
  const m = pickLang({
    id: {
      sectionTitle: "⚙️ PENGATURAN",
      items: [
        ["Mode Tampilan", "🌙 Gelap / ☀️ Terang"],
        ["Suara Latar", "ON / OFF"],
        ["Efek Suara", "ON / OFF"],
      ] as [string, string][],
    },
    en: {
      sectionTitle: "⚙️ SETTINGS",
      items: [
        ["Display Mode", "🌙 Dark / ☀️ Light"],
        ["Background Music", "ON / OFF"],
        ["Sound Effects", "ON / OFF"],
      ] as [string, string][],
    },
    ja: {
      sectionTitle: "⚙️ 設定",
      items: [
        ["表示モード", "🌙 ダーク / ☀️ ライト"],
        ["BGM", "ON / OFF"],
        ["効果音", "ON / OFF"],
      ] as [string, string][],
    },
  "ms-MY": {
      sectionTitle: "⚙️ TETAPAN",
      items: [
        ["Mod Paparan", "🌙 Gelap / ☀️ Cerah"],
        ["Muzik Latar", "ON / OFF"],
        ["Kesan Bunyi", "ON / OFF"],
      ] as [string, string][],
    },
  "zh-CN": {
      sectionTitle: "⚙️ 设置",
      items: [
        ["显示模式", "🌙 深色 / ☀️ 浅色"],
        ["背景音乐", "ON / OFF"],
        ["音效", "ON / OFF"],
      ] as [string, string][],
    },
  ru: {
      sectionTitle: "⚙️ НАСТРОЙКИ",
      items: [
        ["Режим экрана", "🌙 Тёмный / ☀️ Светлый"],
        ["Фоновая музыка", "ON / OFF"],
        ["Звуковые эффекты", "ON / OFF"],
      ] as [string, string][],
    },
  }, language);
  const frameLabel = pickLang({ id: "PENGATURAN", en: "SETTINGS", ja: "設定", "ms-MY": "TETAPAN", "zh-CN": "设置", ru: "НАСТРОЙКИ" }, language);
  return (
    <MockupFrame title={frameLabel} accentColor="text-gray-400">
      <div className="p-3 space-y-2">
        <p className="text-[9px] text-gray-300 font-bold text-center">{m.sectionTitle}</p>
        <div className="space-y-1.5">
          {m.items.map(([label, val]) => (
            <div key={label} className="flex items-center justify-between bg-white/5 border border-white/10 rounded px-2 py-1.5">
              <span className="text-[7px] text-white/60">{label}</span>
              <span className="text-[7px] text-cyan-400">{val}</span>
            </div>
          ))}
        </div>
      </div>
    </MockupFrame>
  );
};

/* ── SLIDE 3 MOCKUP: Ruang Untuk Guru ── */
const RuangGuruMockup = () => {
  const { language } = useLanguage();
  const rg = pickLang({
    id: {
      frameTitle: "RUANG UNTUK GURU",
      sectionTitle: "👨‍🏫 RUANG UNTUK GURU",
      items: [
        { icon: "🎯", label: "CP" },
        { icon: "📋", label: "ATP" },
        { icon: "📖", label: "RPP" },
        { icon: "🤝", label: "KEYAKINAN" },
        { icon: "💌", label: "PESAN" },
        { icon: "✅", label: "RUBRIK" },
        { icon: "📓", label: "JURNAL" },
        { icon: "📅", label: "AGENDA" },
        { icon: "🎮", label: "GAME" },
      ],
    },
    en: {
      frameTitle: "TEACHER'S ROOM",
      sectionTitle: "👨‍🏫 TEACHER'S ROOM",
      items: [
        { icon: "🎯", label: "CP" },
        { icon: "📋", label: "ATP" },
        { icon: "📖", label: "RPP" },
        { icon: "🤝", label: "AGREEMENT" },
        { icon: "💌", label: "FEEDBACK" },
        { icon: "✅", label: "RUBRIC" },
        { icon: "📓", label: "JOURNAL" },
        { icon: "📅", label: "AGENDA" },
        { icon: "🎮", label: "GAME" },
      ],
    },
    ja: {
      frameTitle: "教師用ルーム",
      sectionTitle: "👨‍🏫 教師用ルーム",
      items: [
        { icon: "🎯", label: "CP" },
        { icon: "📋", label: "ATP" },
        { icon: "📖", label: "RPP" },
        { icon: "🤝", label: "学級目標" },
        { icon: "💌", label: "感想" },
        { icon: "✅", label: "評価" },
        { icon: "📓", label: "日誌" },
        { icon: "📅", label: "予定" },
        { icon: "🎮", label: "ゲーム" },
      ],
    },
  "ms-MY": {
      frameTitle: "BILIK GURU",
      sectionTitle: "👨‍🏫 BILIK GURU",
      items: [
        { icon: "🎯", label: "CP" },
        { icon: "📋", label: "ATP" },
        { icon: "📖", label: "RPP" },
        { icon: "🤝", label: "PERSETUJUAN" },
        { icon: "💌", label: "MAKLUM BALAS" },
        { icon: "✅", label: "RUBRIK" },
        { icon: "📓", label: "JURNAL" },
        { icon: "📅", label: "AGENDA" },
        { icon: "🎮", label: "GAME" },
      ],
    },
  "zh-CN": {
      frameTitle: "教师空间",
      sectionTitle: "👨‍🏫 教师空间",
      items: [
        { icon: "🎯", label: "CP" },
        { icon: "📋", label: "ATP" },
        { icon: "📖", label: "RPP" },
        { icon: "🤝", label: "班级公约" },
        { icon: "💌", label: "反馈" },
        { icon: "✅", label: "评分标准" },
        { icon: "📓", label: "日志" },
        { icon: "📅", label: "日程" },
        { icon: "🎮", label: "GAME" },
      ],
    },
  ru: {
      frameTitle: "КОМНАТА УЧИТЕЛЯ",
      sectionTitle: "👨‍🏫 КОМНАТА УЧИТЕЛЯ",
      items: [
        { icon: "🎯", label: "CP" },
        { icon: "📋", label: "ATP" },
        { icon: "📖", label: "RPP" },
        { icon: "🤝", label: "ПРАВИЛА" },
        { icon: "💌", label: "ОТЗЫВЫ" },
        { icon: "✅", label: "КРИТЕРИИ" },
        { icon: "📓", label: "ЖУРНАЛ" },
        { icon: "📅", label: "ПЛАН" },
        { icon: "🎮", label: "GAME" },
      ],
    },
  }, language);
  return (
    <MockupFrame title={rg.frameTitle} accentColor="text-cyan-400">
      <div className="p-2 space-y-1.5">
        <p className="text-[8px] text-cyan-300 font-bold text-center">{rg.sectionTitle}</p>
        <div className="grid grid-cols-3 gap-1">
          {rg.items.map((item) => (
            <div key={item.label} className="bg-white/5 border border-cyan-400/20 rounded p-1 text-center">
              <div className="text-[9px] mb-0.5">{item.icon}</div>
              <p className="text-[5px] text-white/60 leading-tight">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </MockupFrame>
  );
};

/* ── SLIDE 6 MOCKUP: LKPD ── */
const LKPDMockup = () => {
  const { language } = useLanguage();
  const m = pickLang({
    id: { sectionTitle: "📋 LEMBAR KERJA PESERTA DIDIK", grades: ["KELAS 7", "KELAS 8", "KELAS 9"], subtitle: "LKPD matematika SMP",        action: "BUKA" },
    en: { sectionTitle: "📋 STUDENT WORKSHEETS",          grades: ["GRADE 7", "GRADE 8", "GRADE 9"], subtitle: "Junior high math worksheet",   action: "OPEN" },
    ja: { sectionTitle: "📋 学習ワークシート",              grades: ["中学1年",  "中学2年",  "中学3年"],  subtitle: "中学数学ワークシート",           action: "開く" },
  "ms-MY": { sectionTitle: "📋 LEMBARAN KERJA MURID",          grades: ["TINGKATAN 7", "TINGKATAN 8", "TINGKATAN 9"], subtitle: "Lembaran kerja matematik menengah rendah",   action: "BUKA" },
  "zh-CN": { sectionTitle: "📋 学生工作单",          grades: ["七年级", "八年级", "九年级"], subtitle: "初中数学工作单",   action: "打开" },
  ru: { sectionTitle: "📋 РАБОЧИЕ ЛИСТЫ УЧЕНИКА",          grades: ["7 КЛАСС", "8 КЛАСС", "9 КЛАСС"], subtitle: "Рабочий лист по математике",   action: "ОТКРЫТЬ" },
  }, language);
  return (
    <MockupFrame title="LKPD" accentColor="text-cyan-400">
      <div className="p-3 space-y-2">
        <p className="text-[8px] text-cyan-300 font-bold text-center">{m.sectionTitle}</p>
        {m.grades.map((k) => (
          <div key={k} className="flex items-center gap-2 bg-white/5 border border-cyan-400/20 rounded px-2 py-1.5">
            <div className="w-4 h-4 rounded bg-cyan-500/30 flex items-center justify-center text-[8px]">🎓</div>
            <div className="flex-1">
              <p className="text-[8px] text-white/80 font-semibold">{k}</p>
              <p className="text-[5.5px] text-white/40">{m.subtitle}</p>
            </div>
            <span className="text-[6px] text-cyan-400 font-bold">{m.action}</span>
          </div>
        ))}
      </div>
    </MockupFrame>
  );
};

/* ── SLIDE 2 MOCKUP: Navigasi Aplikasi ── */
const NavPetunjukMockup = () => {
  const { language } = useLanguage();
  const nav = pickLang({
    id: {
      frameTitle: "NAVIGASI APLIKASI",
      sectionTitle: "Tombol Navigasi",
      items: [
        { icon: "🏠", label: "Home",    desc: "Kembali ke halaman utama" },
        { icon: "←",  label: "Kembali", desc: "Halaman sebelumnya" },
        { icon: "→",  label: "Lanjut",  desc: "Halaman berikutnya" },
        { icon: "✕",  label: "Keluar",  desc: "Menutup aplikasi" },
      ],
    },
    en: {
      frameTitle: "APP NAVIGATION",
      sectionTitle: "Navigation Buttons",
      items: [
        { icon: "🏠", label: "Home", desc: "Return to home page" },
        { icon: "←",  label: "Back", desc: "Previous page" },
        { icon: "→",  label: "Next", desc: "Next page" },
        { icon: "✕",  label: "Exit", desc: "Close the app" },
      ],
    },
    ja: {
      frameTitle: "ナビゲーション",
      sectionTitle: "ナビゲーションボタン",
      items: [
        { icon: "🏠", label: "ホーム", desc: "ホームページに戻る" },
        { icon: "←",  label: "戻る",   desc: "前のページ" },
        { icon: "→",  label: "次へ",   desc: "次のページ" },
        { icon: "✕",  label: "終了",   desc: "アプリを閉じる" },
      ],
    },
  "ms-MY": {
      frameTitle: "NAVIGASI APLIKASI",
      sectionTitle: "Butang Navigasi",
      items: [
        { icon: "🏠", label: "Utama", desc: "Kembali ke halaman utama" },
        { icon: "←",  label: "Kembali", desc: "Halaman sebelumnya" },
        { icon: "→",  label: "Seterusnya", desc: "Halaman seterusnya" },
        { icon: "✕",  label: "Keluar", desc: "Tutup aplikasi" },
      ],
    },
  "zh-CN": {
      frameTitle: "应用导航",
      sectionTitle: "导航按钮",
      items: [
        { icon: "🏠", label: "主页", desc: "返回主页" },
        { icon: "←",  label: "返回", desc: "上一页" },
        { icon: "→",  label: "下一页", desc: "下一页" },
        { icon: "✕",  label: "退出", desc: "关闭应用" },
      ],
    },
  ru: {
      frameTitle: "НАВИГАЦИЯ ПО ПРИЛОЖЕНИЮ",
      sectionTitle: "Кнопки навигации",
      items: [
        { icon: "🏠", label: "Главная", desc: "Вернуться на главную" },
        { icon: "←",  label: "Назад", desc: "Предыдущая страница" },
        { icon: "→",  label: "Далее", desc: "Следующая страница" },
        { icon: "✕",  label: "Выход", desc: "Закрыть приложение" },
      ],
    },
  }, language);
  return (
    <MockupFrame title={nav.frameTitle} accentColor="text-cyan-400">
      <div className="p-3 space-y-2">
        <p className="text-[8px] text-cyan-300 font-bold text-center mb-2">{nav.sectionTitle}</p>
        {nav.items.map((item) => (
          <div key={item.label} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded px-2 py-1.5">
            <div className="w-5 h-5 rounded bg-cyan-500/20 flex items-center justify-center text-[9px]">{item.icon}</div>
            <div>
              <p className="text-[7px] text-white/80 font-semibold">{item.label}</p>
              <p className="text-[6px] text-white/40">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </MockupFrame>
  );
};

/* ─────────────────────────────────────────────────────────────
   SLIDES BUILDER  — slides 1-4 trilingual, 5-17 unchanged (ID)
───────────────────────────────────────────────────────────── */
function getSlides(language: Language): Slide[] {
  /* ── Slide 1: Welcome ── */
  const s1 = pickLang({
    id: {
      title: "Selamat Datang di NUMATIK",
      desc: "NUMATIK (Numerasi Aktif dengan Teknologi Informasi dan Komunikasi) adalah aplikasi pembelajaran matematika interaktif untuk siswa SMP kelas 7, 8, dan 9. Dirancang dengan tema galaksi dan Salju yang seru dan modern.",
      steps: [
        "Buka aplikasi dan klik tombol 'MULAI' di halaman beranda",
        "Pilih menu yang ingin kamu gunakan dari Menu Utama",
        "Gunakan tombol navigasi di sudut layar untuk berpindah halaman",
        "Nikmati belajar matematika dengan cara yang seru!",
      ],
    },
    en: {
      title: "Welcome to NUMATIK",
      desc: "NUMATIK (Numerasi Aktif dengan Teknologi Informasi dan Komunikasi) is an interactive math learning app for junior high school students in grades 7, 8, and 9. Designed with a fun and modern galaxy and snow theme.",
      steps: [
        "Open the app and click the 'START' button on the home page",
        "Choose the menu you want to use from the Main Menu",
        "Use the navigation buttons in the corner of the screen to switch pages",
        "Enjoy learning math in a fun way!",
      ],
    },
    ja: {
      title: "NUMATIKへようこそ",
      desc: "NUMATIKは中学1・2・3年生向けのインタラクティブな数学学習アプリです。銀河と雪をテーマにした楽しくモダンなデザインが特徴です。",
      steps: [
        "アプリを開き、ホーム画面の「スタート」ボタンをクリック",
        "メインメニューから使いたいメニューを選択",
        "画面の角にあるナビゲーションボタンでページを移動",
        "楽しく数学を学ぼう！",
      ],
    },
  "ms-MY": {
      title: "Selamat Datang ke NUMATIK",
      desc: "NUMATIK (Numerasi Aktif dengan Teknologi Informasi dan Komunikasi) ialah aplikasi pembelajaran matematik interaktif untuk murid menengah rendah kelas 7, 8 dan 9. Direka dengan tema galaksi dan salji yang menyeronokkan dan moden.",
      steps: [
        "Buka aplikasi dan klik butang 'MULA' di halaman utama",
        "Pilih menu yang anda mahu gunakan daripada Menu Utama",
        "Gunakan butang navigasi di penjuru skrin untuk bertukar halaman",
        "Nikmati pembelajaran matematik dengan cara yang menyeronokkan!",
      ],
    },
  "zh-CN": {
      title: "欢迎使用 NUMATIK",
      desc: "NUMATIK（Numerasi Aktif dengan Teknologi Informasi dan Komunikasi）是面向初中七、八、九年级学生的互动数学学习应用，采用有趣而现代的银河与雪景主题。",
      steps: [
        "打开应用，点击首页上的“开始”按钮",
        "在主菜单中选择要使用的菜单",
        "使用屏幕角落的导航按钮切换页面",
        "以有趣的方式享受数学学习！",
      ],
    },
  ru: {
      title: "Добро пожаловать в NUMATIK",
      desc: "NUMATIK (Numerasi Aktif dengan Teknologi Informasi dan Komunikasi) — интерактивное приложение по математике для учеников 7, 8 и 9 классов с яркой современной темой галактики и снега.",
      steps: [
        "Откройте приложение и нажмите кнопку «НАЧАТЬ» на главной странице",
        "Выберите нужный раздел в главном меню",
        "Переходите между страницами с помощью кнопок в углах экрана",
        "Изучайте математику с удовольствием!",
      ],
    },
  }, language);

  /* ── Slide 2: Navigation ── */
  const s2 = pickLang({
    id: {
      title: "Navigasi Aplikasi",
      desc: "Terdapat 4 tombol navigasi utama yang selalu tersedia di setiap halaman untuk memudahkan kamu berpindah antar halaman.",
      steps: [
        "🏠 Tombol Home — kembali ke halaman utama kapan saja",
        "← Tombol Kiri — kembali ke halaman sebelumnya",
        "→ Tombol Kanan — lanjut ke halaman berikutnya",
        "✕ Tombol Silang — keluar dari aplikasi",
      ],
    },
    en: {
      title: "App Navigation",
      desc: "There are 4 main navigation buttons always available on every page to help you move between pages easily.",
      steps: [
        "🏠 Home Button — return to the home page at any time",
        "← Left Button — go back to the previous page",
        "→ Right Button — proceed to the next page",
        "✕ Close Button — exit the application",
      ],
    },
    ja: {
      title: "ナビゲーション",
      desc: "すべてのページに4つのメインナビゲーションボタンが常に表示されており、ページ間の移動が簡単にできます。",
      steps: [
        "🏠 ホームボタン — いつでもホームページに戻る",
        "← 左ボタン — 前のページに戻る",
        "→ 右ボタン — 次のページに進む",
        "✕ 閉じるボタン — アプリを終了する",
      ],
    },
  "ms-MY": {
      title: "Navigasi Aplikasi",
      desc: "Terdapat 4 butang navigasi utama yang sentiasa tersedia di setiap halaman untuk memudahkan anda berpindah antara halaman.",
      steps: [
        "🏠 Butang Utama — kembali ke halaman utama pada bila-bila masa",
        "← Butang Kiri — kembali ke halaman sebelumnya",
        "→ Butang Kanan — teruskan ke halaman seterusnya",
        "✕ Butang Tutup — keluar daripada aplikasi",
      ],
    },
  "zh-CN": {
      title: "应用导航",
      desc: "每个页面都有 4 个主要导航按钮，方便你在页面之间切换。",
      steps: [
        "🏠 主页按钮 — 随时返回主页",
        "← 左按钮 — 返回上一页",
        "→ 右按钮 — 前往下一页",
        "✕ 关闭按钮 — 退出应用",
      ],
    },
  ru: {
      title: "Навигация по приложению",
      desc: "На каждой странице есть 4 основные кнопки навигации, чтобы удобно переходить между страницами.",
      steps: [
        "🏠 Кнопка «Домой» — вернуться на главную в любой момент",
        "← Левая кнопка — вернуться на предыдущую страницу",
        "→ Правая кнопка — перейти на следующую страницу",
        "✕ Кнопка закрытия — выйти из приложения",
      ],
    },
  }, language);

  /* ── Slide 3 (id:17): Teacher's Room ── */
  const s3 = pickLang({
    id: {
      title: "Ruang Untuk Guru",
      desc: "Wadah khusus bagi pendidik yang menyediakan berbagai perangkat bantu untuk optimalisasi kegiatan belajar mengajar — mulai dari Capaian Pembelajaran, ATP, RPP, Keyakinan Kelas, hingga Jurnal dan Agenda Guru.",
      steps: [
        "Pilih 'RUANG UNTUK GURU' dari Menu Utama",
        "Pilih perangkat yang ingin diakses (CP, ATP, RPP, dll)",
        "Pelajari atau gunakan dokumen sebagai panduan mengajar",
        "Catat agenda harian dan jurnal kelas pada menu yang tersedia",
        "Manfaatkan rubrik penilaian untuk evaluasi peserta didik",
      ],
      submenus: [
        "CAPAIAN PEMBELAJARAN — CP matematika Fase D",
        "ATP — Alur Tujuan Pembelajaran",
        "RPP — Rencana Pelaksanaan Pembelajaran",
        "KEYAKINAN KELAS — nilai dan kesepakatan bersama",
        "PESAN DAN KESAN — masukan pengguna aplikasi",
        "RUBRIK PENILAIAN DIMENSI LULUSAN — 7 dimensi profil lulusan",
        "JURNAL GURU — kejadian dan tindak lanjut peserta didik",
        "AGENDA GURU — agenda harian dan kehadiran",
        "NUMATIK GAME — koleksi lengkap game matematika",
      ],
    },
    en: {
      title: "Teacher's Room",
      desc: "A dedicated space for educators that provides various tools to optimize teaching and learning — from Learning Outcomes, ATP, Lesson Plans, and Class Agreements to Teacher Journals and Agendas.",
      steps: [
        "Select 'TEACHER'S ROOM' from the Main Menu",
        "Choose the tool you want to access (CP, ATP, RPP, etc.)",
        "Study or use the document as a teaching guide",
        "Record daily agendas and class journals in the available menu",
        "Use the assessment rubric to evaluate students",
      ],
      submenus: [
        "LEARNING OUTCOMES — Math CP for Phase D",
        "ATP — Learning Goal Flow",
        "RPP — Lesson Plan",
        "CLASS AGREEMENT — shared values and class norms",
        "FEEDBACK — user input for the app",
        "GRADUATE DIMENSION RUBRIC — 7 graduate profile dimensions",
        "TEACHER'S JOURNAL — student events and follow-ups",
        "TEACHER'S AGENDA — daily agenda and attendance",
        "NUMATIK GAME — complete math game collection",
      ],
    },
    ja: {
      title: "教師用ルーム",
      desc: "教育者のための専用スペース。学習到達目標、ATP、授業計画、学級目標から教師日誌・議題まで、授業最適化ツールを提供します。",
      steps: [
        "メインメニューから「教師用ルーム」を選択",
        "アクセスしたいツールを選択（CP、ATP、RPPなど）",
        "ドキュメントを授業ガイドとして活用",
        "日々の議題とクラス日誌を記録",
        "評価ルーブリックで生徒を評価",
      ],
      submenus: [
        "学習到達目標 — 数学フェーズD",
        "ATP — 学習目標フロー",
        "RPP — 授業計画",
        "学級目標 — 共有する価値と学級規範",
        "フィードバック — アプリへのユーザー意見",
        "卒業生評価ルーブリック — 7つの卒業生プロフィール",
        "教師日誌 — 生徒の出来事とフォローアップ",
        "教師の議題 — 日程と出席状況",
        "NUMATIK GAME — 数学ゲームコレクション",
      ],
    },
  "ms-MY": {
      title: "Bilik Guru",
      desc: "Ruang khas untuk pendidik yang menyediakan pelbagai alat bagi mengoptimumkan pengajaran dan pembelajaran — daripada Hasil Pembelajaran, ATP, Rancangan Pengajaran dan Persetujuan Kelas hingga Jurnal dan Agenda Guru.",
      steps: [
        "Pilih 'BILIK GURU' daripada Menu Utama",
        "Pilih alat yang ingin diakses (CP, ATP, RPP dan lain-lain)",
        "Pelajari atau gunakan dokumen sebagai panduan mengajar",
        "Catat agenda harian dan jurnal kelas pada menu yang disediakan",
        "Gunakan rubrik penilaian untuk menilai murid",
      ],
      submenus: [
        "HASIL PEMBELAJARAN — CP Matematik Fasa D",
        "ATP — Aliran Matlamat Pembelajaran",
        "RPP — Rancangan Pengajaran Harian",
        "PERSETUJUAN KELAS — nilai dan norma bersama",
        "MAKLUM BALAS — input pengguna aplikasi",
        "RUBRIK DIMENSI GRADUAN — 7 dimensi profil graduan",
        "JURNAL GURU — kejadian murid dan tindakan susulan",
        "AGENDA GURU — agenda harian dan kehadiran",
        "NUMATIK GAME — koleksi lengkap permainan matematik",
      ],
    },
  "zh-CN": {
      title: "教师空间",
      desc: "专为教师设计的空间，提供多种优化教与学的工具：从学习成果、ATP、教案、班级公约到教师日志和日程。",
      steps: [
        "在主菜单中选择“教师空间”",
        "选择要使用的工具（CP、ATP、RPP 等）",
        "学习或使用文档作为教学指南",
        "在相应菜单中记录每日日程和班级日志",
        "使用评分标准评价学生",
      ],
      submenus: [
        "学习成果 — D 阶段数学 CP",
        "ATP — 学习目标流程",
        "RPP — 教学计划",
        "班级公约 — 共同的价值观与班级规范",
        "反馈 — 用户对应用的意见",
        "毕业生维度评分标准 — 7 个毕业生素养维度",
        "教师日志 — 学生事件与后续跟进",
        "教师日程 — 每日安排与出勤",
        "NUMATIK GAME — 完整的数学游戏合集",
      ],
    },
  ru: {
      title: "Комната учителя",
      desc: "Раздел для педагогов с инструментами для преподавания: результаты обучения, ATP, планы уроков, правила класса, а также журнал и план работы учителя.",
      steps: [
        "Выберите «КОМНАТА УЧИТЕЛЯ» в главном меню",
        "Выберите нужный инструмент (CP, ATP, RPP и др.)",
        "Изучите документ или используйте его как руководство",
        "Записывайте ежедневные планы и журнал класса в соответствующем разделе",
        "Используйте критерии оценивания для оценки учеников",
      ],
      submenus: [
        "РЕЗУЛЬТАТЫ ОБУЧЕНИЯ — CP по математике, этап D",
        "ATP — последовательность учебных целей",
        "RPP — план урока",
        "ПРАВИЛА КЛАССА — общие ценности и нормы",
        "ОТЗЫВЫ — предложения пользователей приложения",
        "КРИТЕРИИ ПРОФИЛЯ ВЫПУСКНИКА — 7 направлений",
        "ЖУРНАЛ УЧИТЕЛЯ — события с учениками и дальнейшие действия",
        "ПЛАН УЧИТЕЛЯ — дела на день и посещаемость",
        "NUMATIK GAME — полная коллекция математических игр",
      ],
    },
  }, language);

  /* ── Slide 4 (id:3): Math Materials ── */
  const s4 = pickLang({
    id: {
      title: "Materi Matematika",
      desc: "Berisi materi pembelajaran matematika lengkap sesuai kurikulum SMP, mulai dari kelas 7 hingga kelas 9. Setiap materi dilengkapi dengan penjelasan detail, contoh soal, dan ilustrasi.",
      steps: [
        "Pilih 'MATERI MATEMATIKA' dari Menu Utama",
        "Pilih kelas: Kelas 7, Kelas 8, atau Kelas 9",
        "Pilih bab atau topik yang ingin dipelajari",
        "Baca materi dengan seksama dan pelajari contoh soalnya",
      ],
      submenus: [
        "Kelas 7 : Bilangan bulat, Pecahan, Aljabar, Persamaan dan Pertidaksamaan Linear Satu Variabel, Perbandingan, Aritmetika Sosial, Garis dan Sudut, Segitiga dan Segiempat, Himpunan",
        "Kelas 8 : Pola Bilangan, Koordinat Kartesius, Relasi dan Fungsi, Sistem Persamaan Linear Dua Variabel, Persamaan Garis Lurus, Teorema Pythagoras, Lingkaran, Garis Singgung Lingkaran, Bangun Ruang Sisi Datar",
        "Kelas 9 : Bilangan Berpangkat, Kesebangunan dan Kekongruenan, Transformasi Geometri, Bangun Ruang Sisi Lengkung, Statistika, Peluang, Persamaan Kuadrat (Pengayaan), Fungsi Kuadrat (Pengayaan)",
      ],
    },
    en: {
      title: "Mathematics Materials",
      desc: "Contains complete math learning materials for the junior high school curriculum, from grade 7 to grade 9. Each topic includes detailed explanations, example problems, and illustrations.",
      steps: [
        "Select 'MATHEMATICS MATERIALS' from the Main Menu",
        "Choose a grade: Grade 7, Grade 8, or Grade 9",
        "Select the chapter or topic you want to study",
        "Read the material carefully and study the example problems",
      ],
      submenus: [
        "Grade 7: Integers, Fractions, Algebra, Linear Equations and Inequalities in One Variable, Ratios and Proportions, Social Arithmetic, Lines and Angles, Triangles and Quadrilaterals, Sets (Enrichment)",
        "Grade 8: Number Patterns, Cartesian Coordinates, Relations and Functions, System of Linear Equations in Two Variables, Linear Equations (Graphs), Pythagorean Theorem, Circles, Tangent Lines to a Circle (Enrichment), Flat-Sided 3D Shapes",
        "Grade 9: Exponents and Radicals, Similarity and Congruence, Geometric Transformations, Curved-Sided 3D Shapes, Statistics, Probability, Quadratic Equations (Enrichment), Quadratic Functions (Enrichment)",
      ],
    },
    ja: {
      title: "数学教材",
      desc: "中学1〜3年の数学カリキュラムに対応した教材を完全収録。各単元には詳細な解説、例題、イラストが含まれています。",
      steps: [
        "メインメニューから「数学教材」を選択",
        "学年を選択：中学1年、中学2年、または中学3年",
        "学習したい章またはトピックを選択",
        "教材をよく読み、例題を解いてみよう",
      ],
      submenus: [
        "中学1年: 整数, 分数, 代数, 一次方程式と一次不等式, 比と割合, 生活算数, 直線と角度, 三角形と四角形, 集合（発展）",
        "中学2年: 数列, 座標平面, 関係と関数, 二元一次連立方程式, 一次関数, ピタゴラスの定理, 円, 円の接線（発展）, 平面で囲まれた立体",
        "中学3年: 累乗と根, 相似と合同, 図形の変換, 曲面を含む立体, 統計, 確率, 二次方程式（発展）, 二次関数（発展）",
      ],
    },
  "ms-MY": {
      title: "Bahan Matematik",
      desc: "Mengandungi bahan pembelajaran matematik yang lengkap untuk kurikulum menengah rendah, daripada kelas 7 hingga 9. Setiap topik disertakan penerangan terperinci, contoh soalan dan ilustrasi.",
      steps: [
        "Pilih 'BAHAN MATEMATIK' daripada Menu Utama",
        "Pilih kelas: Kelas 7, Kelas 8 atau Kelas 9",
        "Pilih bab atau topik yang ingin dipelajari",
        "Baca bahan dengan teliti dan pelajari contoh soalan",
      ],
      submenus: [
        "Kelas 7: Integer, Pecahan, Algebra, Persamaan dan Ketaksamaan Linear Satu Pemboleh Ubah, Nisbah dan Kadaran, Aritmetik Sosial, Garis dan Sudut, Segi Tiga dan Segi Empat, Set (Pengayaan)",
        "Kelas 8: Pola Nombor, Koordinat Cartes, Hubungan dan Fungsi, Sistem Persamaan Linear Dua Pemboleh Ubah, Persamaan Garis Lurus, Teorem Pythagoras, Bulatan, Tangen kepada Bulatan (Pengayaan), Bentuk 3D Permukaan Rata",
        "Kelas 9: Indeks dan Surd, Keserupaan dan Kekongruenan, Transformasi Geometri, Bentuk 3D Permukaan Melengkung, Statistik, Kebarangkalian, Persamaan Kuadratik (Pengayaan), Fungsi Kuadratik (Pengayaan)",
      ],
    },
  "zh-CN": {
      title: "数学教材",
      desc: "包含初中七至九年级课程的完整数学学习内容。每个主题都配有详细讲解、例题和插图。",
      steps: [
        "在主菜单中选择“数学教材”",
        "选择年级：七年级、八年级或九年级",
        "选择要学习的章节或主题",
        "仔细阅读教材并学习例题",
      ],
      submenus: [
        "七年级：整数、分数、代数、一元一次方程与不等式、比和比例、生活中的算术、直线与角、三角形与四边形、集合（拓展）",
        "八年级：数字规律、直角坐标系、关系与函数、二元一次方程组、直线方程与图像、勾股定理、圆、圆的切线（拓展）、平面立体图形",
        "九年级：指数与根式、相似与全等、几何变换、曲面立体图形、统计、概率、一元二次方程（拓展）、二次函数（拓展）",
      ],
    },
  ru: {
      title: "Учебные материалы по математике",
      desc: "Полные материалы по математике для 7–9 классов. Каждая тема содержит подробные объяснения, примеры задач и иллюстрации.",
      steps: [
        "Выберите «МАТЕРИАЛЫ ПО МАТЕМАТИКЕ» в главном меню",
        "Выберите класс: 7, 8 или 9",
        "Выберите главу или тему",
        "Внимательно прочитайте материал и разберите примеры",
      ],
      submenus: [
        "7 класс: целые числа, дроби, алгебра, линейные уравнения и неравенства с одной переменной, отношения и пропорции, бытовая арифметика, прямые и углы, треугольники и четырёхугольники, множества (дополнительно)",
        "8 класс: числовые закономерности, декартовы координаты, отношения и функции, системы линейных уравнений с двумя переменными, уравнения прямой, теорема Пифагора, окружность, касательные к окружности (дополнительно), многогранники",
        "9 класс: степени и корни, подобие и равенство фигур, геометрические преобразования, тела вращения, статистика, вероятность, квадратные уравнения (дополнительно), квадратичные функции (дополнительно)",
      ],
    },
  }, language);

  /* Versi web langsung menampilkan menu (tanpa tombol MULAI); versi Android tetap. */
  const webFirstStep = pickLang({
    id: "Buka halaman beranda, Menu Utama langsung tampil",
    en: "Open the home page — the Main Menu appears right away",
    ja: "ホームページを開くと、メインメニューがすぐに表示されます",
    "ms-MY": "Buka halaman utama, Menu Utama terus dipaparkan",
    "zh-CN": "打开首页，主菜单会直接显示",
    ru: "Откройте главную страницу — главное меню появится сразу",
  }, language);
  const s1Steps = Capacitor.isNativePlatform() ? s1.steps : [webFirstStep, ...s1.steps.slice(1)];

  return [
    /* ── 1: Welcome ── */
    {
      id: 1,
      title: s1.title,
      icon: <Star className="w-8 h-8" />,
      color: "text-cyan-400",
      bgGradient: "from-cyan-900/30 to-blue-900/30",
      description: s1.desc,
      steps: s1Steps,
      mockup: <MenuMockup />,
    },
    /* ── 2: Navigation ── */
    {
      id: 2,
      title: s2.title,
      icon: <Home className="w-8 h-8" />,
      color: "text-cyan-400",
      bgGradient: "from-slate-900/30 to-cyan-900/30",
      description: s2.desc,
      steps: s2.steps,
      mockup: <NavPetunjukMockup />,
    },
    /* ── 3: Teacher's Room (id 17) ── */
    {
      id: 17,
      title: s3.title,
      icon: <GraduationCap className="w-8 h-8" />,
      color: "text-cyan-400",
      bgGradient: "from-cyan-900/30 to-blue-900/30",
      description: s3.desc,
      steps: s3.steps,
      submenus: s3.submenus,
      mockup: <RuangGuruMockup />,
    },
    /* ── 4: Math Materials (id 3) ── */
    {
      id: 3,
      title: s4.title,
      icon: <BookOpen className="w-8 h-8" />,
      color: "text-cyan-400",
      bgGradient: "from-cyan-900/30 to-teal-900/30",
      description: s4.desc,
      steps: s4.steps,
      submenus: s4.submenus,
      mockup: <MateriMockup />,
    },
    /* ══════════════════════════════════════════════════════════
       SLIDES 5-8 — Trilingual ✅  |  SLIDES 9-12 — Trilingual ✅  |  SLIDES 13-17 — Trilingual ✅
    ══════════════════════════════════════════════════════════ */

    /* ── 5: Latihan Mandiri (id 4) ── */
    (() => {
      const s5 = pickLang({
        id: {
          title: "TUGAS-LATIHAN MANDIRI",
          desc: "Latihan soal per topik untuk menguji pemahaman kamu. Tersedia soal latihan untuk setiap bab dengan langsung diberikan jawaban dan pembahasannya.",
          steps: [
            "Pilih 'TUGAS-LATIHAN MANDIRI' dari Menu Utama",
            "Pilih kelas (7, 8, atau 9) yang sesuai",
            "Pilih topik/bab yang ingin dilatih",
            "Kerjakan soal dan periksa jawabanmu",
          ],
          submenus: ["Kelas 7 — soal latihan tiap bab", "Kelas 8 — soal latihan tiap bab", "Kelas 9 — soal latihan tiap bab"],
        },
        en: {
          title: "Practice Tasks — Independent Exercises",
          desc: "Topic-by-topic practice questions to test your understanding. Practice problems are available for every chapter, with answers and explanations provided immediately.",
          steps: [
            "Select 'PRACTICE TASKS' from the Main Menu",
            "Choose the appropriate grade (7, 8, or 9)",
            "Select the topic or chapter you want to practice",
            "Work through the problems and check your answers",
          ],
          submenus: ["Grade 7 — practice problems for each chapter", "Grade 8 — practice problems for each chapter", "Grade 9 — practice problems for each chapter"],
        },
        ja: {
          title: "練習課題 — 自主演習",
          desc: "理解度をテストするためのトピック別練習問題。各章の練習問題に解答と解説がすぐに確認できます。",
          steps: [
            "メインメニューから「練習課題」を選択",
            "学年（中学1・2・3年）を選択",
            "練習したいトピックまたは章を選択",
            "問題を解いて答えを確認しよう",
          ],
          submenus: ["中学1年 — 各章の練習問題", "中学2年 — 各章の練習問題", "中学3年 — 各章の練習問題"],
        },
  "ms-MY": {
          title: "Tugasan Latihan — Latihan Kendiri",
          desc: "Soalan latihan mengikut topik untuk menguji kefahaman anda. Latihan disediakan bagi setiap bab, lengkap dengan jawapan dan penjelasan serta-merta.",
          steps: [
            "Pilih 'TUGASAN LATIHAN' daripada Menu Utama",
            "Pilih kelas yang sesuai (7, 8 atau 9)",
            "Pilih topik atau bab yang ingin dilatih",
            "Selesaikan soalan dan semak jawapan anda",
          ],
          submenus: ["Kelas 7 — soalan latihan bagi setiap bab", "Kelas 8 — soalan latihan bagi setiap bab", "Kelas 9 — soalan latihan bagi setiap bab"],
        },
  "zh-CN": {
          title: "练习任务 — 自主练习",
          desc: "按主题练习，检验你的理解。每一章都有练习题，并立即提供答案和解析。",
          steps: [
            "在主菜单中选择“练习任务”",
            "选择相应的年级（七、八或九年级）",
            "选择要练习的主题或章节",
            "完成题目并检查答案",
          ],
          submenus: ["七年级 — 各章练习题", "八年级 — 各章练习题", "九年级 — 各章练习题"],
        },
  ru: {
          title: "Задания для самостоятельной работы",
          desc: "Упражнения по темам для проверки понимания. Задачи есть к каждой главе, ответы и разбор показываются сразу.",
          steps: [
            "Выберите «ЗАДАНИЯ» в главном меню",
            "Выберите класс (7, 8 или 9)",
            "Выберите тему или главу для тренировки",
            "Решите задачи и проверьте ответы",
          ],
          submenus: ["7 класс — задачи по каждой главе", "8 класс — задачи по каждой главе", "9 класс — задачи по каждой главе"],
        },
      }, language);
      return {
        id: 4,
        title: s5.title,
        icon: <ClipboardList className="w-8 h-8" />,
        color: "text-yellow-400",
        bgGradient: "from-yellow-900/20 to-amber-900/20",
        description: s5.desc,
        steps: s5.steps,
        submenus: s5.submenus,
        mockup: <LatihanMockup />,
      };
    })(),

    /* ── 6: LKPD (id 18) ── */
    (() => {
      const s6 = pickLang({
        id: {
          title: "LKPD (Lembar Kerja Peserta Didik)",
          desc: "Lembar Kerja Peserta Didik (LKPD) interaktif yang dirancang untuk membantu siswa memahami konsep matematika melalui aktivitas belajar terstruktur. Setiap LKPD dilengkapi dengan kegiatan eksplorasi, latihan soal, serta refleksi pembelajaran.",
          steps: [
            "Pilih 'LKPD' dari Menu Utama",
            "Pilih kelas (7, 8, atau 9) sesuai dengan jenjangmu",
            "Pilih topik/materi LKPD yang ingin dikerjakan",
            "Ikuti petunjuk dan kerjakan setiap aktivitas dengan seksama",
            "Refleksikan hasil pembelajaran di bagian akhir LKPD",
          ],
          submenus: ["LKPD Kelas 7 — sesuai materi kelas 7 SMP", "LKPD Kelas 8 — sesuai materi kelas 8 SMP", "LKPD Kelas 9 — sesuai materi kelas 9 SMP"],
        },
        en: {
          title: "LKPD (Student Worksheets)",
          desc: "Interactive Student Worksheets (LKPD) designed to help students understand math concepts through structured learning activities. Each LKPD includes exploration activities, practice problems, and learning reflection.",
          steps: [
            "Select 'LKPD' from the Main Menu",
            "Choose your grade (7, 8, or 9)",
            "Select the LKPD topic or material you want to work on",
            "Follow the instructions and complete each activity carefully",
            "Reflect on your learning in the final section of the LKPD",
          ],
          submenus: ["LKPD Grade 7 — for Grade 7 junior high materials", "LKPD Grade 8 — for Grade 8 junior high materials", "LKPD Grade 9 — for Grade 9 junior high materials"],
        },
        ja: {
          title: "LKPD（学習ワークシート）",
          desc: "構造化された学習活動を通じて数学の概念を理解するためのインタラクティブな学習ワークシート（LKPD）。各LKPDには探究活動、練習問題、学習の振り返りが含まれています。",
          steps: [
            "メインメニューから「LKPD」を選択",
            "学年（中学1・2・3年）を選択",
            "取り組みたいLKPDのトピックまたは教材を選択",
            "指示に従い、各アクティビティを丁寧に進める",
            "LKPDの最後のセクションで学習を振り返ろう",
          ],
          submenus: ["LKPD 中学1年 — 中学1年の教材に対応", "LKPD 中学2年 — 中学2年の教材に対応", "LKPD 中学3年 — 中学3年の教材に対応"],
        },
  "ms-MY": {
          title: "LKPD (Lembaran Kerja Murid)",
          desc: "Lembaran Kerja Murid (LKPD) interaktif yang direka untuk membantu murid memahami konsep matematik melalui aktiviti pembelajaran berstruktur. Setiap LKPD mengandungi aktiviti penerokaan, soalan latihan dan refleksi pembelajaran.",
          steps: [
            "Pilih 'LKPD' daripada Menu Utama",
            "Pilih kelas anda (7, 8 atau 9)",
            "Pilih topik atau bahan LKPD yang ingin dikerjakan",
            "Ikut arahan dan lengkapkan setiap aktiviti dengan teliti",
            "Buat refleksi pembelajaran di bahagian akhir LKPD",
          ],
          submenus: ["LKPD Kelas 7 — untuk bahan menengah rendah Kelas 7", "LKPD Kelas 8 — untuk bahan menengah rendah Kelas 8", "LKPD Kelas 9 — untuk bahan menengah rendah Kelas 9"],
        },
  "zh-CN": {
          title: "LKPD（学生工作单）",
          desc: "互动学生工作单（LKPD），通过有条理的学习活动帮助学生理解数学概念。每份工作单包含探究活动、练习题和学习反思。",
          steps: [
            "在主菜单中选择“LKPD”",
            "选择你的年级（七、八或九年级）",
            "选择要完成的工作单主题",
            "按照说明认真完成每项活动",
            "在工作单最后部分进行学习反思",
          ],
          submenus: ["七年级 LKPD — 七年级初中内容", "八年级 LKPD — 八年级初中内容", "九年级 LKPD — 九年级初中内容"],
        },
  ru: {
          title: "LKPD (рабочие листы ученика)",
          desc: "Интерактивные рабочие листы (LKPD) помогают понять математические понятия через пошаговые учебные действия: исследование, упражнения и рефлексию.",
          steps: [
            "Выберите «LKPD» в главном меню",
            "Выберите свой класс (7, 8 или 9)",
            "Выберите тему рабочего листа",
            "Следуйте инструкциям и внимательно выполните каждое задание",
            "Подведите итоги в последней части рабочего листа",
          ],
          submenus: ["LKPD 7 класс — материалы 7 класса", "LKPD 8 класс — материалы 8 класса", "LKPD 9 класс — материалы 9 класса"],
        },
      }, language);
      return {
        id: 18,
        title: s6.title,
        icon: <ClipboardCheck className="w-8 h-8" />,
        color: "text-cyan-400",
        bgGradient: "from-cyan-900/30 to-teal-900/30",
        description: s6.desc,
        steps: s6.steps,
        submenus: s6.submenus,
        mockup: <LKPDMockup />,
      };
    })(),

    /* ── 7: Numatik Gamez (id 5) ── */
    (() => {
      const s7 = pickLang({
        id: {
          title: "Numatik Gamez",
          desc: "Belajar matematika sambil bermain! Numatik Gamez menghadirkan game interaktif bertema matematika yang seru dan menantang untuk setiap jenjang kelas.",
          steps: [
            "Pilih 'NUMATIK GAMEZ' dari Menu Utama",
            "Pilih kelas yang sesuai (7, 8, atau 9)",
            "Pilih jenis game yang ingin dimainkan",
            "Kerjakan soal matematika dalam format game yang menyenangkan dengan cara menekan meteor pada jawaban yang benar maka pesawat otomatis akan menembak dan keluar notif benar, namun jika menekan meteor dengan jawaban yang salah maka akan keluar notif salah",
          ],
          submenus: ["Kelas 7 - Game Materi Kelas 7", "Kelas 8 - Game Materi Kelas 8", "Kelas 9 - Game Materi Kelas 9"],
        },
        en: {
          title: "Numatik Gamez",
          desc: "Learn math while playing! Numatik Gamez offers fun and challenging interactive math-themed games for every grade level.",
          steps: [
            "Select 'NUMATIK GAMEZ' from the Main Menu",
            "Choose the appropriate grade (7, 8, or 9)",
            "Select the game you want to play",
            "Solve math problems in a fun game format — tap the meteor with the correct answer and the spaceship fires automatically; tapping a wrong answer shows an incorrect notification",
          ],
          submenus: ["Grade 7 — Grade 7 Math Games", "Grade 8 — Grade 8 Math Games", "Grade 9 — Grade 9 Math Games"],
        },
        ja: {
          title: "Numatik Gamez",
          desc: "遊びながら数学を学ぼう！Numatik Gamezは、各学年向けの楽しくて挑戦的なインタラクティブ数学ゲームを提供します。",
          steps: [
            "メインメニューから「NUMATIK GAMEZ」を選択",
            "学年（中学1・2・3年）を選択",
            "遊びたいゲームを選択",
            "ゲーム形式で数学の問題を解こう — 正しい答えの隕石をタップすると宇宙船が自動発射し正解通知が表示される。誤った答えをタップすると不正解通知が表示されます",
          ],
          submenus: ["中学1年 — 中学1年の数学ゲーム", "中学2年 — 中学2年の数学ゲーム", "中学3年 — 中学3年の数学ゲーム"],
        },
  "ms-MY": {
          title: "Numatik Gamez",
          desc: "Belajar matematik sambil bermain! Numatik Gamez menawarkan permainan interaktif bertema matematik yang seronok dan mencabar untuk setiap peringkat kelas.",
          steps: [
            "Pilih 'NUMATIK GAMEZ' daripada Menu Utama",
            "Pilih kelas yang sesuai (7, 8 atau 9)",
            "Pilih permainan yang ingin dimainkan",
            "Selesaikan soalan matematik dalam bentuk permainan yang seronok — ketik meteor dengan jawapan yang betul dan kapal angkasa menembak secara automatik; jawapan salah akan memaparkan pemberitahuan",
          ],
          submenus: ["Kelas 7 — Permainan Matematik Kelas 7", "Kelas 8 — Permainan Matematik Kelas 8", "Kelas 9 — Permainan Matematik Kelas 9"],
        },
  "zh-CN": {
          title: "Numatik Gamez",
          desc: "边玩边学数学！Numatik Gamez 为各年级提供有趣又富有挑战的互动数学游戏。",
          steps: [
            "在主菜单中选择“NUMATIK GAMEZ”",
            "选择相应的年级（七、八或九年级）",
            "选择想玩的游戏",
            "在趣味游戏中解数学题 — 点击带有正确答案的陨石，飞船会自动发射；点错答案会显示错误提示",
          ],
          submenus: ["七年级 — 七年级数学游戏", "八年级 — 八年级数学游戏", "九年级 — 九年级数学游戏"],
        },
  ru: {
          title: "Numatik Gamez",
          desc: "Учите математику играя! Numatik Gamez предлагает увлекательные интерактивные игры для каждого класса.",
          steps: [
            "Выберите «NUMATIK GAMEZ» в главном меню",
            "Выберите класс (7, 8 или 9)",
            "Выберите игру",
            "Решайте задачи в игровой форме: коснитесь метеорита с правильным ответом, и корабль выстрелит сам; при неверном ответе появится уведомление",
          ],
          submenus: ["7 класс — математические игры для 7 класса", "8 класс — математические игры для 8 класса", "9 класс — математические игры для 9 класса"],
        },
      }, language);
      return {
        id: 5,
        title: s7.title,
        icon: <Gamepad2 className="w-8 h-8" />,
        color: "text-orange-400",
        bgGradient: "from-orange-900/20 to-red-900/20",
        description: s7.desc,
        steps: s7.steps,
        submenus: s7.submenus,
        mockup: <GameMockup />,
      };
    })(),

    /* ── 8: Kalkulator Scientific (id 6) ── */
    (() => {
      const s8 = pickLang({
        id: {
          title: "Kalkulator Scientific",
          desc: "Kalkulator ilmiah lengkap dengan fungsi trigonometri, logaritma, akar, pangkat, dan banyak lagi. Cocok untuk membantu mengerjakan soal matematika yang kompleks.",
          steps: [
            "Pilih 'KALKULATOR SCIENTIFIC' dari Menu Utama",
            "Ketik angka menggunakan tombol angka di layar",
            "Pilih fungsi matematika (sin, cos, tan, log, dll)",
            "Tekan '=' untuk mendapatkan hasil perhitungan",
            "Gunakan tombol 'AC' untuk menghapus semua / 'DEL' untuk hapus satu digit",
          ],
          submenus: ["Mode NORM — perhitungan normal", "Mode MATH — tampilan matematika", "Mode FRAC — perhitungan pecahan", "Mode DEG/RAD — sudut derajat/radian"],
        },
        en: {
          title: "Scientific Calculator",
          desc: "A complete scientific calculator with trigonometric functions, logarithms, square roots, powers, and much more. Perfect for solving complex math problems.",
          steps: [
            "Select 'SCIENTIFIC CALCULATOR' from the Main Menu",
            "Enter numbers using the digit buttons on screen",
            "Select a math function (sin, cos, tan, log, etc.)",
            "Press '=' to get the calculation result",
            "Use 'AC' to clear everything / 'DEL' to delete one digit",
          ],
          submenus: ["Mode NORM — normal calculation", "Mode MATH — math display format", "Mode FRAC — fraction calculation", "Mode DEG/RAD — degrees / radians"],
        },
        ja: {
          title: "関数電卓",
          desc: "三角関数、対数、平方根、べき乗など多彩な機能を備えた完全な関数電卓。複雑な数学の問題を解くのに最適です。",
          steps: [
            "メインメニューから「関数電卓」を選択",
            "画面の数字ボタンで数値を入力",
            "数学関数（sin、cos、tan、logなど）を選択",
            "「=」を押して計算結果を表示",
            "「AC」で全消去 / 「DEL」で1桁削除",
          ],
          submenus: ["Mode NORM — 通常計算", "Mode MATH — 数式表示", "Mode FRAC — 分数計算", "Mode DEG/RAD — 度／ラジアン"],
        },
  "ms-MY": {
          title: "Kalkulator Saintifik",
          desc: "Kalkulator saintifik lengkap dengan fungsi trigonometri, logaritma, punca kuasa dua, kuasa dan banyak lagi. Sesuai untuk menyelesaikan soalan matematik yang kompleks.",
          steps: [
            "Pilih 'KALKULATOR SAINTIFIK' daripada Menu Utama",
            "Masukkan nombor menggunakan butang angka pada skrin",
            "Pilih fungsi matematik (sin, kos, tan, log dan lain-lain)",
            "Tekan '=' untuk mendapatkan hasil pengiraan",
            "Gunakan 'AC' untuk memadam semua / 'DEL' untuk memadam satu digit",
          ],
          submenus: ["Mod NORM — pengiraan biasa", "Mod MATH — paparan format matematik", "Mod FRAC — pengiraan pecahan", "Mod DEG/RAD — darjah / radian"],
        },
  "zh-CN": {
          title: "科学计算器",
          desc: "功能齐全的科学计算器，支持三角函数、对数、平方根、乘方等，适合解决复杂的数学问题。",
          steps: [
            "在主菜单中选择“科学计算器”",
            "使用屏幕上的数字键输入数字",
            "选择数学函数（sin、cos、tan、log 等）",
            "按“=”得到计算结果",
            "使用“AC”清除全部 / “DEL”删除一位",
          ],
          submenus: ["NORM 模式 — 普通计算", "MATH 模式 — 数学格式显示", "FRAC 模式 — 分数计算", "DEG/RAD 模式 — 角度 / 弧度"],
        },
  ru: {
          title: "Инженерный калькулятор",
          desc: "Полноценный инженерный калькулятор: тригонометрия, логарифмы, корни, степени и многое другое. Подходит для сложных задач.",
          steps: [
            "Выберите «ИНЖЕНЕРНЫЙ КАЛЬКУЛЯТОР» в главном меню",
            "Вводите числа кнопками на экране",
            "Выберите функцию (sin, cos, tan, log и др.)",
            "Нажмите «=», чтобы получить результат",
            "«AC» — очистить всё, «DEL» — удалить одну цифру",
          ],
          submenus: ["Режим NORM — обычные вычисления", "Режим MATH — математическая запись", "Режим FRAC — действия с дробями", "Режим DEG/RAD — градусы / радианы"],
        },
      }, language);
      return {
        id: 6,
        title: s8.title,
        icon: <Calculator className="w-8 h-8" />,
        color: "text-purple-400",
        bgGradient: "from-purple-900/20 to-violet-900/20",
        description: s8.desc,
        steps: s8.steps,
        submenus: s8.submenus,
        mockup: <KalkulatorMockup />,
      };
    })(),
    /* ── 9: Olimpiade Matematika (id 7) ── */
    (() => {
      const s9 = pickLang({
        id: {
          title: "Olimpiade Matematika",
          desc: "Soal-soal olimpiade matematika tingkat SMP untuk kamu yang suka tantangan! Berisi soal-soal tingkat kesulitan tinggi dari berbagai topik matematika.",
          steps: [
            "Pilih 'OLIMPIADE MATEMATIKA' dari Menu Utama",
            "Pilih topik olimpiade yang ingin dicoba",
            "Kerjakan soal dengan seksama — tingkat kesulitannya lebih tinggi",
            "Pelajari pembahasannya untuk meningkatkan kemampuan",
          ],
          /* Math topic names kept as-is; only the trailing descriptor is translated */
          submenus: ["Bilangan Bulat & Rasional", "Bilangan Berpangkat & Irasional", "KPK, FPB & Modulo", "Himpunan & Relasi Fungsi", "Dan masih banyak topik lainnya"],
        },
        en: {
          title: "Mathematics Olympiad",
          desc: "Junior high level math olympiad problems for those who love a challenge! Contains high-difficulty problems from various math topics.",
          steps: [
            "Select 'MATHEMATICS OLYMPIAD' from the Main Menu",
            "Select the olympiad topic you want to try",
            "Work through the problems carefully — the difficulty level is higher",
            "Study the solutions to improve your skills",
          ],
          submenus: ["Integers & Rationals", "Exponents & Irrationals", "LCM, GCF & Modulo", "Sets & Relations/Functions", "And many more topics"],
        },
        ja: {
          title: "数学オリンピック",
          desc: "挑戦が好きな人向けの中学数学オリンピックの問題！様々な数学トピックから高難度の問題を収録しています。",
          steps: [
            "メインメニューから「数学オリンピック」を選択",
            "挑戦したいトピックを選択",
            "問題を丁寧に解こう — 難易度は高め",
            "解説を読んで実力アップを図ろう",
          ],
          submenus: ["整数と有理数", "累乗と無理数", "最小公倍数・最大公約数・モジュロ", "集合と関係・関数", "その他多数のトピック"],
        },
  "ms-MY": {
          title: "Olimpiad Matematik",
          desc: "Soalan olimpiad matematik peringkat menengah rendah untuk anda yang sukakan cabaran! Mengandungi soalan beraras tinggi daripada pelbagai topik matematik.",
          steps: [
            "Pilih 'OLIMPIAD MATEMATIK' daripada Menu Utama",
            "Pilih topik olimpiad yang ingin dicuba",
            "Selesaikan soalan dengan teliti — aras kesukarannya lebih tinggi",
            "Pelajari penyelesaian untuk meningkatkan kemahiran",
          ],
          submenus: ["Integer & Nombor Nisbah", "Indeks & Nombor Tak Nisbah", "GSTK, FSTB & Modulo", "Set & Hubungan/Fungsi", "Dan banyak lagi topik"],
        },
  "zh-CN": {
          title: "数学奥林匹克",
          desc: "为喜欢挑战的同学准备的初中数学奥林匹克题目！包含各类数学主题的高难度题目。",
          steps: [
            "在主菜单中选择“数学奥林匹克”",
            "选择想尝试的奥赛主题",
            "认真解题 — 难度更高",
            "研读解析，提升能力",
          ],
          submenus: ["整数与有理数", "指数与无理数", "最小公倍数、最大公因数与模运算", "集合与关系/函数", "以及更多主题"],
        },
  ru: {
          title: "Математическая олимпиада",
          desc: "Олимпиадные задачи по математике для любителей сложного! Задачи повышенного уровня по разным темам.",
          steps: [
            "Выберите «МАТЕМАТИЧЕСКАЯ ОЛИМПИАДА» в главном меню",
            "Выберите тему олимпиады",
            "Решайте внимательно — уровень сложности выше",
            "Изучайте решения, чтобы совершенствоваться",
          ],
          submenus: ["Целые и рациональные числа", "Степени и иррациональные числа", "НОК, НОД и остатки по модулю", "Множества, отношения и функции", "И многие другие темы"],
        },
      }, language);
      return {
        id: 7,
        title: s9.title,
        icon: <Trophy className="w-8 h-8" />,
        color: "text-yellow-400",
        bgGradient: "from-yellow-900/20 to-orange-900/20",
        description: s9.desc,
        steps: s9.steps,
        submenus: s9.submenus,
        mockup: <OlimpiadeMockup />,
      };
    })(),

    /* ── 10: Kumpulan Rumus (id 8) ── */
    (() => {
      const s10 = pickLang({
        id: {
          title: "Kumpulan Rumus",
          desc: "Kumpulan rumus matematika SMP yang lengkap dan terorganisir. Bisa digunakan sebagai referensi cepat saat belajar atau mengerjakan soal.",
          steps: [
            "Pilih 'KUMPULAN RUMUS' dari Menu Utama",
            "Cari kategori rumus yang dibutuhkan",
            "Baca dan pelajari rumus beserta keterangannya",
            "Gunakan sebagai referensi saat mengerjakan latihan soal",
          ],
          submenus: ["Seluruh Materi Kelas 7, Kelas 8, Kelas 9"],
        },
        en: {
          title: "Formula Collection",
          desc: "A complete and organized collection of junior high math formulas. Can be used as a quick reference while studying or solving problems.",
          steps: [
            "Select 'FORMULA COLLECTION' from the Main Menu",
            "Find the formula category you need",
            "Read and study the formulas with their explanations",
            "Use as a reference when working on practice problems",
          ],
          submenus: ["All Materials for Grade 7, Grade 8, Grade 9"],
        },
        ja: {
          title: "数式集",
          desc: "中学数学の公式を網羅した整理されたコレクション。学習中や問題を解く際のクイックリファレンスとして活用できます。",
          steps: [
            "メインメニューから「数式集」を選択",
            "必要な公式のカテゴリを探す",
            "公式と解説をよく読んで学ぼう",
            "練習問題を解く際の参考に活用しよう",
          ],
          submenus: ["中学1・2・3年の全教材"],
        },
  "ms-MY": {
          title: "Koleksi Formula",
          desc: "Koleksi formula matematik menengah rendah yang lengkap dan tersusun. Boleh digunakan sebagai rujukan pantas semasa belajar atau menyelesaikan soalan.",
          steps: [
            "Pilih 'KOLEKSI FORMULA' daripada Menu Utama",
            "Cari kategori formula yang diperlukan",
            "Baca dan pelajari formula berserta penerangannya",
            "Gunakan sebagai rujukan semasa membuat latihan",
          ],
          submenus: ["Semua Bahan untuk Kelas 7, Kelas 8, Kelas 9"],
        },
  "zh-CN": {
          title: "公式大全",
          desc: "完整、有条理的初中数学公式合集，可在学习或解题时快速查阅。",
          steps: [
            "在主菜单中选择“公式大全”",
            "找到所需的公式类别",
            "阅读并学习公式及其说明",
            "做练习时作为参考",
          ],
          submenus: ["七、八、九年级全部内容"],
        },
  ru: {
          title: "Сборник формул",
          desc: "Полный и упорядоченный сборник формул по математике — удобная шпаргалка при учёбе и решении задач.",
          steps: [
            "Выберите «СБОРНИК ФОРМУЛ» в главном меню",
            "Найдите нужную категорию формул",
            "Прочитайте и изучите формулы с пояснениями",
            "Используйте как справочник при решении задач",
          ],
          submenus: ["Все материалы для 7, 8 и 9 классов"],
        },
      }, language);
      return {
        id: 8,
        title: s10.title,
        icon: <BookMarked className="w-8 h-8" />,
        color: "text-green-400",
        bgGradient: "from-green-900/20 to-emerald-900/20",
        description: s10.desc,
        steps: s10.steps,
        submenus: s10.submenus,
        mockup: <RumusMockup />,
      };
    })(),

    /* ── 11: Konversi Satuan (id 9) ── */
    (() => {
      const s11 = pickLang({
        id: {
          title: "Konversi Satuan",
          desc: "Alat konversi satuan yang lengkap untuk mengubah berbagai macam satuan pengukuran secara cepat dan akurat.",
          steps: [
            "Pilih 'KONVERSI SATUAN' dari Menu Utama",
            "Pilih jenis satuan (Panjang, Berat, Suhu, Waktu, dll)",
            "Masukkan nilai yang ingin dikonversi",
            "Pilih satuan asal dan satuan tujuan",
            "Hasil konversi ditampilkan secara otomatis",
          ],
          submenus: ["Panjang (km, m, cm, mm, inci, kaki)", "Berat (kg, gram, ons, pound)", "Suhu (Celsius, Fahrenheit, Kelvin)", "Waktu (jam, menit, detik)", "Luas & Volume"],
        },
        en: {
          title: "Unit Converter",
          desc: "A complete unit conversion tool for quickly and accurately converting various units of measurement.",
          steps: [
            "Select 'UNIT CONVERTER' from the Main Menu",
            "Choose the unit type (Length, Weight, Temperature, Time, etc.)",
            "Enter the value you want to convert",
            "Select the source and target unit",
            "The conversion result is displayed automatically",
          ],
          submenus: ["Length (km, m, cm, mm, inch, feet)", "Weight (kg, gram, ounce, pound)", "Temperature (Celsius, Fahrenheit, Kelvin)", "Time (hours, minutes, seconds)", "Area & Volume"],
        },
        ja: {
          title: "単位変換",
          desc: "様々な計量単位を素早く正確に変換するための完全な単位変換ツール。",
          steps: [
            "メインメニューから「単位変換」を選択",
            "単位の種類を選択（長さ、重さ、温度、時間など）",
            "変換したい値を入力",
            "変換元と変換先の単位を選択",
            "変換結果が自動的に表示されます",
          ],
          submenus: ["長さ（km、m、cm、mm、インチ、フィート）", "重さ（kg、グラム、オンス、ポンド）", "温度（摂氏、華氏、ケルビン）", "時間（時、分、秒）", "面積・体積"],
        },
  "ms-MY": {
          title: "Penukaran Unit",
          desc: "Alat penukaran unit yang lengkap untuk menukar pelbagai unit ukuran dengan cepat dan tepat.",
          steps: [
            "Pilih 'PENUKARAN UNIT' daripada Menu Utama",
            "Pilih jenis unit (Panjang, Berat, Suhu, Masa dan lain-lain)",
            "Masukkan nilai yang ingin ditukar",
            "Pilih unit asal dan unit sasaran",
            "Hasil penukaran dipaparkan secara automatik",
          ],
          submenus: ["Panjang (km, m, cm, mm, inci, kaki)", "Berat (kg, gram, auns, paun)", "Suhu (Celsius, Fahrenheit, Kelvin)", "Masa (jam, minit, saat)", "Luas & Isi Padu"],
        },
  "zh-CN": {
          title: "单位换算",
          desc: "功能完整的单位换算工具，可快速准确地换算各种计量单位。",
          steps: [
            "在主菜单中选择“单位换算”",
            "选择单位类型（长度、重量、温度、时间等）",
            "输入要换算的数值",
            "选择原单位和目标单位",
            "换算结果自动显示",
          ],
          submenus: ["长度（km、m、cm、mm、英寸、英尺）", "重量（kg、克、盎司、磅）", "温度（摄氏、华氏、开尔文）", "时间（小时、分钟、秒）", "面积与体积"],
        },
  ru: {
          title: "Перевод единиц измерения",
          desc: "Удобный инструмент для быстрого и точного перевода различных единиц измерения.",
          steps: [
            "Выберите «ПЕРЕВОД ЕДИНИЦ» в главном меню",
            "Выберите вид единиц (длина, масса, температура, время и др.)",
            "Введите значение для перевода",
            "Выберите исходную и нужную единицу",
            "Результат отображается автоматически",
          ],
          submenus: ["Длина (км, м, см, мм, дюймы, футы)", "Масса (кг, граммы, унции, фунты)", "Температура (Цельсий, Фаренгейт, Кельвин)", "Время (часы, минуты, секунды)", "Площадь и объём"],
        },
      }, language);
      return {
        id: 9,
        title: s11.title,
        icon: <ArrowLeftRight className="w-8 h-8" />,
        color: "text-blue-400",
        bgGradient: "from-blue-900/20 to-indigo-900/20",
        description: s11.desc,
        steps: s11.steps,
        submenus: s11.submenus,
        mockup: <KonversiMockup />,
      };
    })(),

    /* ── 12: Video Pembelajaran (id 10) ── */
    (() => {
      const s12 = pickLang({
        id: {
          title: "Video Pembelajaran",
          desc: "Belajar melalui video pembelajaran yang interaktif dan mudah dipahami. Video diorganisir berdasarkan kelas dan topik materi.",
          steps: [
            "Pilih 'VIDEO PEMBELAJARAN' dari Menu Utama",
            "Pilih kelas yang sesuai (7, 8, atau 9)",
            "Pilih topik video yang ingin ditonton",
            "Tonton video pembelajaran dengan seksama",
            "Pause atau putar ulang jika ada bagian yang belum dipahami",
          ],
          submenus: ["Kelas 7 : Seluruh Materi Kelas 7", "Kelas 8 : Seluruh Materi Kelas 8", "Kelas 9 : Seluruh Materi Kelas 9"],
        },
        en: {
          title: "Learning Videos",
          desc: "Learn through interactive and easy-to-understand educational videos. Videos are organized by grade and topic.",
          steps: [
            "Select 'LEARNING VIDEOS' from the Main Menu",
            "Choose the appropriate grade (7, 8, or 9)",
            "Select the video topic you want to watch",
            "Watch the educational video carefully",
            "Pause or replay if there are parts you haven't understood",
          ],
          submenus: ["Grade 7 : All Grade 7 Materials", "Grade 8 : All Grade 8 Materials", "Grade 9 : All Grade 9 Materials"],
        },
        ja: {
          title: "学習動画",
          desc: "わかりやすいインタラクティブな教育動画で学ぼう。動画は学年と教科別に整理されています。",
          steps: [
            "メインメニューから「学習動画」を選択",
            "学年（中学1・2・3年）を選択",
            "見たい動画のトピックを選択",
            "教育動画を注意深く視聴しよう",
            "わからない部分は一時停止または巻き戻して確認しよう",
          ],
          submenus: ["中学1年：中学1年の全教材", "中学2年：中学2年の全教材", "中学3年：中学3年の全教材"],
        },
  "ms-MY": {
          title: "Video Pembelajaran",
          desc: "Belajar melalui video pendidikan yang interaktif dan mudah difahami. Video disusun mengikut kelas dan topik.",
          steps: [
            "Pilih 'VIDEO PEMBELAJARAN' daripada Menu Utama",
            "Pilih kelas yang sesuai (7, 8 atau 9)",
            "Pilih topik video yang ingin ditonton",
            "Tonton video pendidikan dengan teliti",
            "Jeda atau ulang tayang jika ada bahagian yang belum difahami",
          ],
          submenus: ["Kelas 7 : Semua Bahan Kelas 7", "Kelas 8 : Semua Bahan Kelas 8", "Kelas 9 : Semua Bahan Kelas 9"],
        },
  "zh-CN": {
          title: "学习视频",
          desc: "通过互动易懂的教学视频学习。视频按年级和主题分类。",
          steps: [
            "在主菜单中选择“学习视频”",
            "选择相应的年级（七、八或九年级）",
            "选择想观看的视频主题",
            "认真观看教学视频",
            "如有不懂之处，可暂停或重播",
          ],
          submenus: ["七年级：七年级全部内容", "八年级：八年级全部内容", "九年级：九年级全部内容"],
        },
  ru: {
          title: "Обучающие видео",
          desc: "Учитесь по наглядным и понятным видеоурокам, распределённым по классам и темам.",
          steps: [
            "Выберите «ОБУЧАЮЩИЕ ВИДЕО» в главном меню",
            "Выберите класс (7, 8 или 9)",
            "Выберите тему видео",
            "Внимательно посмотрите видеоурок",
            "Ставьте на паузу или пересматривайте непонятные места",
          ],
          submenus: ["7 класс: все темы 7 класса", "8 класс: все темы 8 класса", "9 класс: все темы 9 класса"],
        },
      }, language);
      return {
        id: 10,
        title: s12.title,
        icon: <PlayCircle className="w-8 h-8" />,
        color: "text-pink-400",
        bgGradient: "from-pink-900/20 to-rose-900/20",
        description: s12.desc,
        steps: s12.steps,
        submenus: s12.submenus,
        mockup: <VideoMockup />,
      };
    })(),
    /* ── 13: Bank Soal (id 12) ── */
    (() => {
      const s13 = pickLang({
        id: {
          title: "Bank Soal",
          desc: "Koleksi lengkap soal-soal matematika SMP dari berbagai topik. Cocok untuk latihan intensif dan persiapan ujian.",
          steps: [
            "Pilih 'BANK SOAL' dari Menu Utama",
            "Pilih topik soal yang ingin dikerjakan",
            "Kerjakan soal-soal yang tersedia",
            "Periksa jawabanmu dan pelajari pembahasannya",
          ],
          submenus: ["Seluruh Materi Kelas 7, 8 dan 9"],
        },
        en: {
          title: "Question Bank",
          desc: "A complete collection of junior high math problems from various topics. Perfect for intensive practice and exam preparation.",
          steps: [
            "Select 'QUESTION BANK' from the Main Menu",
            "Select the topic you want to practice",
            "Work through the available problems",
            "Check your answers and study the solutions",
          ],
          submenus: ["All Materials for Grade 7, 8, and 9"],
        },
        ja: {
          title: "問題バンク",
          desc: "様々なトピックの中学数学問題を網羅したコレクション。集中的な練習と試験準備に最適です。",
          steps: [
            "メインメニューから「問題バンク」を選択",
            "練習したいトピックを選択",
            "問題を解こう",
            "答えを確認し解説を学ぼう",
          ],
          submenus: ["中学1・2・3年の全教材"],
        },
  "ms-MY": {
          title: "Bank Soalan",
          desc: "Koleksi lengkap soalan matematik menengah rendah daripada pelbagai topik. Sesuai untuk latihan intensif dan persediaan peperiksaan.",
          steps: [
            "Pilih 'BANK SOALAN' daripada Menu Utama",
            "Pilih topik yang ingin dilatih",
            "Selesaikan soalan yang disediakan",
            "Semak jawapan anda dan pelajari penyelesaiannya",
          ],
          submenus: ["Semua Bahan untuk Kelas 7, 8 dan 9"],
        },
  "zh-CN": {
          title: "题库",
          desc: "涵盖多种主题的初中数学题合集，适合强化练习和备考。",
          steps: [
            "在主菜单中选择“题库”",
            "选择要练习的主题",
            "完成提供的题目",
            "核对答案并学习解析",
          ],
          submenus: ["七、八、九年级全部内容"],
        },
  ru: {
          title: "Банк заданий",
          desc: "Большая подборка задач по математике на разные темы — для интенсивной тренировки и подготовки к экзаменам.",
          steps: [
            "Выберите «БАНК ЗАДАНИЙ» в главном меню",
            "Выберите тему для тренировки",
            "Решите предложенные задачи",
            "Проверьте ответы и изучите решения",
          ],
          submenus: ["Все материалы для 7, 8 и 9 классов"],
        },
      }, language);
      return {
        id: 12,
        title: s13.title,
        icon: <FileText className="w-8 h-8" />,
        color: "text-cyan-400",
        bgGradient: "from-cyan-900/20 to-blue-900/20",
        description: s13.desc,
        steps: s13.steps,
        submenus: s13.submenus,
        mockup: <BankSoalMockup />,
      };
    })(),

    /* ── 14: Chat dengan NUMATIK AI (id 13) ── */
    (() => {
      const s14 = pickLang({
        id: {
          title: "Chat dengan NUMATIK AI",
          desc: "NUMATIK AI adalah asisten matematika cerdas berbasis kecerdasan buatan (AI). Tanyakan soal matematika apapun dan dapatkan penjelasan langkah demi langkah!",
          steps: [
            "Pilih 'NUMATIK ARTIFICIAL INTELLIGENCE (AI)' dari Menu Utama",
            "Ketik pertanyaan matematikamu di kolom chat",
            "Klik tombol kirim atau tekan Enter",
            "NUMATIK AI akan menjawab dengan penjelasan detail step-by-step",
            "Klik pertanyaan contoh untuk memulai percakapan dengan cepat",
          ],
          submenus: ["Bisa menjelaskan konsep matematika", "Bisa membantu mengerjakan soal", "Bisa memberikan contoh-contoh tambahan", "Mendukung format rumus matematika (LaTeX)"],
        },
        en: {
          title: "Chat with NUMATIK AI",
          desc: "NUMATIK AI is an intelligent math assistant powered by artificial intelligence. Ask any math question and get step-by-step explanations!",
          steps: [
            "Select 'NUMATIK ARTIFICIAL INTELLIGENCE (AI)' from the Main Menu",
            "Type your math question in the chat field",
            "Click the send button or press Enter",
            "NUMATIK AI will answer with detailed step-by-step explanations",
            "Click example questions to start a conversation quickly",
          ],
          submenus: ["Can explain math concepts", "Can help solve problems", "Can provide additional examples", "Supports mathematical formula format (LaTeX)"],
        },
        ja: {
          title: "NUMATIK AIとチャット",
          desc: "NUMATIK AIは人工知能（AI）を活用したスマートな数学アシスタント。どんな数学の質問でも、ステップごとの解説で答えてくれます！",
          steps: [
            "メインメニューから「NUMATIK ARTIFICIAL INTELLIGENCE (AI)」を選択",
            "チャット欄に数学の質問を入力",
            "送信ボタンをクリックまたはEnterを押す",
            "NUMATIK AIが詳しいステップごとの解説で回答",
            "例文の質問をクリックして素早く会話を始めよう",
          ],
          submenus: ["数学の概念を説明できる", "問題解決をサポートできる", "追加の例を提供できる", "数学式フォーマット（LaTeX）に対応"],
        },
  "ms-MY": {
          title: "Sembang dengan NUMATIK AI",
          desc: "NUMATIK AI ialah pembantu matematik pintar yang dikuasakan kecerdasan buatan. Tanya apa-apa soalan matematik dan dapatkan penerangan langkah demi langkah!",
          steps: [
            "Pilih 'KECERDASAN BUATAN NUMATIK (AI)' daripada Menu Utama",
            "Taip soalan matematik anda di ruang sembang",
            "Klik butang hantar atau tekan Enter",
            "NUMATIK AI akan menjawab dengan penerangan langkah demi langkah yang terperinci",
            "Klik soalan contoh untuk memulakan perbualan dengan cepat",
          ],
          submenus: ["Boleh menerangkan konsep matematik", "Boleh membantu menyelesaikan soalan", "Boleh memberikan contoh tambahan", "Menyokong format formula matematik (LaTeX)"],
        },
  "zh-CN": {
          title: "与 NUMATIK AI 对话",
          desc: "NUMATIK AI 是由人工智能驱动的智能数学助手。提出任何数学问题，即可获得分步讲解！",
          steps: [
            "在主菜单中选择“NUMATIK 人工智能”",
            "在聊天框中输入你的数学问题",
            "点击发送按钮或按回车键",
            "NUMATIK AI 会给出详细的分步讲解",
            "点击示例问题可快速开始对话",
          ],
          submenus: ["能讲解数学概念", "能帮助解题", "能提供更多例子", "支持数学公式格式（LaTeX）"],
        },
  ru: {
          title: "Чат с NUMATIK AI",
          desc: "NUMATIK AI — умный помощник по математике на основе искусственного интеллекта. Задайте любой вопрос и получите пошаговое объяснение!",
          steps: [
            "Выберите «NUMATIK — ИСКУССТВЕННЫЙ ИНТЕЛЛЕКТ» в главном меню",
            "Введите математический вопрос в поле чата",
            "Нажмите кнопку отправки или клавишу Enter",
            "NUMATIK AI ответит подробным пошаговым объяснением",
            "Нажмите на пример вопроса, чтобы быстро начать беседу",
          ],
          submenus: ["Объясняет математические понятия", "Помогает решать задачи", "Приводит дополнительные примеры", "Поддерживает формат формул LaTeX"],
        },
      }, language);
      return {
        id: 13,
        title: s14.title,
        icon: <MessageCircle className="w-8 h-8" />,
        color: "text-purple-400",
        bgGradient: "from-purple-900/20 to-indigo-900/20",
        description: s14.desc,
        steps: s14.steps,
        submenus: s14.submenus,
        mockup: <ChatMockup />,
      };
    })(),

    /* ── 15: Tes Kemampuan Akademik (id 14) ── */
    (() => {
      const s15 = pickLang({
        id: {
          title: "Tes Kemampuan Akademik (TKA)",
          desc: "Uji kemampuan akademik matematikamu dengan soal-soal TKA yang mirip dengan ujian masuk perguruan tinggi. Cocok untuk siswa kelas 9 yang ingin persiapan lebih.",
          steps: [
            "Pilih 'TES KEMAMPUAN AKADEMIK' dari Menu Utama",
            "Baca petunjuk tes dengan seksama sebelum mulai",
            "Ketika jawaban di klik akan muncul apakah jawabanmu benar/salah",
            "Boleh dilihat pembahasannya agar kamu lebih mengerti",
          ],
        },
        en: {
          title: "Academic Ability Test (TKA)",
          desc: "Test your math academic skills with TKA-style questions similar to college entrance exams. Great for Grade 9 students who want extra preparation.",
          steps: [
            "Select 'ACADEMIC ABILITY TEST' from the Main Menu",
            "Read the test instructions carefully before starting",
            "Click an answer to see immediately if it is correct or wrong",
            "Review the solutions to deepen your understanding",
          ],
        },
        ja: {
          title: "学力テスト（TKA）",
          desc: "大学入試に似たTKA形式の問題で数学の学力を試そう。さらなる準備をしたい中学3年生に最適です。",
          steps: [
            "メインメニューから「学力テスト」を選択",
            "始める前にテストの説明をよく読もう",
            "答えをクリックすると正誤がすぐわかる",
            "解説を読んでより深く理解しよう",
          ],
        },
  "ms-MY": {
          title: "Ujian Keupayaan Akademik (TKA)",
          desc: "Uji kemahiran akademik matematik anda dengan soalan gaya TKA yang serupa dengan peperiksaan kemasukan. Sesuai untuk murid Kelas 9 yang mahukan persediaan tambahan.",
          steps: [
            "Pilih 'UJIAN KEUPAYAAN AKADEMIK' daripada Menu Utama",
            "Baca arahan ujian dengan teliti sebelum bermula",
            "Klik jawapan untuk terus melihat betul atau salah",
            "Semak penyelesaian untuk mendalami kefahaman",
          ],
        },
  "zh-CN": {
          title: "学业能力测试（TKA）",
          desc: "用类似升学考试的 TKA 题型检验你的数学学业能力，适合想额外备考的九年级学生。",
          steps: [
            "在主菜单中选择“学业能力测试”",
            "开始前仔细阅读测试说明",
            "点击答案即可立即看到对错",
            "复习解析，加深理解",
          ],
        },
  ru: {
          title: "Тест академических способностей (TKA)",
          desc: "Проверьте свои математические навыки на заданиях в формате TKA, похожих на вступительные. Полезно ученикам 9 класса для дополнительной подготовки.",
          steps: [
            "Выберите «ТЕСТ АКАДЕМИЧЕСКИХ СПОСОБНОСТЕЙ» в главном меню",
            "Перед началом внимательно прочитайте инструкцию",
            "Нажмите на ответ, чтобы сразу узнать, верен ли он",
            "Разберите решения, чтобы глубже понять тему",
          ],
        },
      }, language);
      return {
        id: 14,
        title: s15.title,
        icon: <Brain className="w-8 h-8" />,
        color: "text-indigo-400",
        bgGradient: "from-indigo-900/20 to-violet-900/20",
        description: s15.desc,
        steps: s15.steps,
        mockup: <TKAMockup />,
      };
    })(),

    /* ── 16: Pengaturan (id 15) ── */
    (() => {
      const s16 = pickLang({
        id: {
          title: "Pengaturan",
          desc: "Sesuaikan tampilan dan pengalaman menggunakan aplikasi NUMATIK sesuai preferensimu.",
          steps: [
            "Pilih 'PENGATURAN' dari Menu Utama",
            "Aktifkan Mode Gelap/Terang sesuai selera",
            "Atur suara latar (ambient music) ON/OFF",
            "Atur efek suara (tombol pop) ON/OFF",
          ],
          submenus: [
            "Mode Gelap — background galaxy biru gelap",
            "Mode Terang — background salju putih bersih",
            "Suara Latar — musik galaksi ambient",
            "Efek Suara — suara klik tombol",
          ],
        },
        en: {
          title: "Settings",
          desc: "Customize the appearance and experience of using the NUMATIK app to your preference.",
          steps: [
            "Select 'SETTINGS' from the Main Menu",
            "Enable Dark/Light Mode to your preference",
            "Toggle background music (ambient) ON/OFF",
            "Toggle sound effects (button pop) ON/OFF",
          ],
          submenus: [
            "Dark Mode — dark galaxy blue background",
            "Light Mode — clean white snow background",
            "Background Music — galaxy ambient music",
            "Sound Effects — button click sound",
          ],
        },
        ja: {
          title: "設定",
          desc: "NUMATIKアプリの外観と使用体験を好みに合わせてカスタマイズしよう。",
          steps: [
            "メインメニューから「設定」を選択",
            "ダーク/ライトモードを好みに合わせて切り替える",
            "BGM（アンビエントミュージック）をON/OFFに設定",
            "効果音（ボタンポップ）をON/OFFに設定",
          ],
          submenus: [
            "ダークモード — 深い宇宙ブルーの背景",
            "ライトモード — 清潔な白い雪の背景",
            "BGM — 銀河アンビエントミュージック",
            "効果音 — ボタンクリック音",
          ],
        },
  "ms-MY": {
          title: "Tetapan",
          desc: "Sesuaikan penampilan dan pengalaman menggunakan aplikasi NUMATIK mengikut pilihan anda.",
          steps: [
            "Pilih 'TETAPAN' daripada Menu Utama",
            "Aktifkan Mod Gelap/Cerah mengikut pilihan",
            "Hidupkan atau matikan muzik latar (ambien)",
            "Hidupkan atau matikan kesan bunyi (butang)",
          ],
          submenus: [
            "Mod Gelap — latar galaksi biru gelap",
            "Mod Cerah — latar salji putih bersih",
            "Muzik Latar — muzik ambien galaksi",
            "Kesan Bunyi — bunyi klik butang",
          ],
        },
  "zh-CN": {
          title: "设置",
          desc: "按照你的喜好自定义 NUMATIK 应用的外观和使用体验。",
          steps: [
            "在主菜单中选择“设置”",
            "按喜好启用深色/浅色模式",
            "开启或关闭背景音乐（氛围音）",
            "开启或关闭音效（按钮声）",
          ],
          submenus: [
            "深色模式 — 深蓝银河背景",
            "浅色模式 — 洁白雪景背景",
            "背景音乐 — 银河氛围音乐",
            "音效 — 按钮点击声",
          ],
        },
  ru: {
          title: "Настройки",
          desc: "Настройте внешний вид и работу приложения NUMATIK под себя.",
          steps: [
            "Выберите «НАСТРОЙКИ» в главном меню",
            "Включите тёмный или светлый режим по желанию",
            "Включайте и выключайте фоновую музыку",
            "Включайте и выключайте звуки кнопок",
          ],
          submenus: [
            "Тёмный режим — тёмно-синий галактический фон",
            "Светлый режим — чистый снежный фон",
            "Фоновая музыка — космическая атмосфера",
            "Звуковые эффекты — звук нажатия кнопок",
          ],
        },
      }, language);
      return {
        id: 15,
        title: s16.title,
        icon: <Settings className="w-8 h-8" />,
        color: "text-gray-400",
        bgGradient: "from-slate-900/30 to-gray-900/30",
        description: s16.desc,
        steps: s16.steps,
        submenus: s16.submenus,
        mockup: <PengaturanMockup />,
      };
    })(),

    /* ── 17: Donasi, Biografi & Referensi (id 16) ── */
    (() => {
      const s17 = pickLang({
        id: {
          title: "Donasi, Biografi & Referensi",
          desc: "Informasi pendukung tentang aplikasi NUMATIK, termasuk cara mendukung pengembangan app, profil pembuat, dan daftar pustaka yang digunakan.",
          steps: [
            "Menu DONASI — dukung pengembangan NUMATIK agar terus berkembang",
            "Menu BIOGRAFI — kenali profil dan latar belakang pembuat aplikasi",
            "Menu SUMBER REFERENSI — lihat daftar pustaka yang digunakan",
            "Menu TENTANG APLIKASI — informasi versi dan deskripsi aplikasi",
          ],
          mockupTitle: "INFO APLIKASI",
          items: [
            { icon: "❤️", label: "DONASI",          desc: "Dukung pengembangan", color: "text-red-400" },
            { icon: "👤", label: "BIOGRAFI",         desc: "Profil pembuat",      color: "text-blue-400" },
            { icon: "📚", label: "SUMBER REFERENSI", desc: "Daftar pustaka",      color: "text-green-400" },
            { icon: "ℹ️", label: "TENTANG",          desc: "Info aplikasi",       color: "text-cyan-400" },
          ],
        },
        en: {
          title: "Donation, Biography & References",
          desc: "Supporting information about the NUMATIK app, including how to support its development, the creator's profile, and references used.",
          steps: [
            "DONATION menu — support NUMATIK's development so it keeps growing",
            "BIOGRAPHY menu — learn about the app creator's profile and background",
            "REFERENCE SOURCES menu — see the list of references used",
            "ABOUT APP menu — version information and app description",
          ],
          mockupTitle: "APP INFO",
          items: [
            { icon: "❤️", label: "DONATION",   desc: "Support development", color: "text-red-400" },
            { icon: "👤", label: "BIOGRAPHY",  desc: "Creator's profile",   color: "text-blue-400" },
            { icon: "📚", label: "REFERENCES", desc: "Bibliography",        color: "text-green-400" },
            { icon: "ℹ️", label: "ABOUT",      desc: "App info",            color: "text-cyan-400" },
          ],
        },
        ja: {
          title: "寄付・略歴・参考文献",
          desc: "NUMATIKアプリに関するサポート情報。開発支援の方法、作成者のプロフィール、使用した参考文献などを掲載しています。",
          steps: [
            "寄付メニュー — NUMATIKの開発を支援して成長を続けさせよう",
            "略歴メニュー — アプリ作成者のプロフィールと背景を知ろう",
            "参考文献メニュー — 使用した参考文献リストを見る",
            "アプリについてメニュー — バージョン情報とアプリの説明",
          ],
          mockupTitle: "アプリ情報",
          items: [
            { icon: "❤️", label: "寄付",         desc: "開発を支援",         color: "text-red-400" },
            { icon: "👤", label: "略歴",         desc: "作成者プロフィール",  color: "text-blue-400" },
            { icon: "📚", label: "参考文献",     desc: "参考文献リスト",     color: "text-green-400" },
            { icon: "ℹ️", label: "アプリについて", desc: "アプリ情報",         color: "text-cyan-400" },
          ],
        },
  "ms-MY": {
          title: "Sumbangan, Biografi & Rujukan",
          desc: "Maklumat sokongan tentang aplikasi NUMATIK, termasuk cara menyokong pembangunannya, profil pencipta dan rujukan yang digunakan.",
          steps: [
            "Menu SUMBANGAN — sokong pembangunan NUMATIK agar terus berkembang",
            "Menu BIOGRAFI — kenali profil dan latar belakang pencipta aplikasi",
            "Menu SUMBER RUJUKAN — lihat senarai rujukan yang digunakan",
            "Menu TENTANG APLIKASI — maklumat versi dan penerangan aplikasi",
          ],
          mockupTitle: "MAKLUMAT APLIKASI",
          items: [
            { icon: "❤️", label: "SUMBANGAN",   desc: "Sokong pembangunan", color: "text-red-400" },
            { icon: "👤", label: "BIOGRAFI",  desc: "Profil pencipta",   color: "text-blue-400" },
            { icon: "📚", label: "RUJUKAN", desc: "Bibliografi",        color: "text-green-400" },
            { icon: "ℹ️", label: "TENTANG",      desc: "Maklumat aplikasi",            color: "text-cyan-400" },
          ],
        },
  "zh-CN": {
          title: "捐赠、开发者简介与参考资料",
          desc: "关于 NUMATIK 应用的补充信息，包括如何支持开发、开发者简介以及所用参考资料。",
          steps: [
            "“捐赠”菜单 — 支持 NUMATIK 持续发展",
            "“开发者简介”菜单 — 了解应用作者的经历与背景",
            "“参考资料”菜单 — 查看所用参考资料列表",
            "“关于应用”菜单 — 版本信息和应用介绍",
          ],
          mockupTitle: "应用信息",
          items: [
            { icon: "❤️", label: "捐赠",   desc: "支持开发", color: "text-red-400" },
            { icon: "👤", label: "开发者简介",  desc: "作者简介",   color: "text-blue-400" },
            { icon: "📚", label: "参考资料", desc: "参考书目",        color: "text-green-400" },
            { icon: "ℹ️", label: "关于",      desc: "应用信息",            color: "text-cyan-400" },
          ],
        },
  ru: {
          title: "Поддержка, биография и источники",
          desc: "Дополнительная информация о приложении NUMATIK: как поддержать разработку, сведения об авторе и использованные источники.",
          steps: [
            "Раздел «ПОДДЕРЖАТЬ» — помогите NUMATIK развиваться дальше",
            "Раздел «БИОГРАФИЯ» — об авторе приложения",
            "Раздел «ИСТОЧНИКИ» — список использованной литературы",
            "Раздел «О ПРИЛОЖЕНИИ» — версия и описание приложения",
          ],
          mockupTitle: "О ПРИЛОЖЕНИИ",
          items: [
            { icon: "❤️", label: "ПОДДЕРЖКА",   desc: "Помочь развитию", color: "text-red-400" },
            { icon: "👤", label: "БИОГРАФИЯ",  desc: "Об авторе",   color: "text-blue-400" },
            { icon: "📚", label: "ИСТОЧНИКИ", desc: "Библиография",        color: "text-green-400" },
            { icon: "ℹ️", label: "О НАС",      desc: "О приложении",            color: "text-cyan-400" },
          ],
        },
      }, language);
      return {
        id: 16,
        title: s17.title,
        icon: <Heart className="w-8 h-8" />,
        color: "text-red-400",
        bgGradient: "from-red-900/20 to-pink-900/20",
        description: s17.desc,
        steps: s17.steps,
        mockup: (
          <MockupFrame title={s17.mockupTitle} accentColor="text-red-400">
            <div className="p-3 space-y-2">
              {s17.items.map((item) => (
                <div key={item.label} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded px-2 py-1.5">
                  <span className="text-sm">{item.icon}</span>
                  <div>
                    <p className={`text-[8px] font-bold ${item.color}`}>{item.label}</p>
                    <p className="text-[6px] text-white/40">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </MockupFrame>
        ),
      };
    })(),
  ];
}

/* ─────────────────────────────────────────────────────────────
   PAGE COMPONENT
───────────────────────────────────────────────────────────── */
const PetunjukPage = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { language } = useLanguage();
  const isDark   = theme === "dark";
  const isWhite  = theme === "pastel";
  const isSunset = theme === "sunset";

  const [current, setCurrent] = useState(0);

  /* Recompute slides when language changes */
  const slides = useMemo(() => getSlides(language), [language]);
  const total   = slides.length;

  /* UI chrome strings for current language */
  const uiT = pickLang(uiTrans, language);

  useEffect(() => {
    markGuideSeen();
  }, []);

  const prev = useCallback(() => {
    playPopSound();
    setCurrent((c) => (c - 1 + total) % total);
  }, [total]);

  const next = useCallback(() => {
    playPopSound();
    setCurrent((c) => (c + 1) % total);
  }, [total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft")  prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  /* Clamp current index when language changes (slide count stays 17, so safe) */
  const safeIdx = Math.min(current, total - 1);
  const slide   = slides[safeIdx];

  return (
    <div className={`relative min-h-screen flex flex-col overflow-hidden ${isDark ? "gradient-space" : isSunset ? "gradient-sunset" : "gradient-snow"}`}>
      {(isDark || isSunset) ? <Starfield /> : !isWhite && <Snowfall />}
      <PageNavigation />

      <div className="relative z-10 flex flex-col items-center justify-start pt-16 pb-6 px-4 min-h-screen">
        {/* Header */}
        <div className="text-center mb-4">
          <h1 className={`font-display text-2xl md:text-3xl font-bold text-glow-cyan ${isDark ? "text-primary" : "text-blue-800"}`}>
            {uiT.pageTitle}
          </h1>
          <p className={`text-xs font-body mt-1 ${isDark ? "text-white/50" : "text-blue-500"}`}>
            {uiT.slideCounterFmt(safeIdx + 1, total)}
          </p>
        </div>

        {/* Slide Card */}
        <div className={`w-full max-w-3xl backdrop-blur-md border rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 ${
          isDark ? "bg-card/50 border-border/40" : "bg-white/80 border-blue-200/60"
        }`}>
          {/* Slide Top Bar */}
          <div className={`px-5 py-3 border-b flex items-center gap-3 ${isDark ? `bg-gradient-to-r ${slide.bgGradient} border-border/30` : "bg-blue-50/80 border-blue-100"}`}>
            <div className={`${slide.color}`}>{slide.icon}</div>
            <div>
              <p className={`font-display font-bold text-base md:text-lg ${slide.color}`}>{slide.title}</p>
              <p className={`text-xs font-body ${isDark ? "text-white/40" : "text-gray-400"}`}>{uiT.menuCounterFmt(safeIdx + 1, total)}</p>
            </div>
          </div>

          {/* Slide Body */}
          <div className="p-4 md:p-6">
            <div className="flex flex-col md:flex-row gap-5">
              {/* Left: Mockup */}
              <div className="md:w-56 shrink-0">
                {slide.mockup}
              </div>

              {/* Right: Info */}
              <div className="flex-1 space-y-4">
                {/* Description */}
                <div className={`rounded-xl p-3 border ${isDark ? "bg-white/5 border-white/10" : "bg-blue-50/60 border-blue-100"}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className={`w-4 h-4 ${slide.color}`} />
                    <span className={`text-xs font-semibold font-display ${slide.color}`}>{uiT.aboutSection}</span>
                  </div>
                  <p className={`text-xs font-body leading-relaxed ${isDark ? "text-white/70" : "text-gray-600"}`}>
                    {slide.description}
                  </p>
                </div>

                {/* Steps */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className={`w-4 h-4 ${slide.color}`} />
                    <span className={`text-xs font-semibold font-display ${slide.color}`}>{uiT.howToUseSection}</span>
                  </div>
                  <ol className="space-y-1.5">
                    {slide.steps.map((step, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className={`shrink-0 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center mt-0.5 ${
                          isDark ? `bg-gradient-to-br ${slide.bgGradient} border border-white/10` : "bg-blue-100"
                        } ${slide.color}`}>
                          {i + 1}
                        </span>
                        <p className={`text-xs font-body leading-relaxed ${isDark ? "text-white/70" : "text-gray-600"}`}>{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Submenus */}
                {slide.submenus && (
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Star className={`w-4 h-4 ${slide.color}`} />
                      <span className={`text-xs font-semibold font-display ${slide.color}`}>{uiT.subMenuSection}</span>
                    </div>
                    <ul className="space-y-1">
                      {slide.submenus.map((sub, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${slide.color} opacity-60`} style={{ background: "currentColor" }} />
                          <p className={`text-xs font-body ${isDark ? "text-white/55" : "text-gray-500"}`}>{sub}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex flex-col items-center gap-3 mt-4 w-full">
          {/* Dot indicators */}
          <div className="flex flex-wrap justify-center gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => { playPopSound(); setCurrent(i); }}
                className={`rounded-full transition-all duration-300 ${
                  i === safeIdx
                    ? `w-5 h-2 ${isDark ? "bg-primary" : "bg-blue-500"}`
                    : `w-2 h-2 ${isDark ? "bg-white/20 hover:bg-white/40" : "bg-blue-200 hover:bg-blue-400"}`
                }`}
              />
            ))}
          </div>

          {/* Prev / Next buttons */}
          <div className="flex items-center justify-between w-full gap-3">
            <button
              onClick={prev}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl border text-sm font-body font-medium transition-all whitespace-nowrap ${
                isDark
                  ? "bg-card/60 border-border/40 text-white/70 hover:border-primary/50 hover:text-primary"
                  : "bg-white/80 border-blue-200 text-blue-600 hover:border-blue-400"
              }`}
            >
              <ChevronLeft className="w-4 h-4 shrink-0" />
              {uiT.prevBtn}
            </button>

            <button
              onClick={next}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl border text-sm font-body font-medium transition-all whitespace-nowrap ${
                isDark
                  ? "bg-card/60 border-border/40 text-white/70 hover:border-primary/50 hover:text-primary"
                  : "bg-white/80 border-blue-200 text-blue-600 hover:border-blue-400"
              }`}
            >
              {uiT.nextBtn}
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>

        <button
          onClick={() => { playPopSound(); navigate("/menu"); }}
          className={`mt-4 text-sm font-body transition-colors cursor-pointer ${isDark ? "text-white/40 hover:text-primary" : "text-blue-400 hover:text-blue-600"}`}
        >
          {uiT.backToMenu}
        </button>
      </div>
    </div>
  );
};

export default PetunjukPage;

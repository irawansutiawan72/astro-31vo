import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, ChevronDown, ChevronUp, Dumbbell, Ruler, Trophy } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import PembahasanCard, { type Pembahasan } from "@/components/PembahasanCard";
import { playPopSound } from "@/hooks/useAudio";

type Tab = "materi" | "dasar" | "olimpiade";

type MateriSection = {
  heading: string;
  content: string;
};

type Question = {
  soal: string;
  options: string[];
  pembahasan: Pembahasan;
};

const materiSections: MateriSection[] = [
  {
    heading: "1. Panjang",
    content: `Urutan satuan panjang: km → hm → dam → m → dm → cm → mm.
Setiap turun satu tingkat, kalikan 10. Setiap naik satu tingkat, bagi 10.
Contoh: 2,4 km = 2.400 m = 240.000 cm.
Trik: hitung banyak lompatan tangga satuan sebelum menggeser koma.`,
  },
  {
    heading: "2. Massa dan kapasitas",
    content: `Massa: kg → hg → dag → g → dg → cg → mg. Kapasitas: L → dL → cL → mL.
1 kg = 1.000 g dan 1 L = 1.000 mL.
Samakan satuan sebelum menjumlah atau mengurangkan.
Contoh: 2 kg 350 g + 850 g = 2.350 g + 850 g = 3.200 g.`,
  },
  {
    heading: "3. Luas dan satuan persegi",
    content: `Urutan satuan luas memakai satuan panjang berpangkat dua: km² → hm² → dam² → m² → dm² → cm² → mm².
Setiap turun satu tingkat, kalikan 100 (bukan 10).
1 ha = 1 hm² = 10.000 m²; 1 are = 1 dam² = 100 m².
Contoh: 2,4 m² = 2,4 × 10.000 = 24.000 cm².`,
  },
  {
    heading: "4. Volume dan liter",
    content: `Untuk satuan kubik, setiap turun satu tingkat dikalikan 1.000.
1 m³ = 1.000 dm³ = 1.000 L.
1 dm³ = 1 L dan 1 cm³ = 1 mL.
Karena itu, 2.500 cm³ = 2.500 mL = 2,5 L.`,
  },
  {
    heading: "5. Waktu dan lama perjalanan",
    content: `Satuan waktu tidak mengikuti tangga desimal: 1 menit = 60 detik, 1 jam = 60 menit, dan 1 hari = 24 jam.
Untuk menghitung selang waktu, ubah dulu ke menit atau detik, lalu hitung.
Contoh: 2 jam 15 menit = 135 menit.
Perhatikan pergantian jam atau hari pada soal waktu mulai dan waktu selesai.`,
  },
  {
    heading: "6. Kecepatan dan skala",
    content: `Kecepatan = jarak ÷ waktu. Jarak = kecepatan × waktu.
Samakan satuan jarak dan waktu sebelum menghitung. 1 m/s = 3,6 km/jam.
Pada skala 1 : n, 1 satuan pada gambar mewakili n satuan sebenarnya; satuannya harus sama.
Strategi olimpiade: ubah semua besaran ke satuan yang praktis, cari hubungan yang belum diketahui, lalu kembalikan ke satuan yang diminta.`,
  },
];

const latihanDasar: Question[] = [
  {
    soal: "Panjang sebuah lintasan adalah 4,25 km. Berapa panjang lintasan itu dalam sentimeter?",
    options: ["4.250 cm", "42.500 cm", "425.000 cm", "4.250.000 cm"],
    pembahasan: {
      jawaban: "C. 425.000 cm",
      konsepTrik: "Dari kilometer ke sentimeter turun lima tingkat: km → hm → dam → m → dm → cm.",
      stepByStep: "4,25 km = 4.250 m.\n4.250 m = 425.000 cm.",
      tips: "Periksa kewajaran hasil: sentimeter lebih kecil daripada kilometer, jadi angka hasil harus lebih besar.",
      kesimpulan: "Panjang lintasan adalah 425.000 cm.",
    },
  },
  {
    soal: "Ibu memiliki 2 kg 375 g tepung, lalu membeli lagi 850 g. Berapa massa tepung seluruhnya?",
    options: ["2 kg 1.525 g", "3 kg 225 g", "3 kg 125 g", "3 kg 325 g"],
    pembahasan: {
      jawaban: "B. 3 kg 225 g",
      konsepTrik: "Ubah semua massa ke gram agar dapat dijumlahkan tanpa mencampur satuan.",
      stepByStep: "2 kg 375 g = 2.375 g.\n2.375 g + 850 g = 3.225 g.\n3.225 g = 3 kg 225 g.",
      tips: "Saat mengubah kembali ke kilogram dan gram, 1 kg berisi 1.000 g.",
      kesimpulan: "Massa tepung seluruhnya adalah 3 kg 225 g.",
    },
  },
  {
    soal: "Sebuah acara berlangsung selama 3 jam 48 menit. Jika sudah berjalan 1 jam 55 menit, berapa lama acara masih berlangsung?",
    options: ["1 jam 43 menit", "1 jam 53 menit", "2 jam 7 menit", "2 jam 13 menit"],
    pembahasan: {
      jawaban: "B. 1 jam 53 menit",
      konsepTrik: "Kurangkan menit dan jam. Karena 48 menit kurang dari 55 menit, pinjam 1 jam = 60 menit.",
      stepByStep: "3 jam 48 menit = 2 jam 108 menit.\n2 jam 108 menit − 1 jam 55 menit = 1 jam 53 menit.",
      tips: "Jangan menganggap 1 jam sama dengan 100 menit; satu jam selalu 60 menit.",
      kesimpulan: "Sisa waktu acara adalah 1 jam 53 menit.",
    },
  },
  {
    soal: "Sebuah wadah berisi 3,6 L air. Kemudian ditambahkan 850 mL. Berapa mililiter air di dalam wadah sekarang?",
    options: ["3.685 mL", "4.350 mL", "4.450 mL", "4.600 mL"],
    pembahasan: {
      jawaban: "C. 4.450 mL",
      konsepTrik: "Samakan satuan ke mililiter sebelum menjumlahkan kapasitas.",
      stepByStep: "3,6 L = 3.600 mL.\n3.600 mL + 850 mL = 4.450 mL.",
      tips: "Geser koma tiga tempat saat mengubah liter ke mililiter.",
      kesimpulan: "Air di dalam wadah sekarang berjumlah 4.450 mL.",
    },
  },
  {
    soal: "Luas sebuah papan adalah 2,4 m². Berapa luas papan itu dalam cm²?",
    options: ["240 cm²", "2.400 cm²", "24.000 cm²", "240.000 cm²"],
    pembahasan: {
      jawaban: "C. 24.000 cm²",
      konsepTrik: "Konversi luas berbeda dari panjang: 1 m = 100 cm, sehingga 1 m² = 100 × 100 = 10.000 cm².",
      stepByStep: "2,4 m² = 2,4 × 10.000 cm².\nHasilnya 24.000 cm².",
      tips: "Untuk luas, faktor konversinya dikuadratkan. Jangan hanya mengalikan 100.",
      kesimpulan: "Luas papan adalah 24.000 cm².",
    },
  },
  {
    soal: "Sebuah mobil menempuh 210 km dalam waktu 3 jam 30 menit. Berapa kecepatan rata-ratanya?",
    options: ["50 km/jam", "55 km/jam", "60 km/jam", "65 km/jam"],
    pembahasan: {
      jawaban: "C. 60 km/jam",
      konsepTrik: "Kecepatan rata-rata diperoleh dari total jarak dibagi total waktu.",
      stepByStep: "3 jam 30 menit = 3,5 jam.\n210 km ÷ 3,5 jam = 60 km/jam.",
      tips: "Ubah menit menjadi bagian dari jam sebelum membagi jarak dengan waktu.",
      kesimpulan: "Kecepatan rata-rata mobil adalah 60 km/jam.",
    },
  },
];

const latihanOlimpiade: Question[] = [
  {
    soal: "Pada lintasan melingkar, satu putaran panjangnya 375 m. Raka berlari 8 putaran penuh lalu menambah 250 m. Jika kecepatannya tetap 2,5 m/s, berapa lama Raka berlari?",
    options: ["20 menit 40 detik", "21 menit 40 detik", "22 menit 30 detik", "24 menit"],
    pembahasan: {
      jawaban: "B. 21 menit 40 detik",
      konsepTrik: "Hitung jarak seluruh putaran terlebih dahulu, lalu gunakan waktu = jarak ÷ kecepatan.",
      stepByStep: "Jarak = (8 × 375) + 250 = 3.250 m.\nWaktu = 3.250 ÷ 2,5 = 1.300 detik.\n1.300 detik = 21 menit 40 detik.",
      tips: "Pastikan jarak sudah dalam meter karena kecepatannya dinyatakan dalam meter per detik.",
      kesimpulan: "Raka berlari selama 21 menit 40 detik.",
    },
  },
  {
    soal: "Sebuah tangki berisi penuh 48 L air. Kebocoran mengeluarkan 275 mL setiap menit. Berapa liter air yang tersisa setelah 2 jam 20 menit?",
    options: ["8,5 L", "9,5 L", "10,5 L", "11,5 L"],
    pembahasan: {
      jawaban: "B. 9,5 L",
      konsepTrik: "Ubah durasi ke menit dan isi tangki ke mililiter. Kalikan laju kebocoran dengan lama waktu.",
      stepByStep: "2 jam 20 menit = 140 menit.\nAir yang bocor = 275 × 140 = 38.500 mL = 38,5 L.\nSisa air = 48 L − 38,5 L = 9,5 L.",
      tips: "Periksa bahwa kebocoran total tidak melebihi isi awal tangki.",
      kesimpulan: "Air yang tersisa di tangki adalah 9,5 L.",
    },
  },
  {
    soal: "Pada peta berskala 1 : 25.000, sebuah perjalanan terdiri atas dua ruas jalan dengan panjang 5,2 cm dan 3,2 cm. Seorang pesepeda melaju rata-rata 7 km/jam dan beristirahat selama 6 menit. Berapa lama seluruh perjalanan?",
    options: ["21 menit", "22 menit", "24 menit", "26 menit"],
    pembahasan: {
      jawaban: "C. 24 menit",
      konsepTrik: "Jumlahkan panjang pada peta, ubah ke jarak sebenarnya, hitung waktu bersepeda, lalu tambahkan waktu istirahat.",
      stepByStep: "Panjang pada peta = 5,2 + 3,2 = 8,4 cm.\nJarak sebenarnya = 8,4 × 25.000 = 210.000 cm = 2,1 km.\nWaktu bersepeda = 2,1 ÷ 7 jam = 0,3 jam = 18 menit.\nTotal waktu = 18 + 6 = 24 menit.",
      tips: "Skala membandingkan satuan yang sama. Ubah sentimeter hasil peta menjadi kilometer sebelum memakai kecepatan km/jam.",
      kesimpulan: "Seluruh perjalanan memerlukan waktu 24 menit.",
    },
  },
  {
    soal: "Sebuah kebun berbentuk persegi panjang memiliki luas 0,72 ha dan lebar 60 m. Berapa keliling kebun tersebut?",
    options: ["300 m", "340 m", "360 m", "420 m"],
    pembahasan: {
      jawaban: "C. 360 m",
      konsepTrik: "Ubah hektare ke meter persegi untuk mendapatkan panjang dari rumus luas persegi panjang.",
      stepByStep: "0,72 ha = 0,72 × 10.000 = 7.200 m².\nPanjang = 7.200 ÷ 60 = 120 m.\nKeliling = 2 × (120 + 60) = 360 m.",
      tips: "1 ha = 10.000 m². Jangan memakai 100 m²; angka itu adalah 1 are.",
      kesimpulan: "Keliling kebun tersebut adalah 360 m.",
    },
  },
  {
    soal: "Sebuah perjalanan terdiri dari dua bagian yang masing-masing panjangnya 3 km. Bagian pertama ditempuh dengan kecepatan 6 km/jam dan bagian kedua 3 km/jam. Berapa kecepatan rata-rata untuk seluruh perjalanan?",
    options: ["3,5 km/jam", "4 km/jam", "4,5 km/jam", "5 km/jam"],
    pembahasan: {
      jawaban: "B. 4 km/jam",
      konsepTrik: "Kecepatan rata-rata adalah total jarak dibagi total waktu, bukan rata-rata dari dua angka kecepatan.",
      stepByStep: "Waktu bagian pertama = 3 ÷ 6 = 0,5 jam.\nWaktu bagian kedua = 3 ÷ 3 = 1 jam.\nTotal jarak = 6 km dan total waktu = 1,5 jam.\nKecepatan rata-rata = 6 ÷ 1,5 = 4 km/jam.",
      tips: "Saat jarak pada tiap bagian sama, kendaraan yang lebih lambat menghabiskan waktu lebih lama; jangan langsung merata-ratakan kecepatannya.",
      kesimpulan: "Kecepatan rata-rata seluruh perjalanan adalah 4 km/jam.",
    },
  },
  {
    soal: "Dina berenang 12 panjang kolam. Panjang kolam 25 m dan setiap panjang ditempuh dalam 32 detik. Ia beristirahat 3 menit setelah setiap 3 panjang, kecuali setelah panjang terakhir. Jika mulai pukul 06.52.45, pukul berapa ia selesai?",
    options: ["07.07.09", "07.08.09", "07.09.09", "07.10.24"],
    pembahasan: {
      jawaban: "B. 07.08.09",
      konsepTrik: "Hitung waktu berenang dan jumlah waktu istirahat secara terpisah. Tidak ada istirahat setelah panjang terakhir.",
      stepByStep: "Waktu berenang = 12 × 32 = 384 detik = 6 menit 24 detik.\nAda 3 istirahat: setelah panjang ke-3, ke-6, dan ke-9. Total istirahat = 9 menit.\nDurasi seluruhnya = 15 menit 24 detik.\n06.52.45 + 15.24 = 07.08.09.",
      tips: "Periksa kata “kecuali setelah panjang terakhir” agar tidak menghitung istirahat keempat.",
      kesimpulan: "Dina selesai berenang pukul 07.08.09.",
    },
  },
];

const OlimpiadeSatuanPengukuranPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>("materi");
  const [expandedSections, setExpandedSections] = useState<number[]>(() =>
    materiSections.map((_, index) => index),
  );

  const toggleSection = (index: number) => {
    playPopSound();
    setExpandedSections((sections) =>
      sections.includes(index)
        ? sections.filter((section) => section !== index)
        : [...sections, index],
    );
  };

  const renderQuestions = (questions: Question[], prefix: string) => (
    <div className="space-y-4 animate-slide-up">
      {questions.map((question, index) => (
        <article key={question.soal} className="rounded-xl border border-border bg-card/80 px-5 py-4 backdrop-blur">
          <div className="mb-3 font-body text-sm leading-relaxed text-white">
            <span className="mr-2 font-bold text-accent">{index + 1}.</span>
            {question.soal}
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {question.options.map((option, optionIndex) => (
              <div key={option} className="rounded-lg bg-muted/30 px-3 py-2 font-body text-xs text-white/75">
                <span className="mr-1 font-bold text-cyan-300">{String.fromCharCode(65 + optionIndex)}.</span>
                {option}
              </div>
            ))}
          </div>
          <PembahasanCard
            pembahasanKey={`${prefix}-${index + 1}`}
            pembahasan={question.pembahasan}
          />
        </article>
      ))}
    </div>
  );

  const tabs: { key: Tab; label: string; icon: LucideIcon }[] = [
    { key: "materi", label: "Materi", icon: BookOpen },
    { key: "dasar", label: "Latihan Dasar", icon: Dumbbell },
    { key: "olimpiade", label: "Latihan Olimpiade", icon: Trophy },
  ];

  return (
    <div className="relative flex min-h-screen flex-col items-center overflow-hidden gradient-space">
      <Starfield />
      <PageNavigation prevPath="/olimpiade" />
      <main className="relative z-10 w-full max-w-3xl px-4 py-10">
        <div className="mb-7 flex flex-col items-center text-center">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-400/10 shadow-[0_0_24px_rgba(34,211,238,0.2)]">
            <Ruler className="h-7 w-7 text-cyan-300" aria-hidden="true" />
          </div>
          <p className="mb-1 font-display text-[10px] font-bold uppercase tracking-[0.24em] text-amber-300">
            Arena Tantangan Matematika SD
          </p>
          <h1 className="font-display text-xl font-black text-primary text-glow-cyan md:text-2xl">
            OLIMPIADE — SATUAN DAN PENGUKURAN
          </h1>
          <p className="mt-2 max-w-xl font-body text-xs leading-relaxed text-white/60">
            Kuasai konversi, waktu, skala, dan kecepatan. Tantang dirimu dengan soal bertingkat yang menuntut ketelitian dan strategi.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {tabs.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              aria-pressed={activeTab === key}
              onClick={() => {
                playPopSound();
                setActiveTab(key);
              }}
              className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-3 font-display text-xs font-bold transition-all ${
                activeTab === key
                  ? "border-cyan-300 bg-cyan-400/15 text-cyan-100 shadow-[0_0_18px_rgba(34,211,238,0.15)]"
                  : "border-white/10 bg-slate-950/45 text-white/65 hover:border-cyan-300/40 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>

        {activeTab === "materi" && (
          <section aria-label="Materi satuan dan pengukuran" className="space-y-3 animate-slide-up">
            <div className="mb-4 rounded-xl border border-amber-300/20 bg-amber-400/5 px-4 py-3 font-body text-xs leading-relaxed text-amber-50/80">
              Jurus utama olimpiade: samakan satuan sebelum berhitung. Waspadai satuan luas, volume, dan waktu karena faktor konversinya berbeda.
            </div>
            {materiSections.map((section, index) => {
              const isExpanded = expandedSections.includes(index);
              const SectionIcon = index === 4 ? BookOpen : Ruler;
              return (
                <article key={section.heading} className="overflow-hidden rounded-xl border border-white/10 bg-slate-950/65 backdrop-blur">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleSection(index)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left transition-colors hover:bg-white/5"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-300/25 bg-cyan-400/10 text-cyan-200">
                        <SectionIcon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-display text-sm font-bold text-cyan-100">{section.heading}</span>
                    </span>
                    {isExpanded
                      ? <ChevronUp className="h-4 w-4 shrink-0 text-cyan-200" aria-hidden="true" />
                      : <ChevronDown className="h-4 w-4 shrink-0 text-white/40" aria-hidden="true" />}
                  </button>
                  {isExpanded && (
                    <div className="border-t border-white/5 px-4 pb-4 pt-3 font-body text-sm leading-relaxed text-white/75">
                      <p className="whitespace-pre-wrap">{section.content}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </section>
        )}

        {activeTab === "dasar" && (
          <section aria-label="Latihan dasar satuan dan pengukuran">
            <div className="mb-4 rounded-xl border border-emerald-300/20 bg-emerald-400/5 px-4 py-3 font-body text-xs leading-relaxed text-emerald-50/80">
              Pemanasan konsep: coba kerjakan dahulu, lalu buka pembahasan untuk memeriksa langkah dan satuan.
            </div>
            {renderQuestions(latihanDasar, "satuan-dasar")}
          </section>
        )}

        {activeTab === "olimpiade" && (
          <section aria-label="Latihan olimpiade satuan dan pengukuran">
            <div className="mb-4 rounded-xl border border-amber-300/25 bg-amber-400/5 px-4 py-3 font-body text-xs leading-relaxed text-amber-50/80">
              Tantangan olimpiade orisinal: soal menggabungkan beberapa konsep. Catat satuan di setiap langkah dan jangan tertipu oleh angka yang tampak sederhana.
            </div>
            {renderQuestions(latihanOlimpiade, "satuan-olimpiade")}
          </section>
        )}

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => {
              playPopSound();
              navigate("/olimpiade");
            }}
            className="cursor-pointer font-body text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            ← Kembali ke Olimpiade
          </button>
        </div>
      </main>
    </div>
  );
};

export default OlimpiadeSatuanPengukuranPage;

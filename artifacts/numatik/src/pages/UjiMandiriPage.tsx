import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Award, CheckCircle2, ClipboardCheck, History, RotateCcw, UserRound } from "lucide-react";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { useTheme } from "@/contexts/ThemeContext";
import { playPopSound } from "@/hooks/useAudio";
import { useJenjang, type JenjangAktif } from "@/hooks/useJenjang";
import { useTranslation } from "react-i18next";

type Question = { question: string; options: string[]; answer: number };
type Package = { level: number; title: string; description: string; color: string; questions: Question[] };
type Result = { level: number; score: number; total: number; date: string };

const packages: Package[] = [
  { level: 1, title: "Fondasi Bilangan", description: "Bilangan bulat, operasi dasar, dan pola sederhana.", color: "#22d3ee", questions: [
    { question: "Hasil dari 18 − 25 adalah …", options: ["7", "−7", "43", "−43"], answer: 1 },
    { question: "Pecahan yang senilai dengan 1/2 adalah …", options: ["2/3", "3/6", "4/10", "5/12"], answer: 1 },
    { question: "Bilangan berikut yang paling besar adalah …", options: ["−3", "−1", "−5", "−8"], answer: 1 },
    { question: "Pola 4, 8, 12, 16, … suku berikutnya adalah …", options: ["18", "20", "22", "24"], answer: 1 },
    { question: "KPK dari 4 dan 6 adalah …", options: ["8", "10", "12", "24"], answer: 2 },
  ] },
  { level: 2, title: "Pemahaman Konsep", description: "Rasio, aljabar, himpunan, dan persamaan linear.", color: "#a78bfa", questions: [
    { question: "Jika 3x + 4 = 19, nilai x adalah …", options: ["4", "5", "6", "7"], answer: 1 },
    { question: "Perbandingan 12 : 18 dalam bentuk paling sederhana adalah …", options: ["2 : 3", "3 : 2", "4 : 5", "6 : 9"], answer: 0 },
    { question: "Jika A = {1, 2, 3} dan B = {2, 3, 4}, maka A ∩ B adalah …", options: ["{1,4}", "{1,2,3,4}", "{2,3}", "∅"], answer: 2 },
    { question: "Bentuk sederhana dari 4a + 3a − 2 adalah …", options: ["7a − 2", "7a + 2", "a − 2", "12a − 2"], answer: 0 },
    { question: "Gradien garis yang melalui (0, 2) dan (2, 6) adalah …", options: ["1", "2", "3", "4"], answer: 1 },
  ] },
  { level: 3, title: "Strategi Pemecahan", description: "Geometri, SPLDV, statistika, dan masalah kontekstual.", color: "#f59e0b", questions: [
    { question: "Penyelesaian x + y = 9 dan x − y = 3 adalah …", options: ["(3,6)", "(6,3)", "(4,5)", "(5,4)"], answer: 1 },
    { question: "Segitiga siku-siku dengan sisi siku-siku 6 cm dan 8 cm memiliki sisi miring …", options: ["9 cm", "10 cm", "12 cm", "14 cm"], answer: 1 },
    { question: "Rata-rata 6, 7, 8, dan 11 adalah …", options: ["7", "7,5", "8", "8,5"], answer: 2 },
    { question: "Sebuah baju seharga Rp200.000 mendapat diskon 15%. Harga setelah diskon adalah …", options: ["Rp170.000", "Rp175.000", "Rp185.000", "Rp230.000"], answer: 0 },
    { question: "Luas lingkaran berjari-jari 7 cm (π = 22/7) adalah …", options: ["44 cm²", "88 cm²", "154 cm²", "308 cm²"], answer: 2 },
  ] },
  { level: 4, title: "Penalaran Matematis", description: "Fungsi, peluang, kesebangunan, dan analisis data.", color: "#34d399", questions: [
    { question: "Peluang muncul bilangan prima saat sebuah dadu dilempar adalah …", options: ["1/6", "1/3", "1/2", "2/3"], answer: 2 },
    { question: "Dua segitiga sebangun memiliki skala sisi 2 : 3. Jika sisi kecil 8 cm, sisi bersesuaian besar …", options: ["10 cm", "12 cm", "14 cm", "16 cm"], answer: 1 },
    { question: "Jika f(x) = 2x − 5, maka f(7) = …", options: ["7", "9", "12", "14"], answer: 1 },
    { question: "Median data 4, 7, 2, 9, 8 adalah …", options: ["4", "6", "7", "8"], answer: 2 },
    { question: "Volume kubus dengan luas permukaan 150 cm² adalah …", options: ["25 cm³", "100 cm³", "125 cm³", "150 cm³"], answer: 2 },
  ] },
  { level: 5, title: "Tantangan TKA", description: "Soal multi-langkah yang menguji koneksi dan argumentasi.", color: "#fb7185", questions: [
    { question: "Jika x + 1/x = 5, maka x² + 1/x² = …", options: ["21", "23", "25", "27"], answer: 1 },
    { question: "Barisan aritmetika memiliki U3 = 10 dan U8 = 25. Nilai U15 adalah …", options: ["43", "46", "49", "52"], answer: 2 },
    { question: "Jarak titik (−2, 3) ke (4, −5) adalah …", options: ["8", "10", "√52", "√100"], answer: 3 },
    { question: "Akar-akar x² − 7x + 12 = 0 adalah …", options: ["1 dan 12", "2 dan 6", "3 dan 4", "−3 dan −4"], answer: 2 },
    { question: "Sebuah kotak berisi 3 bola merah dan 2 biru. Diambil 2 tanpa pengembalian. Peluang keduanya merah …", options: ["1/5", "3/10", "2/5", "1/2"], answer: 1 },
  ] },
];

const sdPackages: Package[] = [
  { level: 1, title: "Kelas 1 · Angka dan Bentuk", description: "Mengenal bilangan, tambah-kurang sederhana, dan bangun datar.", color: "#22d3ee", questions: [
    { question: "Hasil dari 7 + 5 adalah …", options: ["11", "12", "13"], answer: 1 },
    { question: "Bilangan setelah 14 adalah …", options: ["13", "15", "16"], answer: 1 },
    { question: "Hasil dari 16 − 9 adalah …", options: ["6", "7", "8"], answer: 1 },
    { question: "Ada 3 apel di meja. Ibu menambah 2 apel. Jumlah apel sekarang …", options: ["4", "5", "6"], answer: 1 },
    { question: "Segitiga memiliki … sisi.", options: ["2", "3", "4"], answer: 1 },
  ] },
  { level: 2, title: "Kelas 2 · Operasi dan Ukuran", description: "Penjumlahan, pengurangan, perkalian awal, dan waktu.", color: "#a78bfa", questions: [
    { question: "Hasil dari 38 + 27 adalah …", options: ["55", "65", "75"], answer: 1 },
    { question: "Pada bilangan 46, angka 4 bernilai …", options: ["4", "40", "400"], answer: 1 },
    { question: "Hasil dari 72 − 35 adalah …", options: ["27", "37", "47"], answer: 1 },
    { question: "Ada 5 kantong. Setiap kantong berisi 3 kelereng. Jumlah kelereng adalah …", options: ["8", "15", "18"], answer: 1 },
    { question: "Satu jam sama dengan … menit.", options: ["30", "60", "90"], answer: 1 },
  ] },
  { level: 3, title: "Kelas 3 · Perkalian dan Pecahan", description: "Perkalian, pembagian, pecahan sederhana, dan keliling.", color: "#f59e0b", questions: [
    { question: "Hasil dari 8 × 7 adalah …", options: ["54", "56", "63", "64"], answer: 1 },
    { question: "Hasil dari 48 ÷ 6 adalah …", options: ["6", "7", "8", "9"], answer: 2 },
    { question: "Setengah dari 18 adalah …", options: ["6", "8", "9", "12"], answer: 2 },
    { question: "Keliling persegi dengan sisi 5 cm adalah …", options: ["10 cm", "15 cm", "20 cm", "25 cm"], answer: 2 },
    { question: "Pola 220, 230, 240, 250, … dilanjutkan dengan …", options: ["250", "255", "260", "270"], answer: 2 },
  ] },
  { level: 4, title: "Kelas 4 · Bilangan dan Bangun Datar", description: "Nilai tempat, pecahan senilai, luas, dan pengolahan data.", color: "#34d399", questions: [
    { question: "Bentuk panjang dari 2.354 adalah …", options: ["2.000 + 300 + 50 + 4", "2.000 + 30 + 50 + 4", "2.000 + 300 + 5 + 4", "2.000 + 300 + 50"], answer: 0 },
    { question: "Hasil dari 1.240 + 865 adalah …", options: ["2.005", "2.105", "2.115", "2.205"], answer: 1 },
    { question: "Pecahan yang senilai dengan 1/2 adalah …", options: ["2/4", "3/5", "4/6", "5/8"], answer: 0 },
    { question: "Luas persegi panjang dengan panjang 8 cm dan lebar 5 cm adalah …", options: ["13 cm²", "26 cm²", "40 cm²", "80 cm²"], answer: 2 },
    { question: "Rata-rata dari 6, 8, dan 10 adalah …", options: ["7", "8", "9", "10"], answer: 1 },
  ] },
  { level: 5, title: "Kelas 5 · Pecahan dan Pengukuran", description: "Operasi pecahan, persen, volume, dan sudut.", color: "#fb7185", questions: [
    { question: "Hasil dari 80.000 + 35.000 adalah …", options: ["105.000", "110.000", "115.000", "125.000"], answer: 2 },
    { question: "Hasil dari 2/5 + 1/5 adalah …", options: ["1/5", "2/5", "3/5", "3/10"], answer: 2 },
    { question: "25% dari 80 adalah …", options: ["15", "20", "25", "40"], answer: 1 },
    { question: "Volume kubus dengan panjang rusuk 4 cm adalah …", options: ["16 cm³", "32 cm³", "48 cm³", "64 cm³"], answer: 3 },
    { question: "Besar sudut siku-siku adalah …", options: ["45°", "90°", "120°", "180°"], answer: 1 },
  ] },
  { level: 6, title: "Kelas 6 · Desimal dan Perbandingan", description: "Desimal, persen, rasio, dan luas segitiga.", color: "#38bdf8", questions: [
    { question: "Hasil dari 1,25 + 2,5 adalah …", options: ["3,25", "3,5", "3,75", "4,25"], answer: 2 },
    { question: "3/4 dari 20 adalah …", options: ["12", "15", "16", "18"], answer: 1 },
    { question: "15% dari 200 adalah …", options: ["15", "20", "30", "40"], answer: 2 },
    { question: "Perbandingan 2 : 3 memiliki jumlah 25. Nilai bagian yang lebih kecil adalah …", options: ["5", "10", "15", "20"], answer: 1 },
    { question: "Luas segitiga dengan alas 10 cm dan tinggi 6 cm adalah …", options: ["16 cm²", "30 cm²", "60 cm²", "80 cm²"], answer: 1 },
  ] },
];

const UjiMandiriPage = ({ jenjangOverride }: { jenjangOverride?: JenjangAktif } = {}) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [storedJenjang] = useJenjang();
  const jenjang = jenjangOverride ?? storedJenjang;
  const isSd = jenjang === "sd";
  const availablePackages = isSd ? sdPackages : packages;
  const { theme } = useTheme();
  const isLight = ["light", "forest", "pastel"].includes(theme);
  const [student, setStudent] = useState({ name: "", className: "" });
  const [activeLevel, setActiveLevel] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [results, setResults] = useState<Result[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const activePackage = availablePackages.find((item) => item.level === activeLevel);
  const packageLabel = isSd ? "Kelas" : "Level";
  const score = useMemo(() => activePackage ? activePackage.questions.reduce((sum, question, index) => sum + (answers[index] === question.answer ? 1 : 0), 0) : 0, [activePackage, answers]);

  const begin = (level: number) => { playPopSound(); setActiveLevel(level); setAnswers({}); setSubmitted(false); };
  const submit = () => { if (!activePackage || Object.keys(answers).length !== 5) return; playPopSound(); setSubmitted(true); setResults((current) => [{ level: activePackage.level, score, total: 5, date: new Date().toLocaleDateString("id-ID") }, ...current]); };

  return (
    <div className="relative min-h-screen overflow-hidden gradient-space">
      <Starfield />
      <PageNavigation prevPath="/menu" />
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 md:px-8">
        <header className="rounded-3xl border p-6 md:p-8" style={{ background: isLight ? "var(--bg-card)" : "rgba(15,23,42,.72)", borderColor: "var(--border)" }}>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div><div className="mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold" style={{ color: "#67e8f9", borderColor: "rgba(103,232,249,.3)" }}><ClipboardCheck className="size-4" /> {isSd ? "Uji Matematika Dasar · SD" : jenjang === "sma" ? t("menu.ujiMandiriSma") : t("menu.ujiMandiri")}</div><h1 className="font-display text-3xl font-black tracking-tight md:text-5xl" style={{ color: "var(--text-primary)" }}>{isSd ? "Uji Matematika Dasar SD" : "Cek level matematikamu"}</h1><p className="mt-2 max-w-2xl font-body text-sm leading-6" style={{ color: "var(--text-secondary)" }}>{isSd ? "Pilih kelasmu dan kerjakan soal yang sesuai dengan materi matematika SD. Setiap paket berisi 5 soal pilihan ganda." : "Pilih paket sesuai tantanganmu. Setiap paket berisi 5 soal pilihan ganda dan hasilnya tercatat di raport sesi ini."}</p></div>
            <div className="flex items-center gap-3 rounded-2xl border p-4" style={{ borderColor: "var(--border)", background: "var(--bg-secondary)" }}><UserRound className="size-7" style={{ color: "#22d3ee" }} /><div><p className="text-xs" style={{ color: "var(--text-secondary)" }}>Peserta</p><p className="font-display font-bold" style={{ color: "var(--text-primary)" }}>{student.name || "Nama belum diisi"}</p><p className="text-xs" style={{ color: "var(--text-secondary)" }}>{student.className || "Kelas belum diisi"}</p></div></div>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2"><label className="flex flex-col gap-2 text-xs font-bold" style={{ color: "var(--text-secondary)" }}>Nama siswa<input value={student.name} onChange={(event) => setStudent({ ...student, name: event.target.value })} placeholder="Contoh: Aisyah" className="rounded-xl border px-4 py-3 text-sm outline-none" style={{ background: "var(--bg-secondary)", borderColor: "var(--border)", color: "var(--text-primary)" }} /></label><label className="flex flex-col gap-2 text-xs font-bold" style={{ color: "var(--text-secondary)" }}>Kelas<input value={student.className} onChange={(event) => setStudent({ ...student, className: event.target.value })} placeholder={isSd ? "Contoh: Kelas 3" : "Contoh: VIII A"} className="rounded-xl border px-4 py-3 text-sm outline-none" style={{ background: "var(--bg-secondary)", borderColor: "var(--border)", color: "var(--text-primary)" }} /></label></div>
        </header>

        {!activePackage ? <>
          <section className={`grid gap-4 phone-land:grid-cols-2 ${isSd ? "desktop:grid-cols-3" : "desktop:grid-cols-5"}`}>{availablePackages.map((item) => <button key={item.level} onClick={() => begin(item.level)} className="group rounded-2xl border p-5 text-left transition hover:-translate-y-1" style={{ background: isLight ? "var(--bg-card)" : "rgba(15,23,42,.7)", borderColor: item.color }}><div className="flex items-center justify-between"><span className="font-display text-3xl font-black" style={{ color: item.color }}>{item.level}</span><Award className="size-5" style={{ color: item.color }} /></div><h2 className="mt-5 font-display text-base font-bold" style={{ color: "var(--text-primary)" }}>{packageLabel} {item.level}</h2><p className="mt-2 text-xs leading-5" style={{ color: "var(--text-secondary)" }}>{item.title}. {item.description}</p><span className="mt-5 inline-flex rounded-full px-3 py-1 text-xs font-bold" style={{ background: `${item.color}22`, color: item.color }}>Mulai paket</span></button>)}</section>
          <section className="rounded-2xl border p-5" style={{ background: isLight ? "var(--bg-card)" : "rgba(15,23,42,.7)", borderColor: "var(--border)" }}><div className="mb-4 flex items-center gap-2"><History className="size-5" style={{ color: "#fbbf24" }} /><h2 className="font-display text-lg font-bold" style={{ color: "var(--text-primary)" }}>Raport / Histori Sesi Ini</h2></div>{results.length ? <div className="grid gap-2 sm:grid-cols-3">{results.map((result, index) => <div key={`${result.date}-${index}`} className="rounded-xl border p-3" style={{ borderColor: "var(--border)", background: "var(--bg-secondary)" }}><p className="text-xs" style={{ color: "var(--text-secondary)" }}>{result.date} · {packageLabel} {result.level}</p><p className="mt-1 font-display text-xl font-bold" style={{ color: "var(--text-primary)" }}>{result.score}/{result.total}</p></div>)}</div> : <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Belum ada paket yang dikerjakan. Hasil pengerjaan akan muncul di sini.</p>}</section>
        </> : <section className="rounded-3xl border p-5 md:p-8" style={{ background: isLight ? "var(--bg-card)" : "rgba(15,23,42,.8)", borderColor: activePackage.color }}><div className="mb-7 flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-widest" style={{ color: activePackage.color }}>Paket {packageLabel} {activePackage.level}</p><h2 className="mt-1 font-display text-2xl font-black" style={{ color: "var(--text-primary)" }}>{activePackage.title}</h2></div><button onClick={() => setActiveLevel(null)} className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}><ArrowLeft className="size-4" /> Kembali</button></div><div className="flex flex-col gap-5">{activePackage.questions.map((question, index) => <fieldset key={question.question} className="rounded-2xl border p-4" style={{ borderColor: "var(--border)", background: "var(--bg-secondary)" }}><legend className="px-2 text-sm font-bold" style={{ color: "var(--text-primary)" }}>{index + 1}. {question.question}</legend><div className="mt-2 grid gap-2 sm:grid-cols-2">{question.options.map((option, optionIndex) => <label key={option} className="flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm" style={{ borderColor: answers[index] === optionIndex ? activePackage.color : "var(--border)", color: "var(--text-primary)" }}><input type="radio" name={`question-${index}`} checked={answers[index] === optionIndex} onChange={() => setAnswers({ ...answers, [index]: optionIndex })} />{option}</label>)}</div>{submitted && <p className="mt-3 text-xs font-bold" style={{ color: answers[index] === question.answer ? "#34d399" : "#fb7185" }}>{answers[index] === question.answer ? "Benar" : `Jawaban benar: ${question.options[question.answer]}`}</p>}</fieldset>)}</div><div className="mt-7 flex flex-wrap items-center justify-between gap-3"><p className="text-sm" style={{ color: "var(--text-secondary)" }}>{submitted ? `Skor kamu ${score}/5` : `${Object.keys(answers).length}/5 soal terjawab`}</p>{submitted ? <button onClick={() => begin(activePackage.level)} className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold" style={{ background: activePackage.color, color: "#082f49" }}><RotateCcw className="size-4" /> Ulangi paket</button> : <button disabled={Object.keys(answers).length !== 5} onClick={submit} className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-40" style={{ background: activePackage.color, color: "#082f49" }}><CheckCircle2 className="size-4" /> Kumpulkan jawaban</button>}</div></section>}
      </main>
    </div>
  );
};

export default UjiMandiriPage;

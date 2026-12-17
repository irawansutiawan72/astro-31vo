import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, Brain, ChevronDown, ChevronUp, Dumbbell, Lightbulb, Trophy } from "lucide-react";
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
    heading: "1. Urai informasi dan tujuan",
    content: `Baca soal dua kali. Tandai apa yang diketahui, apa yang ditanyakan, dan aturan yang tidak boleh dilanggar.
Tuliskan informasi penting dalam tabel, gambar, daftar, atau kalimat matematika.
Jangan langsung menghitung sebelum tahu hubungan antar-informasi.`,
  },
  {
    heading: "2. Kerjakan dari belakang",
    content: `Jika soal menjelaskan beberapa operasi berurutan dan hasil akhirnya diketahui, balik urutan operasi dengan operasi kebalikan.
Kebalikan tambah adalah kurang; kebalikan kali adalah bagi.
Contoh: suatu bilangan dikali 3 lalu ditambah 8 menghasilkan 29. Mulai dari 29: kurangi 8, lalu bagi 3. Bilangan awalnya 7.`,
  },
  {
    heading: "3. Cari pola dan pisahkan kasus",
    content: `Periksa selisih, kelipatan, pola berselang-seling, atau bentuk yang berulang.
Jika ada beberapa kemungkinan, catat satu per satu dalam tabel dan coret kasus yang bertentangan dengan petunjuk.
Daftar yang teratur membantu memastikan tidak ada kemungkinan yang terlewat atau dihitung dua kali.`,
  },
  {
    heading: "4. Genap-ganjil dan besaran tetap",
    content: `Genap + genap dan ganjil + ganjil menghasilkan genap; genap + ganjil menghasilkan ganjil.
Perhatikan besaran yang tetap atau berubah secara teratur. Besaran tetap seperti ini disebut invariant.
Contoh: jika setiap langkah mengurangi jumlah total tepat 1, setelah 5 langkah jumlahnya pasti berkurang 5, apa pun pasangan yang dipilih.`,
  },
  {
    heading: "5. Prinsip rumah merpati",
    content: `Jika lebih banyak benda daripada kelompok tempatnya, setidaknya satu kelompok berisi lebih dari satu benda.
Secara umum, menempatkan n benda ke k kelompok menjamin ada kelompok yang berisi sedikitnya pembulatan ke atas dari n ÷ k benda.
Contoh: 4 kaus kaki yang hanya terdiri dari 3 warna pasti memuat sepasang kaus kaki berwarna sama.`,
  },
  {
    heading: "6. Rancang strategi dan periksa",
    content: `Pada soal permainan, cari posisi yang menguntungkan dan pikirkan balasan untuk setiap pilihan lawan.
Pada soal susunan atau jabat tangan, hitung pasangan tanpa mengulang urutan yang sama.
Setelah menemukan jawaban, uji kembali semua syarat soal. Jawaban yang benar harus memenuhi setiap petunjuk.`,
  },
];

const latihanDasar: Question[] = [
  {
    soal: "Perhatikan pola bilangan 4, 9, 14, 19, ... . Bilangan berikutnya adalah ... .",
    options: ["22", "23", "24", "25"],
    pembahasan: {
      jawaban: "C. 24",
      konsepTrik: "Cari perubahan dari satu suku ke suku berikutnya.",
      stepByStep: "9 − 4 = 5, 14 − 9 = 5, dan 19 − 14 = 5.\nPolanya selalu bertambah 5.\nSuku berikutnya = 19 + 5 = 24.",
      tips: "Uji pola pada lebih dari satu pasangan suku agar tidak menebak dari satu selisih saja.",
      kesimpulan: "Bilangan berikutnya adalah 24.",
    },
  },
  {
    soal: "Sebuah bilangan dikali 3, kemudian ditambah 8. Hasilnya 29. Berapakah bilangan semula?",
    options: ["5", "7", "9", "11"],
    pembahasan: {
      jawaban: "B. 7",
      konsepTrik: "Balik operasi dari hasil akhir: kurangi 8, lalu bagi 3.",
      stepByStep: "29 − 8 = 21.\n21 ÷ 3 = 7.\nPeriksa: 7 × 3 + 8 = 29.",
      tips: "Kerjakan operasi kebalikan dalam urutan terbalik dari soal.",
      kesimpulan: "Bilangan semula adalah 7.",
    },
  },
  {
    soal: "Semua anggota klub sains mengikuti kuis. Naya adalah anggota klub sains. Kesimpulan yang pasti benar adalah ... .",
    options: [
      "Naya selalu menang kuis.",
      "Naya mengikuti kuis.",
      "Semua peserta kuis anggota klub sains.",
      "Naya membuat soal kuis.",
    ],
    pembahasan: {
      jawaban: "B. Naya mengikuti kuis.",
      konsepTrik: "Terapkan aturan umum pada orang yang disebutkan, tanpa menambahkan dugaan lain.",
      stepByStep: "Aturan: setiap anggota klub sains mengikuti kuis.\nFakta: Naya anggota klub sains.\nMaka Naya mengikuti kuis.",
      tips: "Bedakan kesimpulan yang dijamin oleh soal dengan hal yang hanya mungkin terjadi.",
      kesimpulan: "Kesimpulan yang pasti adalah Naya mengikuti kuis.",
    },
  },
  {
    soal: "Enam anak saling berjabat tangan satu kali dengan setiap anak lain. Berapa banyak jabat tangan yang terjadi?",
    options: ["12", "15", "18", "30"],
    pembahasan: {
      jawaban: "B. 15",
      konsepTrik: "Satu jabat tangan adalah satu pasangan anak. Setiap pasangan cukup dihitung sekali.",
      stepByStep: "Anak pertama berjabat tangan dengan 5 anak.\nAnak kedua tinggal memiliki 4 pasangan baru, lalu 3, 2, dan 1.\nTotal = 5 + 4 + 3 + 2 + 1 = 15.",
      tips: "Jangan menghitung jabat tangan A–B dan B–A sebagai dua jabat tangan yang berbeda.",
      kesimpulan: "Terjadi 15 jabat tangan.",
    },
  },
  {
    soal: "Di dalam laci gelap terdapat kaus kaki merah, biru, dan hijau. Berapa paling sedikit kaus kaki yang harus diambil agar pasti mendapat dua kaus kaki dengan warna sama?",
    options: ["2", "3", "4", "5"],
    pembahasan: {
      jawaban: "C. 4",
      konsepTrik: "Pertimbangkan pengambilan terburuk: selama mungkin, ambil satu kaus kaki dari setiap warna.",
      stepByStep: "Dengan 3 kaus kaki, masih mungkin mendapat 1 merah, 1 biru, dan 1 hijau.\nKaus kaki ke-4 pasti memiliki salah satu dari tiga warna yang sudah terambil.",
      tips: "Untuk mencari jumlah minimum yang menjamin sesuatu, mulai dari kasus terburuk yang belum memenuhi syarat.",
      kesimpulan: "Sedikitnya 4 kaus kaki harus diambil.",
    },
  },
  {
    soal: "Jumlah tujuh bilangan bulat berurutan adalah 84. Berapakah bilangan yang berada tepat di tengah?",
    options: ["10", "11", "12", "13"],
    pembahasan: {
      jawaban: "C. 12",
      konsepTrik: "Tujuh bilangan berurutan tersusun simetris di sekitar bilangan tengah, sehingga rata-ratanya sama dengan bilangan tengah.",
      stepByStep: "Bilangan tengah = 84 ÷ 7 = 12.\nUrutannya adalah 9, 10, 11, 12, 13, 14, 15.\nJumlahnya memang 84.",
      tips: "Periksa bahwa hasil tengah berupa bilangan bulat dan susunannya memenuhi jumlah yang diberikan.",
      kesimpulan: "Bilangan yang berada tepat di tengah adalah 12.",
    },
  },
];

const latihanOlimpiade: Question[] = [
  {
    soal: "Perhatikan barisan 2, 5, 4, 10, 6, 15, 8, ... . Bilangan berikutnya adalah ... .",
    options: ["16", "18", "20", "24"],
    pembahasan: {
      jawaban: "C. 20",
      konsepTrik: "Jika selisih tidak membentuk pola sederhana, pisahkan suku pada posisi ganjil dan genap.",
      stepByStep: "Posisi ganjil: 2, 4, 6, 8, bertambah 2.\nPosisi genap: 5, 10, 15, ... , bertambah 5.\nSuku berikutnya berada di posisi genap: 15 + 5 = 20.",
      tips: "Coba pola berselang-seling sebelum menyimpulkan bahwa barisan tidak memiliki pola.",
      kesimpulan: "Bilangan berikutnya adalah 20.",
    },
  },
  {
    soal: "Di sebuah pertemuan ada 25 siswa. Bulan lahir setiap siswa termasuk salah satu dari 12 bulan. Paling sedikit berapa siswa yang pasti lahir pada bulan yang sama?",
    options: ["2", "3", "4", "13"],
    pembahasan: {
      jawaban: "B. 3",
      konsepTrik: "Gunakan prinsip rumah merpati. Sebarkan siswa sebanyak mungkin secara merata ke 12 bulan.",
      stepByStep: "Jika setiap bulan berisi paling banyak 2 siswa, jumlah siswa paling banyak 12 × 2 = 24.\nKarena ada 25 siswa, satu bulan pasti berisi sedikitnya 3 siswa.",
      tips: "Untuk jaminan minimum, hitung kapasitas jika setiap kelompok masih berada satu di bawah jumlah yang ingin dijamin.",
      kesimpulan: "Pasti ada sedikitnya 3 siswa yang lahir pada bulan yang sama.",
    },
  },
  {
    soal: "Satu medali tersembunyi di salah satu dari tiga peti: A, B, atau C. Label pada peti menyatakan:\nA: “Medali tidak ada di peti A.”\nB: “Medali ada di peti A.”\nC: “Medali tidak ada di peti C.”\nJika tepat satu label benar, di peti manakah medali berada?",
    options: ["Peti A", "Peti B", "Peti C", "Tidak dapat ditentukan"],
    pembahasan: {
      jawaban: "C. Peti C",
      konsepTrik: "Uji setiap kemungkinan dan hitung berapa label yang benar. Hanya satu kemungkinan boleh memenuhi syarat.",
      stepByStep: "Jika medali di A: label B dan C benar (dua label), jadi tidak cocok.\nJika medali di B: label A dan C benar (dua label), jadi tidak cocok.\nJika medali di C: hanya label A yang benar.\nJadi medali berada di peti C.",
      tips: "Pada soal pernyataan benar-salah, jangan memilih berdasarkan bunyi label saja. Uji semua lokasi.",
      kesimpulan: "Medali berada di peti C.",
    },
  },
  {
    soal: "Tentukan bilangan terkecil yang lebih dari 20, jika dibagi 3 bersisa 1, dibagi 4 bersisa 2, dan dibagi 5 bersisa 3.",
    options: ["38", "58", "118", "178"],
    pembahasan: {
      jawaban: "B. 58",
      konsepTrik: "Setiap sisa dua kurang dari pembaginya. Tambahkan 2 pada bilangan itu agar menjadi kelipatan 3, 4, dan 5 sekaligus.",
      stepByStep: "Jika bilangan itu n, maka n + 2 habis dibagi 3, 4, dan 5.\nKPK(3, 4, 5) = 60, sehingga n + 2 adalah kelipatan 60.\nKelipatan terkecil 60 yang menghasilkan n > 20 adalah n + 2 = 60.\nMaka n = 58. Cek sisanya: 1, 2, dan 3.",
      tips: "Gabungkan pola sisa sebelum mencoba angka satu per satu; KPK merangkum ketiga syarat pembagian.",
      kesimpulan: "Bilangan terkecil yang memenuhi semua syarat adalah 58.",
    },
  },
  {
    soal: "Ada 17 batu. Dua pemain bergantian mengambil 1, 2, atau 3 batu. Pemain yang mengambil batu terakhir menang. Jika bermain pertama, berapa batu yang harus diambil agar memiliki strategi menang?",
    options: ["1 batu", "2 batu", "3 batu", "Tidak ada strategi menang"],
    pembahasan: {
      jawaban: "A. 1 batu",
      konsepTrik: "Usahakan selalu menyisakan kelipatan 4 batu setelah giliranmu. Apa pun pilihan lawan, lengkapi jumlah yang diambil dalam satu putaran menjadi 4.",
      stepByStep: "Ambil 1 batu terlebih dahulu, sisakan 16.\nJika lawan mengambil 1, 2, atau 3 batu, balas masing-masing dengan 3, 2, atau 1 batu.\nSetiap dua giliran jumlah batu berkurang 4: 16, 12, 8, 4, lalu 0.\nKamu mengambil batu terakhir.",
      tips: "Pola strategi ditentukan oleh jumlah pilihan per giliran: karena maksimal 3, kelompokkan pengambilan menjadi 4.",
      kesimpulan: "Ambil 1 batu pada langkah pertama, lalu gunakan strategi pelengkap hingga 4.",
    },
  },
  {
    soal: "Pilih 11 bilangan berbeda dari 1 sampai 20. Buktikan bahwa pasti ada dua bilangan pilihan yang jumlahnya 21.",
    options: ["Tidak selalu ada", "Pasti ada", "Hanya jika memilih 1", "Hanya jika memilih 20"],
    pembahasan: {
      jawaban: "B. Pasti ada",
      konsepTrik: "Pasangkan bilangan yang jumlahnya 21, lalu gunakan prinsip rumah merpati.",
      stepByStep: "Buat 10 pasangan: (1,20), (2,19), (3,18), ..., (10,11).\nDari 11 bilangan terpilih yang masuk ke 10 pasangan, setidaknya satu pasangan harus terisi oleh kedua anggotanya.\nJumlah anggota pasangan itu adalah 21.",
      tips: "Kelompokkan objek berdasarkan sifat yang ditanyakan. Di sini setiap kelompok adalah pasangan dengan jumlah sama.",
      kesimpulan: "Di antara 11 bilangan pilihan pasti terdapat sepasang bilangan yang jumlahnya 21.",
    },
  },
  {
    soal: "Kartu bernomor 1 sampai 9 berada di meja. Setiap langkah, pilih dua kartu dan ganti keduanya dengan satu kartu baru bernomor jumlah kedua angka dikurangi 1. Setelah tersisa satu kartu, angka berapakah yang tertulis?",
    options: ["29", "35", "37", "45"],
    pembahasan: {
      jawaban: "C. 37",
      konsepTrik: "Cari besaran yang perubahannya tetap. Jumlah semua angka turun tepat 1 pada setiap langkah.",
      stepByStep: "Jumlah awal = 1 + 2 + ... + 9 = 45.\nSetiap langkah mengganti x dan y dengan x + y − 1, sehingga jumlah total berkurang 1.\nDari 9 kartu menjadi 1 kartu memerlukan 8 langkah.\nAngka terakhir = 45 − 8 = 37.",
      tips: "Jika pilihan kartu tidak memengaruhi perubahan total, lacak jumlah keseluruhan alih-alih urutan pilihan.",
      kesimpulan: "Kartu terakhir selalu bernomor 37.",
    },
  },
];

const OlimpiadeLogikaStrategiPage = () => {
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
          <div className="mb-3 whitespace-pre-wrap font-body text-sm leading-relaxed text-white">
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
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-300/30 bg-violet-400/10 shadow-[0_0_24px_rgba(167,139,250,0.2)]">
            <Brain className="h-7 w-7 text-violet-300" aria-hidden="true" />
          </div>
          <p className="mb-1 font-display text-[10px] font-bold uppercase tracking-[0.24em] text-amber-300">
            Arena Tantangan Matematika SD
          </p>
          <h1 className="font-display text-xl font-black text-primary text-glow-cyan md:text-2xl">
            OLIMPIADE — LOGIKA &amp; STRATEGI
          </h1>
          <p className="mt-2 max-w-xl font-body text-xs leading-relaxed text-white/60">
            Asah pola pikir, uji kemungkinan, dan temukan strategi yang selalu berhasil—bukan sekadar menebak jawaban.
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
                  ? "border-violet-300 bg-violet-400/15 text-violet-100 shadow-[0_0_18px_rgba(167,139,250,0.15)]"
                  : "border-white/10 bg-slate-950/45 text-white/65 hover:border-violet-300/40 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>

        {activeTab === "materi" && (
          <section aria-label="Materi logika dan strategi pemecahan masalah" className="space-y-3 animate-slide-up">
            <div className="mb-4 rounded-xl border border-amber-300/20 bg-amber-400/5 px-4 py-3 font-body text-xs leading-relaxed text-amber-50/80">
              Strategi juara: pahami syarat, pilih alat yang tepat, susun alasan yang rapi, lalu buktikan jawabanmu memenuhi semua petunjuk.
            </div>
            {materiSections.map((section, index) => {
              const isExpanded = expandedSections.includes(index);
              const SectionIcon = index === 5 ? Lightbulb : Brain;
              return (
                <article key={section.heading} className="overflow-hidden rounded-xl border border-white/10 bg-slate-950/65 backdrop-blur">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleSection(index)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left transition-colors hover:bg-white/5"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-violet-300/25 bg-violet-400/10 text-violet-200">
                        <SectionIcon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-display text-sm font-bold text-violet-100">{section.heading}</span>
                    </span>
                    {isExpanded
                      ? <ChevronUp className="h-4 w-4 shrink-0 text-violet-200" aria-hidden="true" />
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
          <section aria-label="Latihan dasar logika dan strategi">
            <div className="mb-4 rounded-xl border border-emerald-300/20 bg-emerald-400/5 px-4 py-3 font-body text-xs leading-relaxed text-emerald-50/80">
              Pemanasan penalaran: coba kerjakan tanpa menebak, lalu gunakan pembahasan untuk mengecek strategimu.
            </div>
            {renderQuestions(latihanDasar, "logika-dasar")}
          </section>
        )}

        {activeTab === "olimpiade" && (
          <section aria-label="Latihan olimpiade logika dan strategi">
            <div className="mb-4 rounded-xl border border-amber-300/25 bg-amber-400/5 px-4 py-3 font-body text-xs leading-relaxed text-amber-50/80">
              Tantangan olimpiade orisinal: gunakan pola berselang-seling, prinsip rumah merpati, invariant, dan strategi permainan untuk membuktikan jawaban.
            </div>
            {renderQuestions(latihanOlimpiade, "logika-olimpiade")}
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

export default OlimpiadeLogikaStrategiPage;

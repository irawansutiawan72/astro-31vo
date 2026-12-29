import TKAPemantapanLayout from "@/components/tka/TKAPemantapanLayout";
import type { MateriSection, LatihanSoal } from "@/components/tka/TKAPemantapanLayout";
import LingkaranRingkasanMateri from "@/components/tka/LingkaranRingkasanMateri";

const questionImage = (src: string, alt: string) => (
  <img
    src={src}
    alt={alt}
    loading="lazy"
    decoding="async"
    className="mx-auto block h-auto max-h-[380px] w-full max-w-[380px] rounded-lg bg-white object-contain"
  />
);

const explain = (konsepTrik: string, steps: string, tips: string) =>
  `Konsep & Trik: ${konsepTrik}\n\nStep-by-Step Penyelesaian:\n${steps}\n\nTips: ${tips}`;

const materiSections: MateriSection[] = [
  { heading: "A. Ringkasan Materi Lingkaran", renderContent: () => <LingkaranRingkasanMateri /> },
];

const PanjangBusurSvg = () => (
  <svg viewBox="0 0 360 270" role="img" aria-labelledby="panjang-busur-title panjang-busur-description" className="mx-auto w-full max-w-sm">
    <title id="panjang-busur-title">Lingkaran dengan sudut pusat 120 derajat</title>
    <desc id="panjang-busur-description">Jari-jari lingkaran 21 sentimeter dan sudut pusat AOB 120 derajat. Busur AB ditandai.</desc>
    <circle cx="180" cy="145" r="100" fill="#f8fafc" stroke="#334155" strokeWidth="2.5" />
    <path d="M80 145 A100 100 0 0 1 230 58.4" fill="none" stroke="#f97316" strokeWidth="6" strokeLinecap="round" />
    <line x1="180" y1="145" x2="80" y2="145" stroke="#2563eb" strokeWidth="2" />
    <line x1="180" y1="145" x2="230" y2="58.4" stroke="#2563eb" strokeWidth="2" />
    <path d="M155 145 A25 25 0 0 1 192.5 123.35" fill="none" stroke="#0f172a" strokeWidth="1.5" />
    <circle cx="180" cy="145" r="3.5" fill="#0f172a" />
    <g fill="#0f172a" fontFamily="sans-serif" fontSize="14" fontWeight="700">
      <text x="62" y="150">A</text>
      <text x="236" y="57">B</text>
      <text x="166" y="164">O</text>
      <text x="158" y="119">120°</text>
      <text x="197" y="91">21 cm</text>
    </g>
  </svg>
);

const SudutBerpelurusSvg = () => (
  <svg viewBox="0 0 360 280" role="img" aria-labelledby="sudut-berpelurus-title sudut-berpelurus-description" className="mx-auto w-full max-w-sm">
    <title id="sudut-berpelurus-title">Dua sudut pusat berpelurus pada sebuah lingkaran</title>
    <desc id="sudut-berpelurus-description">AC adalah diameter. Sudut AOB bernilai 72 derajat dan busur AB ditandai; sudut BOC tidak diberi nilai.</desc>
    <circle cx="180" cy="145" r="100" fill="#f8fafc" stroke="#334155" strokeWidth="2.5" />
    <path d="M80 145 A100 100 0 0 1 149.1 50.9" fill="none" stroke="#f97316" strokeWidth="6" strokeLinecap="round" />
    <line x1="80" y1="145" x2="280" y2="145" stroke="#475569" strokeWidth="2" />
    <line x1="180" y1="145" x2="149.1" y2="50.9" stroke="#2563eb" strokeWidth="2" />
    <line x1="180" y1="145" x2="80" y2="145" stroke="#2563eb" strokeWidth="2" />
    <line x1="180" y1="145" x2="280" y2="145" stroke="#2563eb" strokeWidth="2" />
    <path d="M155 145 A25 25 0 0 1 172.3 121.2" fill="none" stroke="#0f172a" strokeWidth="1.5" />
    <circle cx="180" cy="145" r="3.5" fill="#0f172a" />
    <g fill="#0f172a" fontFamily="sans-serif" fontSize="14" fontWeight="700">
      <text x="62" y="150">A</text>
      <text x="140" y="45">B</text>
      <text x="286" y="150">C</text>
      <text x="166" y="164">O</text>
      <text x="130" y="126">72°</text>
    </g>
  </svg>
);

const TamanKolamSvg = () => (
  <svg viewBox="0 0 420 290" role="img" aria-labelledby="taman-kolam-title taman-kolam-description" className="mx-auto w-full max-w-lg">
    <title id="taman-kolam-title">Taman persegi panjang dengan kolam bundar</title>
    <desc id="taman-kolam-description">Petak taman berukuran 30 kali 20 meter dengan kolam bundar berjari-jari 7 meter di tengahnya.</desc>
    <defs>
      <pattern id="taman-rumput" width="18" height="18" patternUnits="userSpaceOnUse">
        <path d="M3 16l2-4m4 5 1-3m5 1 2-4" stroke="#4d7c0f" strokeOpacity="0.35" strokeWidth="1.5" />
      </pattern>
    </defs>
    <rect x="60" y="40" width="300" height="200" rx="4" fill="#bbf7d0" stroke="#166534" strokeWidth="3" />
    <rect x="60" y="40" width="300" height="200" rx="4" fill="url(#taman-rumput)" />
    <circle cx="210" cy="140" r="70" fill="#7dd3fc" stroke="#0369a1" strokeWidth="4" />
    <line x1="210" y1="140" x2="280" y2="140" stroke="#0c4a6e" strokeWidth="2" />
    <circle cx="210" cy="140" r="4" fill="#0c4a6e" />
    <rect x="226" y="123" width="42" height="22" rx="5" fill="#f0f9ff" fillOpacity="0.95" />
    <text x="231" y="139" fill="#0c4a6e" fontFamily="sans-serif" fontSize="13" fontWeight="700">7 m</text>
    <line x1="60" y1="24" x2="360" y2="24" stroke="#334155" strokeWidth="1.5" />
    <line x1="60" y1="19" x2="60" y2="29" stroke="#334155" strokeWidth="1.5" />
    <line x1="360" y1="19" x2="360" y2="29" stroke="#334155" strokeWidth="1.5" />
    <text x="196" y="19" fill="#0f172a" fontFamily="sans-serif" fontSize="14" fontWeight="700">30 m</text>
    <line x1="43" y1="40" x2="43" y2="240" stroke="#334155" strokeWidth="1.5" />
    <line x1="38" y1="40" x2="48" y2="40" stroke="#334155" strokeWidth="1.5" />
    <line x1="38" y1="240" x2="48" y2="240" stroke="#334155" strokeWidth="1.5" />
    <text x="26" y="150" fill="#0f172a" fontFamily="sans-serif" fontSize="14" fontWeight="700" transform="rotate(-90 26 150)">20 m</text>
  </svg>
);

const JalanKolamSvg = () => (
  <svg viewBox="0 0 440 390" role="img" aria-labelledby="jalan-kolam-title jalan-kolam-description" className="mx-auto w-full max-w-lg">
    <title id="jalan-kolam-title">Kolam bundar dengan jalan batu melingkar</title>
    <desc id="jalan-kolam-description">Tampak atas kolam berjari-jari 6 meter dengan jalan berpaving selebar 2 meter di sekelilingnya.</desc>
    <defs>
      <radialGradient id="kolam-air-gradient" cx="35%" cy="28%" r="80%">
        <stop offset="0%" stopColor="#7dd3fc" />
        <stop offset="100%" stopColor="#0369a1" />
      </radialGradient>
      <pattern id="kolam-rumput-pattern" width="18" height="18" patternUnits="userSpaceOnUse">
        <path d="M3 16l2-4m5 5 1-3m4 0 2-4" stroke="#3f6212" strokeOpacity="0.35" strokeWidth="1.5" />
      </pattern>
      <pattern id="kolam-paving-pattern" width="26" height="20" patternUnits="userSpaceOnUse">
        <rect width="26" height="20" fill="#cbd5d1" />
        <path d="M0 0H26M0 20H26M0 0V20M26 0V20" fill="none" stroke="#94a3a0" strokeWidth="1.2" />
        <path d="M13 0V10M0 10H26M13 10V20" fill="none" stroke="#a8b3af" strokeWidth="0.8" />
      </pattern>
    </defs>
    <rect width="440" height="390" fill="#86a96a" />
    <rect width="440" height="390" fill="url(#kolam-rumput-pattern)" />
    <circle cx="220" cy="190" r="104" fill="url(#kolam-paving-pattern)" stroke="#64736c" strokeWidth="2" />
    <g fill="none" stroke="#8b9892" strokeWidth="1.2">
      <path d="M324 190H298" />
      <path d="M310 138L287.5 151" />
      <path d="M272 100L259 122.5" />
      <path d="M220 86V112" />
      <path d="M168 100L181 122.5" />
      <path d="M130 138L152.5 151" />
      <path d="M116 190H142" />
      <path d="M130 242L152.5 229" />
      <path d="M168 280L181 257.5" />
      <path d="M220 294V268" />
      <path d="M272 280L259 257.5" />
      <path d="M310 242L287.5 229" />
    </g>
    <circle cx="220" cy="190" r="78" fill="url(#kolam-air-gradient)" stroke="#e2e8e4" strokeWidth="5" />
    <circle cx="220" cy="190" r="72" fill="none" stroke="#0c4a6e" strokeOpacity="0.35" strokeWidth="1.5" />
    <line x1="220" y1="190" x2="298" y2="190" stroke="#082f49" strokeWidth="2" />
    <circle cx="220" cy="190" r="3.5" fill="#082f49" />
    <rect x="236" y="174" width="42" height="22" rx="5" fill="#f0f9ff" fillOpacity="0.95" />
    <text x="243" y="190" fill="#082f49" fontFamily="sans-serif" fontSize="13" fontWeight="700">6 m</text>
    <line x1="220" y1="86" x2="220" y2="112" stroke="#0f172a" strokeWidth="2" />
    <path d="M215 91L220 86L225 91M215 107L220 112L225 107" fill="none" stroke="#0f172a" strokeWidth="1.5" />
    <rect x="228" y="87" width="35" height="21" rx="5" fill="#f8fafc" fillOpacity="0.95" />
    <text x="237" y="102" fill="#0f172a" fontFamily="sans-serif" fontSize="13" fontWeight="700">2 m</text>
    <text x="187" y="220" fill="#f0f9ff" fontFamily="sans-serif" fontSize="13" fontWeight="700" letterSpacing="1">KOLAM</text>
  </svg>
);

const TemberengLingkaranSvg = () => (
  <svg viewBox="0 0 340 290" role="img" aria-labelledby="tembereng-title tembereng-description" className="mx-auto w-full max-w-sm">
    <title id="tembereng-title">Juring 90 derajat dan tembereng lingkaran</title>
    <desc id="tembereng-description">Sebuah lingkaran berjari-jari 14 sentimeter dengan juring 90 derajat. Tembereng di antara busur dan tali busur diarsir.</desc>
    <circle cx="150" cy="145" r="100" fill="#eff6ff" stroke="#1e3a8a" strokeWidth="2.5" />
    <path d="M250 145 A100 100 0 0 0 150 45 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
    <line x1="150" y1="145" x2="250" y2="145" stroke="#334155" strokeWidth="2" />
    <line x1="150" y1="145" x2="150" y2="45" stroke="#334155" strokeWidth="2" />
    <line x1="250" y1="145" x2="150" y2="45" stroke="#334155" strokeWidth="2" />
    <path d="M169 145 A19 19 0 0 0 150 126" fill="none" stroke="#0f172a" strokeWidth="1.5" />
    <circle cx="150" cy="145" r="3.5" fill="#0f172a" />
    <g fill="#0f172a" fontFamily="sans-serif" fontSize="14" fontWeight="700">
      <text x="161" y="115">90°</text>
      <text x="191" y="158">14 cm</text>
      <text x="137" y="163">O</text>
    </g>
  </svg>
);

const SudutPusatLingkaranSvg = () => (
  <svg viewBox="0 0 360 310" role="img" aria-labelledby="sudut-lingkaran-title sudut-lingkaran-description" className="mx-auto w-full max-w-sm">
    <title id="sudut-lingkaran-title">Lingkaran dengan diameter AC dan sudut pusat</title>
    <desc id="sudut-lingkaran-description">AC adalah diameter. Titik D berada di bagian atas lingkaran dan titik B di bagian kanan bawah. Sudut OAD 25 derajat dan OBD 35 derajat.</desc>
    <circle cx="180" cy="150" r="100" fill="#f8fafc" stroke="#334155" strokeWidth="2.5" />
    <line x1="80" y1="150" x2="280" y2="150" stroke="#475569" strokeWidth="2" />
    <line x1="180" y1="150" x2="244" y2="73" stroke="#2563eb" strokeWidth="2" />
    <line x1="180" y1="150" x2="230" y2="237" stroke="#2563eb" strokeWidth="2" />
    <line x1="80" y1="150" x2="244" y2="73" stroke="#64748b" strokeWidth="1.8" />
    <line x1="230" y1="237" x2="244" y2="73" stroke="#64748b" strokeWidth="1.8" />
    <path d="M93 150 A13 13 0 0 0 91.8 144.5" fill="none" stroke="#0f172a" strokeWidth="1.5" />
    <path d="M223.5 224.5 A13 13 0 0 1 231.1 223" fill="none" stroke="#0f172a" strokeWidth="1.5" />
    <circle cx="180" cy="150" r="3.5" fill="#0f172a" />
    <g fill="#0f172a" fontFamily="sans-serif" fontSize="14" fontWeight="700">
      <text x="61" y="155">A</text>
      <text x="229" y="257">B</text>
      <text x="286" y="155">C</text>
      <text x="249" y="68">D</text>
      <text x="166" y="168">O</text>
    </g>
    <g fontFamily="sans-serif" fontSize="11" fontWeight="700" textAnchor="middle" fill="#0f172a" stroke="#f8fafc" strokeWidth="3" strokeLinejoin="round" paintOrder="stroke">
      <text x="104" y="149">25°</text>
      <text x="226" y="224">35°</text>
    </g>
  </svg>
);

const PersegiSetengahLingkaranSvg = () => (
  <svg viewBox="0 0 360 330" role="img" aria-labelledby="persegi-setengah-lingkaran-title persegi-setengah-lingkaran-description" className="mx-auto w-full max-w-sm">
    <title id="persegi-setengah-lingkaran-title">Persegi diarsir dan setengah lingkaran tidak diarsir</title>
    <desc id="persegi-setengah-lingkaran-description">Setengah lingkaran berdiameter 14 sentimeter menempel pada sisi atas persegi bersisi 14 sentimeter. Hanya persegi yang diarsir.</desc>
    <defs>
      <pattern id="arsir-gabungan-lingkaran" width="14" height="14" patternUnits="userSpaceOnUse">
        <rect width="14" height="14" fill="#fef3c7" />
        <path d="M-3 14L14-3M4 17L17 4" stroke="#f59e0b" strokeWidth="2" />
      </pattern>
    </defs>
    <rect x="110" y="120" width="140" height="140" fill="url(#arsir-gabungan-lingkaran)" />
    <path d="M110 120 A70 70 0 0 0 250 120 Z" fill="#f8fafc" />
    <path d="M110 120 A70 70 0 0 0 250 120 L250 260 L110 260 Z" fill="none" stroke="#92400e" strokeWidth="3" strokeLinejoin="round" />
    <line x1="110" y1="120" x2="250" y2="120" stroke="#92400e" strokeWidth="1.5" strokeDasharray="5 4" />
    <line x1="88" y1="120" x2="88" y2="260" stroke="#334155" strokeWidth="1.5" />
    <line x1="82" y1="120" x2="94" y2="120" stroke="#334155" strokeWidth="1.5" />
    <line x1="82" y1="260" x2="94" y2="260" stroke="#334155" strokeWidth="1.5" />
    <text x="70" y="195" fill="#0f172a" fontFamily="sans-serif" fontSize="14" fontWeight="700" transform="rotate(-90 70 195)">14 cm</text>
    <rect x="145" y="101" width="70" height="20" rx="4" fill="#fff" fillOpacity="0.94" />
    <text x="153" y="115" fill="#0f172a" fontFamily="sans-serif" fontSize="12" fontWeight="700">d = 14 cm</text>
  </svg>
);

const latihanDasarTka: LatihanSoal[] = [
  {
    no: 1,
    soal: "Perhatikan gambar!\nJika O adalah pusat lingkaran, jika r = 21 cm dan $\\pi = \\frac{22}{7}$, maka luas daerah yang diarsir adalah ...",
    options: ["A. 77 $cm^2$", "B. 154 $cm^2$", "C. 231 $cm^2$", "D. 308 $cm^2$"],
    jawaban: "B",
    pembahasan: explain(
      "Luas juring merupakan bagian dari luas lingkaran sesuai perbandingan sudut pusatnya terhadap 360°.",
      "1. Sudut juring pada gambar adalah 40° dan jari-jari 21 cm.\n2. Luas lingkaran penuh $=\\frac{22}{7}\\times21^2=1.386$ cm².\n3. Luas juring $=\\frac{40}{360}\\times1.386=154$ cm².",
      "Sederhanakan pecahan sudut $40/360$ menjadi $1/9$ sebelum mengalikan luas lingkaran."
    ),
    gambar: questionImage("https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1790922970/Gemini_Generated_Image_6d5hfl6d5hfl6d5h_zndphm.jpg", "Gambar untuk soal Lingkaran nomor 1"),
  },
  {
    no: 3,
    soal: "Perhatikanlah gambar berikut.\nDiketahui O adalah titik pusat lingkaran. Jika panjang busur QR = 60 cm, panjang busur PQ adalah...",
    options: ["A. 40 cm", "B. 45 cm", "C. 50 cm", "D. 55 cm"],
    jawaban: "A",
    pembahasan: explain(
      "Pada lingkaran yang sama, panjang busur berbanding lurus dengan sudut pusat yang menghadapinya.",
      "1. Sudut pusat QR = 75° dan sudut pusat PQ = 50°.\n2. Perbandingan busur PQ terhadap QR adalah $50:75=2:3$.\n3. Panjang busur PQ $=\\frac{50}{75}\\times60=40$ cm.",
      "Bandingkan sudut pusatnya; jari-jari tidak perlu dihitung karena kedua busur berada pada lingkaran yang sama."
    ),
    gambar: questionImage("https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1790924260/no_3_w6voed.jpg", "Gambar untuk soal Lingkaran nomor 2"),
  },
  {
    no: 4,
    soal: "Perhatikan gambar!\nJika luas juring ORS = 60 $cm^2$, luas juring OPQ adalah...",
    options: ["A. 40 $cm^2$", "B. 75 $cm^2$", "C. 90 $cm^2$", "D. 105 $cm^2$"],
    jawaban: "C",
    pembahasan: explain(
      "Dalam lingkaran yang sama, luas juring berbanding lurus dengan besar sudut pusatnya.",
      "1. Sudut juring ORS adalah 90° (tanda siku-siku), sedangkan sudut OPQ adalah 135°.\n2. Perbandingan luasnya $135/90=3/2$.\n3. Luas juring OPQ $=60\\times\\frac{3}{2}=90$ cm².",
      "Untuk dua juring dengan jari-jari sama, gunakan perbandingan sudut pusat dan luas secara langsung."
    ),
    gambar: questionImage("https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1790924845/Gemini_Generated_Image_ym1vvvym1vvvym1v_q9c6im.jpg", "Gambar untuk soal Lingkaran nomor 3"),
  },
  {
    no: 5,
    type: "pgk" as const,
    soal: "Pada lingkaran berpusat O, $\\angle AOB=35°$, $\\angle COD=140°$, dan panjang busur AB adalah 14 cm. Pilih semua pernyataan yang benar.",
    pernyataan: [
      "$\\angle AOB=35°$.",
      "$\\angle COD=140°$.",
      "Perbandingan panjang busur AB dan CD adalah $1:4$.",
      "Panjang busur CD adalah 42 cm.",
    ],
    jawabanPGK: [0, 1, 2],
    pembahasan: explain(
      "Panjang busur pada satu lingkaran sebanding dengan sudut pusatnya.",
      "1. Pernyataan (1) dan (2) mengulang informasi yang diberikan, jadi keduanya benar.\n2. Rasio sudut pusat $35:140=1:4$, sehingga rasio busur AB:CD juga $1:4$.\n3. Jika busur AB = 14 cm, busur CD $=14\\times4=56$ cm; jadi pernyataan (4) yang menyebut 42 cm salah.",
      "Gunakan urutan rasio yang sama: sudut AB : sudut CD sama dengan panjang busur AB : panjang busur CD."
    ),
    gambar: questionImage("https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117321/LINGKARAN_-_LATIHAN_DASAR_-_NO_5_lrmbny.png", "Gambar untuk soal Lingkaran nomor 4"),
  },
  {
    no: 6,
    type: "pgk" as const,
    soal: "Gambar menunjukkan persegi sisi 21 cm dan setengah lingkaran berdiameter 21 cm. Gunakan $\\pi=\\frac{22}{7}$. Pilih semua pernyataan yang benar tentang luas daerah yang diarsir.",
    pernyataan: [
      "Luas persegi adalah 441 cm².",
      "Jari-jari setengah lingkaran adalah 10,5 cm.",
      "Luas setengah lingkaran adalah 173,25 cm².",
      "Luas seluruh daerah yang diarsir adalah 718,2 cm².",
    ],
    jawabanPGK: [0, 1, 2],
    pembahasan: explain(
      "Pisahkan bangun gabungan menjadi persegi dan setengah lingkaran, lalu jumlahkan luas bagian yang diarsir.",
      "1. Luas persegi $=21\\times21=441$ cm².\n2. Jari-jari setengah lingkaran $=21\\div2=10{,}5$ cm.\n3. Luas setengah lingkaran $=\\frac12\\times\\frac{22}{7}\\times10{,}5^2=173{,}25$ cm².\n4. Total luas $=441+173{,}25=614{,}25$ cm². Jadi pernyataan (1), (2), dan (3) benar; (4) salah.",
      "Pastikan panjang 21 cm pada gambar adalah diameter setengah lingkaran sebelum mencari jari-jari."
    ),
    gambar: questionImage("https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1790933731/Gemini_Generated_Image_lz987dlz987dlz98_f6eocj.jpg", "Gambar untuk soal Lingkaran nomor 5"),
  },
  {
    no: 7,
    type: "pgk" as const,
    soal: "Gambar menunjukkan persegi sisi 14 cm dengan dua seperempat lingkaran berjari-jari 7 cm tidak termasuk daerah arsir. Pilih semua pernyataan yang benar tentang luas daerah arsir.",
    pernyataan: [
      "Luas persegi adalah 196 cm².",
      "Dua seperempat lingkaran itu setara dengan setengah lingkaran berjari-jari 7 cm.",
      "Luas kedua bagian yang tidak diarsir adalah 77 cm², jika $\\pi=\\frac{22}{7}$.",
      "Luas daerah arsir adalah 112 cm².",
    ],
    jawabanPGK: [0, 1, 2],
    pembahasan: explain(
      "Luas arsir diperoleh dengan mengurangkan luas bagian lingkaran yang tidak diarsir dari luas persegi.",
      "1. Luas persegi $=14^2=196$ cm².\n2. Dua seperempat lingkaran sama dengan setengah lingkaran berjari-jari 7 cm.\n3. Luas setengah lingkaran $=\\frac12\\times\\frac{22}{7}\\times7^2=77$ cm².\n4. Luas arsir $=196-77=119$ cm². Jadi pernyataan (1), (2), dan (3) benar; (4) salah.",
      "Gabungkan pecahan lingkaran terlebih dahulu agar perhitungan luas lebih singkat."
    ),
    gambar: questionImage("https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117317/LINGKARAN_-_LATIHAN_DASAR_-_NO_7_vcwarn.png", "Gambar untuk soal Lingkaran nomor 6"),
  },
  {
    no: 8,
    type: "pgk" as const,
    soal: "Perhatikan gambar keliling daerah arsir. Jari-jari setengah lingkaran kecil yang ditunjukkan adalah 10 cm. Gunakan $\\pi=3{,}14$. Pilih semua pernyataan yang benar.",
    pernyataan: [
      "Panjang busur setengah lingkaran berjari-jari 10 cm adalah $10\\pi=31{,}4$ cm.",
      "Keliling lingkaran penuh berjari-jari 10 cm adalah $20\\pi=62{,}8$ cm.",
      "Angka 10 cm pada gambar menunjukkan diameter, sehingga jari-jarinya 5 cm.",
      "Ruas diameter yang berada di dalam gambar harus ditambahkan ke keliling daerah arsir.",
    ],
    jawabanPGK: [0, 1],
    pembahasan: explain(
      "Busur setengah lingkaran panjangnya setengah keliling; ruas garis di dalam bangun bukan bagian keliling luarnya.",
      "1. Untuk $r=10$ cm, busur setengah lingkaran $=\\pi r=10\\pi=31{,}4$ cm.\n2. Keliling lingkaran penuh $=2\\pi r=20\\pi=62{,}8$ cm.\n3. Tanda 10 cm pada gambar menunjukkan jari-jari, bukan diameter.\n4. Ruas diameter di bagian dalam tidak dihitung sebagai batas luar. Maka pernyataan (1) dan (2) benar.",
      "Telusuri hanya garis batas terluar daerah arsir saat menghitung keliling."
    ),
    gambar: questionImage("https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117317/LINGKARAN_-_LATIHAN_DASAR_-_NO_8_ajunfu.png", "Gambar untuk soal Lingkaran nomor 7"),
  },
  {
    no: 9,
    type: "pgk" as const,
    soal: "Keliling daerah arsir pada gambar terdiri atas satu busur setengah lingkaran berdiameter 28 cm dan dua busur setengah lingkaran berdiameter 14 cm. Gunakan $\\pi=\\frac{22}{7}$. Pilih semua pernyataan yang benar.",
    pernyataan: [
      "Panjang busur besar adalah $14\\pi=44$ cm.",
      "Panjang setiap busur kecil adalah $7\\pi=22$ cm.",
      "Jumlah panjang ketiga busur adalah $28\\pi=88$ cm.",
      "Kedua ruas diameter di dalam daerah arsir ikut dihitung sebagai bagian keliling.",
    ],
    jawabanPGK: [0, 1, 2],
    pembahasan: explain(
      "Panjang busur setengah lingkaran adalah setengah keliling lingkaran; hanya busur-busur pada tepi arsir yang dihitung.",
      "1. Busur besar, diameter 28 cm: $\\frac12\\pi(28)=14\\pi=44$ cm.\n2. Tiap busur kecil, diameter 14 cm: $\\frac12\\pi(14)=7\\pi=22$ cm.\n3. Jumlah tiga busur $=44+22+22=88$ cm.\n4. Ruas diameter berada di bagian dalam. Jadi pernyataan (1), (2), dan (3) benar.",
      "Karena semua busur adalah setengah lingkaran, hitung setengah keliling dari setiap diameternya."
    ),
    gambar: questionImage("https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117317/LINGKARAN_-_LATIHAN_DASAR_-_NO_9_r5kf7m.png", "Gambar untuk soal Lingkaran nomor 8"),
  },
  {
    no: 10,
    type: "pgkbs" as const,
    soal: "Gambar menunjukkan tembereng dari juring 90° dengan jari-jari 10 cm. Gunakan $\\pi=3{,}14$. Tentukan Benar (B) atau Salah (S) untuk setiap pernyataan.",
    pernyataan: [
      "Luas juring 90° adalah 78,5 cm².",
      "Luas segitiga yang dibentuk oleh dua jari-jari adalah 50 cm².",
      "Luas tembereng yang diarsir adalah 50 cm².",
    ],
    jawabanBS: ["B", "B", "S"] as ("B" | "S")[],
    pembahasan: explain(
      "Luas tembereng adalah luas juring dikurangi luas segitiga di dalam juring.",
      "1. Luas juring $=\\frac{90}{360}\\times3{,}14\\times10^2=78{,}5$ cm².\n2. Kedua jari-jari membentuk segitiga siku-siku: luasnya $=\\frac12\\times10\\times10=50$ cm².\n3. Luas tembereng $=78{,}5-50=28{,}5$ cm².\n4. Jadi pernyataan (1) dan (2) benar, sedangkan (3) salah.",
      "Untuk tembereng, jangan berhenti pada luas juring: selalu kurangi luas segitiga."
    ),
    gambar: questionImage("https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117317/LINGKARAN_-_LATIHAN_DASAR_-_NO_10_rhascv.jpg", "Gambar untuk soal Lingkaran nomor 9"),
  },
  {
    no: 11,
    type: "pgkbs" as const,
    soal: "Bangun pada gambar dibatasi dua busur setengah lingkaran berdiameter 26 cm dan 14 cm serta dua ruas garis lurus. Tentukan Benar (B) atau Salah (S) untuk setiap pernyataan.",
    pernyataan: [
      "Jumlah panjang kedua busur setengah lingkaran adalah $20\\pi$ cm.",
      "Jumlah panjang dua ruas garis lurus adalah selisih diameter, yaitu 12 cm.",
      "Dengan $\\pi=3{,}14$, keliling bangun adalah 80 cm.",
    ],
    jawabanBS: ["B", "B", "S"] as ("B" | "S")[],
    pembahasan: explain(
      "Keliling bangun terdiri dari dua busur setengah lingkaran dan dua ruas garis lurus.",
      "1. Jumlah busur $=\\frac12\\pi(26)+\\frac12\\pi(14)=20\\pi=62{,}8$ cm.\n2. Jumlah dua ruas lurus $=26-14=12$ cm.\n3. Keliling $=62{,}8+12=74{,}8$ cm, bukan 80 cm.\n4. Maka pernyataan (1) dan (2) benar, sedangkan (3) salah.",
      "Kelompokkan dulu semua bagian lengkung dan bagian lurus supaya tidak ada sisi yang terlewat."
    ),
    gambar: questionImage("https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117317/LINGKARAN_-_LATIHAN_DASAR_-_NO_11_jsb1wy.png", "Gambar untuk soal Lingkaran nomor 10"),
  },
  { no: 12, soal: "Perhatikan gambar berikut\nJika total luas bangun di atas 480 $cm^2$, maka luas daerah persegi adalah ...", options: ["A. 24 $cm^2$", "B. 56 $cm^2$", "C. 72 $cm^2$", "D. 84 $cm^2$"] },
  { no: 13, soal: "Perhatikan gambar persegipanjang dan lingkaran berikut!\nDiketahui A dan B adalah pusat dua lingkaran yang kongruen dan saling bersinggungan luar. ABQP adalah persegi panjang. Luas daerah yang diarsir seluruhnya adalah 1.316 $cm^2$. Luas persegi panjang ABQP adalah....($\\pi = \\frac{22}{7}$)", options: ["A. 196 $cm^2$", "B. 392 $cm^2$", "C. 492 $cm^2$", "D. 512 $cm^2$"] },
  {
    no: 14,
    soal: "Perhatikan gambar di samping ini!\nDiketahui O adalah titik pusat lingkaran. Besar sudut AOB adalah ....",
    options: ["A. 15°", "B. 30°", "C. 45°", "D. 60°"],
    jawaban: "D",
    pembahasan: explain(
      "Sudut pusat yang menghadap busur yang sama besarnya dua kali sudut keliling.",
      "1. Sudut keliling ACB pada gambar adalah 30°.\n2. Sudut pusat AOB menghadap busur AB yang sama.\n3. Maka $\\angle AOB=2\\times30°=60°$.",
      "Cari sudut keliling yang menghadap busur yang sama dengan sudut pusat yang ditanyakan."
    ),
    gambar: questionImage("https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117316/LINGKARAN_-_LATIHAN_DASAR_-_NO_14_j7zoga.png", "Gambar untuk soal Lingkaran nomor 11"),
  },
  {
    no: 15,
    type: "pgkbs" as const,
    soal: "Pada gambar, O adalah pusat lingkaran dan $\\angle ACE=30°$. Diketahui pula $\\angle ABE+\\angle ACE+\\angle ADE=96°$. Tentukan Benar (B) atau Salah (S) untuk setiap pernyataan.",
    pernyataan: [
      "$\\angle ACE=30°$.",
      "$\\angle AOE=60°$.",
      "$\\angle AOE=96°$.",
    ],
    jawabanBS: ["B", "B", "S"] as ("B" | "S")[],
    pembahasan: explain(
      "Sudut pusat besarnya dua kali sudut keliling yang menghadap busur yang sama.",
      "1. Pernyataan (1) sama dengan informasi soal, jadi benar.\n2. $\\angle ACE=30°$ menghadap busur AE.\n3. Sudut pusat $\\angle AOE=2\\times30°=60°$.\n4. Jadi pernyataan (2) benar dan pernyataan (3) salah.",
      "Pasangkan sudut keliling dan sudut pusat berdasarkan busur yang dihadapinya, bukan hanya berdasarkan letak titik."
    ),
    gambar: questionImage("https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117316/LINGKARAN_-_LATIHAN_DASAR_-_NO_15_sh0acg.png", "Gambar untuk soal Lingkaran nomor 12"),
  },
  {
    no: 16,
    soal: "Perhatikan gambar di bawah ini!,\nBesar $\\angle OAD = 20^0$, besar $\\angle OBD = 30^0$, maka besar sudut BOC adalah ....",
    options: ["A. $50^0$", "B. $70^0$", "C. $80^0$", "D. $100^0$"],
    jawaban: "C",
    pembahasan: explain(
      "Jari-jari yang membentuk segitiga sama kaki memberi sudut alas sama besar; diameter membentuk sudut lurus 180°.",
      "1. Pada segitiga AOD, OA=OD. Jadi $\\angle ODA=20°$ dan $\\angle AOD=180°-20°-20°=140°$.\n2. AC adalah diameter, sehingga $\\angle AOC=180°$ dan $\\angle COD=180°-140°=40°$.\n3. Pada segitiga OBD, OB=OD. Maka $\\angle ODB=30°$ dan $\\angle BOD=120°$.\n4. Karena $\\angle BOD=\\angle BOC+\\angle COD$, diperoleh $\\angle BOC=120°-40°=80°$.",
      "Tandai dahulu garis yang melalui pusat sebagai diameter, lalu pecah sudut besar menjadi sudut-sudut kecil."
    ),
    gambar: questionImage("https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117316/LINGKARAN_-_LATIHAN_DASAR_-_NO_16_lhj6d3.png", "Gambar untuk soal Lingkaran nomor 13"),
  },
  {
    no: 17,
    soal: "Pada gambar di bawah ini diketahui besar $\\angle AOC = 82^0$.\nBesar sudut $\\angle BDC$ adalah ...",
    options: ["A. $41^0$", "B. $49^0$", "C. $82^0$", "D. $98^0$"],
    jawaban: "B",
    pembahasan: explain(
      "Sudut pusat AOB adalah 180° karena AB merupakan diameter. Sudut keliling yang menghadap busur BC sama dengan setengah sudut pusat BOC.",
      "1. $\\angle AOB=180°$.\n2. $\\angle BOC=180°-\\angle AOC=180°-82°=98°$.\n3. $\\angle BDC$ menghadap busur BC, sehingga $\\angle BDC=\\frac12\\times98°=49°$.",
      "Pastikan sudut keliling dan sudut pusat menghadap busur yang sama sebelum menggunakan faktor setengah."
    ),
    gambar: questionImage("https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117316/LINGKARAN_-_LATIHAN_DASAR_-_NO_17_m7qqc2.png", "Gambar untuk soal Lingkaran nomor 14"),
  },
  {
    no: 18,
    soal: "Perhatikan gambar berikut!\nJika besar sudut AOC = $112^0$, maka besar sudut ABC adalah ....",
    options: ["A. $124^0$", "B. $114^0$", "C. $68^0$", "D. $56^0$"],
    jawaban: "A",
    pembahasan: explain(
      "Sudut keliling besarnya setengah busur yang dihadapinya. Karena B terletak pada busur kecil AC, sudut ABC menghadap busur besar AC.",
      "1. Besar busur kecil AC sama dengan sudut pusat AOC, yaitu 112°.\n2. Busur besar AC $=360°-112°=248°$.\n3. Maka $\\angle ABC=\\frac12\\times248°=124°$.",
      "Periksa letak titik sudut keliling: busur yang dipakai adalah busur AC yang tidak memuat titik B."
    ),
    gambar: questionImage("https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117316/LINGKARAN_-_LATIHAN_DASAR_-_NO_18_z7fcwd.png", "Gambar untuk soal Lingkaran nomor 15"),
  },
  {
    no: 19,
    type: "pgkbs" as const,
    soal: "Pada lingkaran pada gambar, AD adalah diameter, titik X adalah perpotongan AC dan BD, $\\angle ADB=28°$, dan $\\angle AXB=60°$. Tentukan Benar (B) atau Salah (S) untuk setiap pernyataan.",
    pernyataan: [
      "$\\angle BAC=30°$.",
      "$\\angle ADC=58°$.",
      "$\\angle DAC=58°$.",
    ],
    jawabanBS: ["B", "B", "S"] as ("B" | "S")[],
    pembahasan: explain(
      "Gunakan teorema sudut keliling, sudut dari dua tali busur yang berpotongan di dalam lingkaran, dan sudut keliling yang menghadap diameter.",
      "1. $\\angle ADB=28°$ menghadap busur AB, jadi busur AB $=56°$.\n2. Untuk tali busur yang berpotongan di X, $\\angle AXB=\\frac12$(busur AB + busur CD). Maka busur CD $=120°-56°=64°$.\n3. Karena AD diameter, busur ABCD pada setengah lingkaran bawah bernilai 180°. Jadi busur BC $=180°-56°-64°=60°$, sehingga $\\angle BAC=30°$.\n4. $\\angle ADC$ menghadap busur ABC, jadi $\\angle ADC=\\frac12(56°+60°)=58°$.\n5. Segitiga ACD siku-siku di C; maka $\\angle DAC=180°-90°-58°=32°$. Pernyataan (1) dan (2) benar, (3) salah.",
      "Untuk sudut dua tali busur yang berpotongan di dalam lingkaran, jumlahkan ukuran dua busur yang berhadapan lalu bagi dua."
    ),
    gambar: questionImage("https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117316/LINGKARAN_-_LATIHAN_DASAR_-_NO_19_tbdvkh.png", "Gambar untuk soal Lingkaran nomor 16"),
  },
  {
    no: 20,
    type: "pgkbs" as const,
    soal: "Pada segiempat tali busur ABCD pada gambar, sudut luar di C adalah 100° dan $\\angle ABC=74°$. Tentukan Benar (B) atau Salah (S) untuk setiap pernyataan.",
    pernyataan: [
      "$\\angle DCB=80°$.",
      "$\\angle BAD=100°$.",
      "$\\angle ADC=74°$.",
    ],
    jawabanBS: ["B", "B", "S"] as ("B" | "S")[],
    pembahasan: explain(
      "Pada segiempat tali busur, sudut luar sama dengan sudut dalam yang berhadapan; sudut-sudut berhadapan jumlahnya 180°.",
      "1. Sudut dalam DCB berpelurus dengan sudut luar 100°, sehingga $\\angle DCB=80°$.\n2. $\\angle BAD=180°-\\angle DCB=100°$.\n3. $\\angle ADC=180°-\\angle ABC=180°-74°=106°$.\n4. Jadi pernyataan (1) dan (2) benar, sedangkan (3) salah.",
      "Bedakan sudut luar dan sudut dalam di titik yang sama: keduanya berjumlah 180°."
    ),
    gambar: questionImage("https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117315/LINGKARAN_-_LATIHAN_DASAR_-_NO_20_hgibte.png", "Gambar untuk soal Lingkaran nomor 17"),
  },
  {
    no: 21,
    soal: "Perhatikan gambar berikut!\nJika besar sudut COD = $48^0$, maka besar sudut ABC adalah ....",
    options: ["A. $66^0$", "B. $124^0$", "C. $122^0$", "D. $114^0$"],
    jawaban: "A",
    pembahasan: explain(
      "AD adalah diameter, sehingga sudut pusat AOD = 180°. Sudut keliling ABC menghadap busur AC.",
      "1. $\\angle AOD=180°$ dan $\\angle COD=48°$.\n2. Maka $\\angle AOC=180°-48°=132°$.\n3. Sudut keliling ABC menghadap busur AC yang sama, jadi $\\angle ABC=\\frac12\\times132°=66°$.",
      "Jika pusat dan titik-titik berada pada satu setengah lingkaran, gunakan jumlah sudut pusat 180° untuk mencari sudut yang belum diketahui."
    ),
    gambar: questionImage("https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117315/LINGKARAN_-_LATIHAN_DASAR_-_NO_21_tixnhi.png", "Gambar untuk soal Lingkaran nomor 18"),
  },
  {
    no: 22,
    soal: "Ayah akan membuat taman berbentuk lingkaran dengan jari-jari 35 m. Di sekeliling taman akan ditanami pohon cemara dengan jarak 1 m. Jika satu pohon memerlukan biaya Rp 25.000,00, seluruh biaya penanaman pohon cemara adalah....",
    options: ["A. Rp 5.900.000,00", "B. Rp 5.700.000,00", "C. Rp 5.500.000,00", "D. Rp 5.200.000,00"],
    jawaban: "C",
    pembahasan: explain(
      "Jumlah pohon sama dengan keliling taman dibagi jarak antarpohon; biaya total adalah jumlah pohon dikali biaya per pohon.",
      "1. Keliling taman $=2\\times\\frac{22}{7}\\times35=220$ m.\n2. Jarak antarpohon 1 m, jadi diperlukan 220 pohon.\n3. Biaya $=220\\times Rp\\,25.000=Rp\\,5.500.000$.",
      "Untuk penanaman melingkar tertutup, jumlah interval sama dengan jumlah pohon ketika jarak setiap pohon seragam."
    ),
  },
  {
    no: 23,
    soal: "Sebuah roda yang berdiameter 50 cm berputar 60 kali. Jika $\\pi = 3,14$, maka jarak yang ditempuh adalah ....",
    options: ["A. 94,2 m", "B. 942 m", "C. 47,1 m", "D. 471 m"],
    jawaban: "A",
    pembahasan: explain(
      "Satu putaran roda menempuh satu keliling roda; jarak total adalah keliling dikali banyak putaran.",
      "1. Keliling roda $=\\pi d=3{,}14\\times50=157$ cm.\n2. Dalam 60 putaran, jarak $=157\\times60=9.420$ cm.\n3. Ubah ke meter: $9.420\\div100=94{,}2$ m.",
      "Samakan satuan sebelum memilih jawaban; 9.420 cm bukan 9.420 m."
    ),
  },
  {
    no: 24,
    soal: "Sebuah roda berputar 40 kali menempuh jarak 52,8 m. Jika $\\pi = 22/7$, maka jari-jari roda tersebut adalah ....",
    options: ["A. 14 cm", "B. 21 cm", "C. 28 cm", "D. 42 cm"],
    jawaban: "B",
    pembahasan: explain(
      "Jarak satu putaran adalah keliling roda. Dari keliling, jari-jari dapat dicari dengan rumus $K=2\\pi r$.",
      "1. Jarak per putaran $=52{,}8\\div40=1{,}32$ m $=132$ cm.\n2. $132=2\\times\\frac{22}{7}\\times r$.\n3. $r=132\\div(44/7)=21$ cm.",
      "Ubah semua ukuran ke satuan yang sama sebelum menghitung jari-jari."
    ),
  },
  {
    no: 25,
    soal: "Seorang pengusaha akan membuat bianglala seperti yang ada di Dufan.\nJika tempat duduk pada bianglala sebanyak 44 buah dan masing-masing tempat duduk berjarak 3 m, berapakah panjang jari-jari bianglala?",
    options: ["A. 7 m", "B. 10,5 m", "C. 14 m", "D. 21 m"],
    jawaban: "D",
    pembahasan: explain(
      "Jarak antarkursi mengelilingi bianglala membentuk keliling lingkaran.",
      "1. Keliling bianglala $=44\\times3=132$ m.\n2. Gunakan $K=2\\pi r$ dengan $\\pi=22/7$.\n3. $r=132\\div(2\\times22/7)=21$ m.",
      "Jika jumlah kursi merata, hitung dahulu total jarak antarsemua kursi untuk memperoleh keliling."
    ),
    gambar: questionImage("https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117316/LINGKARAN_-_LATIHAN_DASAR_-_NO_25_dpuwuu.png", "Gambar untuk soal Lingkaran nomor 22"),
  },
  {
    no: 26,
    soal: "Perhatikan gambar berikut!\nKolam ikan Pak Arvin tampak seperti gambar di atas. Jika di sekeliling akan dipagari dengan kawat berduri dua kali putaran, maka dibutuhkan kawat berduri minimum sepanjang......",
    options: ["A. 72 m", "B. 86 m", "C. 144 m", "D. 116 m"],
    jawaban: "D",
    pembahasan: explain(
      "Keliling bentuk gabungan terdiri dari dua busur setengah lingkaran dan dua sisi lurus; karena pagar dipasang dua putaran, hasil keliling dikalikan dua.",
      "1. Panjang total bangun 21 m dan tinggi/diameter lengkung 14 m, sehingga tiap sisi lurus $=21-14=7$ m.\n2. Dua busur setengah lingkaran berdiameter 14 m sama dengan satu keliling lingkaran: $\\pi d=22/7\\times14=44$ m.\n3. Keliling satu putaran $=44+7+7=58$ m.\n4. Dua putaran $=2\\times58=116$ m.",
      "Jangan menghitung garis diameter yang hanya berada di dalam bangun; hitung hanya batas luar kolam."
    ),
    gambar: questionImage("https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117315/LINGKARAN_-_LATIHAN_DASAR_-_NO_26_nicwq1.png", "Gambar untuk soal Lingkaran nomor 23"),
  },
  {
    no: 27,
    soal: "Sebuah tonggak ditengah lapangan rumput berbentuk persegipanjang berukuran 15 m x 20 m. Seekor kambing diikat di tonggak dengan tali yang panjangnya 7 m. Berapa luas lapangan yang rumputnya tidak termakan kambing?",
    options: ["A. 100 $m^2$", "B. 146 $m^2$", "C. 154 $m^2$", "D. 300 $m^2$"],
    jawaban: "B",
    pembahasan: explain(
      "Luas rumput tersisa adalah luas lapangan dikurangi luas daerah lingkaran yang dapat dijangkau kambing.",
      "1. Luas lapangan $=15\\times20=300$ m².\n2. Jari-jari daerah jangkauan kambing 7 m, jadi luasnya $=\\frac{22}{7}\\times7^2=154$ m².\n3. Luas yang tidak termakan $=300-154=146$ m².",
      "Pastikan tali 7 m tidak terhalang tepi lapangan; di sini kambing berada di tengah dan jangkauannya masih muat."
    ),
  },
  {
    no: 28,
    soal: "Perhatikan gambar berikut!\nKolam pak Tedi bentuk dan ukuran Nampak seperti gambar.\nJika keliling kolam diberi pagar kawat dua kali putaran, maka dibutuhkan kawat minimum sepanjang ....",
    options: ["A. 66 m", "B. 88 m", "C. 132 m", "D. 160 m"],
    jawaban: "D",
    pembahasan: explain(
      "Batas kolam terdiri dari busur setengah lingkaran luar, busur setengah lingkaran dalam, dan dua sisi lurus radial.",
      "1. Jari-jari luar $=28\\div2=14$ m. Lebar cincin 7 m, jadi jari-jari dalam $=14-7=7$ m.\n2. Busur luar $=\\pi\\times14=44$ m dan busur dalam $=\\pi\\times7=22$ m.\n3. Dua sisi lurus masing-masing 7 m, sehingga keliling satu putaran $=44+22+7+7=80$ m.\n4. Dua putaran memerlukan $2\\times80=160$ m kawat.",
      "Keliling bentuk setengah cincin tetap memiliki dua sisi lurus yang menghubungkan busur dalam dan luar."
    ),
    gambar: questionImage("https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117315/LINGKARAN_-_LATIHAN_DASAR_-_NO_28_fko8kg.png", "Gambar untuk soal Lingkaran nomor 25"),
  },
].filter((soal) => soal.no !== 12 && soal.no !== 13)
  .map((soal, index) => ({ ...soal, no: index + 1 }));

const contohSoalLingkaran: LatihanSoal[] = [
  {
    no: 1,
    soal: "Sebuah lingkaran berjari-jari 21 cm memiliki sudut pusat 120° yang menghadap busur AB. Jika $\\pi=\\frac{22}{7}$, berapa panjang busur AB?",
    gambar: <PanjangBusurSvg />,
    options: ["A. 22 cm", "B. 44 cm", "C. 66 cm", "D. 88 cm"],
    jawaban: "B",
    pembahasan: explain(
      "Panjang busur merupakan bagian dari keliling lingkaran yang sebanding dengan sudut pusatnya.",
      "Keliling lingkaran $=2\\times\\frac{22}{7}\\times21=132$ cm. Panjang busur AB $=\\frac{120}{360}\\times132=44$ cm.",
      "Kalikan keliling lingkaran dengan perbandingan sudut pusat terhadap 360°."
    ),
  },
  {
    no: 2,
    type: "pgkbs",
    soal: "Pada lingkaran berpusat O, sudut pusat AOB dan BOC berpelurus. Diketahui $\\angle AOB=72°$, panjang busur AB = 44 cm, dan luas juring AOB = 770 cm². Gunakan $\\pi=\\frac{22}{7}$. Tentukan Benar atau Salah untuk setiap pernyataan.",
    gambar: <SudutBerpelurusSvg />,
    pernyataan: [
      "$\\angle BOC=108°$.",
      "Panjang busur BC adalah 66 cm.",
      "Luas juring BOC adalah 1.540 cm².",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: explain(
      "Sudut pusat berpelurus berjumlah 180°. Pada lingkaran yang sama, panjang busur dan luas juring sebanding dengan sudut pusat.",
      "1. $\\angle BOC=180°-72°=108°$, jadi pernyataan (1) benar.\n2. Perbandingan sudut AOB terhadap BOC adalah $72:108=2:3$. Maka panjang busur BC $=44\\times\\frac{3}{2}=66$ cm, jadi pernyataan (2) benar.\n3. Luas juring BOC $=770\\times\\frac{3}{2}=1.155$ cm², bukan 1.540 cm². Pernyataan (3) salah.",
      "Gunakan perbandingan sudut pusat untuk membandingkan panjang busur dan luas juring pada lingkaran yang sama."
    ),
  },
  {
    no: 3,
    type: "pgk",
    soal: "Sebuah petak taman berbentuk persegipanjang berukuran 30 m × 20 m. Di dalam taman terdapat kolam bundar berjari-jari 7 m seperti pada gambar. Gunakan $\\pi=\\frac{22}{7}$. Pilih semua pernyataan yang benar.",
    gambar: <TamanKolamSvg />,
    pernyataan: [
      "Diameter kolam adalah 14 m.",
      "Luas kolam adalah 154 m².",
      "Luas bagian taman di luar kolam adalah 446 m².",
      "Luas seluruh petak taman termasuk kolam adalah 754 m².",
    ],
    jawabanPGK: [0, 1, 2],
    pembahasan: explain(
      "Diameter kolam adalah dua kali jari-jari. Luas petak taman dikurangi luas kolam menghasilkan luas area taman di luar kolam.",
      "1. Diameter kolam $=2\\times7=14$ m.\n2. Luas kolam $=\\frac{22}{7}\\times7^2=154$ m².\n3. Luas seluruh petak $=30\\times20=600$ m². Jadi luas taman di luar kolam $=600-154=446$ m².\n4. Luas gabungan taman dan kolam tetap 600 m², bukan 754 m². Maka pernyataan (1), (2), dan (3) benar.",
      "Kolam berada di dalam petak taman; luas taman di luar kolam ditambah luas kolam sama dengan luas petak seluruhnya."
    ),
  },
  {
    no: 4,
    soal: "Sebuah kolam berbentuk lingkaran memiliki jari-jari 6 m. Di bagian luar kolam dibuat jalan melingkar selebar 2 m. Berapa luas jalan tersebut? Gunakan $\\pi=\\frac{22}{7}$.",
    gambar: <JalanKolamSvg />,
    options: ["A. 44 m²", "B. 88 m²", "C. 132 m²", "D. 616 m²"],
    jawaban: "B",
    pembahasan: explain(
      "Luas jalan adalah luas lingkaran luar dikurangi luas kolam.",
      "Jari-jari luar $=6+2=8$ m. Luas jalan $=\\frac{22}{7}(8^2-6^2)=\\frac{22}{7}(64-36)=\\frac{22}{7}\\times28=88$ m².",
      "Untuk jalan melingkar, kurangkan luas lingkaran dalam dari luas lingkaran luar."
    ),
  },
  {
    no: 5,
    type: "pgkbs",
    soal: "Sebuah juring memiliki sudut pusat 90° dan jari-jari 14 cm. Gunakan $\\pi=\\frac{22}{7}$. Daerah tembereng di antara busur dan tali busur diarsir seperti pada gambar. Tentukan Benar atau Salah untuk setiap pernyataan.",
    gambar: <TemberengLingkaranSvg />,
    pernyataan: [
      "Luas juring adalah 154 cm².",
      "Luas segitiga yang dibentuk oleh dua jari-jari adalah 98 cm².",
      "Luas tembereng yang diarsir adalah 84 cm².",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: explain(
      "Luas tembereng adalah luas juring dikurangi luas segitiga yang dibentuk oleh dua jari-jari dan tali busur.",
      "1. Luas juring $=\\frac{90}{360}\\times\\frac{22}{7}\\times14^2=154$ cm².\n2. Kedua jari-jari saling tegak lurus, sehingga luas segitiga $=\\frac12\\times14\\times14=98$ cm².\n3. Luas tembereng $=154-98=56$ cm², bukan 84 cm². Jadi pernyataan (1) dan (2) benar, sedangkan (3) salah.",
      "Kurangi luas segitiga dari luas juring untuk mendapatkan luas tembereng."
    ),
  },
  {
    no: 6,
    soal: "Pada gambar, AC adalah diameter lingkaran berpusat O. Diketahui $\\angle OAD=25°$ dan $\\angle OBD=35°$. Berapa besar $\\angle BOC$?",
    gambar: <SudutPusatLingkaranSvg />,
    options: ["A. 50°", "B. 60°", "C. 70°", "D. 80°"],
    jawaban: "B",
    pembahasan: explain(
      "Jari-jari lingkaran membentuk segitiga sama kaki. Diameter membentuk sudut lurus 180°.",
      "1. Pada segitiga AOD, $OA=OD$, sehingga $\\angle ODA=25°$ dan $\\angle AOD=180°-25°-25°=130°$.\n2. Karena AC diameter, $\\angle AOC=180°$. Maka $\\angle COD=180°-130°=50°$.\n3. Pada segitiga BOD, $OB=OD$, sehingga $\\angle ODB=35°$ dan $\\angle BOD=180°-35°-35°=110°$.\n4. Pada gambar, $\\angle BOD=\\angle BOC+\\angle COD$. Jadi $\\angle BOC=110°-50°=60°$.",
      "Gunakan jumlah sudut segitiga sama kaki, lalu pecah sudut pusat besar berdasarkan diameter."
    ),
  },
  {
    no: 7,
    soal: "Sebuah tonggak tepat di tengah lapangan rumput berbentuk persegipanjang berukuran 30 m × 32 m. Seekor kambing diikat pada tonggak dengan tali sepanjang 14 m. Jangkauan kambing tidak melewati batas lapangan. Berapa luas rumput yang tidak termakan? Gunakan $\\pi=\\frac{22}{7}$.",
    options: ["A. 322 m²", "B. 344 m²", "C. 616 m²", "D. 960 m²"],
    jawaban: "B",
    pembahasan: explain(
      "Luas rumput yang tersisa adalah luas lapangan dikurangi luas lingkaran yang dapat dijangkau kambing.",
      "Luas lapangan $=30\\times32=960$ m². Luas daerah jangkauan kambing $=\\frac{22}{7}\\times14^2=616$ m². Jadi luas rumput yang tidak termakan $=960-616=344$ m².",
      "Karena tonggak berada di tengah dan tali tidak melewati tepi lapangan, jangkauan kambing berbentuk satu lingkaran penuh."
    ),
  },
  {
    no: 8,
    soal: "Sebuah persegi bersisi 14 cm dan setengah lingkaran berdiameter 14 cm membentuk pola seperti pada gambar. Bagian setengah lingkaran tidak diarsir. Berapa luas daerah arsir, jika luas arsir dihitung dari luas persegi dikurangi luas setengah lingkaran? Gunakan $\\pi=\\frac{22}{7}$.",
    gambar: <PersegiSetengahLingkaranSvg />,
    options: ["A. 119 cm²", "B. 196 cm²", "C. 77 cm²", "D. 273 cm²"],
    jawaban: "A",
    pembahasan: explain(
      "Luas daerah arsir diperoleh dengan mengurangi luas setengah lingkaran yang tidak diarsir dari luas persegi.",
      "Luas persegi $=14\\times14=196$ cm². Jari-jari setengah lingkaran $=14\\div2=7$ cm, sehingga luasnya $=\\frac12\\times\\frac{22}{7}\\times7^2=77$ cm². Maka luas daerah arsir $=196-77=119$ cm².",
      "Kurangi luas bagian yang tidak diarsir dari luas persegi seluruhnya."
    ),
  },
];

const LingkaranPage = () => (
  <TKAPemantapanLayout
    title="LINGKARAN"
    materiSections={materiSections}
    contohSoal={contohSoalLingkaran}
    latihanDasar={latihanDasarTka}
    imageScale="responsiveHalf"
    diagramBeforeStatements
    showImmediateAnswerFeedback
    showPembahasanTips
  />
);

export default LingkaranPage;

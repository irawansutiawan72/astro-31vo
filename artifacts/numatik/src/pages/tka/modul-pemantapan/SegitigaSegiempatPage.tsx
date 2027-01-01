import type { ReactNode } from "react";
import TKAPemantapanLayout from "@/components/tka/TKAPemantapanLayout";
import type { MateriSection, LatihanSoal } from "@/components/tka/TKAPemantapanLayout";
import SegitigaSegiempatRingkasanMateri from "@/components/tka/SegitigaSegiempatRingkasanMateri";

const materiSections: MateriSection[] = [
  { heading: "A. Ringkasan Materi Segitiga dan Segiempat", renderContent: () => <SegitigaSegiempatRingkasanMateri /> },
];

const latihanTambahan: LatihanSoal[] = [
  {
    no: 12, type: "pg",
    soal: "Sebuah taman berbentuk persegipanjang dengan panjang diagonal $(6x + 4)$ meter dan $(7x − 1)$ meter. Panjang diagonal taman tersebut adalah...",
    options: ["A. 5 $m$", "B. 26 $m$", "C. 34 $m$", "D. 36 $m"],
    jawaban: "C",
    pembahasan: "Kedua diagonal persegi panjang sama panjang, sehingga $6x+4=7x-1$. Maka $x=5$. Panjang diagonalnya $6(5)+4=34$ meter (sama dengan $7(5)-1=34$ meter).\n\nJawaban: C",
  },
  {
    no: 13, type: "pg",
    diagramTight: true,
    soal: "Pada gambar berikut, panjang $FL = KD = 12\\ cm$, $FK = 4\\ cm$ dan $FM = DE = 16\\ cm$. Keliling bangun tersebut adalah.",
    soalSvg: "keliling-bangun",
    options: ["A. 78 $cm$", "B. 80 $cm$", "C. 86 $cm$", "D. 92 $cm$"],
    jawaban: "B",
    pembahasan: "Dari gambar, $MD=DF=8\\ cm$ sehingga $MD+DF=FM=16\\ cm$. Sisi miring $KE$ dan $ML$ masing-masing $20\\ cm$ (segitiga siku-siku dengan kaki $12\\ cm$ dan $16\\ cm$). Keliling bangun luar:\n$DE+DM+ML+LF+FK+KE=16+8+20+12+4+20=80\\ cm$.\n\nJawaban: B",
  },
  {
    no: 14, type: "pg",
    diagramTight: true,
    soal: "Perhatikan gambar berikut!\n\nSebidang tanah berbentuk trapesium samakaki. Di bagian dalam akan dibuat kolam ikan yang sebangun dengan tanah tersebut. Di sekeliling kolam dibangun jalan setapak. Luas jalan tersebut adalah...",
    soalSvg: "luas-jalan-setapak",
    options: ["A. 216 $m^2$", "B. 226 $m^2$", "C. 236 $m^2$", "D. 316 $m^2"],
    jawaban: "A",
    pembahasan: "Karena trapesium luar dan kolam sebangun, perbandingan sisi luar dan dalam adalah $25:20=5:4$. Maka sisi sejajar bawah luar adalah $36\\times\\frac{5}{4}=45\\ m$, dan sisi sejajar atas kolam adalah $15\\times\\frac{4}{5}=12\\ m$.\n\nTinggi trapesium luar: setengah selisih sisi sejajar $=\\frac{45-15}{2}=15\\ m$, sehingga $t_{luar}=\\sqrt{25^2-15^2}=20\\ m$. Tinggi kolam $=20\\times\\frac{4}{5}=16\\ m$.\n\nLuas jalan $=\\frac{1}{2}(15+45)(20)-\\frac{1}{2}(12+36)(16)=600-384=216\\ m^2$.\n\nJawaban: A",
  },
  {
    no: 15, type: "pg",
    soal: "Tanah pekarangan pak Ahsan berbentuk persegi panjang dengan panjang 24 meter dan lebar 18 meter. Di sekeliling tanah tersebut dipasang kawat sebagai pagar sebanyak 3 lapis. Panjang kawat yang diperlukan adalah...",
    options: ["A. 432 meter", "B. 360 meter", "C. 252 meter", "D. 162 meter"],
    jawaban: "C",
    pembahasan: "Keliling tanah persegi panjang $=2(24+18)=84$ meter. Karena kawat dipasang sebanyak 3 lapis, panjang kawat yang diperlukan $=3\\times84=252$ meter.\n\nJawaban: C",
  },
  {
    no: 16, type: "pg",
    soal: "keliling suatu persegi panjang 80 $cm$. Jika perbandingan panjang dan lebarnya 7 : 3, maka luas persegi panjang tersebut adalah...",
    options: ["A. 336 $cm^2$", "B. 320 $cm^2$", "C. 268 $cm^2$", "D. 210 $cm^2$"],
    jawaban: "A",
    pembahasan: "Misalkan panjang dan lebar berturut-turut $7k$ dan $3k$. Dari keliling $2(7k+3k)=80$, diperoleh $20k=80$ sehingga $k=4$. Jadi panjang $=28\\ cm$ dan lebar $=12\\ cm$. Luasnya $=28\\times12=336\\ cm^2$.\n\nJawaban: A",
  },
  {
    no: 17, type: "pg",
    diagramTight: true,
    sourceLabel: "Soal UN Matematika SMP 2011",
    soal: "Perhatikan bangun trapesium $ABCF$ dan layang-layang $EFCD$. Jika panjang $CE = 21\\ cm$, keliling bangun tersebut adalah...",
    soalSvg: "keliling-trapesium-layang-layang",
    options: ["A. 105 $cm$", "B. 97 $cm$", "C. 88 $cm$", "D. 80 $cm$"],
    jawaban: "C",
    pembahasan: "Selisih tinggi sisi sejajar trapesium adalah $BC-AF=22-14=8\\ cm$. Karena $CD=CF=17\\ cm$, proyeksi mendatar $CF$ adalah $\\sqrt{17^2-8^2}=15\\ cm$, sehingga $AB=15\\ cm$. Pada layang-layang, diagonal $EC$ tegak lurus dan membagi dua diagonal $DF$. Dengan $CE=21\\ cm$ dan proyeksi mendatar $PC=15\\ cm$, diperoleh $EP=6\\ cm$. Maka $DE=EF=\\sqrt{6^2+8^2}=10\\ cm$.\n\nKeliling bangun $=AB+BC+CD+DE+EF+FA=15+22+17+10+10+14=88\\ cm$.\n\nJawaban: C",
  },
  {
    no: 18, type: "pg",
    diagramTight: true,
    soal: "Perhatikan gambar!\nLuas daerah yang diarsir adalah sketsa tanah yang ditanami rumput.\n[DIAGRAM]\nLuas hamparan rumput tersebut adalah...",
    soalSvg: "luas-rumput",
    options: ["A. 954 $cm^2$", "B. 904 $cm^2$", "C. 454 $cm^2$", "D. 404 $cm^2$"],
    jawaban: "C",
    pembahasan: "Sisi miring kanan membentuk segitiga siku-siku dengan tinggi $20\\ cm$ dan sisi miring $25\\ cm$. Proyeksi mendatarnya $=\\sqrt{25^2-20^2}=15\\ cm$, sehingga sisi sejajar atas trapesium $=35-15=20\\ cm$.\n\nLuas trapesium luar $=\\frac{1}{2}(35+20)\\times20=550\\ cm^2$. Kurangi cekungan persegi panjang berukuran $12\\ cm\\times8\\ cm$: luas cekungan $=96\\ cm^2$. Jadi luas rumput $=550-96=454\\ cm^2$.\n\nJawaban: C",
  },
  {
    no: 19, type: "pg",
    soal: "Pak Ali mempunyai kebun dengan bentuk seperti pada gambar. Kebun tersebut akan dijual dengan harga Rp200.000,00 per m². Hasil penjualan kebun Pak Ali adalah...",
    soalSvg: "kebun-pak-ali",
    options: ["A. Rp28.800.000,00", "B. Rp30.000.000,00", "C. Rp36.000.000,00", "D. Rp57.600.000,00"],
    jawaban: "B",
    pembahasan: "Tanda pada gambar menunjukkan $AB=BD$ dan tinggi jajargenjang sama dengan $BC$. Karena sisi berhadapan jajargenjang sama panjang, $AD=FE=12\\ m$, sehingga $BD=6\\ m$. Tinggi jajargenjang dan $BC$ masing-masing $10\\ m$.\n\nLuas kebun $=$ luas jajargenjang $+$ luas segitiga $=12\\times10+\\frac{1}{2}\\times6\\times10=120+30=150\\ m^2$.\n\nHasil penjualan $=150\\times Rp200.000,00=Rp30.000.000,00$.\n\nJawaban: B",
  },
];

// ─── Gambar soal latihan TKA ──────────────────────────────────────────────────
const latihanDiagram = ({
  children,
  label,
  viewBox = "0 0 500 360",
  maxWidth = "max-w-lg",
  widthClassName = "w-full",
  desktopClassName = "",
}: {
  children: ReactNode;
  label: string;
  viewBox?: string;
  maxWidth?: string;
  widthClassName?: string;
  desktopClassName?: string;
}) => (
  <svg
    viewBox={viewBox}
    role="img"
    aria-label={label}
    className={`mx-auto my-0 block h-auto ${widthClassName} ${maxWidth} text-slate-900 ${desktopClassName}`}
    style={{ backgroundColor: "#ffffff" }}
  >
    {children}
  </svg>
);

const latihanSvgMap: Record<string, React.ReactNode> = {
  "keliling-bangun": latihanDiagram({
    label: "Diagram dua segitiga siku-siku yang berbagi garis tegak",
    children: (
      <>
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M250 38 V288 M250 138 H50 L250 288 M250 238 H400 L250 38" />
          <path d="M238 138 v12 h12 M250 226 h12 v12" strokeWidth="1.5" />
          <path d="M245 88 h10 M245 188 h10" strokeWidth="1.5" />
        </g>
        <g fill="currentColor" fontSize="16" fontStyle="italic">
          <text x="255" y="38">M</text>
          <text x="255" y="135">D</text>
          <text x="255" y="235">F</text>
          <text x="255" y="304">K</text>
          <text x="32" y="143">E</text>
          <text x="407" y="244">L</text>
          <text x="264" y="88">8 cm</text>
          <text x="264" y="188">8 cm</text>
          <text x="264" y="276">4 cm</text>
          <text x="105" y="131">16 cm</text>
          <text x="327" y="254">12 cm</text>
          <text x="93" y="236" transform="rotate(37 93 236)">20 cm</text>
          <text x="320" y="120" transform="rotate(53 320 120)">20 cm</text>
        </g>
      </>
    ),
  }),
  "luas-jalan-setapak": latihanDiagram({
    label: "Trapesium sama kaki besar dan trapesium sebangun di dalamnya",
    viewBox: "0 142 500 151",
    children: (
      <>
        <defs>
          <pattern id="jalan-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <path d="M0 0 V8" stroke="#64748b" strokeWidth="1" opacity=".45" />
          </pattern>
          <linearGradient id="kolam-air" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="55%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>
          <clipPath id="kolam-shape">
            <path d="M170.8 265.4 L223.6 195 H276.4 L329.2 265.4 Z" />
          </clipPath>
        </defs>
        <path d="M126 285 L208.5 175 H291.5 L374 285 Z" fill="#e2e8f0" stroke="currentColor" strokeWidth="2" />
        <path d="M126 285 L208.5 175 H291.5 L374 285 Z" fill="url(#jalan-hatch)" />
        <path d="M170.8 265.4 L223.6 195 H276.4 L329.2 265.4 Z" fill="url(#kolam-air)" />
        <g clipPath="url(#kolam-shape)" fill="none" stroke="#e0f2fe" strokeLinecap="round">
          <path d="M160 218 C178 210 196 226 214 218 S250 210 268 218 S304 226 340 218" strokeWidth="2" opacity=".8" />
          <path d="M160 239 C178 231 196 247 214 239 S250 231 268 239 S304 247 340 239" strokeWidth="1.5" opacity=".7" />
        </g>
        <path d="M170.8 265.4 L223.6 195 H276.4 L329.2 265.4 Z" fill="none" stroke="currentColor" strokeWidth="2" />
        <g fill="currentColor" fontSize="16" fontStyle="italic">
          <text x="250" y="166" textAnchor="middle">15 m</text>
          <text x="137" y="240" transform="rotate(-53 137 240)">25 m</text>
          <text x="313" y="230" transform="rotate(53 313 230)">20 m</text>
          <text x="250" y="259" textAnchor="middle">36 m</text>
        </g>
      </>
    ),
  }),
  "keliling-trapesium-layang-layang": latihanDiagram({
    label: "Trapesium ABCF dan layang-layang EFCD dengan diagonal EC mendatar",
    viewBox: "0 52 500 308",
    maxWidth: "max-w-md",
    desktopClassName: "lg:max-w-sm",
    children: (
      <>
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M195 348 H330 V150 L195 78 L141 150 L195 222 Z" />
          <path d="M141 150 H330" stroke="#64748b" strokeDasharray="5 5" strokeWidth="1.5" />
          <path d="M195 78 V222" stroke="#64748b" strokeDasharray="5 5" strokeWidth="1.5" />
          <path d="M195 222 L330 150" strokeWidth="2" />
          <path d="M195 138 h12 v12 h-12" strokeWidth="1.3" />
          <path d="M163 110 L173 118 M163 190 L173 182" strokeWidth="1.5" strokeLinecap="round" />
        </g>
        <g fill="currentColor" fontSize="16" fontStyle="italic">
          <text x="183" y="355">A</text>
          <text x="334" y="355">B</text>
          <text x="336" y="150">C</text>
          <text x="198" y="72">D</text>
          <text x="123" y="153">E</text>
          <text x="180" y="236">F</text>
          <text x="257" y="112">17 cm</text>
          <text x="337" y="255">22 cm</text>
          <text x="153" y="292">14 cm</text>
          <text x="237" y="143">21 cm</text>
        </g>
      </>
    ),
  }),
  "luas-rumput": latihanDiagram({
    label: "Daerah rumput berbentuk trapesium dengan cekungan persegi panjang",
    viewBox: "35 52 360 200",
    desktopClassName: "lg:max-w-sm",
    children: (
      <>
        <defs>
          <linearGradient id="rumput-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="55%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
          <pattern id="rumput-hatch" width="32" height="28" patternUnits="userSpaceOnUse">
            <path d="M2 28 Q5 19 2 14 M5 28 Q11 20 12 10 M9 28 Q8 18 10 8 M16 28 Q20 19 18 11 M19 28 Q25 20 29 15 M23 28 Q21 19 23 12 M29 28 Q32 19 30 9" fill="none" stroke="#166534" strokeWidth="1.2" opacity=".75" />
            <path d="M5 28 Q7 20 9 16 M17 28 Q14 19 15 14 M26 28 Q28 21 27 17" fill="none" stroke="#f0fdf4" strokeWidth="1" opacity=".8" />
          </pattern>
        </defs>
        <path d="M80 60 H112 V124 H208 V60 H240 L360 220 H80 Z" fill="url(#rumput-fill)" stroke="currentColor" strokeWidth="2" />
        <path d="M80 60 H112 V124 H208 V60 H240 L360 220 H80 Z" fill="url(#rumput-hatch)" />
        <path d="M96 54 v12 M224 54 v12" fill="none" stroke="currentColor" strokeWidth="2" />
        <g fill="currentColor" fontSize="15" fontStyle="italic">
          <text x="48" y="145">20 cm</text>
          <text x="160" y="117" textAnchor="middle">12 cm</text>
          <text x="114" y="96">8 cm</text>
          <text x="306" y="143" transform="rotate(53 306 143)">25 cm</text>
          <text x="220" y="241" textAnchor="middle">35 cm</text>
        </g>
        <path d="M80 205 h12 v15 h-12 M80 60 h12 v12 h-12" fill="none" stroke="currentColor" strokeWidth="1.3" />
      </>
    ),
  }),
  "kebun-pak-ali": latihanDiagram({
    label: "Kebun berbentuk jajargenjang dengan segitiga siku-siku di bagian bawah",
    viewBox: "0 20 500 370",
    maxWidth: "max-w-[14rem]",
    widthClassName: "w-1/2",
    children: (
      <>
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M75 220 L135 80 H395 L335 220 L205 355 V220 H75 Z" />
          <path d="M75 220 H335 M205 80 V355" />
          <path d="M205 220 h15 v15 h-15" strokeWidth="1.4" />
          <path d="M140 214 V226 M270 214 V226" strokeWidth="1.5" />
          <path d="M199 145 H211 M199 155 H211 M199 280 H211 M199 290 H211" strokeWidth="1.5" />
          <path d="M320 75 l8 5 -8 5 M260 215 l8 5 -8 5" strokeWidth="1.3" />
          <path d="M102 145 l7 -3 M362 145 l7 -3" strokeWidth="1.3" />
        </g>
        <g fill="currentColor" fontSize="16" fontStyle="italic">
          <text x="265" y="64" textAnchor="middle">12 m</text>
          <text x="214" y="151">10 m</text>
        </g>
        <g textAnchor="middle" fontSize="15" fontStyle="italic" fontWeight="700">
          <rect x="118" y="62" width="23" height="20" rx="2" fill="#bbf7d0" />
          <text x="130" y="77" fill="currentColor">F</text>
          <rect x="384" y="62" width="23" height="20" rx="2" fill="#bbf7d0" />
          <text x="395" y="77" fill="currentColor">E</text>
          <rect x="57" y="222" width="23" height="20" rx="2" fill="#bbf7d0" />
          <text x="68" y="237" fill="currentColor">A</text>
          <rect x="193" y="222" width="23" height="20" rx="2" fill="#bbf7d0" />
          <text x="204" y="237" fill="currentColor">B</text>
          <rect x="326" y="222" width="23" height="20" rx="2" fill="#bbf7d0" />
          <text x="337" y="237" fill="currentColor">D</text>
          <rect x="193" y="358" width="23" height="20" rx="2" fill="#bbf7d0" />
          <text x="204" y="373" fill="currentColor">C</text>
        </g>
      </>
    ),
  }),
  "latihan-dasar-1": latihanDiagram({
    label: "Bangun datar bertingkat berwarna krem dengan sisi-sisi yang diberi tanda kesamaan",
    viewBox: "0 0 640 560",
    maxWidth: "max-w-[12rem]",
    widthClassName: "w-1/2",
    children: (
      <>
        <rect width="640" height="560" fill="white" />
        <path d="M105 75 H270 V220 H430 V75 H595 V420 H430 V520 H105 Z" fill="#fff0c9" stroke="#704322" strokeWidth="5" />
        <g fill="none" stroke="#704322" strokeWidth="5">
          <path d="M180 68 V82 M263 145 H277" />
          <path d="M347 213 V227 M359 213 V227 M423 125 H437 M423 137 H437 M505 68 V82" />
        </g>
        <g fill="#21170f" fontSize="24" fontWeight="600">
          <text x="188" y="52" textAnchor="middle">4 cm</text>
          <text x="12" y="317">10 cm</text>
          <text x="350" y="252" textAnchor="middle">3,5 cm</text>
        </g>
      </>
    ),
  }),
  "latihan-dasar-2": latihanDiagram({
    label: "Bangun datar berlekuk dengan sisi bertanda empat sentimeter",
    viewBox: "0 0 660 490",
    maxWidth: "max-w-[12rem]",
    widthClassName: "w-1/2",
    children: (
      <>
        <rect width="660" height="490" fill="white" />
        <path d="M55 65 H600 V420 H300 V330 H390 V180 H55 Z" fill="#fff0c9" stroke="#704322" strokeWidth="5" />
        <g fill="none" stroke="#704322" strokeWidth="4">
          <path d="M344 323 V337 M293 366 H307" />
        </g>
        <g fill="#21170f" fontSize="24" fontWeight="600">
          <text x="327" y="48" textAnchor="middle">18 cm</text>
          <text x="616" y="251">20 cm</text>
          <text x="450" y="454" textAnchor="middle">9 cm</text>
          <text x="285" y="382" textAnchor="end">4 cm</text>
        </g>
      </>
    ),
  }),
  "latihan-dasar-3": latihanDiagram({
    label: "Jajargenjang yang berbagi sisi dengan belah ketupat, dengan titik A, B, C, D, E, dan F",
    viewBox: "40 100 560 450",
    maxWidth: "max-w-[12rem]",
    children: (
      <>
        <rect width="760" height="510" fill="white" />
        <path d="M100 320 L175 140 H475 L550 320 L475 500 L400 320 Z" fill="white" stroke="#704322" strokeWidth="5" strokeLinejoin="round" />
        <path d="M475 140 L400 320 M475 140 V500 M400 320 H550" fill="none" stroke="#704322" strokeWidth="4" />
        <g fill="none" stroke="#704322" strokeWidth="5" strokeLinecap="round">
          <path d="M131 227 L145 233 M431 227 L445 233 M506 233 L520 227 M506 407 L520 413 M431 413 L445 407" />
        </g>
        <path d="M463 320 H475 V332 H463" fill="none" stroke="#704322" strokeWidth="3" />
        <g fill="#704322" fontSize="26" fontWeight="600">
          <text x="76" y="340">A</text>
          <text x="382" y="344">B</text>
          <text x="463" y="520">C</text>
          <text x="559" y="340">D</text>
          <text x="483" y="132">E</text>
          <text x="153" y="132">F</text>
        </g>
      </>
    ),
  }),
  "latihan-dasar-4": (
    <img
      src="/images/tka/segitiga-segiempat-latihan-4.png"
      alt="Bangun gabungan AGBCHD dengan garis bantu dan tanda kesamaan panjang"
      className="mx-auto my-0 block h-auto w-1/2 max-w-[12rem]"
    />
  ),
  "latihan-dasar-5": latihanDiagram({
    label: "Trapesium berwarna dengan cekungan segitiga siku-siku di sisi kanan",
    viewBox: "0 0 820 640",
    maxWidth: "max-w-[12rem]",
    widthClassName: "w-1/2",
    children: (
      <>
        <rect width="820" height="640" fill="white" />
        <path d="M68 80 H422 L782 560 H68 Z" fill="#d8b27b" stroke="#704322" strokeWidth="6" strokeLinejoin="round" />
        <path d="M422 80 L692 440 H422 Z" fill="white" />
        <path d="M422 80 V440 H692" fill="none" stroke="#704322" strokeWidth="5" />
        <path d="M72 500 H132 V558" fill="none" stroke="#21170f" strokeWidth="4" strokeDasharray="8 6" />
        <g fill="#111111" fontSize="28">
          <text x="245" y="57" textAnchor="middle">6 cm</text>
          <text x="37" y="337" textAnchor="middle" transform="rotate(-90 37 337)">8 cm</text>
          <text x="425" y="610" textAnchor="middle">12 cm</text>
          <text x="454" y="270" textAnchor="middle" transform="rotate(90 454 270)">6 cm</text>
          <text x="565" y="432" textAnchor="middle">4 cm</text>
        </g>
      </>
    ),
  }),
  "latihan-dasar-6": latihanDiagram({
    label: "Bangun gabungan segitiga dengan tiga ruas vertikal masing-masing empat sentimeter",
    viewBox: "0 0 820 690",
    maxWidth: "max-w-[12rem]",
    widthClassName: "w-1/2",
    children: (
      <>
        <rect width="820" height="690" fill="white" />
        <path d="M55 35 L55 235 L230 235 Z M55 235 L55 440 L410 440 L230 235 Z M55 440 L55 635 L410 440 Z" fill="#d8b27b" />
        <path d="M410 440 L780 235 L580 635 Z" fill="#d8b27b" />
        <g fill="none" stroke="#704322" strokeWidth="5" strokeLinejoin="round">
          <path d="M55 35 L580 635 H55 Z M580 635 L780 235 M55 635 L780 235" />
          <path d="M55 235 H780 M55 440 H410" strokeDasharray="9 8" />
        </g>
        <path d="M55 585 H105 V635 H55" fill="none" stroke="#21170f" strokeWidth="4" />
        <g fill="#111111" fontSize="24">
          <text x="35" y="145" textAnchor="middle" transform="rotate(-90 35 145)">4 cm</text>
          <text x="35" y="345" textAnchor="middle" transform="rotate(-90 35 345)">4 cm</text>
          <text x="35" y="545" textAnchor="middle" transform="rotate(-90 35 545)">4 cm</text>
          <text x="320" y="675" textAnchor="middle">7 cm</text>
          <text x="62" y="48">A</text>
          <text x="237" y="224">B</text>
          <text x="745" y="220">C</text>
          <text x="418" y="465">D</text>
          <text x="588" y="625">E</text>
          <text x="62" y="625">F</text>
        </g>
      </>
    ),
  }),
  "latihan-dasar-7": latihanDiagram({
    label: "Persegi ABCD dan persegi panjang BEFG yang saling bertumpang tindih; daerah perpotongannya diarsir biru muda",
    viewBox: "0 0 540 400",
    maxWidth: "max-w-[12rem]",
    widthClassName: "w-1/2",
    children: (
      <>
        <rect width="540" height="400" fill="white" />
        <rect x="55" y="45" width="240" height="240" fill="white" />
        <rect x="85" y="165" width="300" height="180" fill="white" />
        <rect x="85" y="165" width="210" height="120" fill="#bfdbfe" />
        <g fill="none" stroke="#111827" strokeWidth="4">
          <rect x="55" y="45" width="240" height="240" />
          <rect x="85" y="165" width="300" height="180" />
        </g>
        <g fill="#111827" fontSize="19" fontStyle="italic">
          <text x="175" y="33" textAnchor="middle">8 cm</text>
          <text x="235" y="382" textAnchor="middle">10 cm</text>
          <text x="420" y="255" textAnchor="middle" transform="rotate(90 420 255)">6 cm</text>
          <text x="34" y="62">D</text>
          <text x="300" y="52">C</text>
          <text x="34" y="292">A</text>
          <text x="300" y="302">B</text>
          <text x="156" y="369">E</text>
          <text x="479" y="369">F</text>
          <text x="479" y="162">G</text>
        </g>
      </>
    ),
  }),
};

const latihanDasar: LatihanSoal[] = [
  {
    no: 1, type: "pg",
    soal: "Pada gambar, sisi bertanda satu garis panjangnya 4 cm, sisi bertanda dua garis panjangnya 3,5 cm, dan sisi kiri panjangnya 10 cm. Keliling bangun tersebut adalah ...",
    soalSvg: "latihan-dasar-1",
    options: ["A. 44 cm", "B. 48 cm", "C. 50 cm", "D. 52 cm"],
    jawaban: "C",
    pembahasan: "Jumlah panjang sisi mendatar adalah $2\\times(4+3{,}5+4)=23$ cm. Jumlah panjang sisi tegak adalah $2\\times(10+3{,}5)=27$ cm. Jadi kelilingnya $23+27=50$ cm. Jawaban C.",
  },
  {
    no: 2, type: "pg",
    soal: "Perhatikan gambar berikut ini.\n\nKeliling bangun di atas adalah ...",
    soalSvg: "latihan-dasar-2",
    options: ["A. 76 cm", "B. 84 cm", "C. 90 cm", "D. 94 cm"],
    jawaban: "A",
    pembahasan: "Sisi-sisi mendatar berjumlah $2\\times18=36$ cm dan sisi-sisi tegak berjumlah $2\\times20=40$ cm. Lekukan hanya membagi sisi-sisi itu menjadi beberapa ruas. Jadi kelilingnya $36+40=76$ cm. Jawaban A.",
  },
  {
    no: 3, type: "pg",
    soal: "Perhatikan gambar.\n[DIAGRAM]\nDiketahui AB = 20 cm, AF = 13 cm dan BD = 10 cm. Luas bangun di samping adalah ...",
    soalSvg: "latihan-dasar-3",
    options: ["A. 280 $cm^2$", "B. 320 $cm^2$", "C. 360 $cm^2$", "D. 480 $cm^2$"],
    jawaban: "C",
    pembahasan: "Pada belah ketupat, diagonal BD membagi dua sudut dan tegak lurus diagonal EC. Setengah BD adalah $5\\ cm$. Dengan sisi $BE=AF=13\\ cm$, setengah EC adalah $\\sqrt{13^2-5^2}=12\\ cm$, sehingga $EC=24\\ cm$.\n\nTinggi jajargenjang ABFE adalah $12\\ cm$, maka luasnya $20\\times12=240\\ cm^2$. Luas belah ketupat BCDE adalah $\\frac{1}{2}\\times10\\times24=120\\ cm^2$. Luas seluruh bangun $=240+120=360\\ cm^2$.\n\nJawaban: C",
  },
  {
    no: 4, type: "pg",
    soal: "Perhatikan gambar berikut.\n\nPanjang $AD = BC = 17\\text{ cm}$, $DE = GD = 15\\text{ cm}$, dan $AC = 20\\text{ cm}$. Luas bangun $AGBCHD$ adalah ...",
    soalSvg: "latihan-dasar-4",
    options: ["A. 375 $cm^2$", "B. 525 $cm^2$", "C. 600 $cm^2$", "D. 750 $cm^2$"],
    jawaban: "C",
    pembahasan: "Karena $DE$ tegak lurus $AC$, luas jajargenjang $ADBC$ adalah $AC\\times DE=20\\times15=300\\text{ cm}^2$. Sisi berhadapan jajargenjang sama panjang, sehingga $DB=AC=20\\text{ cm}$. Luas segitiga $GDB=\\frac12\\times DB\\times GD=\\frac12\\times20\\times15=150\\text{ cm}^2$. Pada gambar, $CH=GD=15\\text{ cm}$, maka luas segitiga $ACH=\\frac12\\times AC\\times CH=\\frac12\\times20\\times15=150\\text{ cm}^2$. Jadi luas bangun $AGBCHD=300+150+150=600\\text{ cm}^2$. Jawaban C.",
  },
  {
    no: 5, type: "pg",
    soal: "Perhatikan gambar berikut.\n\nLuas daerah yang diarsir adalah ...",
    soalSvg: "latihan-dasar-5",
    options: ["A. 60 $cm^2$", "B. 66 $cm^2$", "C. 72 $cm^2$", "D. 90 $cm^2$"],
    jawaban: "A",
    pembahasan: "Luas trapesium luar adalah $\\frac{1}{2}(6+12)\\times8=72\\ cm^2$. Bagian putih berbentuk segitiga siku-siku dengan alas $4\\ cm$ dan tinggi $6\\ cm$, sehingga luasnya $\\frac{1}{2}\\times4\\times6=12\\ cm^2$. Jadi luas daerah yang diarsir adalah $72-12=60\\ cm^2$.\n\nJawaban: A",
  },
  {
    no: 6, type: "pg",
    soal: "Perhatikan gambar di bawah!\n\nLuas daerah yang diarsir adalah ...",
    soalSvg: "latihan-dasar-6",
    options: ["A. 42 $cm^2$", "B. 56 $cm^2$", "C. 70 $cm^2$", "D. 84 $cm^2$"],
    jawaban: "A",
    pembahasan: "### Jawaban\n**A. $42\\text{ cm}^2$**\n\n### Tips dan Trik\nGunakan sifat pindah luas segitiga: jika dua segitiga memiliki alas sama panjang pada satu garis lurus dan titik puncak yang sama, luasnya sama. Segitiga arsir $CDE$ dapat dipindahkan untuk menggantikan segitiga putih $FDE$. Gabungan daerah arsir lalu sama luasnya dengan segitiga siku-siku $AFE$.\n\n### Step-by-step Penyelesaian\n1. **Identifikasi ukuran pada gambar:** $FE=7\\text{ cm}$. Tinggi $D$ dari garis $FE$ adalah $4\\text{ cm}$, tinggi $C$ adalah $4+4=8\\text{ cm}$, dan tinggi total $AF=4+4+4=12\\text{ cm}$.\n2. **Buktikan luas $\\triangle CDE$ sama dengan luas $\\triangle FDE$:** Titik $F,D,C$ segaris. Karena jarak tegak lurus $D$ dan $C$ dari garis $FE$ berturut-turut $4\\text{ cm}$ dan $8\\text{ cm}$, $D$ adalah titik tengah $FC$, sehingga $FD=DC$. Kedua segitiga memiliki alas yang sama panjang pada garis $FC$ dan titik puncak yang sama, yaitu $E$. Jadi, luas $\\triangle CDE=\\text{luas }\\triangle FDE$.\n3. **Sederhanakan luas daerah arsir:** Karena $D$ terletak pada sisi $AE$, $\\text{luas arsir}=\\text{luas }\\triangle AFD+\\text{luas }\\triangle CDE=\\text{luas }\\triangle AFD+\\text{luas }\\triangle FDE=\\text{luas }\\triangle AFE$.\n4. **Hitung luas $\\triangle AFE$:** $\\frac12\\times FE\\times AF=\\frac12\\times7\\times12=42\\text{ cm}^2$.\n\nJadi, luas daerah yang diarsir adalah **$42\\text{ cm}^2$**, pilihan **A**.",
  },
  {
    no: 7, type: "pg",
    soal: "Perhatikan gambar persegi ABCD dan persegi panjang BEFG berikut!\n\nJika luas daerah yang tidak diarsir 68 $cm^2$, luas daerah yang diarsir adalah ...",
    soalSvg: "latihan-dasar-7",
    options: ["A. 24 $cm^2$", "B. 28 $cm^2$", "C. 30 $cm^2$", "D. 56 $cm^2$"],
    jawaban: "B",
    pembahasan: "Konsep & Trik: pakai prinsip luas arsir = luas total dikurangi luas tak diarsir. Kalau dua bangun tumpang tindih, gunakan inklusi-eksklusi.\n\nLangkah: misalkan luas persegi $=a^2$ dan luas persegi panjang $=p\\cdot l$. Luas tak diarsir $=a^2+p\\cdot l-2\\cdot\\text{arsir}=68$. Dengan ukuran pada gambar, luas arsir $=28$ cm².\n\nTips: inklusi-eksklusi $|A\\cup B|=|A|+|B|-|A\\cap B|$ berguna saat bangun tumpang tindih.\n\nKesimpulan: luas daerah yang diarsir adalah 28 cm².\n\nJawaban: B",
  },
  {
    no: 8, type: "pg",
    soal: "Sebuah taman berbentuk trapesium sama kaki dengan panjang sisi yang sejajar adalah 40 m dan 16 m, tinggi trapesium 16 m. Taman itu akan diterangi dengan lampu di pinggir taman dengan jarak tiang lampu adalah 4 m, maka banyaknya tiang yang dibutuhkan seluruhnya adalah ...",
    options: ["A. 18 tiang", "B. 20 tiang", "C. 24 tiang", "D. 28 tiang"],
    jawaban: "C",
    pembahasan: "Konsep & Trik: kaki trapesium sama kaki $=\\sqrt{\\left(\\frac{p_1-p_2}{2}\\right)^2+t^2}$. Banyak tiang pada keliling tertutup $=$ keliling $\\div$ jarak.\n\nLangkah: selisih sisi sejajar $=40-16=24$, separuh $=12$ m. Kaki $=\\sqrt{12^2+16^2}=\\sqrt{400}=20$ m. Keliling $=40+16+20+20=96$ m. Banyak tiang $=96/4=24$ tiang.\n\nTips: pada keliling tertutup, banyak tiang $=$ keliling $\\div$ jarak (tanpa $+1$).\n\nKesimpulan: banyak tiang yang dibutuhkan adalah 24 tiang.\n\nJawaban: C",
  },
  {
    no: 9, type: "pg",
    soal: "Taman berbentuk lingkaran dengan panjang diameter 14 m akan dipasangkan tiang lampu dengan jarak antar tiang 4 m. Jika biaya 1 tiang lampu Rp200.000,00, maka biaya seluruhnya untuk memasang tiang lampu tersebut adalah ...",
    options: ["A. Rp 2.200.000,00", "B. Rp 2.800.000,00", "C. Rp 3.300.000,00", "D. Rp 4.400.000,00"],
    jawaban: "A",
    pembahasan: "Konsep & Trik: keliling lingkaran $=\\pi\\cdot d$. Banyak tiang $=$ keliling $\\div$ jarak.\n\nLangkah: keliling $=\\frac{22}{7}\\cdot14=44$ m. Banyak tiang $=44/4=11$ tiang. Biaya $=11\\times200.000=2.200.000$.\n\nTips: pakai $\\pi=\\frac{22}{7}$ saat diameter kelipatan 7.\n\nKesimpulan: total biaya pemasangan tiang lampu adalah Rp2.200.000,00.\n\nJawaban: A",
  },
  {
    no: 10, type: "pg",
    soal: "Lantai ruang tamu berukuran 4,2 m × 3,6 m. Jika akan ditutup dengan keramik persegi berukuran 30 cm, maka banyaknya keramik yang diperlukan adalah ...",
    options: ["A. 150", "B. 168", "C. 180", "D. 200"],
    jawaban: "B",
    pembahasan: "Konsep & Trik: banyak keramik $=$ luas lantai $\\div$ luas keramik. Konversi satuan terlebih dahulu.\n\nLangkah: luas lantai $=4{,}2\\times3{,}6=15{,}12$ m². Luas keramik $=0{,}3\\times0{,}3=0{,}09$ m². Banyak keramik $=15{,}12/0{,}09=168$ keping.\n\nTips: konversikan semua ke satuan yang sama (meter atau cm) sebelum membagi.\n\nKesimpulan: banyaknya keramik yang diperlukan adalah 168 keping.\n\nJawaban: B",
  },
  {
    no: 11, type: "pg",
    soal: "Sebuah kolam renang berbentuk persegi panjang, mempunyai ukuran panjang 20 meter dan lebar 10 meter. Di sekeliling kolam renang bagian luar akan dibuat jalan dengan lebar 1 meter. Jika jalan akan dipasang keramik dengan biaya Rp60.000,00 setiap meter persegi, maka biaya yang diperlukan untuk pemasangan keramik adalah ...",
    options: ["A. Rp1.860.000,00", "B. Rp3.600.000,00", "C. Rp3.840.000,00", "D. Rp12.000.000,00"],
    jawaban: "C",
    pembahasan: "Konsep & Trik: luas jalan = luas (kolam + jalan) dikurangi luas kolam. Lalu kalikan dengan biaya per m².\n\nLangkah: ukuran luar (kolam + jalan) $=(20+2)\\times(10+2)=22\\times12=264$ m². Luas kolam $=20\\times10=200$ m². Luas jalan $=264-200=64$ m². Biaya $=64\\times60.000=3.840.000$.\n\nTips: lebar jalan ditambahkan ke kedua sisi (kiri & kanan, atas & bawah) sehingga totalnya $+2\\cdot$ lebar jalan.\n\nKesimpulan: biaya pemasangan keramik di jalan adalah Rp3.840.000,00.\n\nJawaban: C",
  },
];

const contohSoal: LatihanSoal[] = [
  {
    no: 1, type: "pg", soal: "Perhatikan bangun berlekuk berikut. Keliling bangun tersebut adalah ...",
    soalSvg: "contoh-segiempat-2", options: ["A. 88 cm", "B. 92 cm", "C. 96 cm", "D. 100 cm"], jawaban: "C",
    pembahasan: "Keliling bangun siku-siku berlekuk sama dengan keliling persegi panjang pembungkusnya, yaitu $2(22+26)=96$ cm.",
  },
  {
    no: 2, type: "pg", soal: "Pada gambar jajargenjang $PUVQ$ dan belah ketupat $QVST$, diketahui $PQ=22$ cm, $QV=17$ cm, dan diagonal $QS=16$ cm. Luas seluruh bangun adalah ...",
    soalSvg: "contoh-segiempat-3", options: ["A. 510 cm²", "B. 540 cm²", "C. 570 cm²", "D. 600 cm²"], jawaban: "C",
    pembahasan: "Setengah diagonal $QS$ adalah 8 cm. Setengah diagonal lainnya $=\\sqrt{17^2-8^2}=15$ cm, sehingga diagonal $RT=30$ cm. Tinggi jajargenjang juga 15 cm. Luas jajargenjang $=22\\times15=330$ cm² dan luas belah ketupat $=\\frac12\\times16\\times30=240$ cm². Jumlahnya $570$ cm².",
  },
  {
    no: 3, type: "pg", soal: "Taman berbentuk trapesium sama kaki memiliki sisi-sisi sejajar 48 m dan 24 m serta tinggi 16 m. Tiang lampu dipasang mengelilingi taman dengan jarak 4 m. Banyak tiang yang dibutuhkan adalah ...",
    options: ["A. 24 tiang", "B. 26 tiang", "C. 28 tiang", "D. 30 tiang"], jawaban: "C",
    pembahasan: "Setengah selisih sisi sejajar $=(48-24)/2=12$ m. Panjang kaki $=\\sqrt{12^2+16^2}=20$ m. Keliling taman $=48+24+20+20=112$ m, sehingga banyak tiang $=112/4=28$.",
  },
  {
    no: 4, type: "pg", soal: "Taman berbentuk lingkaran berdiameter 28 m dipasangi tiang dengan jarak 4 m. Jika harga satu tiang Rp300.000,00, biaya seluruh tiang adalah ...",
    options: ["A. Rp5.400.000,00", "B. Rp6.000.000,00", "C. Rp6.600.000,00", "D. Rp7.200.000,00"], jawaban: "C",
    pembahasan: "Keliling taman $=\\frac{22}{7}\\times28=88$ m. Banyak tiang $=88/4=22$. Biaya seluruh tiang $=22\\times Rp300.000=Rp6.600.000,00$.",
  },
  {
    no: 5, type: "pg", soal: "Lantai berukuran 4,8 m × 4,2 m akan dipasangi keramik persegi dengan sisi 30 cm. Banyak keramik yang diperlukan adalah ...",
    options: ["A. 196", "B. 210", "C. 224", "D. 240"], jawaban: "C",
    pembahasan: "Banyak keramik sepanjang lantai $=4{,}8/0{,}3=16$ dan lebarnya $=4{,}2/0{,}3=14$. Jadi diperlukan $16\\times14=224$ keramik.",
  },
  {
    no: 6, type: "pg", soal: "Kolam persegi panjang berukuran 24 m × 12 m dikelilingi jalan selebar 2 m. Jika pemasangan keramik pada jalan berbiaya Rp50.000,00 per m², total biayanya adalah ...",
    options: ["A. Rp6.000.000,00", "B. Rp7.000.000,00", "C. Rp8.000.000,00", "D. Rp9.000.000,00"], jawaban: "C",
    pembahasan: "Ukuran luar adalah $28\\times16$, luasnya 448 m². Luas kolam $=24\\times12=288$ m², maka luas jalan $=160$ m². Biaya $=160\\times Rp50.000=Rp8.000.000,00$.",
  },
  {
    no: 7, type: "pg", soal: "Trapesium luar dan kolam trapesium di dalamnya sebangun. Sisi sejajar trapesium luar adalah 18 m dan 54 m, sisi miring luarnya 30 m, sedangkan sisi miring kolam 20 m. Luas jalan di antara keduanya adalah ...",
    soalSvg: "contoh-segiempat-14", options: ["A. 420 m²", "B. 450 m²", "C. 480 m²", "D. 520 m²"], jawaban: "C",
    pembahasan: "Skala luar:kolam $=30:20=3:2$, maka sisi sejajar kolam adalah 12 m dan 36 m. Tinggi trapesium luar $=\\sqrt{30^2-18^2}=24$ m; tinggi kolam $=16$ m. Luas luar $=\\frac12(18+54)24=864$ m² dan luas kolam $=\\frac12(12+36)16=384$ m². Luas jalan $=864-384=480$ m².",
  },
  {
    no: 8, type: "pg", soal: "Pekarangan berbentuk persegi panjang berukuran 30 m × 20 m dipasangi pagar kawat sebanyak 2 lapis. Panjang kawat yang diperlukan adalah ...",
    options: ["A. 180 m", "B. 200 m", "C. 220 m", "D. 240 m"], jawaban: "B",
    pembahasan: "Keliling pekarangan $=2(30+20)=100$ m. Untuk dua lapis kawat diperlukan $2\\times100=200$ m.",
  },
  {
    no: 9, type: "pg", soal: "Keliling persegi panjang 96 cm. Jika perbandingan panjang dan lebarnya 5:3, luas persegi panjang tersebut adalah ...",
    options: ["A. 480 cm²", "B. 510 cm²", "C. 540 cm²", "D. 570 cm²"], jawaban: "C",
    pembahasan: "Misalkan panjang $5k$ dan lebar $3k$. Dari $2(5k+3k)=96$, diperoleh $k=6$. Ukurannya 30 cm × 18 cm, sehingga luasnya $540$ cm².",
  },
  {
    no: 10, type: "pg", soal: "Perhatikan daerah rumput berarsir pada gambar. Sisi miring trapesium adalah 50 cm, tinggi 40 cm, alas bawah 70 cm, dan cekungan berukuran 24 cm × 16 cm. Luas daerah rumput adalah ...",
    soalSvg: "contoh-segiempat-18", options: ["A. 1.700 cm²", "B. 1.750 cm²", "C. 1.816 cm²", "D. 1.900 cm²"], jawaban: "C",
    pembahasan: "Proyeksi mendatar sisi miring $=\\sqrt{50^2-40^2}=30$ cm, sehingga alas atas $=70-30=40$ cm. Luas trapesium $=\\frac12(40+70)40=2.200$ cm². Luas cekungan $=24\\times16=384$ cm². Luas rumput $=2.200-384=1.816$ cm².",
  },
];

const contohDiagram = (label: string, children: ReactNode, viewBox = "0 0 520 340") => (
  <svg viewBox={viewBox} role="img" aria-label={label} className="mx-auto my-2 block h-auto w-full max-w-sm rounded-lg border border-border bg-white p-3 text-slate-900">
    {children}
  </svg>
);

const contohSvgMap: Record<string, React.ReactNode> = {
  "contoh-segiempat-2": contohDiagram("Bangun berlekuk dengan ukuran keseluruhan 22 cm dan 26 cm", <>
    <path d="M70 55 H445 V285 H260 V225 H325 V145 H70 Z" fill="#e0f2fe" stroke="currentColor" strokeWidth="3" />
    <path d="M253 255 h14 M292 218 v14" fill="none" stroke="currentColor" strokeWidth="2" />
    <text x="258" y="42" textAnchor="middle">22 cm</text><text x="455" y="175">26 cm</text>
  </>),
  "contoh-segiempat-3": contohDiagram("Jajargenjang PUVQ dan belah ketupat QVST dengan diagonal tegak lurus di O", <>
    <path d="M55 250 L115 80 L285 80 L345 250 L285 420 L225 250 Z" fill="#fef08a" stroke="currentColor" strokeWidth="3" />
    <path d="M285 80 L225 250 M225 250 L345 250 M285 80 V420" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M285 238 H297 V250 H285 Z" fill="none" stroke="currentColor" strokeWidth="2" />
    <text x="38" y="265">P</text><text x="215" y="265">Q</text><text x="278" y="70">V</text><text x="352" y="265">S</text><text x="278" y="440">T</text><text x="105" y="70">U</text><text x="300" y="235">O</text>
    <text x="130" y="272">22 cm</text><text x="255" y="165" textAnchor="middle" transform="rotate(-70 255 165)">17 cm</text><text x="250" y="270">16 cm</text>
  </>, "0 0 520 470"),
  "contoh-segiempat-14": contohDiagram("Kolam trapesium sebangun di dalam trapesium luar", <>
    <path d="M125 220 L215 100 H305 L395 220 Z" fill="#e2e8f0" stroke="currentColor" strokeWidth="3" />
    <path d="M170 200 L230 120 H290 L350 200 Z" fill="#7dd3fc" stroke="currentColor" strokeWidth="2" />
    <text x="260" y="88" textAnchor="middle">18 m</text><text x="260" y="245" textAnchor="middle">54 m</text>
    <text x="118" y="188" textAnchor="middle" transform="rotate(-53 118 188)">30 m</text>
    <text x="203" y="184" textAnchor="middle" transform="rotate(-53 203 184)">20 m</text>
  </>),
  "contoh-segiempat-18": contohDiagram("Daerah rumput berbentuk trapesium dengan cekungan, seluruh ukurannya terlihat", <>
    <path d="M80 70 H105 V102 H153 V70 H160 L220 150 H80 Z" fill="#86efac" stroke="currentColor" strokeWidth="3" />
    <path d="M80 130 h10 v10 H80" fill="none" stroke="currentColor" />
    <text x="120" y="60" textAnchor="middle">40 cm</text>
    <text x="65" y="115" textAnchor="middle" transform="rotate(-90 65 115)">40 cm</text>
    <text x="183" y="114" textAnchor="middle" transform="rotate(53 183 114)">50 cm</text>
    <text x="150" y="166" textAnchor="middle">70 cm</text>
    <text x="129" y="96" textAnchor="middle">16 cm</text>
    <text x="129" y="120" textAnchor="middle">24 cm</text>
  </>, "35 45 215 130"),
};

const SegitigaSegiempatPage = () => (
  <TKAPemantapanLayout
    title="SEGITIGA DAN SEGIEMPAT"
    materiSections={materiSections}
    contohSoal={contohSoal}
    latihanDasar={[...latihanDasar, ...latihanTambahan]}
    soalSvgMap={{ ...latihanSvgMap, ...contohSvgMap }}
  />
);

export default SegitigaSegiempatPage;

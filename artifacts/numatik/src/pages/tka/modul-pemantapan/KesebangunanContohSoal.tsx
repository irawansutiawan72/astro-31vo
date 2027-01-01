import type { LatihanSoal } from "@/components/tka/TKAPemantapanLayout";

const figureClass = "mx-auto my-3 block w-full max-w-xl rounded-lg border border-border/40 bg-white p-2 text-slate-800";

const BangunPastiSebangunSvg = () => (
  <svg viewBox="0 0 560 330" role="img" aria-label="Empat pasangan bangun dalam susunan dua baris dan dua kolom untuk menguji kesebangunan" className={figureClass}>
    <g fill="#0f172a" fontSize="16" fontWeight="700" textAnchor="middle">
      <text x="140" y="27">(i)</text><text x="420" y="27">(ii)</text>
      <text x="140" y="176">(iii)</text><text x="420" y="176">(iv)</text>
    </g>
    <g fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="2.5">
      <path d="M105 59 L137 79 L105 99 L73 79 Z" />
      <path d="M171 69 L187 79 L171 89 L155 79 Z" />
    </g>
    <g fill="#ddd6fe" stroke="#6d28d9" strokeWidth="2.5">
      <rect x="365" y="51" width="56" height="56" /><rect x="441" y="65" width="28" height="28" />
    </g>
    <g fill="#bbf7d0" stroke="#15803d" strokeWidth="2.5">
      <rect x="63" y="207" width="66" height="34" /><rect x="149" y="211" width="48" height="26" />
    </g>
    <g fill="#fde68a" stroke="#b45309" strokeWidth="2.5">
      <path d="M320 241 L335 195 L383 195 L398 241 Z" />
      <path d="M408 241 L430 211 L458 211 L480 241 Z" />
    </g>
    <g fill="#0f172a" fontSize="12" textAnchor="middle">
      <text x="140" y="133">belah ketupat</text><text x="420" y="133">persegi</text>
      <text x="140" y="278">persegi panjang</text><text x="420" y="278">trapesium sama kaki</text>
    </g>
  </svg>
);

const PersegiPanjangRasioSvg = () => (
  <svg viewBox="0 0 460 180" role="img" aria-label="Empat persegi panjang dengan ukuran berbeda" className={figureClass}>
    <rect x="28" y="45" width="72" height="48" fill="#bae6fd" stroke="#0369a1" strokeWidth="2.5" />
    <rect x="132" y="33" width="84" height="56" fill="#ddd6fe" stroke="#6d28d9" strokeWidth="2.5" />
    <rect x="255" y="45" width="60" height="48" fill="#bbf7d0" stroke="#15803d" strokeWidth="2.5" />
    <rect x="350" y="36" width="80" height="64" fill="#fde68a" stroke="#b45309" strokeWidth="2.5" />
    <g fill="#0f172a" fontSize="13" textAnchor="middle">
      <text x="64" y="119">(i) 18 × 12</text><text x="174" y="119">(ii) 21 × 14</text>
      <text x="285" y="119">(iii) 15 × 12</text><text x="390" y="119">(iv) 20 × 16</text>
      <text x="230" y="157">semua ukuran dalam cm</text>
    </g>
  </svg>
);

const PersegiPanjangKecilSvg = () => (
  <svg viewBox="0 0 460 230" role="img" aria-label="Persegi panjang besar tinggi 28 cm dan persegi panjang kecil tinggi 7 cm" className={figureClass}>
    <rect x="100" y="25" width="96" height="168" rx="2" fill="#0891b2" stroke="#164e63" strokeWidth="2.5" />
    <rect x="350" y="151" width="24" height="42" rx="2" fill="#c0267b" stroke="#701a4b" strokeWidth="2.5" />
    <path d="M79 25 V193 M73 25 H85 M73 193 H85 M329 151 V193 M323 151 H335 M323 193 H335" stroke="#334155" strokeWidth="1.5" />
    <g fill="#0f172a" fontSize="14" fontWeight="700" textAnchor="middle">
      <text x="60" y="116" transform="rotate(-90 60 116)">28 cm</text>
      <text x="310" y="177" transform="rotate(-90 310 177)">7 cm</text>
    </g>
  </svg>
);

const TinggiSegitigaSikuSvg = () => (
  <svg viewBox="0 45 390 210" role="img" aria-label="Segitiga ABC siku-siku di C dengan tinggi CD 12 cm dan DB 16 cm" className={figureClass}>
    <path d="M45 190 L117 94 L245 190 Z" fill="#dbeafe" fillOpacity=".65" stroke="#1d4ed8" strokeWidth="2.5" />
    <path d="M117 94 V190" stroke="#7c3aed" strokeWidth="3" />
    <path d="M110 104 L119 111 L127 101" fill="none" stroke="#111827" strokeWidth="2" />
    <path d="M108 190 V181 H117" fill="none" stroke="#111827" strokeWidth="2" />
    <g fill="#0f172a" fontSize="14" fontWeight="700">
      <text x="31" y="206">A</text><text x="249" y="207">B</text><text x="113" y="82">C</text><text x="111" y="211">D</text>
      <text x="122" y="143" fontSize="12">12 cm</text><text x="173" y="221" fontSize="12">16 cm</text>
    </g>
  </svg>
);

const SegitigaAirMancurSvg = () => (
  <svg viewBox="0 45 420 210" role="img" aria-label="Segitiga siku-siku SPQ dengan sisi 15 cm dan 20 cm serta tinggi PR" className={figureClass}>
    <path d="M60 200 L150 80 L310 200 Z" fill="#e0e7ff" fillOpacity=".78" stroke="#4338ca" strokeWidth="2.5" />
    <path d="M150 80 V200" stroke="#0f766e" strokeWidth="3" />
    <path d="M143 90 L152 97 L160 87" fill="none" stroke="#111827" strokeWidth="2" />
    <path d="M141 200 V191 H150" fill="none" stroke="#111827" strokeWidth="2" />
    <g fill="#0f172a" fontSize="14" fontWeight="700">
      <text x="45" y="215">S</text><text x="314" y="215">Q</text><text x="148" y="67">P</text><text x="146" y="219">R</text>
      <text x="92" y="145" transform="rotate(-53 92 145)">15 cm</text>
      <text x="235" y="123" transform="rotate(37 235 123)">20 cm</text>
      <text x="104" y="225">9 cm</text><text x="231" y="225">16 cm</text>
    </g>
  </svg>
);

const TrapesiumSebangunSvg = () => (
  <svg viewBox="0 0 480 175" role="img" aria-label="Dua trapesium siku-siku sebangun dengan skala 2 banding 1" className="mx-auto my-3 block w-full max-w-3xl rounded-lg border border-border/40 bg-white p-2 text-slate-800">
    <path d="M40 75 H112 L80 99 H40 Z" fill="#bae6fd" stroke="#0369a1" strokeWidth="2.5" />
    <path d="M250 55 H394 L330 103 H250 Z" fill="#fde68a" stroke="#b45309" strokeWidth="2.5" />
    <g fill="#0f172a" fontSize="13" fontWeight="700" textAnchor="middle">
      <text x="76" y="68">18 cm</text><text x="60" y="118">10 cm</text><text x="112" y="91">10 cm</text>
      <text x="322" y="48">36 cm</text><text x="290" y="121">20 cm</text><text x="365" y="84">20 cm</text>
      <text x="76" y="145">AEFG</text><text x="322" y="148">ABCD</text>
    </g>
    <text x="205" y="91" fill="#334155" fontSize="24" textAnchor="middle">→</text>
  </svg>
);

const SegitigaSejajarSvg = () => (
  <svg viewBox="0 0 400 300" role="img" aria-label="Segitiga siku-siku ABC dengan DE sejajar BC, AE 18 cm, EC 12 cm, dan BC 25 cm" className={figureClass}>
    <path d="M65 45 L65 230 L315 230 Z" fill="#dbeafe" fillOpacity=".5" stroke="#1d4ed8" strokeWidth="2.5" />
    <path d="M65 156 H215" stroke="#1d4ed8" strokeWidth="2.5" />
    <path d="M65 230 V218 H77" fill="none" stroke="#111827" strokeWidth="2" />
    <path d="M142 156 H159 M154 151 L159 156 L154 161 M242 230 H259 M254 225 L259 230 L254 235" fill="none" stroke="#111827" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    <g fill="#0f172a" fontSize="13" fontWeight="700">
      <text x="53" y="38">A</text><text x="49" y="250">B</text><text x="320" y="250">C</text>
      <text x="48" y="151">D</text><text x="225" y="150">E</text>
      <text x="190" y="250" textAnchor="middle">BC = 25 cm</text>
      <text x="135" y="116" textAnchor="middle">18 cm</text>
      <text x="251" y="200" textAnchor="middle">12 cm</text>
    </g>
  </svg>
);

const BayanganTiangPohonSvg = () => (
  <svg viewBox="0 0 540 280" role="img" aria-label="Tiang kayu setinggi 6 meter dengan bayangan 4 meter dan pohon berdaun dengan bayangan 14 meter" className={figureClass}>
    <defs>
      <linearGradient id="bayangan-tiang-wood" x1="0" x2="1">
        <stop offset="0" stopColor="#6b4226" />
        <stop offset=".45" stopColor="#b77943" />
        <stop offset="1" stopColor="#70452b" />
      </linearGradient>
      <radialGradient id="bayangan-tiang-leaves">
        <stop offset="0" stopColor="#65a30d" />
        <stop offset="1" stopColor="#166534" />
      </radialGradient>
      <linearGradient id="bayangan-tiang-shadow" x1="0" x2="1">
        <stop offset="0" stopColor="#334155" stopOpacity=".36" />
        <stop offset="1" stopColor="#64748b" stopOpacity=".1" />
      </linearGradient>
    </defs>
    <path d="M24 228 H516" stroke="#475569" strokeWidth="2" />
    <path d="M95 226 L139 226 L132 221 L95 223 Z M345 226 L485 226 L465 219 L345 222 Z" fill="url(#bayangan-tiang-shadow)" />
    <path d="M95 162 L139 228 M345 18 L485 228" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="6 5" />
    <path d="M74 162 V228 M69 162 H79 M69 228 H79 M274 18 V228 M269 18 H279 M269 228 H279" fill="none" stroke="#475569" strokeWidth="1.5" />
    <path d="M90 162 L100 162 L103 228 L87 228 Z" fill="url(#bayangan-tiang-wood)" stroke="#57351f" strokeWidth="1.5" />
    <path d="M92 174 L100 174 M90 216 L102 216 M95 166 V225" fill="none" stroke="#e6b878" strokeOpacity=".6" strokeWidth="1" />
    <path d="M338 228 C341 190 338 154 343 120 C343 99 341 77 344 55 L351 55 C355 86 352 102 355 124 C356 161 359 194 364 228 Z" fill="url(#bayangan-tiang-wood)" stroke="#57351f" strokeWidth="1.5" />
    <path d="M349 174 C332 148 318 125 309 96 M350 151 C369 126 378 101 385 78 M348 122 C331 99 327 78 327 57" fill="none" stroke="#70452b" strokeWidth="7" strokeLinecap="round" />
    <g fill="url(#bayangan-tiang-leaves)" stroke="#14532d" strokeWidth="1">
      <circle cx="344" cy="45" r="28" /><circle cx="319" cy="67" r="25" />
      <circle cx="370" cy="68" r="27" /><circle cx="337" cy="83" r="29" />
      <circle cx="362" cy="94" r="23" /><circle cx="307" cy="91" r="20" />
      <circle cx="333" cy="28" r="20" /><circle cx="365" cy="38" r="21" />
    </g>
    <g fill="#a3e635" fillOpacity=".55">
      <circle cx="327" cy="55" r="4" /><circle cx="356" cy="62" r="5" />
      <circle cx="315" cy="82" r="4" /><circle cx="344" cy="37" r="4" />
      <circle cx="373" cy="82" r="4" /><circle cx="337" cy="99" r="4" />
    </g>
    <g fill="#0f172a" fontSize="13" fontWeight="700" textAnchor="middle">
      <text x="95" y="151">Tiang</text><text x="345" y="12">Pohon</text>
      <text x="58" y="198">6 m</text><text x="258" y="129">h</text>
      <text x="117" y="256">4 m</text><text x="415" y="256">14 m</text>
    </g>
  </svg>
);

const RuasSejajarTrapesiumSvg = () => (
  <svg viewBox="0 0 380 280" role="img" aria-label="Trapesium dengan ED 8 cm, AB 26 cm, DC 4 cm, CB 8 cm, dan ruas FC sejajar terhadap kedua alas" className={figureClass}>
    <path d="M110 46 H190 L300 230 H40 Z" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.5" />
    <path d="M87 107 H227" stroke="#0369a1" strokeWidth="2.5" />
    <path d="M166 46 H177 M173 42 L177 46 L173 50 M145 107 H156 M152 103 L156 107 L152 111 M168 230 H179 M175 226 L179 230 L175 234" fill="none" stroke="#111827" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    <g fill="#0f172a" fontSize="13" fontWeight="700">
      <text x="96" y="42">E</text><text x="194" y="42">D</text><text x="27" y="246">A</text><text x="305" y="246">B</text>
      <text x="73" y="112">F</text><text x="234" y="112">C</text>
      <text x="140" y="37">8 cm</text>
      <text x="223" y="70">4 cm</text><text x="279" y="163">8 cm</text>
      <text x="170" y="255" textAnchor="middle">AB = 26 cm</text>
      <text x="157" y="130" textAnchor="middle">FC = ?</text>
    </g>
  </svg>
);

const FotoKartonSebangunSvg = () => (
  <svg viewBox="0 0 360 300" role="img" aria-label="Foto lanskap pegunungan, danau, dan bukit berukuran 6 cm kali 9 cm pada karton 12 cm kali 18 cm" className={figureClass}>
    <defs>
      <linearGradient id="foto-karton-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7dd3fc" />
        <stop offset="1" stopColor="#dbeafe" />
      </linearGradient>
      <linearGradient id="foto-karton-lake" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#38bdf8" />
        <stop offset="1" stopColor="#0e7490" />
      </linearGradient>
      <clipPath id="foto-karton-clip">
        <rect x="140" y="70" width="80" height="120" />
      </clipPath>
    </defs>
    <rect x="100" y="30" width="160" height="240" rx="3" fill="#facc15" stroke="#92400e" strokeWidth="2.5" />
    <g clipPath="url(#foto-karton-clip)">
      <rect x="140" y="70" width="80" height="120" fill="url(#foto-karton-sky)" />
      <circle cx="199" cy="91" r="10" fill="#fde68a" />
      <path d="M134 145 L159 106 L178 132 L194 112 L226 150 V190 H134 Z" fill="#64748b" />
      <path d="M151 119 L159 106 L168 119 L161 116 L157 121 Z M188 120 L194 112 L202 123 L195 119 L191 124 Z" fill="#f8fafc" />
      <path d="M136 143 Q154 132 171 143 T206 140 L224 146 V164 H136 Z" fill="#65a30d" />
      <path d="M136 154 Q157 145 173 155 T206 152 L224 158 V190 H136 Z" fill="url(#foto-karton-lake)" />
      <path d="M138 172 Q155 166 170 172 M181 179 Q197 174 215 180" fill="none" stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" />
      <path d="M136 179 Q154 168 171 178 T206 175 L224 181 V190 H136 Z" fill="#15803d" />
      <path d="M147 185 l3-7 3 7 M151 185 l3-5 3 5 M204 185 l3-8 3 8" fill="#fef08a" />
    </g>
    <rect x="140" y="70" width="80" height="120" fill="none" stroke="#0e7490" strokeWidth="2.5" />
    <path d="M101 70 H139 M221 70 H259 M101 190 H139 M221 190 H259 M140 31 V69 M220 31 V69 M140 191 V269 M220 191 V269" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
    <path d="M80 30 V270 M75 30 H85 M75 270 H85" stroke="#334155" strokeWidth="1.5" />
    <g fill="#0f172a" fontSize="12" fontWeight="700" textAnchor="middle">
      <text x="180" y="20">Karton 12 cm × 18 cm</text>
      <text x="121" y="56">3 cm</text><text x="239" y="56">3 cm</text>
      <text x="121" y="140" transform="rotate(-90 121 140)">3 cm</text>
      <text x="239" y="140" transform="rotate(-90 239 140)">3 cm</text>
      <text x="210" y="235">x</text>
    </g>
  </svg>
);

export const contohSoalKesebangunan: LatihanSoal[] = [
  {
    no: 1,
    type: "pgk",
    soal: "Perhatikan gambar bangun-bangun berikut. Pilih bangun-bangun yang pasti sebangun.",
    gambar: <BangunPastiSebangunSvg />,
    pernyataan: ["Bangun (i)", "Bangun (ii)", "Bangun (iii)", "Bangun (iv)"],
    jawabanPGK: [0, 1],
    jawaban: "Bangun (i) dan (ii).",
    diagramTight: true,
    pembahasan: "Belah ketupat pada gambar memiliki bentuk dan sudut bersesuaian yang sama, hanya ukurannya berbeda, sehingga keduanya sebangun. Semua persegi juga sebangun. Persegi panjang dan trapesium sama kaki belum tentu sebangun hanya karena jenis bangunnya sama; sisi dan sudut bersesuaian harus sebanding.\n\nJadi, bangun yang pasti sebangun adalah (i) dan (ii).",
  },
  {
    no: 2,
    type: "pgk",
    soal: "Diberikan empat persegi panjang dengan ukuran: (i) 18 cm × 12 cm, (ii) 21 cm × 14 cm, (iii) 15 cm × 12 cm, dan (iv) 20 cm × 16 cm. Pilih semua pasangan persegi panjang yang sebangun.",
    gambar: <PersegiPanjangRasioSvg />,
    pernyataan: [
      "Persegi panjang (i) dan (ii) sebangun.",
      "Persegi panjang (ii) dan (iii) sebangun.",
      "Persegi panjang (iii) dan (iv) sebangun.",
      "Persegi panjang (i) dan (iv) sebangun.",
    ],
    jawabanPGK: [0, 2],
    jawaban: "Pasangan (i)–(ii) dan (iii)–(iv).",
    pembahasan: "Rasio sisi panjang terhadap sisi pendek:\n\n• (i): $18:12=3:2$.\n• (ii): $21:14=3:2$.\n• (iii): $15:12=5:4$.\n• (iv): $20:16=5:4$.\n\nJadi, pasangan (i)–(ii) dan (iii)–(iv) sebangun.",
  },
  {
    no: 5,
    displayNo: 3,
    type: "pg",
    soal: "Perhatikan dua persegi panjang berikut. Kedua persegi panjang sebangun. Luas persegi panjang yang lebih besar adalah 448 cm². Berapakah keliling persegi panjang yang lebih kecil?",
    gambar: <PersegiPanjangKecilSvg />,
    options: ["A. 18 cm", "B. 20 cm", "C. 22 cm", "D. 24 cm"],
    jawaban: "C",
    diagramTight: true,
    pembahasan: "Tinggi persegi panjang besar dan kecil berturut-turut 28 cm dan 7 cm, jadi faktor skalanya $4:1$. Lebar persegi panjang besar adalah $448\\div28=16$ cm, sehingga lebar yang kecil $16\\div4=4$ cm.\n\nKeliling persegi panjang kecil $=2(7+4)=22$ cm. Jawaban C.",
  },
  {
    no: 6,
    displayNo: 4,
    type: "pgk",
    soal: "Perhatikan segitiga ABC siku-siku di C. Garis CD tegak lurus AB. Pada gambar, CD = 12 cm dan DB = 16 cm. Pilih semua pernyataan yang benar.",
    gambar: <TinggiSegitigaSikuSvg />,
    pernyataan: [
      "Panjang AD adalah 9 cm.",
      "Panjang AB adalah 25 cm.",
      "Panjang AC adalah 15 cm.",
      "Panjang BC adalah 20 cm.",
    ],
    jawabanPGK: [0, 1, 2, 3],
    jawaban: "Keempat pernyataan benar.",
    pembahasan: "Dari $CD^2=AD\\times DB$, diperoleh $AD=12^2\\div16=9$ cm. Jadi $AB=AD+DB=9+16=25$ cm.\n\nSelanjutnya, $AC^2=AB\\times AD=25\\times9=225$, sehingga $AC=15$ cm. $BC^2=AB\\times DB=25\\times16=400$, sehingga $BC=20$ cm. Semua pernyataan benar.",
  },
  {
    no: 7,
    displayNo: 5,
    type: "pgkbs",
    soal: "Pada segitiga siku-siku SPQ, PR tegak lurus SQ. Tentukan Benar atau Salah untuk setiap pernyataan berikut.",
    gambar: <SegitigaAirMancurSvg />,
    pernyataan: [
      "Panjang QR adalah 16 cm.",
      "Panjang SR adalah 9 cm.",
      "Panjang PR adalah 13 cm.",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Segitiga SPQ memiliki sisi siku-siku 15 cm dan 20 cm, sehingga $SQ=\\sqrt{15^2+20^2}=25$ cm. Dengan rumus tinggi pada hipotenusa, $QR=PQ^2/SQ=400/25=16$ cm dan $SR=SP^2/SQ=225/25=9$ cm.\n\n$PR=\\sqrt{SR\\times QR}=\\sqrt{9\\times16}=12$ cm, bukan 13 cm. Jadi jawabannya Benar, Benar, Salah.",
  },
  {
    no: 8,
    displayNo: 6,
    type: "pgkbs",
    soal: "Bangun ABCD dan AEFG sebangun seperti pada gambar. Tentukan Benar atau Salah untuk setiap pernyataan berikut.",
    gambar: <TrapesiumSebangunSvg />,
    pernyataan: [
      "Skala panjang bangun ABCD terhadap AEFG adalah 2 : 1.",
      "Luas trapesium AEFG adalah 84 cm².",
      "Luas trapesium ABCD adalah 340 cm².",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Sisi miring bersesuaian adalah 20 cm dan 10 cm, jadi skala ABCD terhadap AEFG adalah $2:1$. Tinggi trapesium kecil diperoleh dari segitiga siku-siku dengan selisih alas $18-10=8$ cm dan sisi miring 10 cm, sehingga tingginya $\\sqrt{10^2-8^2}=6$ cm.\n\nLuas AEFG $=\\frac12(18+10)(6)=84$ cm². Luas ABCD membesar dengan faktor $2^2$, yaitu $4(84)=336$ cm², bukan 340 cm².",
  },
  {
    no: 9,
    displayNo: 7,
    type: "pgkbs",
    soal: "Pada gambar, DE sejajar BC, AE = 18 cm, EC = 12 cm, dan BC = 25 cm. Tentukan Benar atau Salah untuk setiap pernyataan berikut.",
    gambar: <SegitigaSejajarSvg />,
    pernyataan: [
      "Panjang DE adalah 15 cm.",
      "Perbandingan DE : BC adalah 4 : 5.",
      "Panjang AB adalah $5\\sqrt{11}$ cm.",
    ],
    jawabanBS: ["B", "S", "B"],
    pembahasan: "$AC=AE+EC=18+12=30$ cm. Karena $DE\\parallel BC$, diperoleh $DE/BC=AE/AC=18/30=3/5$, sehingga $DE=15$ cm. Jadi $DE:BC=3:5$, bukan $4:5$.\n\nSegitiga ABC siku-siku di B. Maka $AB^2=AC^2-BC^2=30^2-25^2=275$, sehingga $AB=5\\sqrt{11}$ cm. Jawaban: Benar, Salah, Benar.",
  },
  {
    no: 12,
    displayNo: 8,
    type: "pg",
    soal: "Sebuah tiang yang tingginya 6 m memiliki bayangan 400 cm. Pada saat yang sama bayangan sebuah pohon 14 m. Tinggi pohon tersebut adalah ....",
    gambar: <BayanganTiangPohonSvg />,
    options: ["A. 18 m", "B. 20 m", "C. 21 m", "D. 24 m"],
    jawaban: "C",
    pembahasan: "Ubah panjang bayangan tiang: $400$ cm $=4$ m. Karena sinar matahari membentuk segitiga-segitiga sebangun, $6/4=h/14$. Maka $h=6\\times14/4=21$ m. Jawaban C.",
  },
  {
    no: 14,
    displayNo: 9,
    type: "pg",
    soal: "Pada gambar, diketahui ED = 8 cm, AB = 26 cm, DC = 4 cm, dan CB = 8 cm. Panjang FC adalah ....",
    gambar: <RuasSejajarTrapesiumSvg />,
    options: ["A. 12 cm", "B. 14 cm", "C. 16 cm", "D. 18 cm"],
    jawaban: "B",
    pembahasan: "Panjang sisi miring DB adalah $DC+CB=4+8=12$ cm. Karena FC sejajar dengan kedua alas, panjang ruas sejajar berubah sebanding dari ED ke AB.\n\n$FC=ED+\\frac{DC}{DB}(AB-ED)=8+\\frac{4}{12}(26-8)=8+6=14$ cm. Jawaban B.",
  },
  {
    no: 15,
    displayNo: 10,
    type: "pgk",
    soal: "Foto ditempel pada karton berukuran 12 cm × 18 cm. Sisa karton di kiri, kanan, dan atas foto masing-masing 3 cm. Jika foto dan karton sebangun, pilih semua pernyataan yang benar.",
    gambar: <FotoKartonSebangunSvg />,
    pernyataan: [
      "Lebar foto adalah 6 cm.",
      "Panjang foto adalah 9 cm.",
      "Sisa karton di bawah foto adalah 6 cm.",
      "Luas foto adalah 48 cm².",
    ],
    jawabanPGK: [0, 1, 2],
    jawaban: "Pernyataan (1), (2), dan (3) benar.",
    pembahasan: "Lebar foto $=12-3-3=6$ cm. Karena foto sebangun dengan karton, panjang foto $=18\\times6/12=9$ cm. Sisa bawah $=18-3-9=6$ cm.\n\nLuas foto $=6\\times9=54$ cm², bukan 48 cm². Jawaban: pernyataan (1), (2), dan (3).",
  },
];

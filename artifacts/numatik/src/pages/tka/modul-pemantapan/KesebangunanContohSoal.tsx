import type { LatihanSoal } from "@/components/tka/TKAPemantapanLayout";

const figureClass = "mx-auto my-3 block w-full max-w-xl rounded-lg border border-border/40 bg-white p-2 text-slate-800";

const BangunPastiSebangunSvg = () => (
  <svg viewBox="0 0 560 250" role="img" aria-label="Empat pasangan bangun untuk menguji kesebangunan" className={figureClass}>
    <g fill="#0f172a" fontSize="16" fontWeight="700" textAnchor="middle">
      <text x="70" y="24">(i)</text><text x="210" y="24">(ii)</text>
      <text x="350" y="24">(iii)</text><text x="490" y="24">(iv)</text>
    </g>
    <g fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="2.5">
      <circle cx="48" cy="82" r="28" /><circle cx="103" cy="82" r="17" />
      <rect x="174" y="52" width="56" height="56" /><rect x="245" y="66" width="28" height="28" />
      <rect x="308" y="58" width="66" height="34" /><rect x="390" y="61" width="48" height="30" />
    </g>
    <g fill="#fde68a" stroke="#b45309" strokeWidth="2.5">
      <path d="M463 112 L463 54 L519 54 L540 112 Z" />
      <path d="M463 208 L463 155 L508 155 L540 208 Z" />
    </g>
    <g fill="#0f172a" fontSize="12" textAnchor="middle">
      <text x="70" y="139">lingkaran</text><text x="223" y="139">persegi</text>
      <text x="372" y="139">persegi panjang</text><text x="500" y="229">trapesium</text>
    </g>
  </svg>
);

const PersegiPanjangRasioSvg = () => (
  <svg viewBox="0 0 460 180" role="img" aria-label="Empat persegi panjang dengan ukuran berbeda" className={figureClass}>
    <g fill="#bae6fd" stroke="#0369a1" strokeWidth="2.5">
      <rect x="28" y="45" width="72" height="48" />
      <rect x="132" y="33" width="84" height="56" />
      <rect x="255" y="45" width="60" height="48" />
      <rect x="350" y="36" width="80" height="64" />
    </g>
    <g fill="#0f172a" fontSize="13" textAnchor="middle">
      <text x="64" y="119">(i) 18 × 12</text><text x="174" y="119">(ii) 21 × 14</text>
      <text x="285" y="119">(iii) 15 × 12</text><text x="390" y="119">(iv) 20 × 16</text>
      <text x="230" y="157">semua ukuran dalam cm</text>
    </g>
  </svg>
);

const SegitigaKongruenSvg = () => (
  <svg viewBox="0 0 400 240" role="img" aria-label="Dua segitiga kongruen dengan sisi dan sudut bersesuaian sama" className={figureClass}>
    <path d="M50 35 L260 125 L200 185 Z" fill="#bfdbfe" fillOpacity=".8" stroke="#1d4ed8" strokeWidth="2.5" />
    <path d="M350 35 L140 125 L200 185 Z" fill="#fed7aa" fillOpacity=".76" stroke="#c2410c" strokeWidth="2.5" />
    <path d="M250 115 l9 8 M141 115 l-9 8" stroke="#111827" strokeWidth="2.5" />
    <path d="M241 126 Q248 132 253 138 M159 126 Q152 132 147 138" fill="none" stroke="#111827" strokeWidth="2" />
    <g fill="#111827" fontSize="15" fontWeight="700">
      <text x="34" y="31">A</text><text x="264" y="122">C</text><text x="202" y="207">B</text>
      <text x="355" y="31">D</text><text x="119" y="122">E</text>
    </g>
  </svg>
);

const SegitigaKongruenAASSvg = () => (
  <svg viewBox="0 0 400 250" role="img" aria-label="Dua segitiga dengan sudut siku-siku, sudut B sama, dan sisi AD sama dengan CE" className={figureClass}>
    <path d="M320 220 L215 159 L180 220 Z" fill="#bfdbfe" fillOpacity=".8" stroke="#1d4ed8" strokeWidth="2.5" />
    <path d="M250 99 L250 220 L180 220 Z" fill="#fed7aa" fillOpacity=".75" stroke="#c2410c" strokeWidth="2.5" />
    <path d="M209 166 L216 171 L221 164 M247 208 L255 208 L255 216" fill="none" stroke="#111827" strokeWidth="2" />
    <path d="M191 214 Q197 207 204 210 M195 220 Q199 213 206 216" fill="none" stroke="#111827" strokeWidth="2" />
    <path d="M285 180 H294 M247 176 H256" stroke="#111827" strokeWidth="2.5" />
    <g fill="#111827" fontSize="15" fontWeight="700">
      <text x="325" y="222">A</text><text x="202" y="154">D</text><text x="165" y="224">B</text>
      <text x="253" y="91">C</text><text x="255" y="224">E</text>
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
      <text x="148" y="216">lebih besar</text><text x="362" y="216">lebih kecil</text>
    </g>
  </svg>
);

const TinggiSegitigaSikuSvg = () => (
  <svg viewBox="0 0 390 260" role="img" aria-label="Segitiga ABC siku-siku di C dengan tinggi CD 12 cm dan DB 16 cm" className={figureClass}>
    <path d="M45 190 L117 94 L245 190 Z" fill="#dbeafe" fillOpacity=".65" stroke="#1d4ed8" strokeWidth="2.5" />
    <path d="M117 94 V190" stroke="#7c3aed" strokeWidth="3" />
    <path d="M108 190 V181 H117" fill="none" stroke="#111827" strokeWidth="2" />
    <path d="M111 176 l12 8" stroke="#111827" strokeWidth="2" />
    <g fill="#0f172a" fontSize="14" fontWeight="700">
      <text x="31" y="206">A</text><text x="249" y="207">B</text><text x="113" y="82">C</text><text x="111" y="209">D</text>
      <text x="128" y="143">CD = 12 cm</text><text x="173" y="211">DB = 16 cm</text>
    </g>
  </svg>
);

const SegitigaAirMancurSvg = () => (
  <svg viewBox="0 0 420 260" role="img" aria-label="Segitiga siku-siku SPQ dengan sisi 15 cm dan 20 cm serta tinggi PR" className={figureClass}>
    <path d="M60 200 L150 80 L310 200 Z" fill="#e0e7ff" fillOpacity=".78" stroke="#4338ca" strokeWidth="2.5" />
    <path d="M150 80 V200" stroke="#0f766e" strokeWidth="3" />
    <path d="M141 200 V191 H150" fill="none" stroke="#111827" strokeWidth="2" />
    <path d="M147 185 l12 8" stroke="#111827" strokeWidth="2" />
    <g fill="#0f172a" fontSize="14" fontWeight="700">
      <text x="45" y="215">S</text><text x="314" y="215">Q</text><text x="148" y="67">P</text><text x="146" y="219">R</text>
      <text x="82" y="142">15 cm</text><text x="230" y="216">20 cm</text>
      <text x="82" y="241">SR = 9 cm</text><text x="241" y="241">RQ = 16 cm</text>
      <text x="161" y="145">PR</text>
    </g>
  </svg>
);

const TrapesiumSebangunSvg = () => (
  <svg viewBox="0 0 480 260" role="img" aria-label="Dua trapesium siku-siku sebangun dengan skala 2 banding 1" className={figureClass}>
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
  <svg viewBox="0 0 400 280" role="img" aria-label="Segitiga siku-siku ABC dengan DE sejajar BC" className={figureClass}>
    <path d="M65 45 L65 230 L315 230 Z" fill="#dbeafe" fillOpacity=".5" stroke="#1d4ed8" strokeWidth="2.5" />
    <path d="M65 156 H215" stroke="#ea580c" strokeWidth="3" />
    <path d="M65 230 V218 H77" fill="none" stroke="#111827" strokeWidth="2" />
    <path d="M136 152 l8 8 M286 226 l8 8" stroke="#111827" strokeWidth="2" />
    <g fill="#0f172a" fontSize="13" fontWeight="700">
      <text x="53" y="38">A</text><text x="49" y="250">B</text><text x="320" y="250">C</text>
      <text x="49" y="163">D</text><text x="218" y="163">E</text>
      <text x="227" y="219">BC = 25 cm</text><text x="93" y="106">AE = 18 cm</text>
      <text x="93" y="194">EC = 12 cm</text><text x="126" y="149">DE</text>
    </g>
  </svg>
);

const SegitigaBerlawananSebangunSvg = () => (
  <svg viewBox="0 0 400 270" role="img" aria-label="Dua segitiga sebangun dengan sisi sejajar AB dan DE" className={figureClass}>
    <path d="M120 55 L280 55 L320 225 L80 225 Z" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.5" />
    <path d="M120 55 L280 55 M80 225 L320 225 M120 55 L320 225 M280 55 L80 225" fill="none" stroke="#2563eb" strokeWidth="2.5" />
    <path d="M194 132 l12 1 M194 139 l12 1" stroke="#111827" strokeWidth="2" />
    <g fill="#0f172a" fontSize="14" fontWeight="700">
      <text x="108" y="48">A</text><text x="284" y="48">B</text><text x="68" y="246">D</text><text x="325" y="246">E</text>
      <text x="195" y="132">C</text>
      <text x="200" y="43" textAnchor="middle">AB = 10 cm</text>
      <text x="200" y="254" textAnchor="middle">DE = 15 cm</text>
      <text x="207" y="116" transform="rotate(40 207 116)">AE = 20 cm</text>
    </g>
  </svg>
);

const TrapesiumDiarsirSvg = () => (
  <svg viewBox="0 0 560 190" role="img" aria-label="Dua trapesium sama kaki sebangun dan daerah di antara keduanya" className={figureClass}>
    <path d="M270 45 H486 L438 81 H318 Z" fill="#fde68a" stroke="#b45309" strokeWidth="2.5" />
    <path d="M40 60 H148 L124 78 H64 Z" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="2.5" />
    <path d="M40 60 L270 45 M148 60 L486 45 M64 78 L318 81 M124 78 L438 81" stroke="#475569" strokeWidth="1.5" strokeDasharray="5 5" />
    <g fill="#0f172a" fontSize="13" fontWeight="700" textAnchor="middle">
      <text x="94" y="52">EF = 18 cm</text><text x="94" y="99">HG = 10 cm</text>
      <text x="151" y="73">EH = 5 cm</text>
      <text x="378" y="36">AB = 36 cm</text><text x="378" y="103">DC = 20 cm</text>
      <text x="464" y="70">AD = 10 cm</text>
    </g>
    <text x="213" y="71" fill="#334155" fontSize="24" textAnchor="middle">→</text>
  </svg>
);

const BayanganTiangPohonSvg = () => (
  <svg viewBox="0 0 500 260" role="img" aria-label="Tiang 6 meter berbayang 4 meter dan pohon berbayang 14 meter" className={figureClass}>
    <path d="M25 210 H475" stroke="#475569" strokeWidth="2" />
    <path d="M90 90 V210 M90 210 H170 M320 50 V210 M320 210 H460" stroke="#334155" strokeWidth="4" />
    <path d="M90 90 L170 210 M320 50 L460 210" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="7 5" />
    <path d="M84 90 V210 M79 90 H89 M79 210 H89 M90 222 H170 M90 217 V227 M170 217 V227 M320 222 H460 M320 217 V227 M460 217 V227" stroke="#475569" strokeWidth="1.5" />
    <g fill="#0f172a" fontSize="13" fontWeight="700" textAnchor="middle">
      <text x="61" y="155">6 m</text><text x="130" y="247">4 m</text>
      <text x="350" y="247">14 m</text><text x="320" y="40">Pohon</text><text x="90" y="78">Tiang</text>
      <text x="305" y="130">h</text>
    </g>
  </svg>
);

const PersegiGarisPTSvg = () => (
  <svg viewBox="0 0 360 200" role="img" aria-label="Persegi PQRS sisi 12 cm dengan UQ 3 cm dan garis PT melalui U" className={figureClass}>
    <rect x="95" y="35" width="48" height="48" fill="#dcfce7" stroke="#15803d" strokeWidth="2.5" />
    <path d="M95 35 L287 83" stroke="#7c3aed" strokeWidth="2.5" />
    <path d="M95 35 L143 47 M143 35 V47" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 3" />
    <path d="M143 35 V83" stroke="#ea580c" strokeWidth="3" />
    <g fill="#0f172a" fontSize="13" fontWeight="700">
      <text x="83" y="31">P</text><text x="147" y="31">Q</text><text x="147" y="98">R</text><text x="83" y="98">S</text>
      <text x="147" y="61">U</text><text x="292" y="87">T</text>
      <text x="118" y="29" textAnchor="middle">12 cm</text><text x="148" y="45">3 cm</text>
      <text x="215" y="68">PT</text>
    </g>
  </svg>
);

const RuasSejajarTrapesiumSvg = () => (
  <svg viewBox="0 0 380 280" role="img" aria-label="Trapesium dengan ruas FC sejajar terhadap kedua alas" className={figureClass}>
    <path d="M110 46 H190 L300 230 H40 Z" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.5" />
    <path d="M87 107 H227" stroke="#ea580c" strokeWidth="3" />
    <path d="M123 42 l8 8 M269 225 l8 8" stroke="#111827" strokeWidth="2" />
    <g fill="#0f172a" fontSize="13" fontWeight="700">
      <text x="96" y="42">E</text><text x="194" y="42">D</text><text x="27" y="246">A</text><text x="305" y="246">B</text>
      <text x="77" y="107">F</text><text x="231" y="107">C</text>
      <text x="147" y="39">ED = 8 cm</text><text x="170" y="249">AB = 26 cm</text>
      <text x="216" y="82">DC = 4 cm</text><text x="269" y="177">CB = 8 cm</text>
      <text x="158" y="101">FC = ?</text>
    </g>
  </svg>
);

const FotoKartonSebangunSvg = () => (
  <svg viewBox="0 0 360 300" role="img" aria-label="Foto 6 cm kali 9 cm pada karton 12 cm kali 18 cm" className={figureClass}>
    <rect x="100" y="30" width="160" height="240" rx="3" fill="#facc15" stroke="#92400e" strokeWidth="2.5" />
    <rect x="140" y="70" width="80" height="120" fill="#67e8f9" stroke="#0e7490" strokeWidth="2.5" />
    <text x="180" y="135" fill="#164e63" fontSize="17" fontWeight="700" textAnchor="middle">FOTO</text>
    <path d="M100 282 H260 M100 277 V287 M260 277 V287 M80 30 V270 M75 30 H85 M75 270 H85" stroke="#334155" strokeWidth="1.5" />
    <g fill="#0f172a" fontSize="12" fontWeight="700" textAnchor="middle">
      <text x="180" y="20">Karton 12 cm × 18 cm</text>
      <text x="180" y="298">bawah = x</text><text x="121" y="56">3 cm</text>
      <text x="121" y="140" transform="rotate(-90 121 140)">3 cm</text>
      <text x="239" y="140" transform="rotate(-90 239 140)">3 cm</text>
    </g>
  </svg>
);

const FotoKartonLuasBawahSvg = () => (
  <svg viewBox="0 0 380 310" role="img" aria-label="Foto pada karton 24 cm kali 30 cm dengan margin 3 cm di kiri, kanan, dan atas" className={figureClass}>
    <rect x="100" y="35" width="144" height="180" fill="#facc15" stroke="#92400e" strokeWidth="2.5" />
    <rect x="100" y="188" width="144" height="27" fill="#fb923c" />
    <rect x="118" y="53" width="108" height="135" fill="#67e8f9" stroke="#0e7490" strokeWidth="2.5" />
    <text x="172" y="125" fill="#164e63" fontSize="17" fontWeight="700" textAnchor="middle">FOTO</text>
    <g fill="#0f172a" fontSize="12" fontWeight="700" textAnchor="middle">
      <text x="172" y="25">Karton 24 cm × 30 cm</text>
      <text x="109" y="126" transform="rotate(-90 109 126)">3 cm</text>
      <text x="235" y="126" transform="rotate(-90 235 126)">3 cm</text>
      <text x="172" y="50">3 cm</text>
      <text x="172" y="238">bagian bawah</text>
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
    pembahasan: "Semua lingkaran sebangun karena bentuknya sama, demikian juga semua persegi. Dua persegi panjang atau trapesium belum tentu sebangun hanya karena jenis bangunnya sama; ukuran sisi bersesuaian dan sudut-sudutnya juga harus sebanding.\n\nJadi, bangun yang pasti sebangun adalah (i) dan (ii).",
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
    no: 3,
    type: "pg",
    soal: "$\\triangle$ ABC kongruen dengan $\\triangle$ DBE karena memenuhi syarat ...",
    gambar: <SegitigaKongruenSvg />,
    options: ["A. Sisi, sisi, sisi", "B. Sisi, sudut, sisi", "C. Sudut, sisi, sudut", "D. Sudut, sudut, sudut"],
    jawaban: "C",
    pembahasan: "Pada gambar, $BC=BE$ dan sudut di $C$ sama besar dengan sudut di $E$. Sudut di $B$ merupakan sudut bertolak belakang sehingga sama besar. Sisi $BC$ dan $BE$ terletak di antara kedua sudut tersebut.\n\nJadi, syarat kongruensi yang digunakan adalah Sudut–Sisi–Sudut (ASA), pilihan C.",
  },
  {
    no: 4,
    type: "pg",
    soal: "Segitiga ADB kongruen dengan segitiga CEB. Jika panjang AD = CE, syarat kekongruenan yang digunakan adalah ....",
    gambar: <SegitigaKongruenAASSvg />,
    options: ["A. Sisi, sisi, sudut", "B. Sisi, sudut, sisi", "C. Sudut, sisi, sudut", "D. Sisi, sudut, sudut"],
    jawaban: "D",
    pembahasan: "Sudut $ADB$ dan $CEB$ sama-sama siku-siku. Sudut di $B$ sama besar, dan diketahui $AD=CE$. Sisi yang diketahui sama bukan sisi di antara kedua sudut tersebut.\n\nMaka syarat yang digunakan adalah Sisi–Sudut–Sudut (AAS), pilihan D.",
  },
  {
    no: 5,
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
    no: 10,
    type: "pgkbs",
    soal: "Diketahui AB = 10 cm, DE = 15 cm, dan AE = 20 cm pada gambar. Tentukan Benar atau Salah untuk setiap pernyataan berikut.",
    gambar: <SegitigaBerlawananSebangunSvg />,
    pernyataan: [
      "Panjang CE adalah 12 cm.",
      "Panjang AC adalah 8 cm.",
      "Perbandingan AC : CE adalah 3 : 2.",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Karena $AB\\parallel DE$, segitiga CAB dan CED sebangun. Perbandingan sisi bersesuaian $AB:DE=10:15=2:3$, sehingga $AC:CE=2:3$.\n\nJumlah $AE=AC+CE=20$ cm terdiri atas 5 bagian, jadi satu bagian 4 cm. Maka $AC=8$ cm dan $CE=12$ cm. Rasio yang benar $2:3$, bukan $3:2$.",
  },
  {
    no: 11,
    type: "pgk",
    soal: "ABCD dan EFGH adalah trapesium sama kaki yang sebangun. Diketahui EF = 18 cm, HG = 10 cm, EH = 5 cm, dan DC = 20 cm. Pilih semua pernyataan yang benar.",
    gambar: <TrapesiumDiarsirSvg />,
    pernyataan: [
      "Perbandingan ukuran sisi trapesium ABCD terhadap EFGH adalah 2 : 1.",
      "Panjang AB adalah 36 cm.",
      "Tinggi trapesium EFGH adalah 3 cm.",
      "Luas daerah yang diarsir adalah 130 cm².",
    ],
    jawabanPGK: [0, 1, 2],
    jawaban: "Pernyataan (1), (2), dan (3) benar.",
    pembahasan: "Skala ABCD terhadap EFGH adalah $DC:HG=20:10=2:1$. Jadi $AB=2(18)=36$ cm.\n\nUntuk tinggi EFGH, setengah selisih alas adalah $(18-10)/2=4$ cm. Dengan sisi miring 5 cm, tingginya $\\sqrt{5^2-4^2}=3$ cm. Luas EFGH $=\\frac12(18+10)(3)=42$ cm², sedangkan luas ABCD $=4(42)=168$ cm². Luas arsiran $=168-42=126$ cm², bukan 130 cm².",
  },
  {
    no: 12,
    type: "pg",
    soal: "Sebuah tiang yang tingginya 6 m memiliki bayangan 400 cm. Pada saat yang sama bayangan sebuah pohon 14 m. Tinggi pohon tersebut adalah ....",
    gambar: <BayanganTiangPohonSvg />,
    options: ["A. 18 m", "B. 20 m", "C. 21 m", "D. 24 m"],
    jawaban: "C",
    pembahasan: "Ubah panjang bayangan tiang: $400$ cm $=4$ m. Karena sinar matahari membentuk segitiga-segitiga sebangun, $6/4=h/14$. Maka $h=6\\times14/4=21$ m. Jawaban C.",
  },
  {
    no: 13,
    type: "pgkbs",
    soal: "PQRS adalah persegi dengan sisi 12 cm. Garis PT memotong RQ di U dan UQ = 3 cm. Tentukan Benar atau Salah untuk setiap pernyataan berikut.",
    gambar: <PersegiGarisPTSvg />,
    pernyataan: [
      "Panjang RU adalah 9 cm.",
      "Panjang RT adalah 36 cm.",
      "Panjang PU adalah $3\\sqrt{17}$ cm.",
    ],
    jawabanBS: ["B", "B", "B"],
    pembahasan: "Karena $RQ=12$ cm, maka $RU=RQ-UQ=12-3=9$ cm. Segitiga PQU dan RUT sebangun, sehingga $RT/RU=PQ/UQ=12/3=4$. Jadi $RT=36$ cm.\n\nDengan Pythagoras pada segitiga siku-siku PQU, $PU=\\sqrt{12^2+3^2}=\\sqrt{153}=3\\sqrt{17}$ cm. Ketiga pernyataan benar.",
  },
  {
    no: 14,
    type: "pg",
    soal: "Panjang FC adalah ....",
    gambar: <RuasSejajarTrapesiumSvg />,
    options: ["A. 12 cm", "B. 14 cm", "C. 16 cm", "D. 18 cm"],
    jawaban: "B",
    pembahasan: "Panjang sisi miring DB adalah $DC+CB=4+8=12$ cm. Karena FC sejajar dengan kedua alas, panjang ruas sejajar berubah sebanding dari ED ke AB.\n\n$FC=ED+\\frac{DC}{DB}(AB-ED)=8+\\frac{4}{12}(26-8)=8+6=14$ cm. Jawaban B.",
  },
  {
    no: 15,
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
  {
    no: 16,
    type: "pg",
    soal: "Foto ditempel pada karton berukuran 24 cm × 30 cm. Di sebelah kiri, kanan, dan atas foto terdapat sisa karton selebar 3 cm. Jika foto dan karton sebangun, luas karton bagian bawah foto adalah ....",
    gambar: <FotoKartonLuasBawahSvg />,
    options: ["A. 72 cm²", "B. 96 cm²", "C. 108 cm²", "D. 120 cm²"],
    jawaban: "C",
    pembahasan: "Lebar foto $=24-3-3=18$ cm. Karena sebangun, tinggi foto $=30\\times18/24=22{,}5$ cm. Sisa bagian bawah $=30-3-22{,}5=4{,}5$ cm.\n\nLuas karton di bawah foto $=24\\times4{,}5=108$ cm². Jawaban C.",
  },
];

import TKAPemantapanLayout from "@/components/tka/TKAPemantapanLayout";
import type { MateriSection, LatihanSoal } from "@/components/tka/TKAPemantapanLayout";
import TeoremaRingkasanMateri from "@/components/tka/TeoremaRingkasanMateri";

// ─── Materi ───────────────────────────────────────────────────────────────────

const contohDiagram = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 360 180" role="img" aria-label="Diagram geometri soal Teorema Pythagoras" className="mx-auto my-3 h-auto w-full max-w-md rounded-lg border border-border bg-background p-3 text-foreground">
    {children}
  </svg>
);

const contohSoal: LatihanSoal[] = [
  {
    no: 1,
    type: "pg",
    soal: "Sebuah kapal berlayar sejauh 45 km ke arah timur, kemudian belok ke arah utara sejauh 60 km. Jarak terpendek yang dilalui kapal tersebut dari titik awal adalah ...",
    soalSvg: "soal-1",
    options: ["A. 45 km", "B. 60 km", "C. 75 km", "D. 80 km"],
    jawaban: "C",
    pembahasan: "Jarak terpendek merupakan sisi miring segitiga siku-siku:\n$AC = \\sqrt{AB^2 + BC^2}$\n$AC = \\sqrt{45^2 + 60^2} = \\sqrt{2.025 + 3.600} = \\sqrt{5.625} = 75$ km.\nJadi, jawabannya C.",
  },
  {
    no: 2,
    type: "pg",
    soal: "Diketahui segitiga siku-siku dengan panjang dua sisi tegaknya 9 cm dan 40 cm. Panjang sisi miringnya adalah ...",
    soalSvg: "contoh-2",
    options: ["A. 39 cm", "B. 40 cm", "C. 41 cm", "D. 49 cm"],
    jawaban: "C",
    pembahasan: "$c^2=9^2+40^2=81+1600=1681$, sehingga $c=41$ cm. Jawaban C.",
  },
  {
    no: 3,
    type: "pgk",
    soal: "Suatu segitiga mempunyai sisi-sisi 8 cm, 15 cm, dan 17 cm. Perhatikan pernyataan berikut!",
    soalSvg: "contoh-3",
    pernyataan: [
      "$8^2 + 15^2 = 17^2$",
      "Segitiga tersebut adalah segitiga siku-siku",
      "Luas segitiga tersebut adalah 60 cm²",
      "Keliling segitiga tersebut adalah 38 cm",
    ],
    options: ["A. (1) dan (2) saja", "B. (2) dan (3) saja", "C. (1), (2), dan (3)", "D. Semua benar"],
    jawaban: "C",
    pembahasan: "(1) $8^2+15^2=64+225=289=17^2$ benar. Maka segitiga siku-siku. Luasnya $\\frac12\\times8\\times15=60$ cm². Kelilingnya $8+15+17=40$ cm, bukan 38 cm. Jawaban C.",
  },
  {
    no: 4,
    type: "pg",
    soal: "Sebuah tangga panjang 13 m bersandar pada tembok. Kaki tangga berjarak 5 m dari tembok. Tinggi yang dicapai tangga pada tembok adalah ...",
    soalSvg: "contoh-4",
    options: ["A. 8 m", "B. 10 m", "C. 12 m", "D. 18 m"],
    jawaban: "C",
    pembahasan: "Dengan Teorema Pythagoras, tinggi$^2=13^2-5^2=169-25=144$. Jadi tinggi yang dicapai adalah $\\sqrt{144}=12$ m. Jawaban C.",
  },
  {
    no: 5,
    type: "pgk",
    soal: "Pada segitiga siku-siku dengan sudut 30°, 60°, dan 90° serta panjang sisi miring 30 cm, perhatikan pernyataan berikut!",
    soalSvg: "contoh-5",
    pernyataan: [
      "Panjang sisi di depan sudut 30° adalah 15 cm",
      "Panjang sisi di depan sudut 60° adalah $15\\sqrt{3}$ cm",
      "Keliling segitiga adalah $(45+15\\sqrt{3})$ cm",
      "Luas segitiga adalah $225\\sqrt{3}$ cm²",
    ],
    options: ["A. (1) dan (2) saja", "B. (1), (2), dan (3)", "C. (2), (3), dan (4)", "D. Semua benar"],
    jawaban: "B",
    pembahasan: "Sisi di depan 30° adalah setengah hipotenusa, yaitu 15 cm. Sisi di depan 60° adalah $15\\sqrt3$ cm. Kelilingnya $30+15+15\\sqrt3=45+15\\sqrt3$ cm. Luasnya $\\frac12\\times15\\times15\\sqrt3=\\frac{225\\sqrt3}{2}$ cm², bukan $225\\sqrt3$ cm². Jawaban B.",
  },
  {
    no: 6,
    type: "pg",
    soal: "Jarak antara titik $P(2, 1)$ dan titik $Q(8, 9)$ pada bidang koordinat Kartesius adalah ...",
    soalSvg: "contoh-6",
    options: ["A. 8 satuan", "B. 9 satuan", "C. 10 satuan", "D. 12 satuan"],
    jawaban: "C",
    pembahasan: "$|PQ|=\\sqrt{(8-2)^2+(9-1)^2}=\\sqrt{6^2+8^2}=\\sqrt{100}=10$ satuan. Jawaban C.",
  },
  {
    no: 7,
    type: "pgk",
    soal: "Suatu belah ketupat $ABCD$ mempunyai diagonal $AC=12$ cm dan $BD=16$ cm. Perhatikan pernyataan berikut!",
    soalSvg: "contoh-7",
    pernyataan: [
      "Panjang sisi belah ketupat = 10 cm",
      "Keliling belah ketupat = 40 cm",
      "Luas belah ketupat = 96 cm²",
      "Panjang sisi belah ketupat = 12 cm",
    ],
    options: ["A. (1) dan (2) saja", "B. (2) dan (3) saja", "C. (1), (2), dan (3)", "D. Semua benar"],
    jawaban: "C",
    pembahasan: "Setengah diagonalnya 6 cm dan 8 cm, sehingga sisi $=\\sqrt{6^2+8^2}=10$ cm. Kelilingnya $4\\times10=40$ cm dan luasnya $\\frac12\\times12\\times16=96$ cm². Pernyataan (4) salah. Jawaban C.",
  },
  {
    no: 8,
    type: "pgkbs",
    soal: "Segitiga siku-siku sama kaki mempunyai kedua sisi tegak masing-masing sepanjang $a$ cm. Tentukan benar (B) atau salah (S)!",
    soalSvg: "contoh-8",
    pernyataan: [
      "Sudut-sudut segitiga adalah 45°, 45°, dan 90°",
      "Panjang sisi miring = $a\\sqrt{2}$ cm",
      "Jika $a=6$ cm, luas segitiga = 30 cm²",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "(1) Segitiga siku-siku sama kaki memiliki sudut 45°, 45°, dan 90°, benar. (2) Jika kedua kaki $a$, sisi miringnya $\\sqrt{a^2+a^2}=a\\sqrt2$, benar. (3) Untuk $a=6$ cm, luasnya $\\frac12\\times6\\times6=18$ cm², bukan 30 cm², jadi salah.",
  },
  {
    no: 9,
    type: "pg",
    soal: "Suatu segitiga mempunyai sisi-sisi 9 cm, 12 cm, dan 16 cm. Jenis segitiga tersebut ditinjau dari sudutnya adalah ...",
    soalSvg: "contoh-9",
    options: ["A. Segitiga lancip", "B. Segitiga siku-siku", "C. Segitiga tumpul", "D. Segitiga sama kaki"],
    jawaban: "C",
    pembahasan: "Sisi terpanjang $c=16$ cm. $c^2=256$, sedangkan $9^2+12^2=225$. Karena $256>225$, segitiga tersebut tumpul. Jawaban C.",
  },
  {
    no: 10,
    type: "pgk",
    soal: "Empat titik koordinat $A(0,0)$, $B(6,0)$, $C(6,8)$, dan $D(0,8)$. Perhatikan pernyataan berikut!",
    soalSvg: "contoh-10",
    pernyataan: [
      "Jarak $AC=10$ satuan",
      "Jarak $BD=10$ satuan",
      "Bangun $ABCD$ adalah persegi panjang",
      "Panjang diagonal $ABCD=12$ satuan",
    ],
    options: ["A. (1) dan (2) saja", "B. (1), (2), dan (3)", "C. (2) dan (4) saja", "D. Semua benar"],
    jawaban: "B",
    pembahasan: "$AC=BD=\\sqrt{6^2+8^2}=10$ satuan. Keempat sudutnya siku-siku, jadi $ABCD$ persegi panjang. Diagonalnya 10, bukan 12. Jawaban B.",
  },
  {
    no: 11,
    type: "pgk",
    soal: "Segitiga $ABC$ siku-siku di $B$ dengan $AB=12$ cm dan $BC=16$ cm. Perhatikan pernyataan berikut!",
    soalSvg: "contoh-11",
    pernyataan: [
      "Panjang $AC=20$ cm",
      "Luas $\\triangle ABC=96$ cm²",
      "Keliling $\\triangle ABC=48$ cm",
      "Sudut terbesar di $\\triangle ABC$ adalah sudut $A$",
    ],
    options: ["A. (1) dan (2) saja", "B. (2) dan (3) saja", "C. (1), (2), dan (3)", "D. Semua benar"],
    jawaban: "C",
    pembahasan: "$AC=\\sqrt{12^2+16^2}=20$ cm. Luasnya $\\frac12\\times12\\times16=96$ cm² dan kelilingnya $12+16+20=48$ cm. Sudut terbesar adalah sudut siku-siku $B$, bukan $A$. Jawaban C.",
  },
  {
    no: 12,
    type: "pgkbs",
    soal: "Sebuah kapal berlayar ke arah timur sejauh 8 km, lalu ke arah utara sejauh 15 km. Tentukan benar (B) atau salah (S)!",
    soalSvg: "contoh-12",
    pernyataan: [
      "Lintasan kapal membentuk segitiga siku-siku",
      "Jarak langsung dari titik awal ke posisi akhir adalah 17 km",
      "Jarak langsung kembali ke titik awal adalah 20 km",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Arah timur dan utara saling tegak lurus. Jarak langsung $=\\sqrt{8^2+15^2}=17$ km. Jadi pernyataan (1) dan (2) benar, sedangkan jarak langsung bukan 20 km.",
  },
  {
    no: 13,
    type: "pg",
    soal: "Sebuah persegi panjang mempunyai panjang 20 cm dan lebar 21 cm. Panjang diagonalnya adalah ...",
    soalSvg: "contoh-13",
    options: ["A. 25 cm", "B. 27 cm", "C. 29 cm", "D. 31 cm"],
    jawaban: "C",
    pembahasan: "Diagonal $=\\sqrt{20^2+21^2}=\\sqrt{400+441}=\\sqrt{841}=29$ cm. Jawaban C.",
  },
  {
    no: 14,
    type: "pgk",
    soal: "Perhatikan pernyataan berikut tentang jenis segitiga berdasarkan panjang sisinya!",
    soalSvg: "contoh-14",
    pernyataan: [
      "Segitiga dengan sisi 7 cm, 24 cm, dan 25 cm adalah segitiga siku-siku",
      "Segitiga dengan sisi 8 cm, 9 cm, dan 13 cm adalah segitiga tumpul",
      "Segitiga dengan sisi 5 cm, 7 cm, dan 8 cm adalah segitiga lancip",
      "Segitiga dengan sisi 6 cm, 8 cm, dan 11 cm adalah segitiga siku-siku",
    ],
    options: ["A. (1) dan (2) saja", "B. (1), (2), dan (3)", "C. (2) dan (4) saja", "D. Semua benar"],
    jawaban: "B",
    pembahasan: "(1) $7^2+24^2=49+576=625=25^2$, jadi siku-siku. (2) $8^2+9^2=145<169=13^2$, jadi tumpul. (3) $5^2+7^2=74>64=8^2$, jadi lancip. (4) $6^2+8^2=100\\ne121=11^2$, jadi bukan siku-siku. Jawaban B.",
  },
  {
    no: 15,
    type: "pg",
    soal: "Pada gambar di atas, $AD\\perp DC$ dan $AC\\perp BC$. Panjang $BC$ adalah ...",
    soalSvg: "contoh-15",
    options: ["A. 84 cm", "B. 80 cm", "C. 85 cm", "D. 91 cm"],
    jawaban: "A",
    pembahasan: "Pada segitiga siku-siku $ADC$, $AC=\\sqrt{5^2+12^2}=13$ cm. Pada segitiga siku-siku $ABC$, $AB=85$ cm adalah hipotenusa, maka $BC=\\sqrt{85^2-13^2}=\\sqrt{7225-169}=\\sqrt{7056}=84$ cm. Jawaban A.",
  },
  {
    no: 16,
    type: "pg",
    soal: "Pada gambar di atas, $\\triangle ABC$ siku-siku di $B$ dan $BD\\perp AC$. Jika $AB=15$ cm dan $BC=20$ cm, panjang $BD$ adalah ...",
    soalSvg: "contoh-16",
    options: ["A. 10 cm", "B. 12 cm", "C. 15 cm", "D. 18 cm"],
    jawaban: "B",
    pembahasan: "$AC=\\sqrt{15^2+20^2}=25$ cm. Samakan luas segitiga: $\\frac12\\times15\\times20=\\frac12\\times25\\times BD$, sehingga $BD=300/25=12$ cm. Jawaban B.",
  },
  {
    no: 17,
    type: "pg",
    soal: "Pada persegi panjang $PQRS$, panjang diagonal $PR=26$ cm dan besar $\\angle QPR=30°$. Luas persegi panjang $PQRS$ adalah ...",
    soalSvg: "contoh-17",
    options: ["A. $169\\sqrt{2}$ cm²", "B. $169\\sqrt{3}$ cm²", "C. $338$ cm²", "D. $676$ cm²"],
    jawaban: "B",
    pembahasan: "Pada segitiga siku-siku $PQR$, $PQ=26\\cos30°=13\\sqrt3$ cm dan $QR=26\\sin30°=13$ cm. Luas persegi panjang $=13\\sqrt3\\times13=169\\sqrt3$ cm². Jawaban B.",
  },
  {
    no: 18,
    type: "pg",
    soal: "Sebuah trapesium sama kaki mempunyai panjang sisi-sisi sejajar 12 cm dan 28 cm. Jika luas trapesium tersebut 300 cm², kelilingnya adalah ...",
    soalSvg: "contoh-18",
    options: ["A. 68 cm", "B. 70 cm", "C. 74 cm", "D. 80 cm"],
    jawaban: "C",
    pembahasan: "$300=\\frac12(12+28)h$, sehingga $h=15$ cm. Selisih sisi sejajar adalah 16 cm, jadi proyeksi mendatar setiap kaki 8 cm. Panjang kaki $=\\sqrt{15^2+8^2}=17$ cm. Keliling $=12+28+17+17=74$ cm. Jawaban C.",
  },
];

const contohSvgMap: Record<string, React.ReactNode> = {
  "soal-1": contohDiagram({ children: <><path d="M70 135 L220 135 L220 45 Z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M205 135 h15 v-15" fill="none" stroke="currentColor" strokeWidth="1.5"/><text x="58" y="150" fontSize="14">A</text><text x="224" y="150" fontSize="14">B</text><text x="224" y="40" fontSize="14">C</text><text x="130" y="153" fontSize="13">45 km</text><text x="230" y="92" fontSize="13">60 km</text><text x="140" y="78" fontSize="13">AC</text></> }),
  "contoh-2": contohDiagram({ children: <><path d="M70 145 L70 100 L280 145 Z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M70 130 h15 v15" fill="none" stroke="currentColor" strokeWidth="1.5"/><text x="50" y="155" fontSize="13">A</text><text x="50" y="96" fontSize="13">B</text><text x="284" y="155" fontSize="13">C</text><text x="28" y="126" fontSize="12">9 cm</text><text x="166" y="163" fontSize="12">40 cm</text><text x="174" y="108" fontSize="12">41 cm</text></> }),
  "contoh-3": contohDiagram({ children: <><path d="M70 145 L70 45 L280 145 Z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M70 130 h15 v15" fill="none" stroke="currentColor" strokeWidth="1.5"/><text x="50" y="155" fontSize="13">A</text><text x="50" y="40" fontSize="13">B</text><text x="284" y="155" fontSize="13">C</text><text x="28" y="98" fontSize="12">8 cm</text><text x="166" y="163" fontSize="12">15 cm</text><text x="174" y="88" fontSize="12">17 cm</text></> }),
  "contoh-4": contohDiagram({ children: <><rect x="235" y="24" width="100" height="120" fill="#d6c3a5" stroke="currentColor" strokeWidth="1.5"/><path d="M235 48 H335 M235 72 H335 M235 96 H335 M235 120 H335 M260 24 V48 M310 24 V48 M285 48 V72 M260 72 V96 M310 72 V96 M285 96 V120" fill="none" stroke="#8b7355" strokeWidth="1"/><path d="M35 145 H335" fill="none" stroke="currentColor" strokeWidth="2"/><line x1="120" y1="145" x2="235" y2="24" stroke="#7c4a24" strokeWidth="8" strokeLinecap="round"/><path d="M235 145 H221 V131 H235" fill="none" stroke="currentColor" strokeWidth="1.4"/><text x="165" y="163" fontSize="12">5 m</text><text x="241" y="91" fontSize="12">? m</text><text x="151" y="76" fontSize="12">13 m</text></> }),
  "contoh-5": contohDiagram({ children: <><path d="M80 145 L80 45 L260 145 Z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M80 130 h15 v15" fill="none" stroke="currentColor" strokeWidth="1.5"/><text x="59" y="54" fontSize="12">60°</text><text x="229" y="137" fontSize="12">30°</text><text x="36" y="100" fontSize="12">15 cm</text><text x="164" y="163" fontSize="12">15√3 cm</text><text x="174" y="86" fontSize="12">30 cm</text></> }),
  "contoh-6": contohDiagram({ children: <><path d="M45 145 H320 M75 165 V20" fill="none" stroke="currentColor" strokeWidth="1" opacity=".5"/><path d="M110 140 H206 V20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 4"/><path d="M110 140 L206 20" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="110" cy="140" r="3" fill="currentColor"/><circle cx="206" cy="20" r="3" fill="currentColor"/><path d="M194 20 h12 v12" fill="none" stroke="currentColor"/><text x="46" y="155" fontSize="12">P(2,1)</text><text x="213" y="24" fontSize="12">Q(8,9)</text><text x="147" y="80" fontSize="12">PQ = ?</text></> }),
  "contoh-7": contohDiagram({ children: <><path d="M180 28 L290 90 L180 152 L70 90 Z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M180 28 V152 M70 90 H290" fill="none" stroke="currentColor" strokeWidth="1.3" strokeDasharray="5 4"/><path d="M174 90 h12 M180 84 v12" fill="none" stroke="currentColor"/><text x="176" y="20" fontSize="12">A</text><text x="296" y="94" fontSize="12">B</text><text x="176" y="168" fontSize="12">C</text><text x="55" y="94" fontSize="12">D</text><text x="186" y="52" fontSize="12">12 cm</text><text x="91" y="84" fontSize="12">16 cm</text></> }),
  "contoh-8": contohDiagram({ children: <><path d="M100 145 L100 65 L180 145 Z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M100 130 h15 v15" fill="none" stroke="currentColor" strokeWidth="1.5"/><text x="65" y="105" fontSize="12">6 cm</text><text x="129" y="163" fontSize="12">6 cm</text><text x="147" y="94" fontSize="12">6√2 cm</text></> }),
  "contoh-9": contohDiagram({ children: <><path d="M70 145 L115 48 L285 145 Z" fill="none" stroke="currentColor" strokeWidth="2"/><text x="82" y="95" fontSize="12">9 cm</text><text x="185" y="163" fontSize="12">12 cm</text><text x="206" y="94" fontSize="12">16 cm</text></> }),
  "contoh-10": contohDiagram({ children: <><path d="M120 145 H210 V25 H120 Z M120 145 L210 25 M210 145 L120 25" fill="none" stroke="currentColor" strokeWidth="2"/><text x="55" y="157" fontSize="12">A(0,0)</text><text x="214" y="157" fontSize="12">B(6,0)</text><text x="214" y="26" fontSize="12">C(6,8)</text><text x="54" y="26" fontSize="12">D(0,8)</text></> }),
  "contoh-11": contohDiagram({ children: <><path d="M75 145 L75 25 L235 145 Z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M75 130 h15 v15" fill="none" stroke="currentColor" strokeWidth="1.5"/><text x="59" y="157" fontSize="12">B</text><text x="58" y="20" fontSize="12">A</text><text x="239" y="157" fontSize="12">C</text><text x="34" y="88" fontSize="12">12 cm</text><text x="143" y="162" fontSize="12">16 cm</text><text x="159" y="79" fontSize="12">20 cm</text></> }),
  "contoh-12": contohDiagram({ children: <><path d="M65 140 H220 V45" fill="none" stroke="currentColor" strokeWidth="2.5"/><path d="M205 140 h15 v-15" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="M65 140 L220 45" fill="none" stroke="currentColor" strokeWidth="2"/><text x="47" y="155" fontSize="12">Awal</text><text x="222" y="43" fontSize="12">Akhir</text><text x="126" y="158" fontSize="12">8 km</text><text x="226" y="95" fontSize="12">15 km</text><text x="133" y="84" fontSize="12">17 km</text></> }),
  "contoh-13": contohDiagram({ children: <><path d="M105 155 H255 V25 H105 Z M105 155 L255 25" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M105 40 h15 v-15 H105" fill="none" stroke="currentColor" strokeWidth="1.3"/><text x="167" y="169" fontSize="12">20 cm</text><text x="259" y="94" fontSize="12">21 cm</text><text x="179" y="92" fontSize="12">d = ?</text></> }),
  "contoh-14": contohDiagram({ children: <><path d="M45 75 L45 31 L99 75 Z M235 75 L235 31 L289 75 Z M45 151 L45 107 L99 151 Z M235 151 L235 107 L289 151 Z" fill="none" stroke="currentColor" strokeWidth="1.5"/><text x="106" y="56" fontSize="11">7, 24, 25</text><text x="296" y="56" fontSize="11">8, 9, 13</text><text x="106" y="132" fontSize="11">5, 7, 8</text><text x="296" y="132" fontSize="11">6, 8, 11</text></> }),
  "contoh-15": contohDiagram({ children: <><path d="M60 145 L47.5 140 L60 110 L287 110 L60 145 Z" fill="#bfeaf2" stroke="currentColor" strokeWidth="2"/><path d="M60 145 L60 110 M56 135 L62 137 L60 143 M60 122 H72 V110" fill="none" stroke="currentColor" strokeWidth="1.4"/><text x="48" y="157" fontSize="12">A</text><text x="35" y="143" fontSize="12">D</text><text x="58" y="103" fontSize="12">C</text><text x="291" y="115" fontSize="12">B</text><text x="8" y="143" fontSize="12">5 cm</text><text x="8" y="124" fontSize="12">12 cm</text><text x="166" y="137" fontSize="12">85 cm</text></> }),
  "contoh-16": contohDiagram({ children: <><path d="M55 25 L55 145 L215 145 Z M55 145 L113 68" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M55 130 h15 v15 M108 72 l8 3 -3-8" fill="none" stroke="currentColor" strokeWidth="1.4"/><text x="38" y="20" fontSize="12">A</text><text x="38" y="159" fontSize="12">B</text><text x="219" y="159" fontSize="12">C</text><text x="102" y="64" fontSize="12">D</text><text x="32" y="88" fontSize="12">15 cm</text><text x="122" y="162" fontSize="12">20 cm</text><text x="91" y="111" fontSize="12">12 cm</text></> }),
  "contoh-17": contohDiagram({ children: <><path d="M60 145 H250 V35 H60 Z M60 145 L250 35" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M236 145 v-14 h14 M87 145 A28 28 0 0 0 84 131" fill="none" stroke="currentColor" strokeWidth="1.3"/><text x="44" y="158" fontSize="12">P</text><text x="254" y="158" fontSize="12">Q</text><text x="254" y="33" fontSize="12">R</text><text x="44" y="33" fontSize="12">S</text><text x="155" y="84" fontSize="12">26 cm</text><text x="87" y="138" fontSize="12">30°</text></> }),
  "contoh-18": contohDiagram({ children: <><path d="M40 165 L120 15 H240 L320 165 Z" fill="#bfeaf2" stroke="currentColor" strokeWidth="2"/><path d="M40 165 H320 M120 15 V165 M240 15 V165 M78 87 L88 92 M272 92 L282 87" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 3"/><text x="180" y="12" textAnchor="middle" fontSize="12">12 cm</text><text x="180" y="178" textAnchor="middle" fontSize="12">28 cm</text><text x="180" y="95" textAnchor="middle" fontSize="12">L = 300 cm²</text></> }),
};

const materiSections: MateriSection[] = [
  { heading: "A. Ringkasan Materi Teorema Pythagoras", renderContent: () => <TeoremaRingkasanMateri /> },
];

// ─── Latihan Soal ────────────────────────────────────────────────────────────

const latihanDasarTka: LatihanSoal[] = [
  // ── SOAL 1 — PG ────────────────────────────────────────────────────────────
  {
    no: 1,
    type: "pg",
    soal: "Diketahui sebuah segitiga siku-siku dengan panjang dua sisi tegaknya 20 cm dan 21 cm. Panjang sisi miringnya adalah ...",
    options: ["A. 29 cm", "B. 30 cm", "C. 31 cm", "D. 41 cm"],
    jawaban: "A",
    pembahasan: "Gunakan Teorema Pythagoras:\n$c^2 = a^2 + b^2 = 20^2 + 21^2 = 400 + 441 = 841$\n$c = \\sqrt{841} = 29$ cm → Jawaban A",
  },

  // ── SOAL 2 — PGK ───────────────────────────────────────────────────────────
  {
    no: 2,
    type: "pgk",
    soal: "Suatu segitiga mempunyai sisi-sisi 5 cm, 12 cm, dan 13 cm. Perhatikan pernyataan berikut!",
    pernyataan: [
      "$5^2 + 12^2 = 13^2$",
      "Segitiga tersebut adalah segitiga siku-siku",
      "Luas segitiga tersebut adalah 30 cm²",
      "Keliling segitiga tersebut adalah 25 cm",
    ],
    options: [
      "A. (1) dan (2) saja",
      "B. (2) dan (3) saja",
      "C. (1), (2), dan (3)",
      "D. Semua benar",
    ],
    jawaban: "C",
    pembahasan: "(1) $5^2 + 12^2 = 25 + 144 = 169 = 13^2$ ✓ BENAR\n(2) Karena $5^2+12^2=13^2$, segitiga siku-siku di sudut berhadapan 13 cm ✓ BENAR\n(3) Luas = $\\frac{1}{2} \\times 5 \\times 12 = 30$ cm² ✓ BENAR\n(4) Keliling = $5+12+13 = 30$ cm ≠ 25 cm ✗ SALAH\nPernyataan benar: (1), (2), dan (3) → Jawaban C",
  },

  // ── SOAL 3 — PGKBS ─────────────────────────────────────────────────────────
  {
    no: 3,
    type: "pgkbs",
    soal: "Tentukan benar (B) atau salah (S) untuk setiap pernyataan berikut tentang Teorema Pythagoras!",
    pernyataan: [
      "Pada segitiga siku-siku, kuadrat sisi miring sama dengan jumlah kuadrat kedua sisi tegaknya",
      "Tripel (6, 8, 10) memenuhi Teorema Pythagoras karena $6^2 + 8^2 = 10^2$",
      "Sisi miring suatu segitiga siku-siku adalah sisi yang paling pendek",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "(1) Teorema Pythagoras: $c^2 = a^2 + b^2$ → BENAR\n(2) $6^2+8^2 = 36+64 = 100 = 10^2$ → BENAR\n(3) Sisi miring (hipotenusa) adalah sisi yang TERPANJANG, bukan terpendek → SALAH",
  },

  // ── SOAL 4 — PG ────────────────────────────────────────────────────────────
  {
    no: 4,
    type: "pg",
    soal: "Panjang hipotenusa segitiga siku-siku adalah 13 cm dan salah satu sisi tegaknya 5 cm. Panjang sisi tegak yang lain adalah ...",
    options: ["A. 8 cm", "B. 10 cm", "C. 12 cm", "D. 14 cm"],
    jawaban: "C",
    pembahasan: "$b^2 = c^2 - a^2 = 13^2 - 5^2 = 169 - 25 = 144$\n$b = \\sqrt{144} = 12$ cm → Jawaban C",
  },

  // ── SOAL 5 — PGK ───────────────────────────────────────────────────────────
  {
    no: 5,
    type: "pgk",
    soal: "Perhatikan pernyataan berikut tentang tripel Pythagoras!",
    pernyataan: [
      "(3, 4, 5) adalah tripel Pythagoras",
      "(5, 12, 13) adalah tripel Pythagoras",
      "(6, 8, 12) adalah tripel Pythagoras",
      "(8, 15, 17) adalah tripel Pythagoras",
    ],
    options: [
      "A. (1) dan (2) saja",
      "B. (1), (2), dan (3)",
      "C. (1), (2), dan (4)",
      "D. Semua benar",
    ],
    jawaban: "C",
    pembahasan: "(1) $3^2+4^2 = 9+16 = 25 = 5^2$ ✓ BENAR\n(2) $5^2+12^2 = 25+144 = 169 = 13^2$ ✓ BENAR\n(3) $6^2+8^2 = 36+64 = 100 \\neq 144 = 12^2$ ✗ SALAH\n(4) $8^2+15^2 = 64+225 = 289 = 17^2$ ✓ BENAR\nPernyataan benar: (1), (2), dan (4) → Jawaban C",
  },

  // ── SOAL 6 — PG ────────────────────────────────────────────────────────────
  {
    no: 6,
    type: "pg",
    soal: "Sebuah tangga yang panjangnya 10 m bersandar pada tembok. Kaki tangga berjarak 6 m dari tembok. Tinggi yang dicapai tangga pada tembok adalah ...",
    options: ["A. 4 m", "B. 6 m", "C. 8 m", "D. 10 m"],
    jawaban: "C",
    pembahasan: "Tinggi$^2 = $ tangga$^2 - $ jarak$^2 = 10^2 - 6^2 = 100 - 36 = 64$\nTinggi $= \\sqrt{64} = 8$ m → Jawaban C",
  },

  // ── SOAL 7 — PGK ───────────────────────────────────────────────────────────
  {
    no: 7,
    type: "pgk",
    soal: "Pada segitiga siku-siku dengan sudut $30°$, $60°$, dan $90°$ serta panjang sisi miring 24 cm. Perhatikan pernyataan berikut!",
    pernyataan: [
      "Panjang sisi $AC = 12$ cm",
      "Panjang sisi $AB = 12\\sqrt{3}$ cm",
      "Keliling $\\triangle ABC$ adalah $(36 + 12\\sqrt{3})$ cm",
      "Luas $\\triangle ABC$ adalah 144 cm²",
    ],
    options: [
      "A. (1) dan (2) saja",
      "B. (1), (2), dan (3)",
      "C. (2), (3), dan (4)",
      "D. Semua benar",
    ],
    jawaban: "B",
    pembahasan: "Sisi miring = 24 cm\n(1) Sisi depan 30° = $\\frac{1}{2} \\times 24 = 12$ cm ✓ BENAR\n(2) Sisi depan 60° = $\\frac{\\sqrt{3}}{2} \\times 24 = 12\\sqrt{3}$ cm ✓ BENAR\n(3) Keliling = $24 + 12 + 12\\sqrt{3} = 36 + 12\\sqrt{3}$ cm ✓ BENAR\n(4) Luas = $\\frac{1}{2} \\times 12 \\times 12\\sqrt{3} = 72\\sqrt{3}$ cm² $\\neq 144$ cm² ✗ SALAH\n→ Jawaban B",
  },

  // ── SOAL 8 — PGKBS ─────────────────────────────────────────────────────────
  {
    no: 8,
    type: "pgkbs",
    soal: "Sebuah segitiga mempunyai sisi-sisi $a$, $b$, dan $c$ dengan $c$ adalah sisi terpanjang. Tentukan benar (B) atau salah (S)!",
    pernyataan: [
      "Jika $c^2 = a^2 + b^2$, segitiga tersebut adalah segitiga siku-siku",
      "Jika $c^2 > a^2 + b^2$, segitiga tersebut adalah segitiga lancip",
      "Jika $c^2 < a^2 + b^2$, segitiga tersebut adalah segitiga lancip",
    ],
    jawabanBS: ["B", "S", "B"],
    pembahasan: "(1) Ini adalah bunyi Teorema Pythagoras → BENAR\n(2) Jika $c^2 > a^2+b^2$ maka segitiga TUMPUL, bukan lancip → SALAH\n(3) Jika $c^2 < a^2+b^2$ maka segitiga LANCIP → BENAR",
  },

  // ── SOAL 9 — PG ────────────────────────────────────────────────────────────
  {
    no: 9,
    type: "pg",
    soal: "Jarak antara titik $P(1, 2)$ dan titik $Q(4, 6)$ pada bidang koordinat Kartesius adalah ...",
    options: ["A. 3 satuan", "B. 4 satuan", "C. 5 satuan", "D. 7 satuan"],
    jawaban: "C",
    pembahasan: "$|PQ| = \\sqrt{(4-1)^2+(6-2)^2} = \\sqrt{3^2+4^2} = \\sqrt{9+16} = \\sqrt{25} = 5$ satuan → Jawaban C",
  },

  // ── SOAL 10 — PGK ──────────────────────────────────────────────────────────
  {
    no: 10,
    type: "pgk",
    soal: "Suatu belah ketupat ABCD mempunyai diagonal $AC = 10$ cm dan $BD = 24$ cm. Perhatikan pernyataan berikut!",
    pernyataan: [
      "Panjang sisi belah ketupat = 13 cm",
      "Keliling belah ketupat = 52 cm",
      "Luas belah ketupat = 120 cm²",
      "Panjang sisi belah ketupat = 15 cm",
    ],
    options: [
      "A. (1) dan (2) saja",
      "B. (2) dan (3) saja",
      "C. (1), (2), dan (3)",
      "D. Semua benar",
    ],
    jawaban: "C",
    pembahasan: "Setengah diagonal: $AO = 5$ cm, $BO = 12$ cm\n(1) Sisi = $\\sqrt{5^2+12^2} = \\sqrt{25+144} = \\sqrt{169} = 13$ cm ✓ BENAR\n(2) Keliling = $4 \\times 13 = 52$ cm ✓ BENAR\n(3) Luas = $\\frac{1}{2} \\times 10 \\times 24 = 120$ cm² ✓ BENAR\n(4) Sisi = 13 cm, bukan 15 cm ✗ SALAH\n→ Jawaban C",
  },

  // ── SOAL 11 — PGKBS ────────────────────────────────────────────────────────
  {
    no: 11,
    type: "pgkbs",
    soal: "Segitiga siku-siku sama kaki mempunyai kedua sisi tegak masing-masing sepanjang $a$ cm. Tentukan benar (B) atau salah (S)!",
    pernyataan: [
      "Sudut-sudut segitiga adalah 45°, 45°, dan 90°",
      "Panjang sisi miring = $a\\sqrt{2}$ cm",
      "Jika $a = 5$ cm, luas segitiga = 25 cm²",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "(1) Segitiga siku-siku sama kaki selalu memiliki sudut 45°-45°-90° → BENAR\n(2) $c^2 = a^2+a^2 = 2a^2$, jadi $c = a\\sqrt{2}$ → BENAR\n(3) Luas = $\\frac{1}{2} \\times 5 \\times 5 = 12{,}5$ cm², bukan 25 cm² → SALAH",
  },

  // ── SOAL 12 — PG ───────────────────────────────────────────────────────────
  {
    no: 12,
    type: "pg",
    soal: "Suatu segitiga mempunyai sisi-sisi 8 cm, 15 cm, dan 20 cm. Jenis segitiga tersebut ditinjau dari sudutnya adalah ...",
    options: [
      "A. Segitiga lancip",
      "B. Segitiga siku-siku",
      "C. Segitiga tumpul",
      "D. Segitiga sama kaki",
    ],
    jawaban: "C",
    pembahasan: "Sisi terpanjang: $c = 20$ cm\n$c^2 = 400$\n$a^2+b^2 = 8^2+15^2 = 64+225 = 289$\nKarena $c^2 = 400 > 289 = a^2+b^2$ → Segitiga TUMPUL → Jawaban C",
  },

  // ── SOAL 13 — PGK ──────────────────────────────────────────────────────────
  {
    no: 13,
    type: "pgk",
    soal: "Empat titik koordinat: $A(0,0)$, $B(3,0)$, $C(3,4)$, dan $D(0,4)$. Perhatikan pernyataan berikut!",
    pernyataan: [
      "Jarak $AC = 5$ satuan",
      "Jarak $BD = 5$ satuan",
      "Bangun ABCD adalah persegi panjang",
      "Panjang diagonal ABCD = 7 satuan",
    ],
    options: [
      "A. (1) dan (2) saja",
      "B. (1), (2), dan (3)",
      "C. (2) dan (4) saja",
      "D. Semua benar",
    ],
    jawaban: "B",
    pembahasan: "(1) $|AC| = \\sqrt{(3-0)^2+(4-0)^2} = \\sqrt{9+16} = 5$ satuan ✓ BENAR\n(2) $|BD| = \\sqrt{(0-3)^2+(4-0)^2} = \\sqrt{9+16} = 5$ satuan ✓ BENAR\n(3) AB=3, BC=4, CD=3, DA=4, semua sudut 90° → persegi panjang ✓ BENAR\n(4) Diagonal = 5 satuan ≠ 7 satuan ✗ SALAH\n→ Jawaban B",
  },

  // ── SOAL 14 — PGKBS ────────────────────────────────────────────────────────
  {
    no: 14,
    type: "pgkbs",
    soal: "Suatu belah ketupat mempunyai diagonal 16 cm dan 12 cm. Tentukan benar (B) atau salah (S)!",
    pernyataan: [
      "Panjang sisi belah ketupat = 10 cm",
      "Keliling belah ketupat = 40 cm",
      "Luas belah ketupat = 48 cm²",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Setengah diagonal: 8 cm dan 6 cm\n(1) Sisi = $\\sqrt{8^2+6^2} = \\sqrt{64+36} = \\sqrt{100} = 10$ cm → BENAR\n(2) Keliling = $4 \\times 10 = 40$ cm → BENAR\n(3) Luas = $\\frac{1}{2} \\times 16 \\times 12 = 96$ cm², bukan 48 cm² → SALAH",
  },

  // ── SOAL 15 — PG ───────────────────────────────────────────────────────────
  {
    no: 15,
    type: "pg",
    soal: "Keliling belah ketupat ABCD dengan panjang diagonal $p = 16$ cm dan $q = 12$ cm adalah ...",
    options: ["A. 20 cm", "B. 28 cm", "C. 40 cm", "D. 48 cm"],
    jawaban: "C",
    pembahasan: "Setengah diagonal: 8 cm dan 6 cm\nSisi = $\\sqrt{8^2+6^2} = \\sqrt{64+36} = \\sqrt{100} = 10$ cm\nKeliling = $4 \\times 10 = 40$ cm → Jawaban C",
  },

  // ── SOAL 16 — PGK ──────────────────────────────────────────────────────────
  {
    no: 16,
    type: "pgk",
    soal: "Segitiga ABC siku-siku di B dengan $AB = 15$ cm dan $BC = 20$ cm. Perhatikan pernyataan berikut!",
    pernyataan: [
      "Panjang $AC = 25$ cm",
      "Luas $\\triangle ABC = 150$ cm²",
      "Keliling $\\triangle ABC = 60$ cm",
      "Sudut terbesar di $\\triangle ABC$ adalah sudut A",
    ],
    options: [
      "A. (1) dan (2) saja",
      "B. (2) dan (3) saja",
      "C. (1), (2), dan (3)",
      "D. Semua benar",
    ],
    jawaban: "C",
    pembahasan: "(1) $AC = \\sqrt{15^2+20^2} = \\sqrt{225+400} = \\sqrt{625} = 25$ cm ✓ BENAR\n(2) Luas = $\\frac{1}{2} \\times 15 \\times 20 = 150$ cm² ✓ BENAR\n(3) Keliling = $15+20+25 = 60$ cm ✓ BENAR\n(4) Sudut terbesar adalah sudut B (siku-siku = 90°), bukan sudut A ✗ SALAH\n→ Jawaban C",
  },

  // ── SOAL 17 — PGKBS ────────────────────────────────────────────────────────
  {
    no: 17,
    type: "pgkbs",
    soal: "Sebuah kapal berlayar ke arah timur sejauh 12 km, lalu ke arah utara sejauh 5 km. Tentukan benar (B) atau salah (S)!",
    pernyataan: [
      "Lintasan kapal membentuk segitiga siku-siku",
      "Jarak langsung dari titik awal ke posisi akhir adalah 13 km",
      "Kapal harus berlayar sejauh 20 km untuk kembali ke titik awal melalui jalur langsung",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "(1) Arah timur dan utara saling tegak lurus → membentuk segitiga siku-siku → BENAR\n(2) Jarak = $\\sqrt{12^2+5^2} = \\sqrt{144+25} = \\sqrt{169} = 13$ km → BENAR\n(3) Jarak langsung = 13 km, bukan 20 km → SALAH",
  },

  // ── SOAL 18 — PG ───────────────────────────────────────────────────────────
  {
    no: 18,
    type: "pg",
    soal: "Sebuah persegi panjang mempunyai panjang 15 cm dan lebar 8 cm. Panjang diagonalnya adalah ...",
    options: ["A. 14 cm", "B. 15 cm", "C. 17 cm", "D. 23 cm"],
    jawaban: "C",
    pembahasan: "Diagonal = $\\sqrt{15^2+8^2} = \\sqrt{225+64} = \\sqrt{289} = 17$ cm → Jawaban C",
  },

  // ── SOAL 19 — PG ───────────────────────────────────────────────────────────
  {
    no: 19,
    type: "pg",
    soal: "Pada segitiga siku-siku dengan sudut $30°$, $60°$, dan $90°$ serta panjang sisi miring 20 cm, panjang sisi di depan sudut $60°$ adalah ...",
    options: [
      "A. $10$ cm",
      "B. $10\\sqrt{2}$ cm",
      "C. $10\\sqrt{3}$ cm",
      "D. $20\\sqrt{3}$ cm",
    ],
    jawaban: "C",
    pembahasan: "Sisi di depan sudut $60°$ = $\\frac{\\sqrt{3}}{2} \\times$ sisi miring = $\\frac{\\sqrt{3}}{2} \\times 20 = 10\\sqrt{3}$ cm → Jawaban C",
  },

  // ── SOAL 20 — PGK ──────────────────────────────────────────────────────────
  {
    no: 20,
    type: "pgk",
    soal: "Perhatikan pernyataan berikut tentang jenis segitiga berdasarkan panjang sisinya!",
    pernyataan: [
      "Segitiga dengan sisi 9 cm, 40 cm, dan 41 cm adalah segitiga siku-siku",
      "Segitiga dengan sisi 6 cm, 7 cm, dan 10 cm adalah segitiga tumpul",
      "Segitiga dengan sisi 4 cm, 5 cm, dan 6 cm adalah segitiga lancip",
      "Segitiga dengan sisi 5 cm, 6 cm, dan 8 cm adalah segitiga siku-siku",
    ],
    options: [
      "A. (1) dan (2) saja",
      "B. (1), (2), dan (3)",
      "C. (2) dan (4) saja",
      "D. Semua benar",
    ],
    jawaban: "B",
    pembahasan: "(1) $9^2+40^2 = 81+1600 = 1681 = 41^2$ → siku-siku ✓ BENAR\n(2) $6^2+7^2 = 85 < 100 = 10^2$ → $c^2 > a^2+b^2$ → tumpul ✓ BENAR\n(3) $4^2+5^2 = 41 > 36 = 6^2$ → $c^2 < a^2+b^2$ → lancip ✓ BENAR\n(4) $5^2+6^2 = 61 \\neq 64 = 8^2$ → bukan siku-siku ✗ SALAH\n→ Jawaban B",
  },
  {
    no: 21,
    type: "pg",
    soal: "Pada gambar di atas, $AD \\perp DC$ dan $AC \\perp BC$. Panjang $BC$ adalah ...",
    options: ["A. 20 cm", "B. 21 cm", "C. 24 cm", "D. 25 cm"],
    jawaban: "A",
    pembahasan: "Pada segitiga siku-siku $ADC$, $AC^2=AD^2+DC^2=9^2+12^2=225$, sehingga $AC=15$ cm. Pada segitiga siku-siku $ABC$, $AB$ adalah sisi miring. Maka $BC^2=AB^2-AC^2=25^2-15^2=625-225=400$, sehingga $BC=20$ cm. Jawaban A.",
  },
  {
    no: 22,
    type: "pg",
    soal: "Pada gambar di atas, $\\triangle ABC$ siku-siku di $B$ dan $BD \\perp AC$. Jika panjang $BC=10$ cm dan $AB=24$ cm, maka panjang $BD$ adalah ...",
    options: ["A. 4,8 cm", "B. 5 cm", "C. 9,2 cm", "D. 14 cm"],
    jawaban: "C",
    pembahasan: "Pertama, hitung sisi miring $AC=\\sqrt{AB^2+BC^2}=\\sqrt{24^2+10^2}=26$ cm. Luas segitiga dapat dihitung dengan dua cara: $\\frac12\\times24\\times10=\\frac12\\times26\\times BD$. Jadi, $BD=\\frac{240}{26}=\\frac{120}{13}\\approx9,2$ cm. Jawaban C.",
  },
  {
    no: 23,
    type: "pg",
    soal: "Pada persegi panjang $PQRS$ di atas, panjang $PR=20$ cm dan besar $\\angle QPR=30°$. Luas persegi panjang $PQRS$ adalah ...",
    options: ["A. $50\\sqrt{2}$ cm²", "B. $50\\sqrt{3}$ cm²", "C. $100\\sqrt{2}$ cm²", "D. $100\\sqrt{3}$ cm²"],
    jawaban: "D",
    pembahasan: "Segitiga $PQR$ siku-siku di $Q$ dan memiliki hipotenusa $PR=20$ cm. $PQ=20\\cos30°=10\\sqrt{3}$ cm dan $QR=20\\sin30°=10$ cm. Luas persegi panjang $PQRS=PQ\\times QR=10\\sqrt{3}\\times10=100\\sqrt{3}$ cm². Jawaban D.",
  },
  {
    no: 24,
    type: "pg",
    soal: "Sebuah trapesium sama kaki mempunyai panjang sisi-sisi sejajar 10 cm dan 26 cm. Jika luas trapesium tersebut 270 cm², maka kelilingnya adalah ...",
    options: ["A. 66 cm", "B. 68 cm", "C. 70 cm", "D. 153 cm"],
    jawaban: "C",
    pembahasan: "Luas $=\\frac12(10+26)h=270$, sehingga $18h=270$ dan $h=15$ cm. Selisih sisi sejajar $26-10=16$ cm, jadi proyeksi mendatar setiap kaki adalah $8$ cm. Panjang setiap kaki $=\\sqrt{15^2+8^2}=17$ cm. Keliling $=10+26+17+17=70$ cm. Jawaban C.",
  },

];

const latihanDiagram = (ariaLabel: string, children: React.ReactNode) => (
  <svg
    viewBox="0 0 360 210"
    role="img"
    aria-label={ariaLabel}
    className="mx-auto my-3 h-auto w-full max-w-sm rounded-lg border border-border bg-background p-3 text-foreground"
  >
    {children}
  </svg>
);

const rightTriangleDiagram = ({
  ariaLabel,
  left,
  bottom,
  hypotenuse,
  caption,
  topAngle,
  endAngle,
  angleType,
  topAnglePosition,
  endAnglePosition,
  vertexLabels,
}: {
  ariaLabel: string;
  left: string;
  bottom: string;
  hypotenuse: string;
  caption?: string;
  topAngle?: string;
  endAngle?: string;
  angleType?: "30-60-90" | "45-45-90";
  topAnglePosition?: { x: number; y: number };
  endAnglePosition?: { x: number; y: number };
  vertexLabels?: { topLeft: string; bottomLeft: string; bottomRight: string };
}) => {
  const bottomRightX = angleType === "45-45-90" ? 187 : angleType === "30-60-90" ? 269 : 285;
  const midpointX = (75 + bottomRightX) / 2;

  return latihanDiagram(ariaLabel, <>
    <path d={`M75 150 L75 38 L${bottomRightX} 150 Z`} fill="none" stroke="currentColor" strokeWidth="2.5" />
    <path d="M75 136 h14 v14" fill="none" stroke="currentColor" strokeWidth="1.5" />
    {left && <text x="34" y="100" fontSize="14" fill="currentColor">{left}</text>}
    {bottom && <text x={midpointX} y="174" textAnchor="middle" fontSize="14" fill="currentColor">{bottom}</text>}
    {hypotenuse && <text x={midpointX + 12} y="83" textAnchor="middle" fontSize="14" fill="currentColor">{hypotenuse}</text>}
    {topAngle && <text x={topAnglePosition?.x ?? 62} y={topAnglePosition?.y ?? 57} fontSize="12" fill="currentColor">{topAngle}</text>}
    {endAngle && <text x={endAnglePosition?.x ?? bottomRightX - 35} y={endAnglePosition?.y ?? 140} fontSize="12" fill="currentColor">{endAngle}</text>}
    {vertexLabels && <>
      <text x="58" y="33" fontSize="13" fill="currentColor">{vertexLabels.topLeft}</text>
      <text x="58" y="166" fontSize="13" fill="currentColor">{vertexLabels.bottomLeft}</text>
      <text x={bottomRightX + 6} y="166" fontSize="13" fill="currentColor">{vertexLabels.bottomRight}</text>
    </>}
    {caption && <text x="180" y="202" textAnchor="middle" fontSize="12" fill="currentColor">{caption}</text>}
  </>);
};

const ladderDiagram = () => latihanDiagram(
  "Tangga kayu 10 m bersandar pada dinding, kaki tangga 6 m dari dinding dan tinggi yang dicari",
  <>
    <rect x="230" y="20" width="115" height="144" fill="#d6c3a5" stroke="#8b7355" strokeWidth="1.5" />
    <path d="M230 44 H345 M230 68 H345 M230 92 H345 M230 116 H345 M230 140 H345 M259 20 V44 M316 20 V44 M288 44 V68 M259 68 V92 M316 68 V92 M288 92 V116 M259 116 V140 M316 116 V140"
      fill="none" stroke="#9a826a" strokeWidth="1" opacity=".8" />
    <path d="M25 164 H345 V205 H25 Z" fill="#a8a29e" opacity=".22" />
    <path d="M25 164 H345 M70 164 V205 M150 164 V205 M230 164 V205 M310 164 V205 M25 185 H345"
      fill="none" stroke="#78716c" strokeWidth="1" opacity=".5" />
    <line x1="120" y1="164" x2="230" y2="20" stroke="#292524" strokeWidth="15" opacity=".16" strokeLinecap="round" />
    <line x1="115.2" y1="160.4" x2="225.2" y2="16.4" stroke="#5b3a23" strokeWidth="8" strokeLinecap="round" />
    <line x1="124.8" y1="167.6" x2="234.8" y2="23.6" stroke="#5b3a23" strokeWidth="8" strokeLinecap="round" />
    <path d="M126.8 141.9 L139.6 151.5 M141.1 123.2 L153.9 132.8 M155.4 104.5 L168.2 114.1 M169.7 85.8 L182.5 95.4 M184 67 L196.8 76.6 M198.3 48.3 L211.1 57.9 M212.6 29.6 L225.4 39.2"
      fill="none" stroke="#6b4226" strokeWidth="5" strokeLinecap="round" />
    <path d="M126.8 141.9 L139.6 151.5 M141.1 123.2 L153.9 132.8 M155.4 104.5 L168.2 114.1 M169.7 85.8 L182.5 95.4 M184 67 L196.8 76.6 M198.3 48.3 L211.1 57.9 M212.6 29.6 L225.4 39.2"
      fill="none" stroke="#c58d55" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="120" y1="178" x2="230" y2="178" stroke="#44403c" strokeWidth="1.2" />
    <path d="M120 173 V183 M230 173 V183 M224 175 L230 178 L224 181 M126 175 L120 178 L126 181"
      fill="none" stroke="#44403c" strokeWidth="1.2" />
    <line x1="246" y1="20" x2="246" y2="164" stroke="#44403c" strokeWidth="1.2" />
    <path d="M241 20 H251 M241 164 H251 M243 26 L246 20 L249 26 M243 158 L246 164 L249 158"
      fill="none" stroke="#44403c" strokeWidth="1.2" />
    <path d="M230 164 H218 V152 H230" fill="none" stroke="#292524" strokeWidth="1.5" />
    <rect x="145" y="62" width="38" height="19" rx="4" fill="#f8fafc" opacity=".94" />
    <text x="151" y="76" fontSize="13" fill="#292524">10 m</text>
    <rect x="171" y="182" width="35" height="18" rx="4" fill="#f8fafc" opacity=".94" />
    <text x="178" y="195" fontSize="12" fill="#292524">6 m</text>
    <rect x="251" y="83" width="35" height="18" rx="4" fill="#f8fafc" opacity=".94" />
    <text x="258" y="96" fontSize="12" fill="#292524">?</text>
  </>,
);

const coordinateDiagram = (
  ariaLabel: string,
  firstPoint: string,
  secondPoint: string,
  horizontal: string,
  vertical: string,
  distance: string,
  cornerLabel?: string,
) => latihanDiagram(ariaLabel, <>
  <path d="M55 158 H310 M75 180 V25" fill="none" stroke="currentColor" strokeWidth="1" opacity=".45" />
  <path d="M92 140 H264 V57" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 4" opacity=".75" />
  <path d="M92 140 L264 57" fill="none" stroke="currentColor" strokeWidth="2.5" />
  <path d="M250 57 h14 v14" fill="none" stroke="currentColor" strokeWidth="1.4" />
  <circle cx="92" cy="140" r="4" fill="currentColor" />
  <circle cx="264" cy="57" r="4" fill="currentColor" />
  <text x="80" y="162" textAnchor="end" fontSize="13" fill="currentColor">{firstPoint}</text>
  <text x="271" y="53" fontSize="13" fill="currentColor">{secondPoint}</text>
  <text x="178" y="158" textAnchor="middle" fontSize="12" fill="currentColor">{horizontal}</text>
  <text x="270" y="105" fontSize="12" fill="currentColor">{vertical}</text>
  <text x="165" y="88" textAnchor="middle" fontSize="12" fill="currentColor">{distance}</text>
  {cornerLabel && <text x="264" y="158" fontSize="12" fill="currentColor">{cornerLabel}</text>}
</>);

const rectangleDiagram = (
  ariaLabel: string,
  length: string,
  width: string,
  diagonal: string,
  caption?: string,
) => latihanDiagram(ariaLabel, <>
  <path d="M65 45 H290 V150 H65 Z M65 45 L290 150" fill="none" stroke="currentColor" strokeWidth="2.5" />
  <text x="177" y="36" textAnchor="middle" fontSize="14" fill="currentColor">{length}</text>
  <text x="302" y="104" fontSize="14" fill="currentColor">{width}</text>
  <text x="190" y="82" textAnchor="middle" fontSize="14" fill="currentColor">{diagonal}</text>
  {caption && <text x="177" y="184" textAnchor="middle" fontSize="12" fill="currentColor">{caption}</text>}
</>);

const rhombusDiagram = (
  ariaLabel: string,
  diagonalVertical: string,
  diagonalHorizontal: string,
  side: string,
  caption?: string,
) => latihanDiagram(ariaLabel, <>
  <path d="M180 28 L300 100 L180 172 L60 100 Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
  <path d="M180 28 V172 M60 100 H300" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 4" />
  <path d="M174 100 h12 M180 94 v12" fill="none" stroke="currentColor" strokeWidth="1.5" />
  <text x="180" y="20" textAnchor="middle" fontSize="13" fill="currentColor">A</text>
  <text x="308" y="104" fontSize="13" fill="currentColor">B</text>
  <text x="180" y="190" textAnchor="middle" fontSize="13" fill="currentColor">C</text>
  <text x="43" y="104" fontSize="13" fill="currentColor">D</text>
  {diagonalVertical && <text x="185" y="48" fontSize="13" fill="currentColor">{diagonalVertical}</text>}
  {diagonalHorizontal && <text x="95" y="94" fontSize="13" fill="currentColor">{diagonalHorizontal}</text>}
  {side && <text x="240" y="62" fontSize="13" fill="currentColor">{side}</text>}
  {caption && <text x="180" y="202" textAnchor="middle" fontSize="12" fill="currentColor">{caption}</text>}
</>);

const latihanSvgMap: Record<string, React.ReactNode> = {
  "pythagoras-latihan-1": rightTriangleDiagram({ ariaLabel: "Segitiga siku-siku dengan sisi tegak 20 cm dan 21 cm serta sisi miring yang dicari", left: "20 cm", bottom: "21 cm", hypotenuse: "c = ?" }),
  "pythagoras-latihan-4": rightTriangleDiagram({ ariaLabel: "Segitiga siku-siku dengan hipotenusa 13 cm, satu sisi 5 cm, dan sisi lain yang dicari", left: "5 cm", bottom: "?", hypotenuse: "13 cm" }),
  "pythagoras-latihan-6": ladderDiagram(),
  "pythagoras-latihan-7": rightTriangleDiagram({ ariaLabel: "Segitiga siku-siku 30°–60°–90° dengan sisi miring 24 cm", left: "", bottom: "", hypotenuse: "24 cm", topAngle: "60°", endAngle: "30°", angleType: "30-60-90", topAnglePosition: { x: 80, y: 66 }, endAnglePosition: { x: 219, y: 147 }, vertexLabels: { topLeft: "C", bottomLeft: "A", bottomRight: "B" } }),
  "pythagoras-latihan-9": coordinateDiagram("Jarak titik P(1,2) dan Q(4,6) pada bidang koordinat", "P(1,2)", "Q(4,6)", "", "", "PQ = ?"),
  "pythagoras-latihan-10": rhombusDiagram("Belah ketupat dengan diagonal AC 10 cm dan BD 24 cm serta sisi 13 cm", "", "", "", "Diagonal saling membagi dua tegak lurus"),
  "pythagoras-latihan-11": rightTriangleDiagram({ ariaLabel: "Segitiga siku-siku sama kaki 45°–45°–90° dengan kedua sisi tegak sama panjang a cm", left: "a cm", bottom: "a cm", hypotenuse: "", topAngle: "", endAngle: "", angleType: "45-45-90" }),
  "pythagoras-latihan-16": rightTriangleDiagram({ ariaLabel: "Segitiga ABC siku-siku di B", left: "", bottom: "", hypotenuse: "", vertexLabels: { topLeft: "A", bottomLeft: "B", bottomRight: "C" } }),
  "pythagoras-latihan-18": rectangleDiagram("Persegi panjang dengan panjang 15 cm, lebar 8 cm, dan diagonal dicari", "15 cm", "8 cm", "d = ?"),
  "pythagoras-latihan-19": rightTriangleDiagram({ ariaLabel: "Segitiga siku-siku 30°–60°–90° dengan sisi miring 20 cm; sisi di depan 30° adalah 10 cm dan sisi di depan 60° adalah 10√3 cm", left: "10 cm", bottom: "10√3 cm", hypotenuse: "20 cm", topAngle: "60°", endAngle: "30°", angleType: "30-60-90" }),
  "pythagoras-latihan-21": latihanDiagram("Segiempat ABCD dengan AD 9 cm, DC 12 cm, AB 25 cm, sudut siku-siku di D dan C, serta diagonal AC", <>
    <path d="M40 150 L40 60 L160 60 L240 166 Z" fill="#bfeaf2" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M40 150 L160 60" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M40 72 H52 V60 M152 66 L158 74 L166 68" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <text x="29" y="56" fontSize="13" fill="currentColor">D</text>
    <text x="29" y="165" fontSize="13" fill="currentColor">A</text>
    <text x="162" y="55" fontSize="13" fill="currentColor">C</text>
    <text x="245" y="176" fontSize="13" fill="currentColor">B</text>
    <text x="2" y="112" fontSize="13" fill="currentColor">9 cm</text>
    <text x="91" y="53" fontSize="13" fill="currentColor">12 cm</text>
    <text x="126" y="190" fontSize="13" fill="currentColor">25 cm</text>
  </>),
  "pythagoras-latihan-22": latihanDiagram("Segitiga siku-siku ABC dengan AB 24 cm, BC 10 cm, tinggi BD tegak lurus AC", <>
    <path d="M45 165 L249 165 L249 80 Z" fill="#bfeaf2" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
    <line x1="45" y1="165" x2="249" y2="80" stroke="currentColor" strokeWidth="2" />
    <line x1="249" y1="165" x2="219" y2="92.5" stroke="currentColor" strokeWidth="2" />
    <path d="M237 165 V153 H249 M211 96 L214 104 L222 101" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <text x="33" y="178" fontSize="13" fill="currentColor">A</text>
    <text x="253" y="178" fontSize="13" fill="currentColor">B</text>
    <text x="253" y="77" fontSize="13" fill="currentColor">C</text>
    <text x="200" y="86" fontSize="13" fill="currentColor">D</text>
    <text x="132" y="184" fontSize="13" fill="currentColor">24 cm</text>
    <text x="256" y="128" fontSize="13" fill="currentColor">10 cm</text>
  </>),
  "pythagoras-latihan-23": latihanDiagram("Persegi panjang PQRS dengan diagonal PR 20 cm dan sudut QPR 30 derajat", <>
    <path d="M50 165 H310 V25 H50 Z" fill="#bfeaf2" stroke="currentColor" strokeWidth="2.5" />
    <line x1="50" y1="165" x2="310" y2="25" stroke="currentColor" strokeWidth="2" />
    <path d="M298 165 V153 H310 M78 165 A28 28 0 0 0 74.8 151.8" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <text x="37" y="179" fontSize="13" fill="currentColor">P</text>
    <text x="314" y="179" fontSize="13" fill="currentColor">Q</text>
    <text x="314" y="25" fontSize="13" fill="currentColor">R</text>
    <text x="37" y="25" fontSize="13" fill="currentColor">S</text>
    <text x="165" y="78" fontSize="13" fill="currentColor">20 cm</text>
    <text x="82" y="161" fontSize="13" fill="currentColor">30°</text>
  </>),
  "pythagoras-latihan-24": latihanDiagram("Trapesium sama kaki dengan sisi sejajar 10 cm dan 26 cm serta luas 270 cm persegi", <>
    <path d="M27 165 L120 30 H240 L333 165 Z" fill="#bfeaf2" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M68 100 L80 108 M280 108 L292 100" fill="none" stroke="currentColor" strokeWidth="2" />
    <text x="180" y="23" textAnchor="middle" fontSize="13" fill="currentColor">10 cm</text>
    <text x="180" y="185" textAnchor="middle" fontSize="13" fill="currentColor">26 cm</text>
  </>),
};

const latihanDasarTkaTerpilih = latihanDasarTka
  .filter((soal) => ![3, 4, 5, 8, 14, 15, 19].includes(soal.no))
  .map((soal, index) => ({ soal, no: index + 1 }));

const latihanDenganDiagram = latihanDasarTkaTerpilih.map(({ soal, no }) => {
  const soalSvg = `pythagoras-latihan-${soal.no}`;
  return latihanSvgMap[soalSvg] ? { ...soal, no, soalSvg } : { ...soal, no };
});

const TeoremaPage = () => (
  <TKAPemantapanLayout
    title="TEOREMA PYTHAGORAS"
    materiSections={materiSections}
    contohSoal={contohSoal}
    soalSvgMap={{ ...contohSvgMap, ...latihanSvgMap }}
    latihanDasar={latihanDenganDiagram}
    imageScale="half"
  />
);

export default TeoremaPage;

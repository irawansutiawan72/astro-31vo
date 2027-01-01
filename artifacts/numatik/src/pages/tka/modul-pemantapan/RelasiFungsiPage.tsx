import TKAPemantapanLayout from "@/components/tka/TKAPemantapanLayout";
import type { MateriSection, LatihanSoal } from "@/components/tka/TKAPemantapanLayout";

const korespondensiMaps = [
  [0, 1, 2],
  [0, 2, 1],
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
  [2, 1, 0],
] as const;

const KorespondensiDiagrams = () => (
  <div className="mt-4">
    <h4 className="mb-3 font-display text-sm font-bold" style={{ color: "var(--text-primary)" }}>
      Diagram enam korespondensi satu-satu
    </h4>
    <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
      {korespondensiMaps.map((mapping, diagramIndex) => {
        const markerId = `korespondensi-arrow-${diagramIndex + 1}`;
        const nodeY = [48, 86, 124];

        return (
          <div
            key={diagramIndex}
            className="min-w-0 rounded-xl border p-2"
            style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
          >
            <p className="mb-1 text-xs font-bold" style={{ color: "var(--text-secondary)" }}>
              Korespondensi {diagramIndex + 1}
            </p>
            <svg
              viewBox="0 0 220 145"
              className="block h-auto w-full"
              role="img"
              aria-labelledby={`${markerId}-title`}
            >
              <title id={`${markerId}-title`}>Diagram korespondensi satu-satu {diagramIndex + 1}</title>
              <defs>
                <marker
                  id={markerId}
                  markerWidth="7"
                  markerHeight="7"
                  refX="6"
                  refY="3.5"
                  orient="auto"
                  markerUnits="userSpaceOnUse"
                >
                  <path d="M0,0 L7,3.5 L0,7 Z" fill="var(--numatik-accent)" />
                </marker>
              </defs>
              <text x="50" y="19" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--text-primary)">A</text>
              <text x="170" y="19" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--text-primary)">B</text>
              <ellipse cx="50" cy="86" rx="26" ry="54" fill="none" stroke="var(--numatik-accent)" strokeOpacity="0.5" strokeWidth="1.5" />
              <ellipse cx="170" cy="86" rx="26" ry="54" fill="none" stroke="var(--numatik-accent)" strokeOpacity="0.5" strokeWidth="1.5" />
              {mapping.map((targetIndex, sourceIndex) => (
                <line
                  key={`arrow-${sourceIndex}`}
                  x1="78"
                  y1={nodeY[sourceIndex]}
                  x2="142"
                  y2={nodeY[targetIndex]}
                  stroke="var(--numatik-accent)"
                  strokeWidth="2.2"
                  markerEnd={`url(#${markerId})`}
                />
              ))}
              {["a", "b", "c"].map((label, index) => (
                <g key={`domain-${label}`}>
                  <text x="50" y={nodeY[index]} textAnchor="middle" dominantBaseline="middle" fontSize="15" fontWeight="600" fill="var(--text-primary)">{label}</text>
                </g>
              ))}
              {["1", "2", "3"].map((label, index) => (
                <g key={`codomain-${label}`}>
                  <text x="170" y={nodeY[index]} textAnchor="middle" dominantBaseline="middle" fontSize="15" fontWeight="600" fill="var(--text-primary)">{label}</text>
                </g>
              ))}
            </svg>
          </div>
        );
      })}
    </div>
  </div>
);

const materiSections: MateriSection[] = [
  {
    heading: "A. Relasi",
    content: `Relasi dari himpunan A ke himpunan B adalah hubungan yang memasangkan anggota himpunan A dengan anggota himpunan B.

Misalkan $A=\\{1,2,4\\}$ dan $B=\\{2,3,4\\}$. Relasi “faktor dari” memasangkan setiap anggota A yang merupakan faktor dari anggota B. Himpunan pasangan berurutannya adalah $\\{(1,2),(1,3),(1,4),(2,2),(2,4),(4,4)\\}$. Relasi dapat dinyatakan dengan diagram panah, himpunan pasangan berurutan, atau diagram Kartesius.

1. Diagram panah
[IMAGE:https://res.cloudinary.com/s4ge6not/image/upload/v1787457532/fungsi_1_k1ufmz.png]
2. Himpunan pasangan terurut: {(1, 2), (1, 3), (1, 4), (2, 2), (2, 4), (4, 4)}
3. Koordinat Kartesius
[IMAGE:https://res.cloudinary.com/s4ge6not/image/upload/v1787457532/download_gygaky.png]`,
  },
  {
    heading: "B. Domain, Kodomain, Range",
    content: `1. Domain adalah himpunan asal, yaitu himpunan semua masukan fungsi.

2. Kodomain adalah himpunan kawan atau himpunan tujuan fungsi.

3. Range adalah himpunan hasil fungsi, yaitu anggota kodomain yang benar-benar menjadi pasangan dari anggota domain.

Contoh:
[IMAGE:https://res.cloudinary.com/s4ge6not/image/upload/v1787459648/3333_fscqnp.png]
Tentukan Domain, Kodomain dan Range pada diagram panah berikut.
- Dari diagram panah tersebut didapat domainnya adalah $D_f = \\{a, b, c, d, e\\}$.
- Dari diagram panah tersebut didapat kodomainnya adalah $K_f = \\{1, 2, 3, 4, 5\\}$.
- Dari diagram panah tersebut, range-nya adalah $R_f = \\{1, 4, 5\\}$.`,
  },
  {
    heading: "C. Fungsi (Pemetaan)",
    content: `Fungsi (pemetaan) dari himpunan A ke himpunan B adalah hubungan yang memasangkan tepat satu anggota himpunan A dengan anggota himpunan B.

Syarat fungsi:
- Semua anggota domain tidak memiliki lebih dari satu pasangan
- Semua anggota domain harus memiliki pasangan

Jika himpunan A adalah Domain (daerah asal) dan himpunan B adalah kodomain (daerah kawan) maka relasi himpunan A ke himpunan B merupakan fungsi saat anggota domain mempunyai pasangan tepat satu pada kodomain.

[CENTER:Contoh fungsi]
Relasi dari $A=\\{a,b,c\\}$ ke $B=\\{x,y,z\\}$ yang dinyatakan oleh $\\{(a,y),(b,z),(c,z)\\}$ merupakan fungsi karena setiap anggota domain memiliki tepat satu pasangan. Range-nya adalah $\\{y,z\\}$.

[IMAGE_ROW:https://res.cloudinary.com/s4ge6not/image/upload/v1787457531/download_3_s3dn3h.png|https://res.cloudinary.com/s4ge6not/image/upload/v1787457531/download_2_rjpvf9.png]
[CENTER:Contoh bukan fungsi]
Kedua diagram di atas bukan fungsi. Pada diagram pertama, anggota domain $b$ memiliki dua pasangan, $x$ dan $z$. Pada diagram kedua, anggota domain $b$ tidak memiliki pasangan.

Jika himpunan A banyak anggota adalah n(A) dan himpunan B banyak anggota adalah n(B), maka banyaknya fungsi (pemetaan) yang dapat terjadi dapat kita hitung dengan rumus:
[FORMULABOX:Rumus Banyak Fungsi|$n(A \\to B) = n(B)^{n(A)}$|$n(B \\to A) = n(A)^{n(B)}$]`,
  },
  {
    heading: "D. Korespondensi Satu-Satu",
    content: `[SUBHEADING:a. Syarat korespondensi satu-satu]
- Banyaknya anggota domain sama dengan banyaknya anggota kodomain
- Setiap anggota domain dan kodomain memiliki tepat satu pasangan

[SUBHEADING:b. Banyaknya korespondensi 1-1 yang mungkin $f : A \\to B$ yang memiliki anggota domain = banyak anggota kodomain = n adalah]
$n(f) = n! = n \\times (n-1) \\times (n-2) \\times ... \\times 1$

[SUBHEADING:c. Contoh enam korespondensi satu-satu]
Misalkan domain $A = \\{a, b, c\\}$ dan kodomain $B = \\{1, 2, 3\\}$. Enam korespondensi satu-satu yang berbeda adalah:
1. $\\{(a,1),(b,2),(c,3)\\}$
2. $\\{(a,1),(b,3),(c,2)\\}$
3. $\\{(a,2),(b,1),(c,3)\\}$
4. $\\{(a,2),(b,3),(c,1)\\}$
5. $\\{(a,3),(b,1),(c,2)\\}$
6. $\\{(a,3),(b,2),(c,1)\\}$`,
    jsxAfter: <KorespondensiDiagrams />,
  },
  {
    heading: "E. Rumus Fungsi $f(x)$",
    content: `Fungsi linear dapat ditulis dalam bentuk $f(x)=ax+b$. Untuk masukan $k$, nilai fungsinya adalah $f(k)=ak+b$.`,
  },
  {
    heading: "F. Notasi Fungsi dan Nilai Fungsi",
    content: `Notasi fungsi dapat ditulis $f:x\\to y$ atau $f:x\\to f(x)$, dengan $f(x)=y$. Notasi $f(x)$ menyatakan hasil pemetaan masukan $x$.

Untuk nilai fungsi dari suatu domain, hasil yang diperoleh disebut juga daerah hasil (range).

Misalnya diketahui fungsi $f(x) = 2x + 3$, maka nilai fungsi untuk $x = 1$ dinyatakan dalam bentuk:
[BLOCKMATH:f(x) &= 2x + 3 \\\\ f(1) &= 2(1) + 3 \\\\ &= 2 + 3 \\\\ &= 5]`,
  },
];

const contohSoal: LatihanSoal[] = [
  {
    no: 1,
    type: "pgk",
    soal: `Kedai “Boba Time” menjual minuman boba custom. Total harga minuman ditentukan oleh banyaknya varian topping yang dipilih pelanggan. Banyaknya topping dinyatakan dengan variabel $x$ (dalam buah), sedangkan total harga (dalam rupiah) dirumuskan dengan $f(x)=12.000+3.000x$.

Harga dasar minuman tanpa topping adalah Rp12.000,00 dan biaya tambahan setiap jenis topping adalah Rp3.000,00. Dimas membeli boba dengan 2 topping, Eka tanpa topping, dan Fani dengan 4 topping. Pilih semua pernyataan yang pasti benar!`,
    pernyataan: [
      "Pelanggan yang membayar Rp18.000,00 adalah Dimas.",
      "Total harga minuman yang dibeli Fani adalah Rp24.000,00.",
      "Total harga minuman yang dibeli Eka adalah Rp15.000,00.",
      "Fani membayar dua kali harga Eka.",
    ],
    jawabanPGK: [0, 1, 3],
    pembahasan: `Gunakan rumus $f(x)=12.000+3.000x$.

Dimas: $f(2)=12.000+3.000(2)=18.000$, sehingga pernyataan 1 benar.

Fani: $f(4)=12.000+3.000(4)=24.000$, sehingga pernyataan 2 benar.

Eka: $f(0)=12.000+3.000(0)=12.000$, bukan Rp15.000,00, sehingga pernyataan 3 salah.

Perbandingan harga Fani dan Eka adalah $24.000:12.000=2:1$. Jadi Fani membayar dua kali harga Eka dan pernyataan 4 benar.

Jawaban benar: pernyataan 1, 2, dan 4.`,
  },
  {
    no: 2,
    type: "pg",
    soal: `Diketahui relasi dari himpunan $A=\\{2,3,5\\}$ ke himpunan $B=\\{6,10,12,15\\}$. Relasi tersebut dinyatakan oleh pasangan:

$\\{(2,6),(2,10),(2,12),(3,6),(3,12),(3,15),(5,10),(5,15)\\}$.

Relasi yang paling tepat dari himpunan $A$ ke himpunan $B$ adalah ....`,
    options: [
      "A. Kelipatan dari",
      "B. Faktor dari",
      "C. Lebih dari",
      "D. Sama dengan",
    ],
    jawaban: "B",
    pembahasan: `Periksa anggota pertama pada setiap pasangan. Bilangan $2$ merupakan faktor dari $6$, $10$, dan $12$. Bilangan $3$ merupakan faktor dari $6$, $12$, dan $15$. Bilangan $5$ merupakan faktor dari $10$ dan $15$.

Jadi, relasi tersebut adalah “faktor dari”.

Jawaban: B.`,
  },
  {
    no: 3,
    type: "pg",
    soal: `Suatu fungsi $f$ memetakan $x$ ke $y$ dengan pasangan nilai berikut.

$\\begin{array}{c|ccccc} x&-2&-1&0&1&2\\\\ \\hline y&11&8&5&2&-1\\end{array}$

Rumus fungsi $f(x)$ yang sesuai dengan tabel tersebut adalah ....`,
    options: [
      "A. $f(x)=3x+5$",
      "B. $f(x)=-3x+5$",
      "C. $f(x)=-3x-5$",
      "D. $f(x)=2x+5$",
    ],
    jawaban: "B",
    pembahasan: `Saat $x$ bertambah $1$, nilai $y$ berkurang $3$, sehingga gradiennya adalah $a=-3$. Ketika $x=0$, diperoleh $y=5$, sehingga $b=5$.

Dengan bentuk umum $f(x)=ax+b$, diperoleh $f(x)=-3x+5$.

Pengecekan: $f(1)=-3(1)+5=2$ dan $f(2)=-3(2)+5=-1$, sesuai tabel.

Jawaban: B.`,
  },
  {
    no: 4,
    type: "pgk",
    soal: `Grafik hubungan antara durasi sewa mobil (dalam jam) dan total biaya sewa (dalam ribuan rupiah) melalui titik $(0,40)$ dan $(6,160)$. Biaya sewa terdiri dari biaya lepas kunci dan biaya per jam.

Pilih semua pernyataan yang pasti benar!`,
    pernyataan: [
      "Biaya lepas kunci (biaya awal saat 0 jam) adalah Rp40.000,00.",
      "Biaya sewa tiap jam adalah Rp20.000,00.",
      "Total biaya sewa untuk durasi 4 jam adalah Rp120.000,00.",
      "Biaya sewa untuk jam pertama saja adalah Rp20.000,00.",
    ],
    jawabanPGK: [0, 1, 2],
    pembahasan: `Titik $(0,40)$ menunjukkan biaya awal sebesar $40$ ribu rupiah, yaitu Rp40.000,00.

Biaya per jam:
$\\dfrac{160-40}{6-0}=\\dfrac{120}{6}=20$ ribu rupiah, yaitu Rp20.000,00 per jam.

Untuk 4 jam, total biaya:
$40.000+4(20.000)=120.000$.

Untuk durasi 1 jam, total biaya adalah $40.000+20.000=60.000$, bukan Rp20.000,00.

Jawaban benar: pernyataan 1, 2, dan 3.`,
  },
  {
    no: 5,
    type: "pgkbs",
    soal: `Diketahui himpunan $A=\\{x\\mid 2<x\\le 6,\\ x\\in\\mathbb{Z}\\}$ dan himpunan $B=\\{x\\mid 5\\le x\\le 20,\\ x\\in\\mathbb{Z}\\}$. Relasi $f$ dari himpunan $A$ ke himpunan $B$ dirumuskan dengan $f(x)=3x-1$.

Tentukan Benar atau Salah untuk setiap pernyataan berikut.`,
    pernyataan: [
      "Domain relasi $f$ adalah $A=\\{3,4,5,6\\}$.",
      "Range relasi $f$ adalah $\\{8,11,14,17\\}$.",
      "Penyajian relasi $f$ dalam himpunan pasangan berurutan adalah $\\{(3,8),(4,11),(5,14),(6,17)\\}$.",
    ],
    jawabanBS: ["B", "B", "B"],
    pembahasan: `Dari $2<x\\le 6$ dengan $x$ bilangan bulat, diperoleh domain:
$A=\\{3,4,5,6\\}$.

Hitung nilai fungsi:
$f(3)=3(3)-1=8$,
$f(4)=3(4)-1=11$,
$f(5)=3(5)-1=14$, dan
$f(6)=3(6)-1=17$.

Jadi range adalah $\\{8,11,14,17\\}$ dan himpunan pasangan berurutannya adalah $\\{(3,8),(4,11),(5,14),(6,17)\\}$.

Ketiga pernyataan benar.`,
  },
  {
    no: 6,
    type: "pgk",
    soal: "Suatu jasa penyewaan studio musik menentukan biaya sewa berdasarkan fungsi linear $y=5.000d+15.000$, dengan $d$ adalah durasi sewa dalam jam dan $y$ total biaya dalam rupiah. Seorang pemusik memiliki anggaran maksimum Rp80.000,00. Pilih semua pernyataan yang benar!",
    gambar: <StudioMusikGraph />,
    pernyataan: [
      "Model pertidaksamaan untuk anggaran tersebut adalah $5.000d+15.000 \\leq 80.000$.",
      "Durasi sewa maksimal yang dapat dipilih pemusik adalah 13 jam.",
      "Biaya sewa untuk durasi 10 jam adalah Rp65.000,00.",
      "Penambahan durasi sewa selama 2 jam menambah biaya sebesar Rp10.000,00.",
    ],
    jawabanPGK: [0, 1, 2, 3],
    options: [
      "A. 1 dan 2",
      "B. 1, 2, dan 3",
      "C. 1, 3, dan 4",
      "D. 1, 2, 3, dan 4",
    ],
    jawaban: "D",
    pembahasan: "Model anggaran maksimum adalah $5.000d+15.000 \\leq 80.000$, sehingga pernyataan (1) benar.\n\n$5.000d \\leq 65.000 \\Rightarrow d \\leq 13$. Jadi durasi maksimum 13 jam dan pernyataan (2) benar.\n\nUntuk $d=10$, biaya $=5.000(10)+15.000=65.000$, sehingga pernyataan (3) benar.\n\nSetiap tambahan 2 jam menambah biaya $2(5.000)=10.000$ rupiah, sehingga pernyataan (4) benar.\n\nSemua pernyataan benar → Jawaban D.",
  },
  {
    no: 7,
    type: "pgk",
    soal: `Di sebuah klub renang, ukuran papan renang ditentukan dengan rumus $U=H-115$, dengan $U$ ukuran papan dan $H$ tinggi badan dalam sentimeter. Aris memiliki tinggi badan 165 cm, Bella 158 cm, Candra 170 cm, dan Dina 162 cm. Pilih semua pernyataan yang benar!`,
    pernyataan: [
      "Ukuran papan renang Aris adalah 50 cm.",
      "Ukuran papan renang Bella adalah 43 cm.",
      "Ukuran papan renang Candra adalah 55 cm.",
      "Ukuran papan renang Dina adalah 47 cm.",
    ],
    jawabanPGK: [0, 1, 2, 3],
    pembahasan: `Gunakan rumus $U=H-115$ untuk setiap siswa:

Aris: $165-115=50$ cm.
Bella: $158-115=43$ cm.
Candra: $170-115=55$ cm.
Dina: $162-115=47$ cm.

Keempat pernyataan benar.`,
  },
];

const urutanContohSoal = [5, 2, 3, 4, 1];
const contohSoalByNomor = new Map(contohSoal.map((soal) => [soal.no, soal]));
const contohSoalTerurutAwal = urutanContohSoal.map((nomorAsal, index) => {
  const soal = contohSoalByNomor.get(nomorAsal);
  if (!soal) throw new Error(`Contoh soal nomor ${nomorAsal} tidak ditemukan.`);
  return { ...soal, no: index + 1 };
});
function StudioMusikGraph() {
  return (
  <div className="mx-auto my-3 w-full max-w-2xl overflow-hidden rounded-xl border border-cyan-400/30 bg-slate-950/90 p-2 sm:p-3">
    <svg viewBox="0 0 560 280" role="img" aria-labelledby="studio-musik-title studio-musik-desc" className="h-auto w-full">
      <title id="studio-musik-title">Grafik biaya sewa studio musik</title>
      <desc id="studio-musik-desc">Biaya sewa mengikuti y sama dengan 5.000d ditambah 15.000. Batas anggaran 80.000 tercapai pada durasi 13 jam.</desc>
      <rect width="560" height="280" rx="12" fill="#0f172a" />
      <text x="280" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Grafik Biaya Sewa Studio Musik</text>
      <text x="280" y="267" textAnchor="middle" fill="#94a3b8" fontSize="12">Durasi sewa, d (jam)</text>
      <text x="17" y="145" textAnchor="middle" fill="#94a3b8" fontSize="12" transform="rotate(-90 17 145)">Biaya (ribu rupiah)</text>
      <rect x="70" y="65" width="390" height="130" fill="#06b6d4" fillOpacity="0.08" />
      {[0, 20, 40, 60, 80].map((value) => {
        const y = 195 - value * 1.625;
        return (
          <g key={value}>
            <line x1="70" y1={y} x2="490" y2={y} stroke="#334155" strokeDasharray={value ? "4 5" : undefined} />
            <text x="58" y={y + 4} textAnchor="end" fill="#94a3b8" fontSize="10">{value}</text>
          </g>
        );
      })}
      {[0, 5, 10, 13].map((value) => {
        const x = 70 + value * 30;
        return (
          <g key={value}>
            <line x1={x} y1="65" x2={x} y2="195" stroke="#334155" strokeDasharray={value ? "4 5" : undefined} />
            <text x={x} y="213" textAnchor="middle" fill="#94a3b8" fontSize="10">{value}</text>
          </g>
        );
      })}
      <line x1="70" y1="195" x2="490" y2="195" stroke="#cbd5e1" strokeWidth="1.5" />
      <line x1="70" y1="65" x2="70" y2="195" stroke="#cbd5e1" strokeWidth="1.5" />
      <line x1="70" y1="65" x2="490" y2="65" stroke="#f59e0b" strokeDasharray="8 6" strokeWidth="2" />
      <text x="480" y="58" textAnchor="end" fill="#fbbf24" fontSize="10">Batas anggaran: Rp80.000</text>
      <line x1="70" y1="170.625" x2="460" y2="65" stroke="#22d3ee" strokeWidth="4" strokeLinecap="round" />
      <circle cx="70" cy="170.625" r="5" fill="#22d3ee" stroke="#ecfeff" strokeWidth="2" />
      <circle cx="370" cy="89.375" r="5" fill="#34d399" stroke="#ecfdf5" strokeWidth="2" />
      <circle cx="460" cy="65" r="6" fill="#a78bfa" stroke="#f5f3ff" strokeWidth="2" />
      <text x="378" y="84" fill="#a7f3d0" fontSize="10">(10, 65)</text>
      <text x="450" y="82" textAnchor="end" fill="#c4b5fd" fontSize="10">(13, 80)</text>
    </svg>
  </div>
  );
}
const soalContohNomor7 = contohSoalByNomor.get(7);
if (!soalContohNomor7) throw new Error("Contoh soal nomor 7 tidak ditemukan.");
const soalContohNomor6 = contohSoalByNomor.get(6);
if (!soalContohNomor6) throw new Error("Contoh soal nomor 6 tidak ditemukan.");
const contohSoalTerurut = [...contohSoalTerurutAwal, soalContohNomor6, soalContohNomor7];

const diagramLatihanNo3 = (
  <svg
    viewBox="0 0 520 230"
    role="img"
    aria-label="Diagram panah: domain A berisi 1, 4, 9, 10 dan kodomain B berisi 1, 2, 3, 4, 5"
    className="mx-auto my-2 h-auto w-full max-w-lg rounded-lg border border-border bg-background p-3 text-foreground"
  >
    <defs>
      <marker id="relasi-no3-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
      </marker>
    </defs>
    <text x="155" y="26" textAnchor="middle" fontSize="16" fontWeight="bold">A</text>
    <text x="365" y="26" textAnchor="middle" fontSize="16" fontWeight="bold">B</text>
    <ellipse cx="155" cy="125" rx="55" ry="91" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <ellipse cx="365" cy="125" rx="55" ry="105" fill="none" stroke="currentColor" strokeWidth="1.5" />
    {[
      { from: "1", to: "1", fromY: 72, toY: 55 },
      { from: "4", to: "2", fromY: 108, toY: 91 },
      { from: "9", to: "3", fromY: 144, toY: 127 },
      { from: "10", to: "4", fromY: 180, toY: 163 },
    ].map(({ from, to, fromY, toY }) => (
      <g key={from}>
        <path d={`M 177 ${fromY} Q 260 ${(fromY + toY) / 2} 338 ${toY}`} fill="none" stroke="#f59e0b" strokeWidth="1.8" markerEnd="url(#relasi-no3-arrow)" />
        <circle cx="140" cy={fromY} r="3" fill="currentColor" />
        <text x="130" y={fromY + 5} textAnchor="end" fontSize="14">{from}</text>
        <circle cx="350" cy={toY} r="3" fill="currentColor" />
        <text x="360" y={toY + 5} fontSize="14">{to}</text>
      </g>
    ))}
    <circle cx="350" cy="199" r="3" fill="currentColor" />
    <text x="360" y="204" fontSize="14">5</text>
    <text x="155" y="224" textAnchor="middle" fontSize="12">Domain</text>
    <text x="365" y="224" textAnchor="middle" fontSize="12">Kodomain</text>
  </svg>
);

const diagramPilihanRelasiA = (
  <svg
    viewBox="0 0 410 200"
    role="img"
    aria-label="Diagram pilihan A: anggota domain 3 tidak memiliki pasangan"
    className="mx-auto my-2 h-auto w-full max-w-sm rounded-lg border border-border bg-background p-3 text-foreground"
  >
    <defs>
      <marker id="relasi-option-a-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
      </marker>
    </defs>
    <text x="100" y="20" textAnchor="middle" fontSize="15" fontWeight="bold">A</text>
    <text x="300" y="20" textAnchor="middle" fontSize="15" fontWeight="bold">B</text>
    <ellipse cx="100" cy="106" rx="45" ry="78" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <ellipse cx="300" cy="106" rx="45" ry="78" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 124 65 Q 205 65 276 80" fill="none" stroke="#f59e0b" strokeWidth="1.8" markerEnd="url(#relasi-option-a-arrow)" />
    <path d="M 124 105 Q 205 105 276 130" fill="none" stroke="#f59e0b" strokeWidth="1.8" markerEnd="url(#relasi-option-a-arrow)" />
    <text x="88" y="70" textAnchor="end" fontSize="14">1</text>
    <text x="88" y="110" textAnchor="end" fontSize="14">2</text>
    <text x="88" y="150" textAnchor="end" fontSize="14">3</text>
    <text x="312" y="85" fontSize="14">x</text>
    <text x="312" y="135" fontSize="14">y</text>
  </svg>
);

const diagramTkaFungsi = (
  <svg
    viewBox="0 0 600 250"
    role="img"
    aria-label="Tiga diagram relasi: diagram pertama memiliki anggota domain tanpa pasangan, diagram kedua memiliki anggota domain dengan dua pasangan, dan diagram ketiga merupakan fungsi"
    className="mx-auto my-2 h-auto w-full max-w-3xl rounded-lg border border-border bg-background p-2 text-foreground"
  >
    <defs>
      <marker id="tka-fungsi-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
      </marker>
    </defs>
    {[0, 1, 2].map((diagram) => {
      const offset = diagram * 200;
      const arrows = diagram === 0
        ? [[5, 155], [13, 75], [17, 195]]
        : diagram === 1
          ? [[5, 75], [9, 155], [13, 115], [13, 195], [17, 75]]
          : [[5, 115], [9, 75], [13, 195], [17, 155]];
      return (
        <g key={diagram}>
          <rect x={offset + 3} y="3" width="194" height="244" rx="8" fill="none" stroke="currentColor" strokeOpacity="0.35" />
          <text x={offset + 100} y="20" textAnchor="middle" fontSize="13" fontWeight="bold">Diagram {diagram + 1}</text>
          <text x={offset + 50} y="47" textAnchor="middle" fontSize="12" fontWeight="bold">A</text>
          <text x={offset + 150} y="47" textAnchor="middle" fontSize="12" fontWeight="bold">B</text>
          <ellipse cx={offset + 50} cy="145" rx="34" ry="87" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <ellipse cx={offset + 150} cy="145" rx="34" ry="87" fill="none" stroke="currentColor" strokeWidth="1.3" />
          {arrows.map(([from, to], index) => {
            const fromY = from === 5 ? 75 : from === 9 ? 115 : from === 13 ? 155 : 195;
            const controlY = (fromY + to) / 2 + (index % 2 === 0 ? -6 : 6);
            return (
              <path
                key={`${from}-${to}-${index}`}
                d={`M ${offset + 66} ${fromY} Q ${offset + 108} ${controlY} ${offset + 134} ${to}`}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="1.5"
                markerEnd="url(#tka-fungsi-arrow)"
              />
            );
          })}
          {[["5", 75], ["9", 115], ["13", 155], ["17", 195]].map(([label, y]) => (
            <text key={label} x={offset + 45} y={Number(y) + 4} textAnchor="end" fontSize="11">{label}</text>
          ))}
          {[["p", 75], ["q", 115], ["r", 155], ["s", 195]].map(([label, y]) => (
            <text key={label} x={offset + 155} y={Number(y) + 4} fontSize="11">{label}</text>
          ))}
        </g>
      );
    })}
  </svg>
);

const latihanDasar: LatihanSoal[] = [
  { no: 2, soal: "Himpunan pasangan berurut berikut: (2, 4), (2, 10), (2, 12), (3, 12), (5, 10), merupakan relasi dari A = {2, 3, 5} ke B = {4, 7, 10, 12}. Relasi yang menghasilkan himpunan pasangan berurut itu adalah ...", options: ["A. Faktor dari", "B. Kelipatan dari", "C. Lebih dari", "D. Hasil kali dari"], jawaban: "A", pembahasan: "Untuk setiap anggota A, pasangkan dengan semua anggota B yang habis dibagi olehnya:\n2 adalah faktor dari 4, 10, dan 12;\n3 adalah faktor dari 12;\n5 adalah faktor dari 10.\nPasangan tersebut tepat menghasilkan himpunan yang diberikan, jadi relasinya adalah “faktor dari”.\nJawaban A." },
  { no: 3, soal: "Perhatikan gambar diagram panah berikut.\n[DIAGRAM]\nHimpunan daerah kawan (kodomain) dari diagram panah di atas adalah ...", soalSvg: "3", options: ["A. {1, 2, 3, 4, 5}", "B. {1, 2, 3, 4}", "C. {1, 4, 9, 10}", "D. {5}"], jawaban: "A", pembahasan: "Kodomain adalah himpunan semua anggota di sisi kanan diagram panah, bukan hanya anggota yang mendapat panah. Sisi kanan diagram berisi $\\{1,2,3,4,5\\}$, sehingga kodomainnya adalah $\\{1,2,3,4,5\\}$.\nJawaban A." },
  { no: 4, soal: "Diagram panah di bawah ini yang merupakan pemetaan adalah...", options: ["A. Diagram A", "B|https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117345/RELASI_DAN_FUNGSI_LATIHAN_DASAR_NO_4_PG_B_qqfu2l.png", "C|https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117344/RELASI_DAN_FUNGSI_LATIHAN_DASAR_NO_4_PG_C_ws13ue.png", "D|https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117344/RELASI_DAN_FUNGSI_LATIHAN_DASAR_NO_4_PG_D_orckfe.png"], jawaban: "D", pembahasan: "Syarat pemetaan (fungsi) adalah setiap anggota domain memiliki tepat satu pasangan. Pada diagram D, setiap anggota domain memiliki tepat satu panah, sehingga D adalah pemetaan. Diagram A memiliki anggota domain tanpa pasangan; diagram B atau C gagal memenuhi syarat tepat satu pasangan.\nJawaban D." },
  {
    no: 5,
    type: "pgk",
    soal: "Perhatikan empat himpunan pasangan berikut.\n(1) {(1, a), (2, b), (3, b)}\n(2) {(1, a), (1, b), (3, c)}\n(3) {(2, 4), (4, 8), (6, 12)}\n(4) {(2, 4), (2, 8), (6, 12)}\nPilih semua pernyataan yang benar tentang pemetaan!",
    pernyataan: [
      "Himpunan (1) merupakan pemetaan karena setiap anggota domain memiliki tepat satu pasangan.",
      "Himpunan (2) merupakan pemetaan karena setiap anggota kodomain boleh memiliki lebih dari satu pasangan.",
      "Himpunan (3) merupakan pemetaan karena setiap anggota domain memiliki tepat satu pasangan.",
      "Himpunan (4) merupakan pemetaan karena satu anggota domain boleh memiliki beberapa pasangan.",
    ],
    jawabanPGK: [0, 2],
    pembahasan: "Pemetaan mensyaratkan setiap anggota domain memiliki tepat satu pasangan.\n\n(1) {(1, a), (2, b), (3, b)} merupakan pemetaan: 1→a, 2→b, dan 3→b.\n(2) {(1, a), (1, b), (3, c)} bukan pemetaan karena anggota domain 1 memiliki dua pasangan.\n(3) {(2, 4), (4, 8), (6, 12)} merupakan pemetaan: setiap anggota domain memiliki satu pasangan.\n(4) {(2, 4), (2, 8), (6, 12)} bukan pemetaan karena anggota domain 2 memiliki dua pasangan.\n\nJadi, pernyataan yang benar adalah pernyataan 1 dan 3.",
  },
  { no: 7, soal: "Diketahui A = {a, b, c} dan B = {1, 2, 3, 4, 5}. Banyak pemetaan yang mungkin dari A ke B adalah ...", options: ["A. 15", "B. 32", "C. 125", "D. 243"], jawaban: "C", pembahasan: "n(A) = 3, n(B) = 5\nBanyak pemetaan dari A ke B = $n(B)^{n(A)} = 5^3 = 125$\nSetiap anggota A (ada 3) bisa dipasangkan ke salah satu dari 5 anggota B.\nJawaban C" },
  {
    no: 8,
    type: "pgk",
    soal: "Diberikan fungsi $f(x) = 2x - 2$ dengan domain $\\{x \\mid -1 \\leq x \\leq 2,\\ x \\in \\mathbb{Z}\\}$. Pilih semua pernyataan yang benar!",
    pernyataan: [
      "Domain fungsi adalah $\\{-1, 0, 1, 2\\}$.",
      "Nilai $f(-1)$ adalah $-4$.",
      "Range fungsi adalah $\\{-4, -2, 0, 2\\}$.",
      "Nilai $f(2)$ adalah $4$.",
    ],
    jawabanPGK: [0, 1, 2],
    pembahasan: "Karena domain memuat bilangan bulat dari -1 sampai 2, diperoleh domain $\\{-1, 0, 1, 2\\}$.\n\nHitung nilai fungsi:\n$f(-1)=2(-1)-2=-4$,\n$f(0)=2(0)-2=-2$,\n$f(1)=2(1)-2=0$, dan\n$f(2)=2(2)-2=2$.\n\nJadi range fungsi adalah $\\{-4,-2,0,2\\}$. Pernyataan 1, 2, dan 3 benar, sedangkan pernyataan 4 salah.",
  },
  {
    no: 9,
    type: "pgk",
    soal: "Diketahui rumus fungsi $f(x) = -4x + 7$. Pilih semua pernyataan yang benar!",
    pernyataan: [
      "Nilai $f(-2)$ adalah $15$.",
      "Nilai $f(0)$ adalah $7$.",
      "Nilai $f(2)$ adalah $-1$.",
      "Nilai $f(-2)$ adalah $-15$.",
    ],
    jawabanPGK: [0, 1, 2],
    pembahasan: "Gunakan rumus $f(x)=-4x+7$.\n\n$f(-2)=-4(-2)+7=15$,\n$f(0)=-4(0)+7=7$, dan\n$f(2)=-4(2)+7=-1$.\n\nJadi, pernyataan 1, 2, dan 3 benar, sedangkan pernyataan 4 salah.",
  },
  { no: 10, soal: "Diketahui rumus fungsi $f(x) = 3x + 2$. Nilai dari $f(4y - 7)$ adalah...", options: ["A. $12y - 23$", "B. $12y - 19$", "C. $12y - 11$", "D. $12y - 5$"], jawaban: "B", pembahasan: "f(x) = 3x + 2\nSubstitusi x = (4y - 7):\nf(4y - 7) = 3(4y - 7) + 2\n= 12y - 21 + 2\n= 12y - 19 → Jawaban B" },
  { no: 11, soal: "Jika $f(x) = 5x + 4$, maka nilai dari $f(2m - 1)$ adalah ....", options: ["A. $10m - 9$", "B. $10m - 1$", "C. $5m - 1$", "D. $5m + 9$"], jawaban: "B", pembahasan: "f(x) = 5x + 4\nSubstitusi x = (2m - 1):\nf(2m - 1) = 5(2m - 1) + 4\n= 10m - 5 + 4\n= 10m - 1 → Jawaban B" },
  { no: 12, soal: "Diketahui rumus fungsi $f(x) = 2x - 5$. Jika $f(k) = -15$ maka nilai k adalah...", options: ["A. -10", "B. -5", "C. 5", "D. 10"], jawaban: "B", pembahasan: "f(k) = 2k - 5 = -15\n2k = -15 + 5\n2k = -10\nk = -5 → Jawaban B" },
  { no: 13, soal: "Diketahui rumus $f(x) = 3x + 12$. Jika $f(m) = -24$, maka nilai m adalah ...", options: ["A. -24", "B. -12", "C. 24", "D. 48"], jawaban: "B", pembahasan: "f(m) = 3m + 12 = -24\n3m = -24 - 12\n3m = -36\nm = -12 → Jawaban B" },
  { no: 14, soal: "Jika $f(x-1) = 2x + 3$ maka $f(2) = ...$", options: ["A. 8", "B. 9", "C. 10", "D. 11"], jawaban: "B", pembahasan: "f(x-1) = 2x + 3\nMisalkan u = x - 1, maka x = u + 1\nf(u) = 2(u + 1) + 3 = 2u + 2 + 3 = 2u + 5\nf(2) = 2(2) + 5 = 4 + 5 = 9 → Jawaban B" },
  { no: 15, soal: "Diketahui $A$ adalah himpunan faktor positif dari 8 dan $B=\\{1,3,5\\}$. Banyak pemetaan dari $A$ ke $B$ adalah ....", options: ["A. 81", "B. 64", "C. 27", "D. 16"], jawaban: "A", pembahasan: "$A=\\{1,2,4,8\\}$ sehingga $n(A)=4$, sedangkan $n(B)=3$.\nBanyak pemetaan dari $A$ ke $B$ adalah $n(B)^{n(A)}=3^4=81$.\nJawaban A." },
  { no: 16, soal: "Grafik fungsi $f(x) = 2x + 2$, dengan $x \\in R$ adalah...", options: ["A|https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117343/RELASI_DAN_FUNGSI_LATIHAN_DASAR_NO_16_PG_A_tojc5t.png", "B|https://res.cloudinary.com/s4ge6not/image/upload/v1783117344/RELASI_DAN_FUNGSI_LATIHAN_DASAR_NO_16_PG_B_kudrql.png", "C|https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117344/RELASI_DAN_FUNGSI_LATIHAN_DASAR_NO_16_PG_C_aoj0zg.png", "D|https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117342/RELASI_DAN_FUNGSI_LATIHAN_DASAR_NO_16_PG_D_iwa1ee.png"], jawaban: "D", pembahasan: "f(x) = 2x + 2 adalah fungsi linear.\nGradien (kemiringan) = 2 (naik ke kanan).\nTitik potong sumbu-y: f(0) = 2(0) + 2 = 2, yaitu titik (0, 2). Titik potong sumbu-x: 0 = 2x + 2 sehingga x = -1, yaitu titik (-1, 0).\nGrafik D melalui titik (1, 4) dan (-2, -2), sesuai dengan f(x) = 2x + 2.\nJawaban D" },
  { no: 17, soal: "Jika $f(2x + 1) = 4x + 1$, maka $f(-2) = ...$", options: ["A. -5", "B. -4", "C. 3", "D. 4"], jawaban: "A", pembahasan: "Misalkan $u=2x+1$, sehingga $x=\\frac{u-1}{2}$. Maka $f(u)=4\\left(\\frac{u-1}{2}\\right)+1=2u-1$, sehingga $f(-2)=2(-2)-1=-5$. Jawaban A." },
  { no: 20, soal: "Diketahui fungsi $f(x)=ax+b$. Jika $f(4)=5$ dan $f(-2)=-13$, nilai $a+b$ adalah ...", options: ["A. 10", "B. 4", "C. -4", "D. -10"], jawaban: "C", pembahasan: "$f(4)=5$ dan $f(-2)=-13$ menghasilkan sistem $4a+b=5$ dan $-2a+b=-13$.\nKurangkan persamaan kedua dari persamaan pertama: $6a=18$, sehingga $a=3$. Substitusikan ke $4a+b=5$: $b=-7$.\nJadi, $a+b=3+(-7)=-4$ → Jawaban C." },
  { no: 21, soal: "Suatu fungsi dirumuskan $f(x) = 7x - 1$, jika $f(a) = 48$ dan $f(b) = -22$ maka $a + b$ adalah ...", options: ["A. -4", "B. 4", "C. 7", "D. 9"], jawaban: "B", pembahasan: "f(a) = 7a - 1 = 48 → 7a = 49 → a = 7\nf(b) = 7b - 1 = -22 → 7b = -21 → b = -3\na + b = 7 + (-3) = 4 → Jawaban B" },
  { no: 22, soal: "Sebuah perusahaan taksi memasang tarif seperti grafik berikut.\n[IMAGE:https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117343/RELASI_DAN_FUNGSI_LATIHAN_DASAR_NO_22_cc6y53.png]\nAriel pergi ke rumah nenek yang berjarak 25 kilometer dengan menggunakan taksi tersebut. Berapa tarif taksi yang harus dibayar Ariel?", options: ["A. Rp66.000,00", "B. Rp73.000,00", "C. Rp82.000,00", "D. Rp143.000,00"], jawaban: "C", pembahasan: "Grafik melalui titik $(2,13)$ dan $(4,19)$, dengan jarak dalam kilometer dan tarif dalam ribuan rupiah. Tarif bertambah $\\frac{19-13}{4-2}=3$ ribu rupiah per kilometer. Dari titik $(2,13)$, tarif awal adalah $13-2(3)=7$ ribu rupiah.\nPada jarak 25 km, tarifnya $7+3(25)=82$ ribu rupiah, yaitu Rp82.000,00 → Jawaban C." },
  { no: 23, soal: "Sebuah kota terdapat dua perusahaan taksi A dan taksi B. Perusahaan tersebut menawarkan tarif taksi seperti tabel berikut.\n[IMAGE:https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117343/RELASI_DAN_FUNGSI_LATIHAN_DASAR_NO_23_fiorev.png]\nPenumpang taksi dapat memilih tarif taksi yang lebih murah. Amir ingin pergi ke Bioskop yang berjarak 8 km dari rumahnya. Agar diperoleh biaya yang lebih murah, taksi manakah yang sebaiknya digunakan oleh Amir?", options: ["A. Taksi A, karena lebih murah karena lebih kecil sehingga akan terus murah.", "B. Taksi B, karena tarif taksi lebih murah.", "C. Taksi A, karena lebih murah seribu rupiah.", "D. Taksi B, karena lebih murah seribu rupiah."], jawaban: "C", pembahasan: "Pola tarif Taksi A: awal 13.000, per 2 km tambah 2.000. Tarif per km = 1.000\nPola tarif Taksi B: awal 6.000, per 2 km tambah 4.000. Tarif per km = 2.000\nRumus Taksi A: T_A = 13.000 + 1.000×d\nRumus Taksi B: T_B = 6.000 + 2.000×d\nUntuk d = 8 km:\nT_A = 13.000 + 8.000 = 21.000\nT_B = 6.000 + 16.000 = 22.000\nTaksi A lebih murah Rp1.000 → Jawaban C" },
];

const soalTkaRelasiFungsi: LatihanSoal[] = [
  {
    no: 31,
    type: "pgkbs",
    sourceLabel: "TKA Matematika 2026",
    soal: "Perhatikan diagram panah berikut ini.\n[DIAGRAM]\nApakah diagram 1, diagram 2, dan diagram 3 merupakan fungsi? Tentukan Fungsi atau Bukan Fungsi pada setiap diagram berikut!",
    soalSvg: "tka-fungsi",
    pernyataan: ["Diagram 1", "Diagram 2", "Diagram 3"],
    jawabanBS: ["S", "S", "B"],
    jawabanBSLabels: { benar: "Fungsi", salah: "Bukan Fungsi" },
    pembahasan: "Diagram 1 bukan fungsi karena anggota domain 9 tidak memiliki pasangan. Diagram 2 bukan fungsi karena anggota domain 13 memiliki dua pasangan. Diagram 3 merupakan fungsi karena setiap anggota domain memiliki tepat satu pasangan.",
  },
  {
    no: 32,
    type: "pgkbs",
    sourceLabel: "TKA Matematika 2026",
    soal: "Pembayaran air PDAM setiap rumah berbeda-beda tergantung banyaknya pemakaian air. Biaya pemasangan awal adalah Rp800.000,00. Tarif pemakaian air berdasarkan banyak air yang digunakan dengan pemasangan awal dapat dilihat pada grafik berikut.\n[IMAGE:https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_auto,dpr_auto,c_limit/v1793855054/Gemini_Generated_Image_289yd1289yd1289y_1_vxd5n0.jpg]\n\nSeseorang menghabiskan biaya Rp920.000,00 dalam 1 bulan pemakaian dengan pemasangan baru. Tentukan Benar atau Salah pada setiap pernyataan berikut!",
    pernyataan: [
      "Jumlah pemakaian air mencapai 60 m³.",
      "Orang tersebut akan menghabiskan biaya sebesar Rp120.000,00 jika tanpa pemasangan baru.",
      "Tarif dapat mencapai 1 juta jika pemakaian air kurang dari 90 m³ dengan pemasangan baru.",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Biaya pemakaian air tanpa pemasangan baru adalah Rp920.000,00 − Rp800.000,00 = Rp120.000,00. Berdasarkan grafik, biaya pemakaian Rp120.000,00 bersesuaian dengan 60 m³, sehingga pernyataan (1) dan (2) benar. Tarif pada pemakaian di bawah 90 m³ belum mencapai Rp1.000.000,00 dengan biaya pemasangan awal, sehingga pernyataan (3) salah.",
  },
  {
    no: 33,
    type: "pg",
    sourceLabel: "TKA Matematika 2026",
    soal: "Naura menggunakan operator seluler \"Nusantara Mobile\". Naura menuliskan pilihan paket kuota dan harganya dalam bentuk himpunan pasangan berurutan berikut.\n[IMAGE:https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_auto,dpr_auto,c_limit/v1793778725/fungsi_3_kpvuu5.png]\nJika $x$ adalah paket kuota dalam GB, rumus fungsi $f(x)$ yang menyatakan harga paket kuota adalah …",
    options: [
      "A. $f(x)=2.000x+4.000$",
      "B. $f(x)=2.000x+1.000$",
      "C. $f(x)=1.800x+9.000$",
      "D. $f(x)=1.800x+5.000$",
    ],
    jawaban: "D",
    pembahasan: "Dari pasangan $(5,14.000)$ dan $(10,23.000)$, gradiennya adalah $\\frac{23.000-14.000}{10-5}=1.800$. Substitusi pasangan $(5,14.000)$ ke $f(x)=1.800x+b$ menghasilkan $b=5.000$. Jadi, $f(x)=1.800x+5.000$, yaitu pilihan D.",
  },
];

const latihanPindahanPLSV: LatihanSoal[] = [
  {
    no: 34,
    type: "pg",
    soal: "Sebuah usaha percetakan spanduk menentukan harga layanan berdasarkan fungsi keuntungan harian $F(x)=15x-300$ (dalam ribuan rupiah), dengan $x$ menyatakan luas spanduk yang dicetak dalam meter persegi ($m^2$). Jika pemilik percetakan menginginkan keuntungan harian berada di rentang Rp450.000,00 sampai Rp1.200.000,00, maka rentang luas spanduk ($x$) yang harus dicetak sehari adalah ...",
    options: [
      "A. $40 \\leq x \\leq 90$",
      "B. $50 \\leq x \\leq 100$",
      "C. $50 \\leq x \\leq 110$",
      "D. $60 \\leq x \\leq 100$",
    ],
    jawaban: "B",
    pembahasan: "Karena $F(x)$ dinyatakan dalam ribuan rupiah, rentang keuntungan tersebut adalah $450 \\leq F(x) \\leq 1.200$.\n$450 \\leq 15x - 300 \\leq 1.200$\n$750 \\leq 15x \\leq 1.500$\n$50 \\leq x \\leq 100$\nJadi, luas spanduk yang harus dicetak berada pada rentang $50 \\leq x \\leq 100$ $m^2$ → Jawaban B",
  },
  {
    no: 35,
    type: "pg",
    soal: "Suatu katering makanan menghitung pendapatan bersih harian $P(n)$ (dalam ribuan rupiah) berdasarkan jumlah porsi $n$ yang terjual melalui rumus fungsi $P(n)=10n-150$. Jika pengelola menargetkan pendapatan bersih minimal Rp350.000,00 dan maksimal Rp750.000,00 per hari, tentukan daerah asal ($n$) atau rentang porsi makanan yang harus terjual!",
    options: [
      "A. $40 \\leq n \\leq 80$",
      "B. $50 \\leq n \\leq 90$",
      "C. $50 \\leq n \\leq 100$",
      "D. $60 \\leq n \\leq 90$",
    ],
    jawaban: "B",
    pembahasan: "Karena $P(n)$ dinyatakan dalam ribuan rupiah, target pendapatan menjadi:\n$350 \\leq 10n - 150 \\leq 750$\n$500 \\leq 10n \\leq 900$\n$50 \\leq n \\leq 90$\nJadi, jumlah porsi yang harus terjual adalah $50 \\leq n \\leq 90$ porsi → Jawaban B",
  },
  {
    no: 36,
    type: "pgkbs",
    soal: "Jasa kurir Express menerapkan tarif pengiriman barang berdasarkan jarak tempuh $x$ (dalam km) dengan aturan biaya penanganan awal Rp6.000,00 dan tarif tiap kilometer Rp4.000,00. Pelanggan memiliki anggaran maksimum sebesar Rp100.000,00 untuk satu kali kirim. Tentukan kebenaran dari setiap pernyataan berikut!",
    pernyataan: [
      "Model matematika dari masalah tersebut adalah $4.000x+6.000 \\leq 100.000$.",
      "Jarak maksimum pengiriman yang masih dapat dijangkau adalah 23,5 km.",
      "Jika jarak pengiriman 20 km, maka biaya total yang harus dibayar adalah Rp86.000,00.",
    ],
    jawabanBS: ["B", "B", "B"],
    pembahasan: "Biaya total terdiri dari biaya penanganan awal dan biaya berdasarkan jarak:\n$4.000x+6.000 \\leq 100.000$\n→ Pernyataan (1) BENAR.\n\n$4.000x \\leq 94.000 \\Rightarrow x \\leq 23,5$\nJarak maksimum adalah 23,5 km → Pernyataan (2) BENAR.\n\nUntuk jarak 20 km:\n$4.000(20)+6.000=80.000+6.000=86.000$\nBiaya totalnya Rp86.000,00 → Pernyataan (3) BENAR.",
  },
];

const latihanTambahan: LatihanSoal[] = [
  { no: 37, soal: "Suatu relasi $R:X\\to Y$ dinyatakan dalam himpunan pasangan berurutan $\\{(2,7),(4,11),(5,p),(7,q)\\}$. Jika aturan relasi dirumuskan dengan $f(x)=2x+3$, nilai $p+q$ adalah ....", options: ["A. $30$", "B. $32$", "C. $34$", "D. $36$"], jawaban: "A", pembahasan: "$p=f(5)=2(5)+3=13$.\n$q=f(7)=2(7)+3=17$.\n$p+q=13+17=30$.\nJawaban A." },
  { no: 38, soal: "Tempat penyewaan sepeda motor mengenakan tarif awal Rp10.000,00 dan tarif tambahan Rp5.000,00 untuk setiap jam. Jika total pembayaran Rp35.000,00, durasi sewa adalah ....", options: ["A. $3$ jam", "B. $4$ jam", "C. $5$ jam", "D. $6$ jam"], jawaban: "C", pembahasan: "Misalkan durasi $t$ jam. Modelnya $35.000=10.000+5.000t$.\n$25.000=5.000t$, sehingga $t=5$ jam.\nJawaban C." },
];

const semuaLatihan = [...latihanDasar, ...soalTkaRelasiFungsi, ...latihanPindahanPLSV, ...latihanTambahan];
const latihanById = new Map(semuaLatihan.map((soal) => [soal.no, soal]));
if (latihanById.size !== semuaLatihan.length) {
  throw new Error("ID internal latihan Relasi dan Fungsi harus unik.");
}

const urutanLatihanSoal = [2, 3, 31, 32, 33, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 20, 21, 22, 23, 37, 38, 34, 35, 36];
if (urutanLatihanSoal.length !== latihanById.size || new Set(urutanLatihanSoal).size !== latihanById.size) {
  throw new Error("Urutan latihan Relasi dan Fungsi harus mencakup setiap soal tepat satu kali.");
}

const latihanSoalTerurut = urutanLatihanSoal.map((id, index) => {
  const soal = latihanById.get(id);
  if (!soal) throw new Error(`Latihan Relasi dan Fungsi dengan ID ${id} tidak ditemukan.`);
  return { ...soal, no: index + 1 };
});

const RelasiFungsiPage = () => (
  <TKAPemantapanLayout
    title="RELASI DAN FUNGSI"
    backPath="/smp/tka/modul-pemantapan"
    materiSections={materiSections}
    contohSoal={contohSoalTerurut}
    imageScale="default"
    soalSvgMap={{ "3": diagramLatihanNo3, "tka-fungsi": diagramTkaFungsi }}
    optionSvgMap={{ "A. Diagram A": diagramPilihanRelasiA }}
    latihanDasar={latihanSoalTerurut}
  />
);

export default RelasiFungsiPage;

import TKAPemantapanLayout from "@/components/tka/TKAPemantapanLayout";
import type { MateriSection, LatihanSoal } from "@/components/tka/TKAPemantapanLayout";
import { bangunRuangSisiDatarDasarPembahasan } from "@/data/pembahasan/bangunRuangSisiDatarDasar";
import { tkaBangunRuangSisiDatarPembahasan } from "@/data/pembahasan/tkaBangunRuangSisiDatar";
import BangunRuangSisiDatarRingkasanMateri from "@/components/tka/BangunRuangSisiDatarRingkasanMateri";

const toPembahasanText = (soalNo: number) => {
  const pembahasan =
    tkaBangunRuangSisiDatarPembahasan[soalNo] ??
    bangunRuangSisiDatarDasarPembahasan[soalNo];
  if (!pembahasan) return undefined;

  return [
    `Konsep & Trik: ${pembahasan.konsepTrik}`,
    `Step-by-Step Penyelesaian:\n${pembahasan.stepByStep}`,
    `Tips: ${pembahasan.tips}`,
    `Kesimpulan: ${pembahasan.kesimpulan}`,
  ].join("\n\n");
};

const materiSections: MateriSection[] = [
  { heading: "A. Ringkasan Materi Bangun Ruang Sisi Datar", renderContent: () => <BangunRuangSisiDatarRingkasanMateri /> },
];

const latihanDasarTkaLama: LatihanSoal[] = [
  { no: 1, soal: "Perhatikan rangkaian persegi pada gambar A–D. Manakah yang dapat dilipat menjadi kubus dengan keenam sisi berbeda dan tanpa ada sisi yang bertumpuk?", options: ["A. Gambar A", "B. Gambar B", "C. Gambar C", "D. Gambar D"] },
  { no: 2, soal: "Perhatikan gambar!\nAgar dapat membentuk balok, persegipanjang yang harus dihilangkan bernomor ....", options: ["A. 5 dan 6", "B. 5 dan 7", "C. 1 dan 7", "D. 1 dan 8"] },
  { no: 3, soal: "Daerah yang diarsir pada gambar disebut ....", options: ["A. Diagonal bidang", "B. Bidang diagonal", "C. Diagonal ruang", "D. Diagonal sisi"] },
  { no: 4, soal: "Banyaknya diagonal ruang dan bidang diagonal balok adalah ...", options: ["A. 4 dan 6", "B. 4 dan 12", "C. 6 dan 4", "D. 12 dan 4"] },
  { no: 5, soal: "Nama bangun yang mempunyai rusuk sebanyak 54 dan sisi sebanyak 28 adalah ....", options: ["A. Prisma segi-18", "B. Prisma segi-24", "C. Limas segi-18", "D. Limas segi-27"] },
  { no: 6, soal: "Banyak rusuk, titik sudut dan sisi pada prisma segi-9 berturut-turut adalah p, q, r. Maka nilai p + q + r adalah...", options: ["A. 38", "B. 46", "C. 56", "D. 62"] },
  { no: 7, soal: "Banyak sisi dan rusuk pada prisma segi-10 adalah...", options: ["A. 10 dan 20", "B. 10 dan 30", "C. 12 dan 20", "D. 12 dan 30"] },
  { no: 8, soal: "Diketahui a, b, c adalah rusuk, sisi dan titik sudut pada limas segi-12. Maka nilai a + b - c adalah...", options: ["A. 24", "B. 36", "C. 40", "D. 46"] },
  { no: 9, soal: "Perhatikan gambar berikut\nSebuah balok dibentuk dari kubus-kubus kecil seperti tampak pada gambar di atas. Jika seluruh permukaan balok di cat, maka banyaknya kubus yang tidak terkena cat adalah ...", options: ["A. 8 buah", "B. 24 buah", "C. 32 buah", "D. 44 buah"] },
  { no: 10, soal: "Perhatikan gambar berikut!\nSebuah balok yang disusun dari kubus satuan. Jika bagian luar seluruh permukaan balok di cat, maka banyak kubus satuan yang terkena cat pada satu permukaan adalah ....", options: ["A. 26 buah", "B. 42 buah", "C. 52 buah", "D. 102 buah"] },
  { no: 11, soal: "Gambar berikut adalah mainan anak-anak yang berbentuk balok, tersusun dari kubus-kubus satuan yang kongruen. Jika seluruh permukaan balok tersebut dicat, banyaknya kubus satuan yang terkena cat pada dua sisinya saja adalah ....", options: ["A. 16", "B. 18", "C. 24", "D. 28"] },
  { no: 12, soal: "Via akan membuat kerangka balok dari kawat. Jika kerangka balok yang akan dibuat berukuran 10 cm x 6 cm x 4 cm dan panjang kawat yang tersedia 7,2 m, maka banyak kerangka balok yang dapat dibuat oleh Via adalah ....", options: ["A. 6 buah", "B. 8 buah", "C. 9 buah", "D. 12 buah"] },
  { no: 13, soal: "Pak Dani membuat kerangka berbentuk balok yang terbuat dari alumunium dengan ukuran 60 cm x 50 cm x 80 cm. jika harga alumunium Rp40.000,00 tiap meter maka biaya yang diperlukan untuk membeli alumunium adalah...", options: ["A. Rp72.000,00", "B. Rp96.000,00", "C. Rp288.000,00", "D. Rp960.000,00"] },
  { no: 15, soal: "Rosa akan membuat model kerangka limas dan prisma masing-masing satu buah. Model kerangka limas alasnya berbentuk persegi panjang dengan ukuran 8 cm × 6 cm dan tinggi limas 12 cm. Kerangka prisma beralas segi enam beraturan dengan panjang sisi 12 cm dan tinggi 21 cm. Jika Rosa memiliki persediaan kawat 4 m, sisa kawat yang tidak terpakai adalah ....", options: ["A. 50 cm", "B. 54 cm", "C. 58 cm", "D. 60 cm"] },
  { no: 16, soal: "Ardian akan membuat sebuah model kerangka limas yang alasnya berbentuk persegi, dengan panjang sisi 8 cm, jika panjang rusuk tegak limas 10 cm, maka panjang kawat yang diperlukan adalah ....", options: ["A. 36 cm", "B. 40 cm", "C. 72 cm", "D. 80 cm"] },
  { no: 17, soal: "Apri membuat kerangka lampu hias berbentuk limas beralas persegi. Panjang sisi alasnya 25 cm dan setiap rusuk tegaknya 30 cm. Jika harga rotan Rp20.000,00 per meter, berapa biaya rotan untuk seluruh kerangka?", options: ["A. Rp64.000,00", "B. Rp52.000,00", "C. Rp44.000,00", "D. Rp22.000,00"] },
  { no: 18, soal: "Panjang diagonal sisi sebuah kubus adalah $2\\sqrt{2}$ cm, maka luas permukaan kubus tersebut adalah ...", options: ["A. 96 $cm^2$", "B. 64 $cm^2$", "C. 24 $cm^2$", "D. 8 $cm^2$"] },
  { no: 19, soal: "Luas permukaan sebuah kotak peralatan yang berbentuk balok dengan ukuran 2 dm x 3 dm x 5 dm adalah ...", options: ["A. 180 $dm^2$", "B. 62 $dm^2$", "C. 45 $dm^2$", "D. 30 $dm^2$"] },
  { no: 20, soal: "Luas permukaan sebuah balok 148 $cm^2$, jika panjang 6 cm, dan lebar 5 cm, maka tingginya adalah ....", options: ["A. 4 cm", "B. 6 cm", "C. 8 cm", "D. 10 cm"] },
  { no: 21, soal: "Sebuah prisma tegak alasnya berbentuk segitiga siku-siku, panjang sisi siku-sikunya 5 cm dan 12 cm. Jika tinggi prisma 20 cm, maka luas prisma tersebut adalah ...", options: ["A. 660 $cm^2$", "B. 630 $cm^2$", "C. 600 $cm^2$", "D. 400 $cm^2$"] },
  { no: 22, soal: "Alas sebuah prisma berbentuk belah ketupat dengan panjang diagonalnya 10 cm dan 24 cm. Jika tinggi prisma 15 cm, luas permukaannya adalah....", options: ["A. 435 $cm^2$", "B. 780 $cm^2$", "C. 900 $cm^2$", "D. 1.020 $cm^2$"] },
  { no: 23, soal: "Alas limas berbentuk persegi dengan panjang sisi 14 cm, jika tinggi limas tersebut 24 cm, maka luas permukaannya adalah ....", options: ["A. 1568 $cm^2$", "B. 896 $cm^2$", "C. 869 $cm^2$", "D. 700 $cm^2$"] },
  { no: 24, soal: "Alas limas berbentuk persegi dengan panjang sisi 10 cm. Jika tinggi limas 12 cm, maka luas permukaan limas adalah ...", options: ["A. 340 $cm^2$", "B. 360 $cm^2$", "C. 620 $cm^2$", "D. 680 $cm^2$"] },
  { no: 25, soal: "Perhatikan gambar kubus ABCD. EFGH berikut.\nJika panjang AB = 24 cm, BC = 10 cm dan 20 cm. Maka luas bidang diagonal ACEG adalah ....", options: ["A. 240 $cm^2$", "B. 480 $cm^2$", "C. 500 $cm^2$", "D. 520 $cm^2$"] },
  { no: 26, soal: "Perhatikan gambar balok ABCD.EFGH berikut!\nJika panjang AB = 15 cm, BC = 8 cm, dan CG = 12 cm, maka luas bidang diagonal ACGE adalah ....", options: ["A. 180 $cm^2$", "B. 136 $cm^2$", "C. 126 $cm^2$", "D. 120 $cm^2$"] },
  { no: 27, soal: "Nada akan membuat aquarium besar berbentuk balok tanpa tutup berukuran 2 m x 1 m x 0,5 m yang terbuat dari kaca. Jika harga kaca Rp80.000,00 / $m^2$, maka biaya pembelian kaca adalah...", options: ["A. Rp 400.000,00", "B. Rp 460.000,00", "C. Rp 500.000,00", "D. Rp 600.000,00"] },
  { no: 28, soal: "Sebuah prisma tegak alasnya berbentuk belah ketupat dengan panjang diagonal 24 cm dan 10 cm. Jika tinggi prisma 20 cm, maka luas seluruh permukaan prisma adalah ....", options: ["A. 1280 $cm^2$", "B. 1160 $cm^2$", "C. 1040 $cm^2$", "D. 480 $cm^2$"] },
  { no: 29, soal: "Atap sebuah gedung berbentuk limas yang alasnya persegi. Panjang sisi alas limas 16 m dan tinggi limas 6 m. Jika atap akan dicat dengan biaya Rp10.000,00 per meter persegi, maka biaya keseluruhan yang diperlukan adalah ....", options: ["A. Rp3.200.000,00", "B. Rp2.400.000,00", "C. Rp1.600.000,00", "D. Rp1.200.000,00"] },
  { no: 30, soal: "Perhatikan gambar berikut.\nLuas seluruh bangun tersebut adalah ....", options: ["A. 760 $cm^2$", "B. 720 $cm^2$", "C. 660 $cm^2$", "D. 640 $cm^2$"] },
  { no: 31, soal: "Sebuah kubus mempunyai panjang diagonal ruang adalah $5\\sqrt{3}$ cm. maka volumenya adalah", options: ["A. 150 $cm^3$", "B. 125 $cm^3$", "C. 75 $cm^3$", "D. 45 $cm^3$"] },
  { no: 32, soal: "Luas salah satu sisi pada kubus adalah 25 $cm^2$. Maka volume kubus tersebut adalah ...", options: ["A. 625 $cm^3$", "B. 150 $cm^3$", "C. 125 $cm^3$", "D. 50 $cm^3$"] },
  { no: 33, soal: "Perbandingan panjang rusuk-rusuk sebuah balok adalah 2 : 3 : 4. Jika luas permukaannya 208 $cm^2$, volumenya adalah ....", options: ["A. 24 $cm^3$", "B. 32 $cm^3$", "C. 180 $cm^3$", "D. 192 $cm^3$"] },
  { no: 35, soal: "Pada sebuah prisma yang alasnya belahketupat, diketahui panjang sisinya 13 cm, panjang salah satu diagonalnya 10 cm, dan tinggi prisma 15 cm, volume prisma adalah ...", options: ["A. 1.800 $cm^3$", "B. 1.200 $cm^3$", "C. 650 $cm^3$", "D. 600 $cm^3$"] },
  { no: 36, soal: "Perhatikan gambar prisma berikut!\nVolumenya adalah ....", options: ["A. 800 $cm^3$", "B. 1.600 $cm^3$", "C. 2.400 $cm^3$", "D. 3.200 $cm^3$"] },
  { no: 37, soal: "Sebuah prisma alasnya berbentuk jajar genjang dengan panjang alas 15 cm dan tinggi 8 cm. Jika tinggi prisma 20 cm, volume prisma tersebut adalah ....", options: ["A. 2.400 $cm^3$", "B. 2.100 $cm^3$", "C. 1.800 $cm^3$", "D. 800 $cm^3$"] },
  { no: 38, soal: "Sebuah prisma alasnya berbentuk segitiga siku-siku, panjang sisi siku-sikunya 8 cm dan 15 cm, jika volume prisma itu 1200 $cm^3$.\nHitunglah:\na. Tinggi prisma\nb. Luas seluruh permukaan prisma", options: [] },
  { no: 39, soal: "Perhatikan gambar limas T.ABCD di samping! Titik E adalah titik potong diagonal-diagonal alas ABCD. Panjang AB = BC = CD = AD = 30 cm. Jika volume limas 6000 $cm^3$, panjang TE adalah ....", options: ["A. 20 cm", "B. 25 cm", "C. 35 cm", "D. 40 cm"] },
  { no: 40, soal: "Alas sebuah limas berbentuk belah ketupat dengan keliling 52 cm dan panjang salah satu diagonalnya 10 cm serta tinggi limas 12 cm. Volume limas tersebut adalah....", options: ["A. 720 $cm^3$", "B. 1.296 $cm^3$", "C. 1.728 $cm^3$", "D. 480 $cm^3$"] },
  { no: 41, soal: "Alas sebuah limas berbentuk belah ketupat dengan keliling 60 cm dan panjang salah satu diagonalnya 18 cm, jika tinggi limas 20 cm, maka volume limas tersebut adalah....", options: ["A. 1440 $cm^3$", "B. 1800 $cm^3$", "C. 2160 $cm^3$", "D. 2880 $cm^3$"] },
  { no: 42, soal: "Sebuah limas mempunyai alas berbentuk jajargenjang yang panjang salah satu sisinya 12 cm dan jarak antara sisi itu dengan sisi sejajarnya adalah 15 cm. Jika volumnya 600 $cm^3$, maka tinggi limas tersebut adalah ....", options: ["A. 30 cm", "B. 10 cm", "C. 6,6 cm", "D. 3,3 cm"] },
  { no: 43, soal: "Perhatikan gambar berikut!\nVolume bangun di atas adalah....", options: ["A. 144 $cm^3$", "B. 576 $cm^3$", "C. 644 $cm^3$", "D. 720 $cm^3$"] },
  { no: 45, soal: "Sebuah bak air berbentuk balok dengan panjang 1,2 m, lebar 0,8 m dan tinggi 0,5 m berisi air $\\frac{3}{4}$ bagian. Air tersebut akan dituangkan ke dalam wadah berbentuk kubus dengan panjang rusuk 20 cm. Maka banyak kubus yang diperlukan untuk menampung air adalah.....", options: ["A. 20 buah", "B. 25 buah", "C. 40 buah", "D. 45 buah"] },
  { no: 46, soal: "Sebuah bak mandi berukuran panjang = 80 cm, lebar = 40 cm, tinggi 60 cm, berisi air setinggi 40 cm, jika 3 buah kubus yang panjang rusuknya 20 cm, dimasukkan ke dalam bak tersebut sehingga tenggelam, tentukan tinggi air sekarang!", options: [] },
];

const nomorBangunRuangDihapus = new Set([2, 3, 4, 6, 7, 8, 10, 11, 13, 14, 18, 19, 20, 23, 24, 25, 26, 30, 31, 32, 34, 35, 36, 37, 38, 41, 42, 44, 46]);
const dasarImagesByOriginalNo: Record<number, string> = {
  9: "https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117311/BANGUN_RUANG_SISI_DATAR_-_LATIHAN_DASAR_-_NO_9_dlckst.png",
  25: "https://drive.google.com/thumbnail?id=1eedXYvdSO5Ae6ZcP0sdCukxXFWcrzICI&sz=w400",
  39: "https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117362/BANGUN_RUANG_SISI_DATAR_-_LATIHAN_DASAR_-_NO_39_scggir.png",
  43: "https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1791031722/Gemini_Generated_Image_malrkdmalrkdmalr_i2iq4r.jpg",
};
const kubusNetQuestionOneOptions = [
  <img key="A" src="https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117308/BANGUN_RUANG_SISI_DATAR_-_LATIHAN_DASAR_-_NO_1_PG_A_acpkg9.png" alt="Jaring-jaring kubus opsi A" className="bangun-ruang-sisi-datar-question-image max-h-44 w-full object-contain rounded bg-white p-1" />,
  <img key="B" src="https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117308/BANGUN_RUANG_SISI_DATAR_-_LATIHAN_DASAR_-_NO_1_PG_B_j8w7qp.png" alt="Jaring-jaring kubus opsi B" className="bangun-ruang-sisi-datar-question-image max-h-36 w-full object-contain rounded bg-white p-1" />,
  <img key="C" src="https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117308/BANGUN_RUANG_SISI_DATAR_-_LATIHAN_DASAR_-_NO_1_PG_C_h4imyk.png" alt="Jaring-jaring kubus opsi C" className="bangun-ruang-sisi-datar-question-image max-h-44 w-full object-contain rounded bg-white p-1" />,
  <img key="D" src="https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117308/BANGUN_RUANG_SISI_DATAR_-_LATIHAN_DASAR_-_NO_1_PG_D_njhkqo.png" alt="Jaring-jaring kubus opsi D" className="bangun-ruang-sisi-datar-question-image max-h-36 w-full object-contain rounded bg-white p-1" />,
];
const urutanSoalBangunRuang = [
  // Kubus
  1,
  // Balok
  9, 12, 27, 33, 45,
  // Prisma
  21, 22, 28,
  // Limas
  5, 16, 17, 29, 39, 40,
  // Gabungan
  15, 43,
];
const urutanSoalBangunRuangIndex = new Map(urutanSoalBangunRuang.map((no, index) => [no, index]));
const kunciJawabanTkaBangunRuang: Record<number, string> = {
  1: "A",
  5: "D",
  9: "C",
  11: "C",
  12: "C",
  14: "B",
  15: "A",
  16: "C",
  17: "C",
  21: "A",
  22: "D",
  27: "A",
  28: "A",
  29: "A",
  33: "D",
  39: "A",
  40: "D",
  43: "D",
  45: "D",
};
const latihanDasarBangunRuangDasar = latihanDasarTkaLama
  .filter((soal) => !nomorBangunRuangDihapus.has(soal.no))
  .sort((a, b) => (urutanSoalBangunRuangIndex.get(a.no) ?? Number.MAX_SAFE_INTEGER) - (urutanSoalBangunRuangIndex.get(b.no) ?? Number.MAX_SAFE_INTEGER))
  .map((soal, index) => ({
    ...soal,
    no: index + 1,
    jawaban: kunciJawabanTkaBangunRuang[soal.no],
    pembahasan: toPembahasanText(soal.no),
    gambar: dasarImagesByOriginalNo[soal.no]
      ? <img src={dasarImagesByOriginalNo[soal.no]} alt={`Gambar soal ${index + 1}`} className="bangun-ruang-sisi-datar-question-image mx-auto w-full max-w-sm rounded-lg border border-border/40 bg-background p-2" />
      : undefined,
    optionsJsx: soal.no === 1 ? kubusNetQuestionOneOptions : undefined,
  }));

const soalBalokMainanDasar = latihanDasarTkaLama.find((soal) => soal.no === 11);
if (!soalBalokMainanDasar) {
  throw new Error("Soal sumber nomor 11 untuk balok mainan tidak ditemukan.");
}

const soalBalokMainan = {
  no: 3,
  soal: soalBalokMainanDasar.soal,
  options: soalBalokMainanDasar.options,
  jawaban: kunciJawabanTkaBangunRuang[11],
  pembahasan: toPembahasanText(11),
  gambar: <img src="https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,dpr_auto/v1783117309/BANGUN_RUANG_SISI_DATAR_-_LATIHAN_DASAR_-_NO_11_fsymfk.png" alt="Gambar balok mainan dari kubus satuan" className="bangun-ruang-sisi-datar-question-image mx-auto w-full max-w-sm rounded-lg border border-border/40 bg-background p-2" />,
};

const soalAquariumPrismaSegitiga = {
  no: 7,
  soal: "Sebuah kerangka aquarium berbentuk prisma segitiga dengan tinggi 60 cm dibuat dari alumunium. Panjang sisi-sisi segitiga itu 30 cm, 40 cm, dan 50 cm. Jika harga 1m alumunium adalah Rp30.000,00, harga alumunium untuk membuat kerangka tersebut adalah ....",
  options: ["A. Rp120.000,00", "B. Rp126.000,00", "C. Rp140.000,00", "D. Rp160.000,00"],
  jawaban: kunciJawabanTkaBangunRuang[14],
  pembahasan: toPembahasanText(14),
};

const latihanDasarBangunRuangDenganBalokMainan = [
  ...latihanDasarBangunRuangDasar.slice(0, 2),
  soalBalokMainan,
  ...latihanDasarBangunRuangDasar.slice(2),
];

const latihanDasarBangunRuang = [
  ...latihanDasarBangunRuangDenganBalokMainan.slice(0, 6),
  soalAquariumPrismaSegitiga,
  ...latihanDasarBangunRuangDenganBalokMainan.slice(6),
].map((soal, index) => ({
  ...soal,
  no: index + 1,
}));

const TendaPrismaSegitigaSvg = () => (
  <svg
    viewBox="0 0 420 310"
    role="img"
    aria-labelledby="tenda-prisma-title tenda-prisma-description"
    className="mx-auto w-full max-w-lg"
  >
    <title id="tenda-prisma-title">Tenda berbentuk prisma segitiga sama kaki</title>
    <desc id="tenda-prisma-description">
      Prisma dengan segitiga depan ABC dan segitiga belakang DEF. Alas BC 6 meter,
      tinggi segitiga 4 meter, dan panjang prisma AD 8 meter.
    </desc>
    <polygon points="55,240 245,240 355,180 165,180" fill="#bfdbfe" fillOpacity="0.55" stroke="#2563eb" strokeWidth="2" />
    <polygon points="150,100 55,240 165,180 260,40" fill="#ddd6fe" fillOpacity="0.55" stroke="#7c3aed" strokeWidth="2" />
    <polygon points="150,100 245,240 355,180 260,40" fill="#c7d2fe" fillOpacity="0.55" stroke="#4f46e5" strokeWidth="2" />
    <polygon points="260,40 165,180 355,180" fill="#e0e7ff" fillOpacity="0.65" stroke="#6366f1" strokeWidth="2" />
    <polygon points="150,100 55,240 245,240" fill="#dbeafe" fillOpacity="0.85" stroke="#1d4ed8" strokeWidth="2.5" />

    <line x1="150" y1="100" x2="150" y2="240" stroke="#334155" strokeDasharray="5 4" strokeWidth="1.5" />
    <path d="M150 228 h12 v12" fill="none" stroke="#334155" strokeWidth="1.5" />
    <line x1="55" y1="265" x2="245" y2="265" stroke="#334155" strokeWidth="1.5" />
    <line x1="55" y1="257" x2="55" y2="272" stroke="#334155" strokeWidth="1.5" />
    <line x1="245" y1="257" x2="245" y2="272" stroke="#334155" strokeWidth="1.5" />

    <g fill="#0f172a" fontFamily="sans-serif" fontSize="14" fontWeight="600">
      <text x="138" y="91">A</text>
      <text x="39" y="250">B</text>
      <text x="249" y="250">C</text>
      <text x="264" y="38">D</text>
      <text x="151" y="178">E</text>
      <text x="359" y="183">F</text>
      <text x="158" y="198">4 m</text>
      <text x="133" y="284">6 m</text>
      <text x="198" y="76">8 m</text>
    </g>
  </svg>
);

const BangunanKubusLimasSvg = () => (
  <svg
    viewBox="0 65 420 345"
    role="img"
    aria-labelledby="bangunan-kubus-limas-title bangunan-kubus-limas-description"
    className="mx-auto w-full max-w-lg"
  >
    <title id="bangunan-kubus-limas-title">Bangunan berbentuk kubus dengan atap limas</title>
    <desc id="bangunan-kubus-limas-description">
      Ilustrasi fasad bangunan dengan dinding krem, pintu dan jendela, serta atap
      limas berwarna genting. Badan kubus memiliki rusuk 8 meter dan tinggi tegak
      limas 3 meter.
    </desc>
    <ellipse cx="204" cy="359" rx="125" ry="13" fill="#64748b" fillOpacity="0.16" />
    <polygon points="100,220 240,220 240,350 100,350" fill="#f3e5c8" stroke="#8b7355" strokeWidth="2" />
    <polygon points="240,220 300,185 300,315 240,350" fill="#d8c29d" stroke="#8b7355" strokeWidth="2" />

    <g fill="none" stroke="#c8b28e" strokeWidth="1.2">
      <path d="M102 233 H239 M102 338 H239" />
      <path d="M242 235 L298 203 M242 329 L298 297" />
    </g>

    <rect x="112" y="249" width="31" height="38" rx="1" fill="#9bd1e5" stroke="#725f47" strokeWidth="3" />
    <path d="M127.5 250 V286 M113 268 H142" stroke="#f8fafc" strokeWidth="2" />
    <rect x="202" y="249" width="27" height="38" rx="1" fill="#9bd1e5" stroke="#725f47" strokeWidth="3" />
    <path d="M215.5 250 V286 M203 268 H228" stroke="#f8fafc" strokeWidth="2" />
    <polygon points="256,238 282,223 282,255 256,271" fill="#8fc8df" stroke="#725f47" strokeWidth="3" />
    <path d="M269 230 V263 M257 254 L281 240" stroke="#f8fafc" strokeWidth="2" />

    <rect x="155" y="276" width="39" height="74" rx="2" fill="#805333" stroke="#5b3924" strokeWidth="2" />
    <rect x="161" y="283" width="27" height="24" rx="1" fill="#acd9e8" stroke="#5b3924" strokeWidth="1.5" />
    <circle cx="187" cy="322" r="2" fill="#f3d28b" />

    <polygon points="200,80 300,185 160,185" fill="#6f3029" stroke="#702c25" strokeWidth="2.5" />
    <polygon points="200,80 160,185 100,220" fill="#963b2f" stroke="#702c25" strokeWidth="2.5" />
    <polygon points="200,80 240,220 300,185" fill="#85362c" stroke="#702c25" strokeWidth="2.5" />
    <polygon points="200,80 100,220 240,220" fill="#a84432" stroke="#702c25" strokeWidth="2.5" />
    <g fill="none" stroke="#e4a18a" strokeOpacity="0.68" strokeWidth="1.4">
      <path d="M174 117 L211 117 M150 150 L220 150 M126 184 L229 184" />
      <path d="M214 130 L235 118 M227 174 L268 150 M185 120 L170 126 M170 150 L147 161" />
    </g>
    <path d="M99 220 L240 220 L301 184 M160 185 L200 80" fill="none" stroke="#5b2925" strokeWidth="5" strokeLinejoin="round" />

    <line x1="200" y1="80" x2="200" y2="202" stroke="#334155" strokeDasharray="5 4" strokeWidth="1.5" />
    <rect x="205" y="137" width="38" height="21" rx="4" fill="#fff" fillOpacity="0.92" />
    <line x1="100" y1="374" x2="240" y2="374" stroke="#334155" strokeWidth="1.5" />
    <line x1="100" y1="366" x2="100" y2="382" stroke="#334155" strokeWidth="1.5" />
    <line x1="240" y1="366" x2="240" y2="382" stroke="#334155" strokeWidth="1.5" />

    <g fill="#0f172a" fontFamily="sans-serif" fontSize="14" fontWeight="600">
      <text x="212" y="152">3 m</text>
      <text x="158" y="397">8 m</text>
    </g>
  </svg>
);

const VolumeGabunganContohSvg = () => (
  <svg viewBox="0 0 360 240" role="img" aria-label="Bangun gabungan dua balok berukuran 10 kali 8 kali 4 dan 4 kali 4 kali 6 cm" className="mx-auto w-full max-w-sm rounded-lg border border-border/40 bg-white p-2 text-slate-900">
    <path d="M50 125 L190 125 L230 100 L90 100 Z M50 125 V185 L190 185 V125 M190 125 L230 100 V160 L190 185" fill="#bfdbfe" stroke="currentColor" strokeWidth="2" />
    <path d="M110 35 L166 35 L190 20 L134 20 Z M110 35 V125 H166 V35 M166 35 L190 20 V110 L166 125" fill="#fde68a" stroke="currentColor" strokeWidth="2" />
    <g fill="currentColor" fontSize="12">
      <text x="112" y="205">10 cm</text><text x="214" y="177">8 cm</text><text x="21" y="159">4 cm</text>
      <text x="127" y="17">4 cm</text><text x="192" y="40">4 cm</text><text x="171" y="82">6 cm</text>
    </g>
  </svg>
);

const contohSoalBangunRuangSisiDatar: LatihanSoal[] = [
  {
    no: 1,
    type: "pgkbs",
    soal: "Sebuah tenda berbentuk prisma segitiga sama kaki. Pada penampang segitiga ABC, panjang BC = 6 m dan tinggi segitiga = 4 m. Panjang tenda AD = 8 m. Tentukan Benar atau Salah untuk setiap pernyataan berikut.",
    gambar: <TendaPrismaSegitigaSvg />,
    pernyataan: [
      "Luas seluruh permukaan prisma, termasuk alas tenda, adalah 152 m².",
      "Luas kain tenda tanpa alas adalah 104 m².",
      "Luas satu bidang segitiga pada salah satu ujung tenda adalah 24 m².",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Setengah alas segitiga = 6 ÷ 2 = 3 m. Dengan tinggi 4 m, sisi miring segitiga = √(3² + 4²) = 5 m, sehingga luas satu segitiga = ½ × 6 × 4 = 12 m².\n\nDua sisi miring berbentuk persegi panjang, masing-masing berukuran 5 m × 8 m, sehingga luasnya 40 m². Alas tenda berukuran 6 m × 8 m, sehingga luasnya 48 m².\n\n1. Luas seluruh permukaan = 2 × 12 + 2 × 40 + 48 = 152 m². BENAR.\n2. Tanpa alas tenda = 2 × 12 + 2 × 40 = 104 m². BENAR.\n3. Luas satu bidang segitiga = 12 m², bukan 24 m². SALAH.\n\nJawaban: Benar, Benar, Salah.",
  },
  {
    no: 2,
    soal: "Sebuah bangunan terdiri atas badan berbentuk kubus dengan panjang rusuk 8 m dan atap berbentuk limas segiempat beraturan yang alasnya tepat menutupi sisi atas kubus. Tinggi tegak limas 3 m. Seluruh dinding luar dan sisi miring atap akan dicat dengan biaya Rp25.000,00 per m². Lantai bawah yang menempel tanah dan bidang pertemuan atap dengan kubus tidak dicat. Berapa biaya pengecatan seluruh bagian luar bangunan tersebut?",
    gambar: <BangunanKubusLimasSvg />,
    options: [
      "A. Rp7.400.000,00",
      "B. Rp8.400.000,00",
      "C. Rp8.800.000,00",
      "D. Rp9.600.000,00",
    ],
    jawaban: "B",
    pembahasan: "Pada bangun ruang gabungan, bidang irisan atau bidang pertemuan antara kubus dan limas tidak dihitung sebagai luas permukaan karena tertutup di bagian dalam bangunan. Dalam pengecatan, alas bangunan yang menempel pada tanah juga tidak dicat. Jadi, yang dicat hanya empat dinding luar kubus dan empat sisi miring atap limas.\n\nLuas empat dinding kubus = 4 × 8 × 8 = 256 m².\n\nTinggi sisi miring atap diperoleh dari segitiga siku-siku dengan tinggi tegak 3 m dan setengah sisi alas 4 m: √(3² + 4²) = 5 m. Luas empat sisi segitiga atap = 4 × (½ × 8 × 5) = 80 m².\n\nTotal luas yang dicat = 256 + 80 = 336 m². Biaya pengecatan = 336 × Rp25.000,00 = Rp8.400.000,00.\n\nJawaban: B.",
  },
  {
    no: 3,
    type: "pg",
    soal: "Via akan membuat kerangka balok dari kawat. Jika kerangka balok yang akan dibuat berukuran 12 cm × 8 cm × 5 cm dan panjang kawat yang tersedia 10,8 m, maka banyak kerangka balok yang dapat dibuat oleh Via adalah ....",
    options: ["A. 8 buah", "B. 9 buah", "C. 10 buah", "D. 12 buah"],
    jawaban: "C",
    pembahasan: "Panjang kawat untuk satu kerangka balok adalah $4(12+8+5)=100$ cm. Kawat yang tersedia 10,8 m atau 1.080 cm. Jadi banyak kerangka yang dapat dibuat $=1.080/100=10$ buah utuh.",
  },
  {
    no: 4,
    type: "pg",
    soal: "Sebuah aquarium besar berbentuk balok tanpa tutup berukuran 3 m × 1,2 m × 0,6 m. Jika harga kaca Rp75.000,00 per meter persegi, biaya pembelian kaca adalah...",
    options: ["A. Rp576.000,00", "B. Rp648.000,00", "C. Rp720.000,00", "D. Rp810.000,00"],
    jawaban: "B",
    pembahasan: "Luas kaca tanpa tutup adalah alas dan empat sisi: $(3\\times1{,}2)+2(3\\times0{,}6)+2(1{,}2\\times0{,}6)=3{,}6+3{,}6+1{,}44=8{,}64$ m². Biayanya $8{,}64\\times Rp75.000=Rp648.000,00$.",
  },
  {
    no: 5,
    type: "pg",
    soal: "Perbandingan panjang rusuk-rusuk sebuah balok adalah 3 : 4 : 5. Jika luas permukaannya 846 cm², volumenya adalah ....",
    options: ["A. 1.350 cm³", "B. 1.440 cm³", "C. 1.620 cm³", "D. 1.800 cm³"],
    jawaban: "C",
    pembahasan: "Misalkan ukuran balok $3k$, $4k$, dan $5k$. Luas permukaan $=2(12+20+15)k^2=94k^2=846$, sehingga $k=3$. Ukurannya 9 cm × 12 cm × 15 cm dan volumenya $=9\\times12\\times15=1.620$ cm³.",
  },
  {
    no: 6,
    type: "pg",
    soal: "Sebuah kerangka aquarium berbentuk prisma segitiga dengan tinggi 80 cm dibuat dari aluminium. Panjang sisi-sisi segitiganya 15 cm, 20 cm, dan 25 cm. Jika harga 1 m aluminium adalah Rp50.000,00, biaya aluminium untuk membuat kerangka tersebut adalah ....",
    options: ["A. Rp150.000,00", "B. Rp165.000,00", "C. Rp180.000,00", "D. Rp200.000,00"],
    jawaban: "C",
    pembahasan: "Kerangka prisma terdiri dari dua keliling segitiga dan tiga rusuk sepanjang prisma. Panjang kawat $=2(15+20+25)+3(80)=120+240=360$ cm atau 3,6 m. Biaya $=3{,}6\\times Rp50.000=Rp180.000,00$.",
  },
  {
    no: 7,
    type: "pg",
    soal: "Sebuah bak air berbentuk balok berukuran 1,5 m × 1 m × 0,4 m berisi air $\\frac{2}{3}$ bagian. Air tersebut akan dituangkan ke dalam wadah berbentuk kubus dengan panjang rusuk 20 cm. Banyak kubus yang diperlukan untuk menampung air adalah.....",
    options: ["A. 30 buah", "B. 40 buah", "C. 50 buah", "D. 60 buah"],
    jawaban: "C",
    pembahasan: "Volume bak $=1{,}5\\times1\\times0{,}4=0{,}6$ m³. Volume air $=\\frac23\\times0{,}6=0{,}4$ m³ atau 400.000 cm³. Volume satu wadah kubus $=20^3=8.000$ cm³. Banyak wadah yang diperlukan $=400.000/8.000=50$.",
  },
  {
    no: 8,
    type: "pg",
    soal: "Sebuah prisma tegak alasnya berbentuk segitiga siku-siku dengan panjang sisi siku-sikunya 9 cm dan 12 cm. Jika tinggi prisma 18 cm, luas permukaan prisma adalah ...",
    options: ["A. 720 cm²", "B. 756 cm²", "C. 780 cm²", "D. 810 cm²"],
    jawaban: "B",
    pembahasan: "Sisi miring alas $=\\sqrt{9^2+12^2}=15$ cm. Luas dua alas $=2(\\frac12\\times9\\times12)=108$ cm². Luas selimut $=(9+12+15)\\times18=648$ cm². Luas permukaan $=108+648=756$ cm².",
  },
  {
    no: 9,
    type: "pg",
    soal: "Alas sebuah prisma berbentuk belah ketupat dengan panjang diagonal 16 cm dan 30 cm. Jika tinggi prisma 15 cm, volume prisma adalah ...",
    options: ["A. 3.200 cm³", "B. 3.400 cm³", "C. 3.600 cm³", "D. 3.900 cm³"],
    jawaban: "C",
    pembahasan: "Luas alas belah ketupat $=\\frac12\\times16\\times30=240$ cm². Volume prisma $=240\\times15=3.600$ cm³.",
  },
  {
    no: 10,
    type: "pg",
    soal: "Nama bangun yang mempunyai rusuk sebanyak 30 dan sisi sebanyak 16 adalah ....",
    options: ["A. Prisma segi-10", "B. Prisma segi-14", "C. Limas segi-15", "D. Limas segi-20"],
    jawaban: "C",
    pembahasan: "Limas segi-$n$ mempunyai $2n$ rusuk dan $n+1$ sisi. Untuk $n=15$, banyak rusuknya $2(15)=30$ dan banyak sisinya $15+1=16$. Jadi bangunnya limas segi-15.",
  },
  {
    no: 11,
    type: "pg",
    soal: "Atap sebuah gedung berbentuk limas yang alasnya persegi. Panjang sisi alas limas 12 m dan tinggi limas 8 m. Jika atap akan dicat dengan biaya Rp15.000,00 per meter persegi, biaya keseluruhan yang diperlukan adalah ....",
    options: ["A. Rp3.000.000,00", "B. Rp3.300.000,00", "C. Rp3.600.000,00", "D. Rp4.200.000,00"],
    jawaban: "C",
    pembahasan: "Tinggi sisi tegak limas $=\\sqrt{8^2+6^2}=10$ m. Luas empat sisi atap $=4(\\frac12\\times12\\times10)=240$ m². Biaya pengecatan $=240\\times Rp15.000=Rp3.600.000,00$.",
  },
  {
    no: 12,
    type: "pg",
    soal: "Perhatikan gambar limas T.ABCD. Titik O adalah titik potong diagonal-diagonal alas ABCD dan E adalah titik tengah sisi BC. Panjang AB = BC = CD = DA = 30 cm. Jika volume limas 6.000 cm³, panjang TE adalah ....",
    gambar: <img src={dasarImagesByOriginalNo[39]} alt="Limas T.ABCD dengan O di perpotongan diagonal alas dan E di tengah sisi BC" className="bangun-ruang-sisi-datar-question-image mx-auto w-full max-w-sm rounded-lg border border-border/40 bg-background p-2" />,
    options: ["A. 20 cm", "B. 25 cm", "C. 35 cm", "D. 40 cm"],
    jawaban: "B",
    pembahasan: "Luas alas persegi $=30^2=900$ cm². Dari $V=\\frac13 L_{alas}\\times TO$, tinggi tegak limas $TO=6.000\\times3/900=20$ cm. Karena O adalah pusat alas dan E titik tengah sisi BC, $OE=30/2=15$ cm. Segitiga TOE siku-siku di O, sehingga $TE=\\sqrt{TO^2+OE^2}=\\sqrt{20^2+15^2}=25$ cm.\n\nJawaban: B.",
  },
  {
    no: 13,
    type: "pg",
    soal: "Alas sebuah limas berbentuk belah ketupat dengan keliling 68 cm dan panjang salah satu diagonalnya 16 cm serta tinggi limas 15 cm. Volume limas tersebut adalah....",
    options: ["A. 900 cm³", "B. 1.050 cm³", "C. 1.200 cm³", "D. 1.350 cm³"],
    jawaban: "C",
    pembahasan: "Sisi belah ketupat $=68/4=17$ cm. Dengan setengah diagonal pertama 8 cm, setengah diagonal lainnya $=\\sqrt{17^2-8^2}=15$ cm, sehingga diagonal kedua 30 cm. Luas alas $=\\frac12\\times16\\times30=240$ cm². Volume limas $=\\frac13\\times240\\times15=1.200$ cm³.",
  },
  {
    no: 14,
    type: "pg",
    soal: "Rosa akan membuat model kerangka limas dan prisma masing-masing satu buah. Model kerangka limas alasnya berbentuk persegi panjang dengan ukuran 8 cm × 6 cm dan tinggi limas 12 cm. Kerangka prisma beralas segi enam beraturan dengan panjang sisi 10 cm dan tinggi 15 cm. Jika Rosa memiliki persediaan kawat 4 m, sisa kawat yang tidak terpakai adalah ....",
    options: ["A. 90 cm", "B. 100 cm", "C. 110 cm", "D. 120 cm"],
    jawaban: "C",
    pembahasan: "Setengah diagonal alas limas persegi panjang adalah $\\sqrt{4^2+3^2}=5$ cm, sehingga rusuk tegak limas $=\\sqrt{12^2+5^2}=13$ cm. Kawat untuk kerangka limas $=2(8+6)+4(13)=80$ cm. Kawat untuk prisma $=2(6\\times10)+6(15)=210$ cm. Total kawat terpakai $=290$ cm. Sisa kawat $=400-290=110$ cm.",
  },
  {
    no: 15,
    type: "pg",
    soal: "Perhatikan gambar berikut. Luas permukaan seluruh bangun gabungan tersebut adalah ....",
    gambar: <VolumeGabunganContohSvg />,
    options: ["A. 384 cm²", "B. 400 cm²", "C. 416 cm²", "D. 432 cm²"],
    jawaban: "B",
    pembahasan: "Luas permukaan balok bawah $=2(10\\times8+10\\times4+8\\times4)=304$ cm². Luas permukaan balok atas $=2(4\\times4+4\\times6+4\\times6)=128$ cm². Bidang pertemuan kedua balok berukuran $4\\times4=16$ cm² dan terhitung pada kedua balok, jadi harus dikurangi dua kali. Luas permukaan gabungan $=304+128-2(16)=400$ cm².\n\nJawaban: B.",
  },
];

const BangunRuangSisiDatarPage = () => (
  <TKAPemantapanLayout
    title="BANGUN RUANG SISI DATAR"
    materiSections={materiSections}
    contohSoal={contohSoalBangunRuangSisiDatar}
    latihanDasar={latihanDasarBangunRuang}
    showImmediateAnswerFeedback
  />
);

export default BangunRuangSisiDatarPage;

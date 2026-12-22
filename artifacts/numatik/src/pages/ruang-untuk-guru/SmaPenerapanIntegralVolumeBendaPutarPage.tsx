import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { BookOpen, CheckCircle2, Cylinder, Lightbulb, Play, RotateCw, Sparkles, Target } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";

const id = {
  badge:"Ruang untuk Guru · SMA",
  title:"Penerapan Integral: Volume Benda Putar",
  subtitle:"Gunakan integral untuk menghitung volume bangun yang terbentuk saat suatu daerah diputar satu putaran penuh.",
  greeting:"Hai, Sobat Numatik! Konsep ini membantu kita menghitung volume bentuk melengkung seperti kerucut dan bola, bahkan ketika rumus geometri biasa tidak langsung tersedia.",
  introTitle:"Dari daerah datar menjadi benda ruang",
  coneLabel:"Kerucut dari putaran segitiga",
  sphereLabel:"Bola dari putaran setengah lingkaran",
  intro:"Daerah yang dibatasi kurva dapat diputar 360° mengelilingi suatu garis, biasanya sumbu-X atau sumbu-Y. Putaran ini membentuk benda ruang. Daerah segitiga yang diputar terhadap sumbu-X dapat membentuk kerucut, sedangkan setengah lingkaran dapat membentuk bola.",
  methodsTitle:"Dua cara menyusun volume",
  methods:"Metode cakram memakai irisan yang tegak lurus sumbu putar, sehingga variabel integral searah dengan sumbu tersebut. Metode kulit tabung memakai irisan sejajar sumbu putar, sehingga variabel integralnya berada pada arah yang berbeda. Pilih cara yang membuat fungsi dan batas lebih mudah ditentukan.",
  diskTitle:"Metode cakram",
  diskIntro:"Bayangkan daerah tipis diputar. Setiap irisan tegak lurus sumbu putar membentuk cakram, atau cincin jika bagian tengahnya kosong.",
  diskXTitle:"Satu kurva diputar mengelilingi sumbu-X",
  diskXText:"Daerah di bawah y=f(x), di atas sumbu-X, dan di antara x=a serta x=b diputar penuh mengelilingi sumbu-X. Jari-jari cakramnya adalah f(x).",
  diskXFormula:"V=\\pi\\int_a^b [f(x)]^2\\,dx",
  diskYTitle:"Satu kurva diputar mengelilingi sumbu-Y",
  diskYText:"Jika batas daerah dinyatakan dengan y=a dan y=b serta kurvanya ditulis x=f(y), jari-jari cakram adalah f(y).",
  diskYFormula:"V=\\pi\\int_a^b [f(y)]^2\\,dy",
  washerTitle:"Dua kurva: metode cincin",
  washerIntro:"Bila daerah di antara dua kurva diputar, setiap irisan menjadi cincin berongga. Kurangi kuadrat jari-jari dalam dari kuadrat jari-jari luar. Jari-jari luar adalah jarak ke kurva yang lebih jauh dari sumbu putar.",
  washerXTitle:"Dua kurva mengelilingi sumbu-X",
  washerXFormula:"V=\\pi\\int_a^b\\left([y_1(x)]^2-[y_2(x)]^2\\right)\\,dx",
  washerYTitle:"Dua kurva mengelilingi sumbu-Y",
  washerYFormula:"V=\\pi\\int_a^b\\left([x_1(y)]^2-[x_2(y)]^2\\right)\\,dy",
  washerNote:"Ingat: jari-jari luar kuadrat dikurangi jari-jari dalam kuadrat. Jangan tertukar dengan selisih fungsi sebelum dikuadratkan.",
  ex1Title:"Contoh 1 · Cakram terhadap sumbu-X",
  ex1Question:"Daerah yang dibatasi y=x, sumbu-X, dan x=3 diputar 360° mengelilingi sumbu-X. Tentukan volumenya.",
  ex1Steps:"Daerah juga berawal dari x=0, sehingga jari-jari cakramnya x dan batas integralnya 0 sampai 3.",
  ex1Math:"V=\\pi\\int_0^3x^2\\,dx=\\pi\\left[\\frac{x^3}{3}\\right]_0^3=9\\pi",
  ex1Answer:"Volume benda putar adalah 9π satuan volume.",
  ex2Title:"Contoh 2 · Cakram terhadap sumbu-Y",
  ex2Question:"Daerah yang dibatasi sumbu-Y, kurva y=x², serta y=2 dan y=5 diputar mengelilingi sumbu-Y. Tentukan volumenya.",
  ex2Steps:"Tuliskan kurva sebagai x=√y. Jari-jari cakram berubah dari √2 sampai √5 sepanjang interval y=2 hingga y=5.",
  ex2Math:"V=\\pi\\int_2^5(\\sqrt y)^2\\,dy=\\pi\\int_2^5y\\,dy=\\frac{21}{2}\\pi",
  ex2Answer:"Volume benda putar adalah 21π/2 satuan volume.",
  ex3Title:"Contoh 3 · Dua kurva terhadap sumbu-X",
  ex3Question:"Daerah di antara y=6x−x² dan y=x diputar 360° mengelilingi sumbu-X. Tentukan volumenya.",
  ex3Steps:"Titik potong didapat dari x=6x−x², sehingga x=0 atau x=5. Pada selang itu, 6x−x² adalah jari-jari luar dan x jari-jari dalam.",
  ex3Math:"V=\\pi\\int_0^5\\left[(6x-x^2)^2-x^2\\right]dx=\\pi\\int_0^5(x^4-12x^3+35x^2)dx=\\frac{625}{3}\\pi",
  ex3Answer:"Volume benda putar adalah 625π/3 satuan volume.",
  ex4Title:"Contoh 4 · Dua kurva terhadap sumbu-Y",
  ex4Question:"Di kuadran pertama, daerah yang dibatasi y=x², y=3x², dan y=3 diputar mengelilingi sumbu-Y. Tentukan volumenya.",
  ex4Steps:"Nyatakan x sebagai fungsi y: dari y=x² diperoleh x₁=√y, sedangkan dari y=3x² diperoleh x₂=√(y/3). Batas y adalah 0 sampai 3.",
  ex4Math:"V=\\pi\\int_0^3\\left[(\\sqrt y)^2-\\left(\\sqrt{\\frac y3}\\right)^2\\right]dy=\\pi\\int_0^3\\frac23y\\,dy=3\\pi",
  ex4Answer:"Volume benda putar adalah 3π satuan volume.",
  shellTitle:"Metode kulit tabung",
  shellIntro:"Bayangkan irisan tipis sejajar sumbu putar. Ketika diputar, irisan menjadi kulit tabung. Volumenya mendekati keliling × tinggi × tebal.",
  shellYTitle:"Satu kurva mengelilingi sumbu-Y",
  shellYFormula:"V=2\\pi\\int_a^b x\\,f(x)\\,dx",
  shellXTitle:"Satu kurva mengelilingi sumbu-X",
  shellXFormula:"V=2\\pi\\int_a^b y\\,f(y)\\,dy",
  shellTwoTitle:"Dua kurva: kulit tabung",
  shellTwoX:"Diputar terhadap sumbu-Y dengan irisan vertikal:",
  shellTwoXFormula:"V=2\\pi\\int_a^b x\\,[f(x)-g(x)]\\,dx",
  shellTwoY:"Diputar terhadap sumbu-X dengan irisan horizontal:",
  shellTwoYFormula:"V=2\\pi\\int_a^b y\\,[f(y)-g(y)]\\,dy",
  shellNote:"Metode kulit tabung sering lebih praktis ketika membalik fungsi menjadi x=f(y) atau y=f(x) terasa rumit.",
  ex5Title:"Contoh 5 · Kulit tabung mengelilingi sumbu-Y",
  ex5Question:"Daerah di bawah y=−x³+4x, di atas sumbu-X, dari x=0 sampai x=1 diputar mengelilingi sumbu-Y. Tentukan volumenya.",
  ex5Steps:"Untuk putaran terhadap sumbu-Y, irisan vertikal membentuk kulit berjari-jari x dan tinggi −x³+4x.",
  ex5Math:"V=2\\pi\\int_0^1x(-x^3+4x)\\,dx=2\\pi\\left[-\\frac{x^5}{5}+\\frac{4x^3}{3}\\right]_0^1=\\frac{34}{15}\\pi",
  ex5Answer:"Volume benda putar adalah 34π/15 satuan volume.",
  ex6Title:"Contoh 6 · Dua kurva dengan kulit tabung",
  ex6Question:"Daerah di antara y=x²/3 dan y=x, dari x=0 sampai x=2, diputar mengelilingi sumbu-Y. Tentukan volumenya.",
  ex6Steps:"Pada selang ini y=x berada di atas y=x²/3. Tinggi kulit tabung adalah x−x²/3 dan jari-jarinya x.",
  ex6Math:"V=2\\pi\\int_0^2x\\left(x-\\frac{x^2}{3}\\right)dx=2\\pi\\left[\\frac{x^3}{3}-\\frac{x^4}{12}\\right]_0^2=\\frac{8}{3}\\pi",
  ex6Answer:"Volume benda putar adalah 8π/3 satuan volume.",
  interactiveTitle:"Interaktif · putar sebuah irisan",
  interactiveText:"Pilih metode dan sumbu putar, lalu geser pengatur sudut untuk melihat seberapa jauh irisan berputar. Satu putaran penuh adalah 360°.",
  diskButton:"Cakram / cincin",
  shellButton:"Kulit tabung",
  axisLabel:"Sumbu putar",
  axisX:"Sumbu-X",
  axisY:"Sumbu-Y",
  angleLabel:"Sudut putaran",
  play:"Putar animasi",
  pause:"Jeda animasi",
  diskCaption:"Cakram: irisan tegak lurus terhadap sumbu putar.",
  shellCaption:"Kulit tabung: irisan sejajar dengan sumbu putar.",
  animateButton:"Jalankan urutan visual",
  replayButton:"Ulangi urutan",
  animating:"Animasi berlangsung…",
  stageCurve:"1 · Kurva",
  stageBounds:"2 · Batas integral",
  stageShade:"3 · Arsir daerah",
  stageRotate:"4 · Putar 3D",
  practiceTitle:"Latihan bertingkat",
  practiceIntro:"Coba susun integralnya terlebih dahulu. Buka pembahasan untuk memeriksa langkah dan hasil.",
  easy:"Mudah",
  easyQuestion:"Daerah di bawah y=x pada 0≤x≤2 diputar terhadap sumbu-X. Tentukan volumenya.",
  easySolution:"V=\\pi\\int_0^2x^2\\,dx=\\frac83\\pi",
  medium:"Sedang",
  mediumQuestion:"Daerah di antara y=2x dan y=x pada 0≤x≤1 diputar terhadap sumbu-X. Tentukan volumenya.",
  mediumSolution:"V=\\pi\\int_0^1\\left[(2x)^2-x^2\\right]dx=\\pi",
  hard:"Sulit",
  hardQuestion:"Daerah di antara y=x dan y=x² pada 0≤x≤1 diputar terhadap sumbu-Y. Gunakan metode kulit tabung.",
  hardSolution:"V=2\\pi\\int_0^1x(x-x^2)\\,dx=\\frac16\\pi",
  show:"Buka pembahasan",
  hide:"Tutup pembahasan",
  tipsTitle:"Tips dan trik volume benda putar",
  tip1Title:"Tentukan sumbu putar",
  tip1:"Jarak irisan ke sumbu putar adalah jari-jari. Tandai apakah jarak itu x atau y.",
  tip2Title:"Cocokkan irisan dan variabel",
  tip2:"Cakram memakai irisan tegak lurus sumbu; kulit tabung memakai irisan sejajar sumbu.",
  tip3Title:"Bedakan cakram dan cincin",
  tip3:"Jika ada lubang, gunakan π(R²−r²), dengan R jari-jari luar dan r jari-jari dalam.",
  tip4Title:"Periksa batas dan satuan",
  tip4:"Cari titik potong atau batas daerah, lalu pastikan hasil akhir bersatuan kubik.",
  summaryTitle:"Rangkuman",
  summary1:"Cakram: V=π∫(jari-jari)².",
  summary2:"Cincin: V=π∫(R²−r²).",
  summary3:"Kulit tabung: V=2π∫(jari-jari)(tinggi) tebal irisan.",
  summary4:"Pilih metode yang memberi batas dan fungsi paling sederhana.",
  closing:"Mantap, Sobat Numatik! Kamu sudah menghubungkan irisan kecil dengan volume benda putar. Terus berlatih membaca jari-jari, tinggi, dan batas integralnya.",
  arcTitle:"3. Panjang Busur",
  arcIntro:"Panjang busur adalah panjang lintasan lengkung pada grafik di antara dua titik. Kita mendekatinya dengan ruas-ruas garis kecil; ketika potongan makin halus, jumlah panjang ruas mendekati panjang kurva.",
  arcDerivation:"Untuk satu potongan kecil, perubahan horizontal dan vertikal membentuk segitiga siku-siku. Teorema Pythagoras memberi (Δs)²≈(Δx)²+(Δy)². Jika y merupakan fungsi x, bagi dengan (Δx)² lalu ambil limit: ds=√(1+(dy/dx)²) dx. Menjumlahkan semua ds dari x=a sampai x=b menghasilkan rumus pertama.",
  arcFormulaX:"S=\\int_a^b\\sqrt{1+\\left(\\frac{dy}{dx}\\right)^2}\\,dx",
  arcFormulaY:"S=\\int_c^d\\sqrt{1+\\left(\\frac{dx}{dy}\\right)^2}\\,dy",
  arcTerms:"Pada rumus pertama, a dan b adalah batas x; pada rumus kedua, c dan d adalah batas y. Turunan di dalam akar mengukur kemiringan kurva terhadap variabel integrasi.",
  arcNote:"Gunakan rumus terhadap x bila kurva paling mudah ditulis y=f(x), atau terhadap y bila paling mudah ditulis x=g(y). Pastikan fungsi mulus pada interval dan gunakan batas yang sesuai dengan variabel integrasinya.",
  arcDiagramLabel:"Potongan kecil kurva dengan perubahan dx, dy, dan panjang busur ds",
  back:"Kembali ke daftar Integral Fungsi",
};
type T = typeof id;

const en: T = {
  badge:"Teacher's Corner · Senior High",
  title:"Applications of Integration: Volumes of Revolution",
  subtitle:"Use integration to find the volume formed when a region makes one complete turn.",
  greeting:"Hello, Numatik friends! This idea helps us calculate curved solids such as cones and spheres, even when a familiar geometry formula is not immediately available.",
  introTitle:"From a plane region to a solid",
  coneLabel:"A cone formed by rotating a triangle",
  sphereLabel:"A sphere formed by rotating a semicircle",
  intro:"A region bounded by curves can be revolved through 360° about a line, usually the x- or y-axis. The rotation forms a solid. A triangular region revolved about the x-axis can form a cone, while a semicircle can form a sphere.",
  methodsTitle:"Two ways to set up volume",
  methods:"The disk method uses slices perpendicular to the axis of rotation, so the integration variable follows that axis. The shell method uses slices parallel to the axis, so its variable runs in the other direction. Choose the method that makes the functions and bounds easier to determine.",
  diskTitle:"Disk method",
  diskIntro:"Imagine a thin region being revolved. Each slice perpendicular to the axis forms a disk, or a washer if its center is hollow.",
  diskXTitle:"One curve revolved about the x-axis",
  diskXText:"The region below y=f(x), above the x-axis, and between x=a and x=b is revolved fully about the x-axis. The disk radius is f(x).",
  diskXFormula:"V=\\pi\\int_a^b [f(x)]^2\\,dx",
  diskYTitle:"One curve revolved about the y-axis",
  diskYText:"If the region is bounded by y=a and y=b and the curve is written as x=f(y), the disk radius is f(y).",
  diskYFormula:"V=\\pi\\int_a^b [f(y)]^2\\,dy",
  washerTitle:"Two curves: the washer method",
  washerIntro:"When the region between two curves is revolved, each slice becomes a hollow washer. Subtract the square of the inner radius from the square of the outer radius. The outer radius reaches the curve farther from the axis.",
  washerXTitle:"Two curves about the x-axis",
  washerXFormula:"V=\\pi\\int_a^b\\left([y_1(x)]^2-[y_2(x)]^2\\right)\\,dx",
  washerYTitle:"Two curves about the y-axis",
  washerYFormula:"V=\\pi\\int_a^b\\left([x_1(y)]^2-[x_2(y)]^2\\right)\\,dy",
  washerNote:"Remember: square the outer radius, then subtract the square of the inner radius. Do not subtract the functions before squaring.",
  ex1Title:"Example 1 · Disk about the x-axis",
  ex1Question:"The region bounded by y=x, the x-axis, and x=3 is revolved 360° about the x-axis. Find its volume.",
  ex1Steps:"The region also starts at x=0, so the disk radius is x and the bounds are 0 to 3.",
  ex1Math:"V=\\pi\\int_0^3x^2\\,dx=\\pi\\left[\\frac{x^3}{3}\\right]_0^3=9\\pi",
  ex1Answer:"The volume is 9π cubic units.",
  ex2Title:"Example 2 · Disk about the y-axis",
  ex2Question:"The region bounded by the y-axis, y=x², y=2, and y=5 is revolved about the y-axis. Find its volume.",
  ex2Steps:"Write the curve as x=√y. The disk radius is √y over the interval from y=2 to y=5.",
  ex2Math:"V=\\pi\\int_2^5(\\sqrt y)^2\\,dy=\\pi\\int_2^5y\\,dy=\\frac{21}{2}\\pi",
  ex2Answer:"The volume is 21π/2 cubic units.",
  ex3Title:"Example 3 · Two curves about the x-axis",
  ex3Question:"The region between y=6x−x² and y=x is revolved 360° about the x-axis. Find its volume.",
  ex3Steps:"The intersections satisfy x=6x−x², so x=0 or x=5. On this interval, 6x−x² is the outer radius and x is the inner radius.",
  ex3Math:"V=\\pi\\int_0^5\\left[(6x-x^2)^2-x^2\\right]dx=\\pi\\int_0^5(x^4-12x^3+35x^2)dx=\\frac{625}{3}\\pi",
  ex3Answer:"The volume is 625π/3 cubic units.",
  ex4Title:"Example 4 · Two curves about the y-axis",
  ex4Question:"In the first quadrant, the region bounded by y=x², y=3x², and y=3 is revolved about the y-axis. Find its volume.",
  ex4Steps:"Write x in terms of y: y=x² gives x₁=√y, while y=3x² gives x₂=√(y/3). The y-bounds are 0 to 3.",
  ex4Math:"V=\\pi\\int_0^3\\left[(\\sqrt y)^2-\\left(\\sqrt{\\frac y3}\\right)^2\\right]dy=\\pi\\int_0^3\\frac23y\\,dy=3\\pi",
  ex4Answer:"The volume is 3π cubic units.",
  shellTitle:"Cylindrical shell method",
  shellIntro:"Imagine a thin slice parallel to the axis of rotation. When revolved, it forms a cylindrical shell. Its volume is approximately circumference × height × thickness.",
  shellYTitle:"One curve about the y-axis",
  shellYFormula:"V=2\\pi\\int_a^b x\\,f(x)\\,dx",
  shellXTitle:"One curve about the x-axis",
  shellXFormula:"V=2\\pi\\int_a^b y\\,f(y)\\,dy",
  shellTwoTitle:"Two curves: shell method",
  shellTwoX:"Revolved about the y-axis using vertical slices:",
  shellTwoXFormula:"V=2\\pi\\int_a^b x\\,[f(x)-g(x)]\\,dx",
  shellTwoY:"Revolved about the x-axis using horizontal slices:",
  shellTwoYFormula:"V=2\\pi\\int_a^b y\\,[f(y)-g(y)]\\,dy",
  shellNote:"The shell method is often more practical when rewriting a function as x=f(y) or y=f(x) is difficult.",
  ex5Title:"Example 5 · Shells about the y-axis",
  ex5Question:"The region below y=−x³+4x, above the x-axis, from x=0 to x=1 is revolved about the y-axis. Find its volume.",
  ex5Steps:"For rotation about the y-axis, vertical slices form shells of radius x and height −x³+4x.",
  ex5Math:"V=2\\pi\\int_0^1x(-x^3+4x)\\,dx=2\\pi\\left[-\\frac{x^5}{5}+\\frac{4x^3}{3}\\right]_0^1=\\frac{34}{15}\\pi",
  ex5Answer:"The volume is 34π/15 cubic units.",
  ex6Title:"Example 6 · Two curves with shells",
  ex6Question:"The region between y=x²/3 and y=x, from x=0 to x=2, is revolved about the y-axis. Find its volume.",
  ex6Steps:"On this interval y=x is above y=x²/3. A shell has height x−x²/3 and radius x.",
  ex6Math:"V=2\\pi\\int_0^2x\\left(x-\\frac{x^2}{3}\\right)dx=2\\pi\\left[\\frac{x^3}{3}-\\frac{x^4}{12}\\right]_0^2=\\frac{8}{3}\\pi",
  ex6Answer:"The volume is 8π/3 cubic units.",
  interactiveTitle:"Interactive · revolve a slice",
  interactiveText:"Choose a method and axis, then move the angle control to see how far the slice turns. A complete revolution is 360°.",
  diskButton:"Disk / washer",
  shellButton:"Cylindrical shell",
  axisLabel:"Axis of rotation",
  axisX:"x-axis",
  axisY:"y-axis",
  angleLabel:"Rotation angle",
  play:"Play animation",
  pause:"Pause animation",
  diskCaption:"Disk: the slice is perpendicular to the axis of rotation.",
  shellCaption:"Shell: the slice is parallel to the axis of rotation.",
  animateButton:"Play visual steps",
  replayButton:"Replay visual steps",
  animating:"Animation in progress…",
  stageCurve:"1 · Curve",
  stageBounds:"2 · Integral bounds",
  stageShade:"3 · Shade the region",
  stageRotate:"4 · Rotate in 3D",
  practiceTitle:"Practice by difficulty",
  practiceIntro:"Set up the integral first. Open the solution to check your method and result.",
  easy:"Easy",
  easyQuestion:"The region below y=x on 0≤x≤2 is revolved about the x-axis. Find its volume.",
  easySolution:"V=\\pi\\int_0^2x^2\\,dx=\\frac83\\pi",
  medium:"Medium",
  mediumQuestion:"The region between y=2x and y=x on 0≤x≤1 is revolved about the x-axis. Find its volume.",
  mediumSolution:"V=\\pi\\int_0^1\\left[(2x)^2-x^2\\right]dx=\\pi",
  hard:"Hard",
  hardQuestion:"The region between y=x and y=x² on 0≤x≤1 is revolved about the y-axis. Use shells.",
  hardSolution:"V=2\\pi\\int_0^1x(x-x^2)\\,dx=\\frac16\\pi",
  show:"Show solution",
  hide:"Hide solution",
  tipsTitle:"Tips for volumes of revolution",
  tip1Title:"Identify the axis",
  tip1:"The distance from a slice to the axis is its radius. Mark whether that distance is x or y.",
  tip2Title:"Match slices and variables",
  tip2:"Disks use slices perpendicular to the axis; shells use slices parallel to it.",
  tip3Title:"Distinguish disks from washers",
  tip3:"If there is a hole, use π(R²−r²), with R as the outer radius and r as the inner radius.",
  tip4Title:"Check bounds and units",
  tip4:"Find intersections or region boundaries, then make sure the result has cubic units.",
  summaryTitle:"Summary",
  summary1:"Disk: V=π∫(radius)².",
  summary2:"Washer: V=π∫(R²−r²).",
  summary3:"Shell: V=2π∫(radius)(height) slice thickness.",
  summary4:"Choose the method with the simplest bounds and functions.",
  closing:"Well done, Numatik friends! You have connected small slices to volumes of revolution. Keep practicing how to identify each radius, height, and integration bound.",
  arcTitle:"3. Arc Length",
  arcIntro:"Arc length is the length of a curved path on a graph between two points. We approximate it with short line segments; as the segments become finer, their total length approaches the curve's length.",
  arcDerivation:"For a small piece, the horizontal and vertical changes form a right triangle. The Pythagorean theorem gives (Δs)²≈(Δx)²+(Δy)². If y is a function of x, divide by (Δx)² and take the limit: ds=√(1+(dy/dx)²) dx. Adding all ds from x=a to x=b gives the first formula.",
  arcFormulaX:"S=\\int_a^b\\sqrt{1+\\left(\\frac{dy}{dx}\\right)^2}\\,dx",
  arcFormulaY:"S=\\int_c^d\\sqrt{1+\\left(\\frac{dx}{dy}\\right)^2}\\,dy",
  arcTerms:"In the first formula, a and b are x-bounds; in the second, c and d are y-bounds. The derivative inside the radical measures the curve's slope with respect to the integration variable.",
  arcNote:"Use the x-form when the curve is easiest to write as y=f(x), or the y-form when x=g(y) is simpler. The function should be smooth on the interval, and the bounds must match the integration variable.",
  arcDiagramLabel:"A small curve segment showing changes dx, dy, and arc length ds",
  back:"Back to Integral Functions",
};

const msMY: T = {
  badge:"Ruang Guru · Sekolah Menengah Atas",
  title:"Aplikasi Kamiran: Isi Padu Pepejal Putaran",
  subtitle:"Gunakan kamiran untuk mencari isi padu yang terbentuk apabila suatu rantau diputarkan satu pusingan penuh.",
  greeting:"Hai, Sobat Numatik! Konsep ini membantu kita mengira isi padu bentuk melengkung seperti kon dan sfera, walaupun rumus geometri biasa tidak terus dapat digunakan.",
  introTitle:"Daripada rantau satah kepada pepejal",
  coneLabel:"Kon daripada putaran segi tiga",
  sphereLabel:"Sfera daripada putaran separuh bulatan",
  intro:"Rantau yang dibatasi lengkung boleh diputarkan sebanyak 360° mengelilingi suatu garis, biasanya paksi-X atau paksi-Y. Putaran ini membentuk pepejal. Rantau segi tiga yang diputarkan mengelilingi paksi-X boleh membentuk kon, manakala separuh bulatan boleh membentuk sfera.",
  methodsTitle:"Dua cara membina kamiran isi padu",
  methods:"Kaedah cakera menggunakan hirisan yang berserenjang dengan paksi putaran, maka pemboleh ubah kamiran searah dengan paksi itu. Kaedah kulit silinder menggunakan hirisan yang selari dengan paksi, maka pemboleh ubahnya mengikut arah yang berlainan. Pilih kaedah yang memudahkan fungsi dan had ditentukan.",
  diskTitle:"Kaedah cakera",
  diskIntro:"Bayangkan rantau nipis diputarkan. Setiap hirisan berserenjang dengan paksi membentuk cakera, atau gelang jika bahagian tengahnya berlubang.",
  diskXTitle:"Satu lengkung diputarkan mengelilingi paksi-X",
  diskXText:"Rantau di bawah y=f(x), di atas paksi-X, dan antara x=a dengan x=b diputarkan sepenuhnya mengelilingi paksi-X. Jejari cakera ialah f(x).",
  diskXFormula:"V=\\pi\\int_a^b [f(x)]^2\\,dx",
  diskYTitle:"Satu lengkung diputarkan mengelilingi paksi-Y",
  diskYText:"Jika rantau dibatasi y=a dan y=b serta lengkung ditulis sebagai x=f(y), jejari cakera ialah f(y).",
  diskYFormula:"V=\\pi\\int_a^b [f(y)]^2\\,dy",
  washerTitle:"Dua lengkung: kaedah gelang",
  washerIntro:"Apabila rantau antara dua lengkung diputarkan, setiap hirisan menjadi gelang berongga. Tolak kuasa dua jejari dalam daripada kuasa dua jejari luar. Jejari luar sampai ke lengkung yang lebih jauh daripada paksi putaran.",
  washerXTitle:"Dua lengkung mengelilingi paksi-X",
  washerXFormula:"V=\\pi\\int_a^b\\left([y_1(x)]^2-[y_2(x)]^2\\right)\\,dx",
  washerYTitle:"Dua lengkung mengelilingi paksi-Y",
  washerYFormula:"V=\\pi\\int_a^b\\left([x_1(y)]^2-[x_2(y)]^2\\right)\\,dy",
  washerNote:"Ingat: kuasa dua jejari luar ditolak kuasa dua jejari dalam. Jangan tolak fungsi dahulu sebelum dikuasa duakan.",
  ex1Title:"Contoh 1 · Cakera mengelilingi paksi-X",
  ex1Question:"Rantau yang dibatasi y=x, paksi-X dan x=3 diputarkan 360° mengelilingi paksi-X. Cari isi padu.",
  ex1Steps:"Rantau bermula juga pada x=0, maka jejari cakera ialah x dan had kamiran ialah 0 hingga 3.",
  ex1Math:"V=\\pi\\int_0^3x^2\\,dx=\\pi\\left[\\frac{x^3}{3}\\right]_0^3=9\\pi",
  ex1Answer:"Isi padu pepejal putaran ialah 9π unit padu.",
  ex2Title:"Contoh 2 · Cakera mengelilingi paksi-Y",
  ex2Question:"Rantau yang dibatasi paksi-Y, y=x², y=2 dan y=5 diputarkan mengelilingi paksi-Y. Cari isi padunya.",
  ex2Steps:"Tulis lengkung sebagai x=√y. Jejari cakera ialah √y pada selang y=2 hingga y=5.",
  ex2Math:"V=\\pi\\int_2^5(\\sqrt y)^2\\,dy=\\pi\\int_2^5y\\,dy=\\frac{21}{2}\\pi",
  ex2Answer:"Isi padu pepejal putaran ialah 21π/2 unit padu.",
  ex3Title:"Contoh 3 · Dua lengkung mengelilingi paksi-X",
  ex3Question:"Rantau antara y=6x−x² dengan y=x diputarkan 360° mengelilingi paksi-X. Cari isi padunya.",
  ex3Steps:"Titik persilangan memenuhi x=6x−x², maka x=0 atau x=5. Dalam julat ini, 6x−x² ialah jejari luar dan x ialah jejari dalam.",
  ex3Math:"V=\\pi\\int_0^5\\left[(6x-x^2)^2-x^2\\right]dx=\\pi\\int_0^5(x^4-12x^3+35x^2)dx=\\frac{625}{3}\\pi",
  ex3Answer:"Isi padu pepejal putaran ialah 625π/3 unit padu.",
  ex4Title:"Contoh 4 · Dua lengkung mengelilingi paksi-Y",
  ex4Question:"Di kuadran pertama, rantau yang dibatasi y=x², y=3x² dan y=3 diputarkan mengelilingi paksi-Y. Cari isi padunya.",
  ex4Steps:"Nyatakan x dalam sebutan y: y=x² memberikan x₁=√y, manakala y=3x² memberikan x₂=√(y/3). Had y ialah 0 hingga 3.",
  ex4Math:"V=\\pi\\int_0^3\\left[(\\sqrt y)^2-\\left(\\sqrt{\\frac y3}\\right)^2\\right]dy=\\pi\\int_0^3\\frac23y\\,dy=3\\pi",
  ex4Answer:"Isi padu pepejal putaran ialah 3π unit padu.",
  shellTitle:"Kaedah kulit silinder",
  shellIntro:"Bayangkan hirisan nipis yang selari dengan paksi putaran. Apabila diputarkan, hirisan itu membentuk kulit silinder. Isipadunya hampir sama dengan lilitan × tinggi × ketebalan.",
  shellYTitle:"Satu lengkung mengelilingi paksi-Y",
  shellYFormula:"V=2\\pi\\int_a^b x\\,f(x)\\,dx",
  shellXTitle:"Satu lengkung mengelilingi paksi-X",
  shellXFormula:"V=2\\pi\\int_a^b y\\,f(y)\\,dy",
  shellTwoTitle:"Dua lengkung: kaedah kulit silinder",
  shellTwoX:"Putaran mengelilingi paksi-Y menggunakan hirisan menegak:",
  shellTwoXFormula:"V=2\\pi\\int_a^b x\\,[f(x)-g(x)]\\,dx",
  shellTwoY:"Putaran mengelilingi paksi-X menggunakan hirisan mengufuk:",
  shellTwoYFormula:"V=2\\pi\\int_a^b y\\,[f(y)-g(y)]\\,dy",
  shellNote:"Kaedah kulit silinder selalunya lebih mudah apabila menulis semula fungsi sebagai x=f(y) atau y=f(x) agak sukar.",
  ex5Title:"Contoh 5 · Kulit silinder mengelilingi paksi-Y",
  ex5Question:"Rantau di bawah y=−x³+4x, di atas paksi-X, dari x=0 hingga x=1 diputarkan mengelilingi paksi-Y. Cari isi padunya.",
  ex5Steps:"Bagi putaran mengelilingi paksi-Y, hirisan menegak membentuk kulit berjari-jari x dan tinggi −x³+4x.",
  ex5Math:"V=2\\pi\\int_0^1x(-x^3+4x)\\,dx=2\\pi\\left[-\\frac{x^5}{5}+\\frac{4x^3}{3}\\right]_0^1=\\frac{34}{15}\\pi",
  ex5Answer:"Isi padu pepejal putaran ialah 34π/15 unit padu.",
  ex6Title:"Contoh 6 · Dua lengkung dengan kulit silinder",
  ex6Question:"Rantau antara y=x²/3 dengan y=x, dari x=0 hingga x=2, diputarkan mengelilingi paksi-Y. Cari isi padunya.",
  ex6Steps:"Dalam selang ini y=x berada di atas y=x²/3. Tinggi kulit ialah x−x²/3 dan jejarinya x.",
  ex6Math:"V=2\\pi\\int_0^2x\\left(x-\\frac{x^2}{3}\\right)dx=2\\pi\\left[\\frac{x^3}{3}-\\frac{x^4}{12}\\right]_0^2=\\frac{8}{3}\\pi",
  ex6Answer:"Isi padu pepejal putaran ialah 8π/3 unit padu.",
  interactiveTitle:"Interaktif · putarkan satu hirisan",
  interactiveText:"Pilih kaedah dan paksi putaran, kemudian gerakkan kawalan sudut untuk melihat putaran hirisan. Satu pusingan penuh ialah 360°.",
  diskButton:"Cakera / gelang",
  shellButton:"Kulit silinder",
  axisLabel:"Paksi putaran",
  axisX:"Paksi-X",
  axisY:"Paksi-Y",
  angleLabel:"Sudut putaran",
  play:"Mainkan animasi",
  pause:"Jeda animasi",
  diskCaption:"Cakera: hirisan berserenjang dengan paksi putaran.",
  shellCaption:"Kulit silinder: hirisan selari dengan paksi putaran.",
  animateButton:"Mainkan langkah visual",
  replayButton:"Ulang langkah visual",
  animating:"Animasi sedang dimainkan…",
  stageCurve:"1 · Lengkung",
  stageBounds:"2 · Had kamiran",
  stageShade:"3 · Lorek rantau",
  stageRotate:"4 · Putaran 3D",
  practiceTitle:"Latihan mengikut tahap",
  practiceIntro:"Bina kamiran terlebih dahulu. Buka penyelesaian untuk menyemak langkah dan jawapan.",
  easy:"Mudah",
  easyQuestion:"Rantau di bawah y=x pada 0≤x≤2 diputarkan mengelilingi paksi-X. Cari isi padunya.",
  easySolution:"V=\\pi\\int_0^2x^2\\,dx=\\frac83\\pi",
  medium:"Sederhana",
  mediumQuestion:"Rantau antara y=2x dengan y=x pada 0≤x≤1 diputarkan mengelilingi paksi-X. Cari isi padunya.",
  mediumSolution:"V=\\pi\\int_0^1\\left[(2x)^2-x^2\\right]dx=\\pi",
  hard:"Sukar",
  hardQuestion:"Rantau antara y=x dengan y=x² pada 0≤x≤1 diputarkan mengelilingi paksi-Y. Gunakan kaedah kulit silinder.",
  hardSolution:"V=2\\pi\\int_0^1x(x-x^2)\\,dx=\\frac16\\pi",
  show:"Lihat penyelesaian",
  hide:"Tutup penyelesaian",
  tipsTitle:"Petua isi padu pepejal putaran",
  tip1Title:"Kenal pasti paksi putaran",
  tip1:"Jarak hirisan ke paksi putaran ialah jejari. Tandakan sama ada jarak itu x atau y.",
  tip2Title:"Padankan hirisan dan pemboleh ubah",
  tip2:"Cakera menggunakan hirisan berserenjang dengan paksi; kulit silinder menggunakan hirisan selari dengannya.",
  tip3Title:"Bezakan cakera dan gelang",
  tip3:"Jika terdapat lubang, gunakan π(R²−r²), dengan R jejari luar dan r jejari dalam.",
  tip4Title:"Semak had dan unit",
  tip4:"Cari titik persilangan atau sempadan rantau, kemudian pastikan hasil menggunakan unit padu.",
  summaryTitle:"Rumusan",
  summary1:"Cakera: V=π∫(jejari)².",
  summary2:"Gelang: V=π∫(R²−r²).",
  summary3:"Kulit silinder: V=2π∫(jejari)(tinggi) ketebalan hirisan.",
  summary4:"Pilih kaedah yang memberikan fungsi dan had paling mudah.",
  closing:"Syabas, Sobat Numatik! Kamu sudah menghubungkan hirisan kecil dengan isi padu pepejal putaran. Terus berlatih mengenal pasti jejari, tinggi dan had kamiran.",
  arcTitle:"3. Panjang Lengkok",
  arcIntro:"Panjang lengkok ialah panjang laluan melengkung pada graf antara dua titik. Kita menganggarkannya dengan beberapa ruas garis pendek; apabila bahagiannya semakin halus, jumlah panjang ruas menghampiri panjang lengkung.",
  arcDerivation:"Bagi satu potongan kecil, perubahan mengufuk dan menegak membentuk segi tiga bersudut tegak. Teorem Pythagoras memberikan (Δs)²≈(Δx)²+(Δy)². Jika y ialah fungsi x, bahagikan dengan (Δx)² dan ambil had: ds=√(1+(dy/dx)²) dx. Menjumlahkan semua ds dari x=a hingga x=b menghasilkan rumus pertama.",
  arcFormulaX:"S=\\int_a^b\\sqrt{1+\\left(\\frac{dy}{dx}\\right)^2}\\,dx",
  arcFormulaY:"S=\\int_c^d\\sqrt{1+\\left(\\frac{dx}{dy}\\right)^2}\\,dy",
  arcTerms:"Dalam rumus pertama, a dan b ialah had x; dalam rumus kedua, c dan d ialah had y. Terbitan di dalam punca kuasa dua mengukur kecerunan lengkung terhadap pemboleh ubah kamiran.",
  arcNote:"Gunakan rumus terhadap x jika lengkung lebih mudah ditulis sebagai y=f(x), atau terhadap y jika x=g(y) lebih mudah. Pastikan fungsi licin pada selang itu dan had sepadan dengan pemboleh ubah kamiran.",
  arcDiagramLabel:"Segmen kecil lengkung yang menunjukkan perubahan dx, dy dan panjang lengkok ds",
  back:"Kembali ke senarai Fungsi Kamiran",
};

const ja: T = {
  badge:"高校数学",
  title:"積分の応用：回転体の体積",
  subtitle:"領域を一回転させてできる立体の体積を、積分で求めましょう。",
  greeting:"こんにちは、Numatikの皆さん！この考え方を使うと、円すいや球のような曲面をもつ立体の体積も求められます。",
  introTitle:"平面の領域から立体へ",
  coneLabel:"三角形の回転でできる円すい",
  sphereLabel:"半円の回転でできる球",
  intro:"曲線で囲まれた領域を、通常はx軸またはy軸のまわりに360°回転させると立体ができます。三角形の領域をx軸のまわりに回転させると円すい、半円を回転させると球になります。",
  methodsTitle:"体積を求める二つの方法",
  methods:"円板法では回転軸に垂直な断面を使うため、積分変数は軸の方向に沿います。円筒殻法では回転軸に平行な断面を使うため、変数の方向が異なります。関数と積分区間を簡単に決められる方法を選びましょう。",
  diskTitle:"円板法",
  diskIntro:"薄い領域を回転させると考えます。回転軸に垂直な断面は円板になり、中央に穴があれば円環になります。",
  diskXTitle:"曲線をx軸のまわりに回転",
  diskXText:"y=f(x)の下、x軸の上、x=aとx=bの間の領域をx軸のまわりに一回転させます。円板の半径はf(x)です。",
  diskXFormula:"V=\\pi\\int_a^b [f(x)]^2\\,dx",
  diskYTitle:"曲線をy軸のまわりに回転",
  diskYText:"y=aとy=bで囲まれ、曲線をx=f(y)と表すとき、円板の半径はf(y)です。",
  diskYFormula:"V=\\pi\\int_a^b [f(y)]^2\\,dy",
  washerTitle:"二曲線：円環法",
  washerIntro:"二曲線の間の領域を回転させると、断面は中央が空いた円環になります。外側の半径の二乗から内側の半径の二乗を引きます。外半径は回転軸から遠い曲線までの距離です。",
  washerXTitle:"x軸のまわりの二曲線",
  washerXFormula:"V=\\pi\\int_a^b\\left([y_1(x)]^2-[y_2(x)]^2\\right)\\,dx",
  washerYTitle:"y軸のまわりの二曲線",
  washerYFormula:"V=\\pi\\int_a^b\\left([x_1(y)]^2-[x_2(y)]^2\\right)\\,dy",
  washerNote:"外半径の二乗から内半径の二乗を引きます。関数を先に引いてから二乗しないようにしましょう。",
  ex1Title:"例1・x軸まわりの円板",
  ex1Question:"y=x、x軸、x=3で囲まれた領域をx軸のまわりに360°回転させます。体積を求めましょう。",
  ex1Steps:"領域の左端はx=0なので、円板の半径はx、積分区間は0から3です。",
  ex1Math:"V=\\pi\\int_0^3x^2\\,dx=\\pi\\left[\\frac{x^3}{3}\\right]_0^3=9\\pi",
  ex1Answer:"体積は9π立方単位です。",
  ex2Title:"例2・y軸まわりの円板",
  ex2Question:"y軸、y=x²、y=2、y=5で囲まれた領域をy軸のまわりに回転させます。体積を求めましょう。",
  ex2Steps:"曲線をx=√yと表します。y=2から5までの円板の半径は√yです。",
  ex2Math:"V=\\pi\\int_2^5(\\sqrt y)^2\\,dy=\\pi\\int_2^5y\\,dy=\\frac{21}{2}\\pi",
  ex2Answer:"体積は21π/2立方単位です。",
  ex3Title:"例3・x軸まわりの二曲線",
  ex3Question:"y=6x−x²とy=xの間の領域をx軸のまわりに360°回転させます。体積を求めましょう。",
  ex3Steps:"交点はx=6x−x²よりx=0,5です。この区間では6x−x²が外半径、xが内半径です。",
  ex3Math:"V=\\pi\\int_0^5\\left[(6x-x^2)^2-x^2\\right]dx=\\pi\\int_0^5(x^4-12x^3+35x^2)dx=\\frac{625}{3}\\pi",
  ex3Answer:"体積は625π/3立方単位です。",
  ex4Title:"例4・y軸まわりの二曲線",
  ex4Question:"第一象限でy=x²、y=3x²、y=3に囲まれた領域をy軸のまわりに回転させます。体積を求めましょう。",
  ex4Steps:"xをyで表すと、y=x²からx₁=√y、y=3x²からx₂=√(y/3)です。yの範囲は0から3です。",
  ex4Math:"V=\\pi\\int_0^3\\left[(\\sqrt y)^2-\\left(\\sqrt{\\frac y3}\\right)^2\\right]dy=\\pi\\int_0^3\\frac23y\\,dy=3\\pi",
  ex4Answer:"体積は3π立方単位です。",
  shellTitle:"円筒殻法",
  shellIntro:"回転軸に平行な薄い断面を考えます。回転させると円筒殻になり、その体積はおよそ円周×高さ×厚さです。",
  shellYTitle:"y軸まわりの一曲線",
  shellYFormula:"V=2\\pi\\int_a^b x\\,f(x)\\,dx",
  shellXTitle:"x軸まわりの一曲線",
  shellXFormula:"V=2\\pi\\int_a^b y\\,f(y)\\,dy",
  shellTwoTitle:"二曲線：円筒殻法",
  shellTwoX:"縦の断面でy軸のまわりに回転：",
  shellTwoXFormula:"V=2\\pi\\int_a^b x\\,[f(x)-g(x)]\\,dx",
  shellTwoY:"横の断面でx軸のまわりに回転：",
  shellTwoYFormula:"V=2\\pi\\int_a^b y\\,[f(y)-g(y)]\\,dy",
  shellNote:"x=f(y)やy=f(x)への変形が難しいとき、円筒殻法が便利な場合があります。",
  ex5Title:"例5・y軸まわりの円筒殻",
  ex5Question:"y=−x³+4xの下、x軸の上、x=0から1までの領域をy軸のまわりに回転させます。体積を求めましょう。",
  ex5Steps:"y軸まわりでは縦の断面が殻になります。半径はx、高さは−x³+4xです。",
  ex5Math:"V=2\\pi\\int_0^1x(-x^3+4x)\\,dx=2\\pi\\left[-\\frac{x^5}{5}+\\frac{4x^3}{3}\\right]_0^1=\\frac{34}{15}\\pi",
  ex5Answer:"体積は34π/15立方単位です。",
  ex6Title:"例6・二曲線と円筒殻",
  ex6Question:"y=x²/3とy=xの間、x=0から2までの領域をy軸のまわりに回転させます。体積を求めましょう。",
  ex6Steps:"この範囲ではy=xがy=x²/3より上です。殻の高さはx−x²/3、半径はxです。",
  ex6Math:"V=2\\pi\\int_0^2x\\left(x-\\frac{x^2}{3}\\right)dx=2\\pi\\left[\\frac{x^3}{3}-\\frac{x^4}{12}\\right]_0^2=\\frac{8}{3}\\pi",
  ex6Answer:"体積は8π/3立方単位です。",
  interactiveTitle:"インタラクティブ・断面を回転",
  interactiveText:"方法と回転軸を選び、角度を動かして断面の回転を見てみましょう。一回転は360°です。",
  diskButton:"円板・円環",
  shellButton:"円筒殻",
  axisLabel:"回転軸",
  axisX:"x軸",
  axisY:"y軸",
  angleLabel:"回転角",
  play:"アニメーション再生",
  pause:"アニメーション停止",
  diskCaption:"円板法：断面は回転軸に垂直です。",
  shellCaption:"円筒殻法：断面は回転軸に平行です。",
  animateButton:"視覚的な手順を再生",
  replayButton:"手順をもう一度再生",
  animating:"アニメーション再生中…",
  stageCurve:"1 · 曲線",
  stageBounds:"2 · 積分区間",
  stageShade:"3 · 領域を塗る",
  stageRotate:"4 · 3D回転",
  practiceTitle:"難易度別の練習",
  practiceIntro:"まず積分を立て、解説を開いて方法と答えを確認しましょう。",
  easy:"基本",
  easyQuestion:"0≤x≤2でy=xの下の領域をx軸のまわりに回転させます。体積を求めましょう。",
  easySolution:"V=\\pi\\int_0^2x^2\\,dx=\\frac83\\pi",
  medium:"標準",
  mediumQuestion:"0≤x≤1でy=2xとy=xの間の領域をx軸のまわりに回転させます。体積を求めましょう。",
  mediumSolution:"V=\\pi\\int_0^1\\left[(2x)^2-x^2\\right]dx=\\pi",
  hard:"発展",
  hardQuestion:"0≤x≤1でy=xとy=x²の間の領域をy軸のまわりに回転させます。円筒殻法を使いましょう。",
  hardSolution:"V=2\\pi\\int_0^1x(x-x^2)\\,dx=\\frac16\\pi",
  show:"解説を見る",
  hide:"解説を閉じる",
  tipsTitle:"回転体の体積のコツ",
  tip1Title:"回転軸を確認",
  tip1:"断面から回転軸までの距離が半径です。その距離がxかyかを確認しましょう。",
  tip2Title:"断面と変数を対応",
  tip2:"円板は軸に垂直な断面、円筒殻は軸に平行な断面を使います。",
  tip3Title:"円板と円環を区別",
  tip3:"穴がある場合はπ(R²−r²)を使います。Rは外半径、rは内半径です。",
  tip4Title:"区間と単位を確認",
  tip4:"交点や領域の境界を求め、答えが体積の単位になっているか確認しましょう。",
  summaryTitle:"まとめ",
  summary1:"円板：V=π∫(半径)²。",
  summary2:"円環：V=π∫(R²−r²)。",
  summary3:"円筒殻：V=2π∫(半径)(高さ)断面の厚さ。",
  summary4:"関数と積分区間が最も簡単になる方法を選びます。",
  closing:"よくできました、Numatikの皆さん！小さな断面を回転体の体積につなげられました。半径・高さ・積分区間を見分ける練習を続けましょう。",
  arcTitle:"3. 弧の長さ",
  arcIntro:"弧の長さは、グラフ上の二点を結ぶ曲線の長さです。短い線分で近似し、分割を細かくすると、その長さの合計は曲線の長さに近づきます。",
  arcDerivation:"小さな区間では、水平方向と垂直方向の変化が直角三角形を作ります。三平方の定理より(Δs)²≈(Δx)²+(Δy)²です。yをxの関数とすると、(Δx)²で割って極限をとり、ds=√(1+(dy/dx)²) dxを得ます。x=aからbまでdsを足し合わせると最初の公式になります。",
  arcFormulaX:"S=\\int_a^b\\sqrt{1+\\left(\\frac{dy}{dx}\\right)^2}\\,dx",
  arcFormulaY:"S=\\int_c^d\\sqrt{1+\\left(\\frac{dx}{dy}\\right)^2}\\,dy",
  arcTerms:"最初の公式ではa,bがxの範囲、二つ目ではc,dがyの範囲です。根号内の導関数は、積分変数に対する曲線の傾きを表します。",
  arcNote:"曲線をy=f(x)と表すのが簡単ならxについて、x=g(y)と表すのが簡単ならyについて積分します。区間で関数が滑らかであることと、積分変数に合った範囲を使うことを確認しましょう。",
  arcDiagramLabel:"dx、dy、弧の長さdsを示す曲線の小区間",
  back:"積分関数の一覧に戻る",
};

const zhCN: T = {
  badge:"高中数学",
  title:"积分应用：旋转体的体积",
  subtitle:"利用积分求一个平面区域旋转一周后形成的立体体积。",
  greeting:"你好，Numatik的同学们！这个方法能帮助我们计算圆锥、球体等曲面立体的体积，即使常见几何公式不便直接使用也可以。",
  introTitle:"从平面区域到立体",
  coneLabel:"三角形旋转形成的圆锥",
  sphereLabel:"半圆旋转形成的球体",
  intro:"由曲线围成的区域可以绕一条直线旋转360°，通常绕x轴或y轴，形成一个立体。三角形区域绕x轴旋转可形成圆锥，半圆绕轴旋转可形成球体。",
  methodsTitle:"建立体积积分的两种方法",
  methods:"圆盘法使用垂直于旋转轴的截面，因此积分变量沿旋转轴方向变化。圆柱壳法使用平行于旋转轴的截面，因此积分变量取另一个方向。选择更容易确定函数和积分限的方法。",
  diskTitle:"圆盘法",
  diskIntro:"想象一个很薄的区域正在旋转。垂直于旋转轴的截面形成圆盘；若中间有空洞，则形成圆环。",
  diskXTitle:"曲线绕x轴旋转",
  diskXText:"将y=f(x)下方、x轴上方、x=a与x=b之间的区域绕x轴旋转一周。圆盘半径为f(x)。",
  diskXFormula:"V=\\pi\\int_a^b [f(x)]^2\\,dx",
  diskYTitle:"曲线绕y轴旋转",
  diskYText:"若区域由y=a和y=b界定，且曲线写成x=f(y)，则圆盘半径为f(y)。",
  diskYFormula:"V=\\pi\\int_a^b [f(y)]^2\\,dy",
  washerTitle:"两条曲线：圆环法",
  washerIntro:"两条曲线之间的区域旋转后，每个截面成为中间有孔的圆环。用外半径的平方减去内半径的平方。外半径是到离旋转轴较远曲线的距离。",
  washerXTitle:"两曲线绕x轴旋转",
  washerXFormula:"V=\\pi\\int_a^b\\left([y_1(x)]^2-[y_2(x)]^2\\right)\\,dx",
  washerYTitle:"两曲线绕y轴旋转",
  washerYFormula:"V=\\pi\\int_a^b\\left([x_1(y)]^2-[x_2(y)]^2\\right)\\,dy",
  washerNote:"记住：外半径平方减去内半径平方。不要先对函数作差再平方。",
  ex1Title:"例1 · 绕x轴的圆盘",
  ex1Question:"由y=x、x轴和x=3围成的区域绕x轴旋转360°。求体积。",
  ex1Steps:"区域左端也在x=0，因此圆盘半径为x，积分限为0到3。",
  ex1Math:"V=\\pi\\int_0^3x^2\\,dx=\\pi\\left[\\frac{x^3}{3}\\right]_0^3=9\\pi",
  ex1Answer:"旋转体体积为9π立方单位。",
  ex2Title:"例2 · 绕y轴的圆盘",
  ex2Question:"由y轴、y=x²、y=2和y=5围成的区域绕y轴旋转。求体积。",
  ex2Steps:"将曲线写成x=√y。在y=2到5的范围内，圆盘半径为√y。",
  ex2Math:"V=\\pi\\int_2^5(\\sqrt y)^2\\,dy=\\pi\\int_2^5y\\,dy=\\frac{21}{2}\\pi",
  ex2Answer:"旋转体体积为21π/2立方单位。",
  ex3Title:"例3 · 两曲线绕x轴旋转",
  ex3Question:"将y=6x−x²与y=x之间的区域绕x轴旋转360°。求体积。",
  ex3Steps:"由x=6x−x²得交点x=0或5。在此区间，6x−x²是外半径，x是内半径。",
  ex3Math:"V=\\pi\\int_0^5\\left[(6x-x^2)^2-x^2\\right]dx=\\pi\\int_0^5(x^4-12x^3+35x^2)dx=\\frac{625}{3}\\pi",
  ex3Answer:"旋转体体积为625π/3立方单位。",
  ex4Title:"例4 · 两曲线绕y轴旋转",
  ex4Question:"第一象限内由y=x²、y=3x²和y=3围成的区域绕y轴旋转。求体积。",
  ex4Steps:"把x写成y的函数：y=x²得x₁=√y，y=3x²得x₂=√(y/3)。y的积分范围为0到3。",
  ex4Math:"V=\\pi\\int_0^3\\left[(\\sqrt y)^2-\\left(\\sqrt{\\frac y3}\\right)^2\\right]dy=\\pi\\int_0^3\\frac23y\\,dy=3\\pi",
  ex4Answer:"旋转体体积为3π立方单位。",
  shellTitle:"圆柱壳法",
  shellIntro:"考虑一条平行于旋转轴的薄切片。旋转后形成圆柱壳，其体积近似为周长×高度×厚度。",
  shellYTitle:"一条曲线绕y轴旋转",
  shellYFormula:"V=2\\pi\\int_a^b x\\,f(x)\\,dx",
  shellXTitle:"一条曲线绕x轴旋转",
  shellXFormula:"V=2\\pi\\int_a^b y\\,f(y)\\,dy",
  shellTwoTitle:"两曲线：圆柱壳法",
  shellTwoX:"使用竖直切片绕y轴旋转：",
  shellTwoXFormula:"V=2\\pi\\int_a^b x\\,[f(x)-g(x)]\\,dx",
  shellTwoY:"使用水平切片绕x轴旋转：",
  shellTwoYFormula:"V=2\\pi\\int_a^b y\\,[f(y)-g(y)]\\,dy",
  shellNote:"当把函数改写成x=f(y)或y=f(x)较困难时，圆柱壳法通常更方便。",
  ex5Title:"例5 · 圆柱壳绕y轴旋转",
  ex5Question:"将y=−x³+4x下方、x轴上方、x=0到1之间的区域绕y轴旋转。求体积。",
  ex5Steps:"绕y轴旋转时，竖直切片形成壳，半径为x，高度为−x³+4x。",
  ex5Math:"V=2\\pi\\int_0^1x(-x^3+4x)\\,dx=2\\pi\\left[-\\frac{x^5}{5}+\\frac{4x^3}{3}\\right]_0^1=\\frac{34}{15}\\pi",
  ex5Answer:"旋转体体积为34π/15立方单位。",
  ex6Title:"例6 · 两曲线的圆柱壳",
  ex6Question:"将y=x²/3与y=x之间、x=0到2的区域绕y轴旋转。求体积。",
  ex6Steps:"在此区间y=x位于y=x²/3上方。圆柱壳高度为x−x²/3，半径为x。",
  ex6Math:"V=2\\pi\\int_0^2x\\left(x-\\frac{x^2}{3}\\right)dx=2\\pi\\left[\\frac{x^3}{3}-\\frac{x^4}{12}\\right]_0^2=\\frac{8}{3}\\pi",
  ex6Answer:"旋转体体积为8π/3立方单位。",
  interactiveTitle:"互动 · 旋转一个切片",
  interactiveText:"选择方法和旋转轴，再拖动角度滑块观察切片旋转。完整旋转一周是360°。",
  diskButton:"圆盘 / 圆环",
  shellButton:"圆柱壳",
  axisLabel:"旋转轴",
  axisX:"x轴",
  axisY:"y轴",
  angleLabel:"旋转角度",
  play:"播放动画",
  pause:"暂停动画",
  diskCaption:"圆盘法：切片垂直于旋转轴。",
  shellCaption:"圆柱壳法：切片平行于旋转轴。",
  animateButton:"播放分步演示",
  replayButton:"重新播放演示",
  animating:"动画播放中…",
  stageCurve:"1 · 曲线",
  stageBounds:"2 · 积分限",
  stageShade:"3 · 区域着色",
  stageRotate:"4 · 3D旋转",
  practiceTitle:"分层练习",
  practiceIntro:"先列出积分，再展开解析核对方法和结果。",
  easy:"简单",
  easyQuestion:"将0≤x≤2内y=x下方的区域绕x轴旋转。求体积。",
  easySolution:"V=\\pi\\int_0^2x^2\\,dx=\\frac83\\pi",
  medium:"中等",
  mediumQuestion:"将0≤x≤1内y=2x与y=x之间的区域绕x轴旋转。求体积。",
  mediumSolution:"V=\\pi\\int_0^1\\left[(2x)^2-x^2\\right]dx=\\pi",
  hard:"困难",
  hardQuestion:"将0≤x≤1内y=x与y=x²之间的区域绕y轴旋转。使用圆柱壳法。",
  hardSolution:"V=2\\pi\\int_0^1x(x-x^2)\\,dx=\\frac16\\pi",
  show:"查看解析",
  hide:"收起解析",
  tipsTitle:"旋转体体积技巧",
  tip1Title:"先确定旋转轴",
  tip1:"切片到旋转轴的距离就是半径，判断这个距离用x还是y表示。",
  tip2Title:"匹配切片与变量",
  tip2:"圆盘法用垂直于轴的切片；圆柱壳法用平行于轴的切片。",
  tip3Title:"区分圆盘和圆环",
  tip3:"有空洞时使用π(R²−r²)，R为外半径，r为内半径。",
  tip4Title:"检查积分限和单位",
  tip4:"求出交点或区域边界，并确认最终答案的单位是立方单位。",
  summaryTitle:"小结",
  summary1:"圆盘：V=π∫(半径)²。",
  summary2:"圆环：V=π∫(R²−r²)。",
  summary3:"圆柱壳：V=2π∫(半径)(高度)切片厚度。",
  summary4:"选择函数和积分限最简单的方法。",
  closing:"做得好，Numatik的同学们！你已经把微小切片与旋转体积联系起来了。继续练习判断半径、高度和积分限吧。",
  arcTitle:"3. 弧长",
  arcIntro:"弧长是图像上两点之间曲线路径的长度。我们用许多短线段近似；分割越细，线段长度总和越接近曲线的长度。",
  arcDerivation:"对一小段曲线，水平变化和竖直变化构成直角三角形。由勾股定理，(Δs)²≈(Δx)²+(Δy)²。若y是x的函数，两边除以(Δx)²并取极限，得到ds=√(1+(dy/dx)²) dx。从x=a到x=b累加所有ds，就得到第一个公式。",
  arcFormulaX:"S=\\int_a^b\\sqrt{1+\\left(\\frac{dy}{dx}\\right)^2}\\,dx",
  arcFormulaY:"S=\\int_c^d\\sqrt{1+\\left(\\frac{dx}{dy}\\right)^2}\\,dy",
  arcTerms:"第一个公式中的a、b是x的积分限；第二个公式中的c、d是y的积分限。根号内的导数表示曲线相对于积分变量的斜率。",
  arcNote:"若曲线容易写成y=f(x)，就对x积分；若容易写成x=g(y)，就对y积分。函数在区间内应当光滑，积分限也要与积分变量一致。",
  arcDiagramLabel:"标出dx、dy和弧长ds的曲线小段",
  back:"返回积分函数目录",
};

const ru: T = {
  badge:"Математика · старшая школа",
  title:"Применение интегралов: объём тела вращения",
  subtitle:"Найдём интегралом объём тела, полученного полным оборотом плоской области.",
  greeting:"Здравствуйте, друзья Numatik! Этот способ помогает вычислять объёмы тел с криволинейной поверхностью, например конуса и шара.",
  introTitle:"От плоской области к объёмному телу",
  coneLabel:"Конус при вращении треугольника",
  sphereLabel:"Шар при вращении полуокружности",
  intro:"Область, ограниченную кривыми, можно повернуть на 360° вокруг прямой, обычно оси x или y. Так образуется объёмное тело. При вращении треугольной области вокруг оси x получается конус, а полуокружности — шар.",
  methodsTitle:"Два способа составить интеграл",
  methods:"Метод дисков использует сечения, перпендикулярные оси вращения, поэтому переменная интегрирования направлена вдоль этой оси. Метод цилиндрических слоёв использует сечения, параллельные оси, и переменная направлена иначе. Выбирайте способ, для которого проще задать функции и пределы.",
  diskTitle:"Метод дисков",
  diskIntro:"Представим вращение тонкой области. Сечение, перпендикулярное оси, образует диск, а при полости посередине — кольцо.",
  diskXTitle:"Вращение одной кривой вокруг оси x",
  diskXText:"Область под y=f(x), над осью x, между x=a и x=b вращается вокруг оси x. Радиус диска равен f(x).",
  diskXFormula:"V=\\pi\\int_a^b [f(x)]^2\\,dx",
  diskYTitle:"Вращение одной кривой вокруг оси y",
  diskYText:"Если область ограничена y=a и y=b, а кривая записана как x=f(y), радиус диска равен f(y).",
  diskYFormula:"V=\\pi\\int_a^b [f(y)]^2\\,dy",
  washerTitle:"Две кривые: метод колец",
  washerIntro:"При вращении области между двумя кривыми сечение становится полым кольцом. Из квадрата внешнего радиуса вычитают квадрат внутреннего. Внешний радиус — расстояние до более удалённой от оси кривой.",
  washerXTitle:"Две кривые вокруг оси x",
  washerXFormula:"V=\\pi\\int_a^b\\left([y_1(x)]^2-[y_2(x)]^2\\right)\\,dx",
  washerYTitle:"Две кривые вокруг оси y",
  washerYFormula:"V=\\pi\\int_a^b\\left([x_1(y)]^2-[x_2(y)]^2\\right)\\,dy",
  washerNote:"Запомните: квадрат внешнего радиуса минус квадрат внутреннего. Не вычитайте функции до возведения в квадрат.",
  ex1Title:"Пример 1 · Диск вокруг оси x",
  ex1Question:"Область, ограниченная y=x, осью x и прямой x=3, вращается на 360° вокруг оси x. Найдите объём.",
  ex1Steps:"Левая граница области также x=0, поэтому радиус диска равен x, а пределы интегрирования — от 0 до 3.",
  ex1Math:"V=\\pi\\int_0^3x^2\\,dx=\\pi\\left[\\frac{x^3}{3}\\right]_0^3=9\\pi",
  ex1Answer:"Объём равен 9π кубическим единицам.",
  ex2Title:"Пример 2 · Диск вокруг оси y",
  ex2Question:"Область, ограниченная осью y, кривой y=x² и прямыми y=2, y=5, вращается вокруг оси y. Найдите объём.",
  ex2Steps:"Запишем кривую как x=√y. Радиус диска равен √y при y от 2 до 5.",
  ex2Math:"V=\\pi\\int_2^5(\\sqrt y)^2\\,dy=\\pi\\int_2^5y\\,dy=\\frac{21}{2}\\pi",
  ex2Answer:"Объём равен 21π/2 кубическим единицам.",
  ex3Title:"Пример 3 · Две кривые вокруг оси x",
  ex3Question:"Область между y=6x−x² и y=x вращается на 360° вокруг оси x. Найдите объём.",
  ex3Steps:"Из x=6x−x² получаем точки пересечения x=0 и x=5. На этом отрезке 6x−x² — внешний радиус, а x — внутренний.",
  ex3Math:"V=\\pi\\int_0^5\\left[(6x-x^2)^2-x^2\\right]dx=\\pi\\int_0^5(x^4-12x^3+35x^2)dx=\\frac{625}{3}\\pi",
  ex3Answer:"Объём равен 625π/3 кубическим единицам.",
  ex4Title:"Пример 4 · Две кривые вокруг оси y",
  ex4Question:"В первой четверти область, ограниченная y=x², y=3x² и y=3, вращается вокруг оси y. Найдите объём.",
  ex4Steps:"Выразим x через y: из y=x² получаем x₁=√y, из y=3x² — x₂=√(y/3). Пределы y: от 0 до 3.",
  ex4Math:"V=\\pi\\int_0^3\\left[(\\sqrt y)^2-\\left(\\sqrt{\\frac y3}\\right)^2\\right]dy=\\pi\\int_0^3\\frac23y\\,dy=3\\pi",
  ex4Answer:"Объём равен 3π кубическим единицам.",
  shellTitle:"Метод цилиндрических слоёв",
  shellIntro:"Рассмотрим тонкое сечение, параллельное оси вращения. При вращении оно образует цилиндрический слой; его объём примерно равен произведению длины окружности, высоты и толщины.",
  shellYTitle:"Одна кривая вокруг оси y",
  shellYFormula:"V=2\\pi\\int_a^b x\\,f(x)\\,dx",
  shellXTitle:"Одна кривая вокруг оси x",
  shellXFormula:"V=2\\pi\\int_a^b y\\,f(y)\\,dy",
  shellTwoTitle:"Две кривые: метод слоёв",
  shellTwoX:"Вращение вокруг оси y с вертикальными сечениями:",
  shellTwoXFormula:"V=2\\pi\\int_a^b x\\,[f(x)-g(x)]\\,dx",
  shellTwoY:"Вращение вокруг оси x с горизонтальными сечениями:",
  shellTwoYFormula:"V=2\\pi\\int_a^b y\\,[f(y)-g(y)]\\,dy",
  shellNote:"Метод слоёв часто удобнее, если трудно выразить функцию как x=f(y) или y=f(x).",
  ex5Title:"Пример 5 · Слои вокруг оси y",
  ex5Question:"Область под y=−x³+4x, над осью x, от x=0 до x=1 вращается вокруг оси y. Найдите объём.",
  ex5Steps:"При вращении вокруг оси y вертикальные сечения образуют слои радиуса x и высоты −x³+4x.",
  ex5Math:"V=2\\pi\\int_0^1x(-x^3+4x)\\,dx=2\\pi\\left[-\\frac{x^5}{5}+\\frac{4x^3}{3}\\right]_0^1=\\frac{34}{15}\\pi",
  ex5Answer:"Объём равен 34π/15 кубическим единицам.",
  ex6Title:"Пример 6 · Две кривые и цилиндрические слои",
  ex6Question:"Область между y=x²/3 и y=x при x от 0 до 2 вращается вокруг оси y. Найдите объём.",
  ex6Steps:"На этом отрезке y=x выше, чем y=x²/3. Высота слоя равна x−x²/3, радиус — x.",
  ex6Math:"V=2\\pi\\int_0^2x\\left(x-\\frac{x^2}{3}\\right)dx=2\\pi\\left[\\frac{x^3}{3}-\\frac{x^4}{12}\\right]_0^2=\\frac{8}{3}\\pi",
  ex6Answer:"Объём равен 8π/3 кубическим единицам.",
  interactiveTitle:"Интерактив · вращение сечения",
  interactiveText:"Выберите метод и ось вращения, затем перемещайте ползунок угла. Полный оборот равен 360°.",
  diskButton:"Диск / кольцо",
  shellButton:"Цилиндрический слой",
  axisLabel:"Ось вращения",
  axisX:"Ось x",
  axisY:"Ось y",
  angleLabel:"Угол вращения",
  play:"Запустить анимацию",
  pause:"Приостановить",
  diskCaption:"Диск: сечение перпендикулярно оси вращения.",
  shellCaption:"Слой: сечение параллельно оси вращения.",
  animateButton:"Запустить пошаговую анимацию",
  replayButton:"Повторить анимацию",
  animating:"Анимация выполняется…",
  stageCurve:"1 · Кривая",
  stageBounds:"2 · Пределы интегрирования",
  stageShade:"3 · Закраска области",
  stageRotate:"4 · Вращение в 3D",
  practiceTitle:"Задания по уровням",
  practiceIntro:"Сначала составьте интеграл. Откройте решение, чтобы проверить ход рассуждений и ответ.",
  easy:"Лёгкий",
  easyQuestion:"Область под y=x при 0≤x≤2 вращается вокруг оси x. Найдите объём.",
  easySolution:"V=\\pi\\int_0^2x^2\\,dx=\\frac83\\pi",
  medium:"Средний",
  mediumQuestion:"Область между y=2x и y=x при 0≤x≤1 вращается вокруг оси x. Найдите объём.",
  mediumSolution:"V=\\pi\\int_0^1\\left[(2x)^2-x^2\\right]dx=\\pi",
  hard:"Сложный",
  hardQuestion:"Область между y=x и y=x² при 0≤x≤1 вращается вокруг оси y. Используйте метод слоёв.",
  hardSolution:"V=2\\pi\\int_0^1x(x-x^2)\\,dx=\\frac16\\pi",
  show:"Показать решение",
  hide:"Скрыть решение",
  tipsTitle:"Советы по объёму тел вращения",
  tip1Title:"Определите ось",
  tip1:"Расстояние от сечения до оси — это радиус. Уточните, выражается он через x или y.",
  tip2Title:"Согласуйте сечения и переменную",
  tip2:"Диски используют сечения перпендикулярно оси, слои — параллельно ей.",
  tip3Title:"Различайте диск и кольцо",
  tip3:"При наличии отверстия используйте π(R²−r²), где R — внешний радиус, r — внутренний.",
  tip4Title:"Проверьте пределы и единицы",
  tip4:"Найдите точки пересечения или границы области и убедитесь, что ответ выражен в кубических единицах.",
  summaryTitle:"Итог",
  summary1:"Диск: V=π∫(радиус)².",
  summary2:"Кольцо: V=π∫(R²−r²).",
  summary3:"Цилиндрический слой: V=2π∫(радиус)(высота) толщину сечения.",
  summary4:"Выбирайте способ с наиболее простыми функциями и пределами.",
  closing:"Отлично, друзья Numatik! Теперь вы связываете малые сечения с объёмом тела вращения. Продолжайте определять радиусы, высоты и пределы интегрирования.",
  arcTitle:"3. Длина дуги",
  arcIntro:"Длина дуги — это длина криволинейного участка графика между двумя точками. Сначала приближаем его короткими отрезками; при более мелком разбиении сумма длин приближается к длине кривой.",
  arcDerivation:"На маленьком участке горизонтальное и вертикальное изменения образуют прямоугольный треугольник. По теореме Пифагора (Δs)²≈(Δx)²+(Δy)². Если y — функция x, делим на (Δx)² и переходим к пределу: ds=√(1+(dy/dx)²) dx. Суммирование всех ds от x=a до x=b даёт первую формулу.",
  arcFormulaX:"S=\\int_a^b\\sqrt{1+\\left(\\frac{dy}{dx}\\right)^2}\\,dx",
  arcFormulaY:"S=\\int_c^d\\sqrt{1+\\left(\\frac{dx}{dy}\\right)^2}\\,dy",
  arcTerms:"В первой формуле a и b — пределы по x; во второй c и d — пределы по y. Производная под корнем показывает наклон кривой относительно переменной интегрирования.",
  arcNote:"Используйте интегрирование по x, если удобнее записать y=f(x), или по y, если проще x=g(y). Функция должна быть гладкой на интервале, а пределы должны соответствовать переменной интегрирования.",
  arcDiagramLabel:"Малый участок кривой с изменениями dx, dy и длиной дуги ds",
  back:"К списку интегральных функций",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

const Panel = ({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) => (
  <section className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 shadow-xl shadow-black/20 backdrop-blur">
    <div className="flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-cyan-400/[.08] to-violet-400/[.06] px-5 py-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan-200/20 bg-cyan-300/10 text-cyan-100">{icon}</span>
      <h2 className="font-display text-lg font-bold text-white md:text-xl">{title}</h2>
    </div>
    <div className="space-y-4 p-5 text-sm leading-relaxed text-slate-200 md:p-6">{children}</div>
  </section>
);

const Formula = ({ math }: { math: string }) => (
  <div className="overflow-x-auto rounded-2xl border border-cyan-200/15 bg-cyan-200/[.045] px-3 py-1 text-center text-cyan-50">
    <BlockMath math={math} />
  </div>
);

const ArcLengthDiagram = ({ label }: { label: string }) => (
  <figure className="overflow-hidden rounded-2xl border border-violet-200/15 bg-slate-950/45 p-3">
    <svg viewBox="0 0 460 190" role="img" aria-label={label} className="mx-auto w-full max-w-2xl">
      <title>{label}</title>
      <line x1="38" y1="148" x2="425" y2="148" stroke="#cbd5e1" strokeOpacity=".8" />
      <line x1="58" y1="166" x2="58" y2="20" stroke="#cbd5e1" strokeOpacity=".8" />
      <text x="426" y="144" fill="#e2e8f0" fontSize="13">x</text>
      <text x="64" y="24" fill="#e2e8f0" fontSize="13">y</text>
      <path d="M 75 140 C 145 137 190 116 235 89 C 285 58 330 40 395 28" fill="none" stroke="#f0abfc" strokeWidth="3" strokeLinecap="round" />
      <path d="M 205 104 C 235 82 270 61 310 48" fill="none" stroke="#67e8f9" strokeWidth="5" strokeLinecap="round" />
      <line x1="205" y1="104" x2="310" y2="48" stroke="#fbbf24" strokeWidth="1.8" strokeDasharray="5 4" />
      <line x1="205" y1="104" x2="310" y2="104" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="4 4" />
      <line x1="310" y1="104" x2="310" y2="48" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="4 4" />
      <circle cx="205" cy="104" r="3.5" fill="#fde68a" />
      <circle cx="310" cy="48" r="3.5" fill="#fde68a" />
      <text x="248" y="122" fill="#e2e8f0" fontSize="12">dx</text>
      <text x="316" y="80" fill="#e2e8f0" fontSize="12">dy</text>
      <text x="249" y="68" fill="#67e8f9" fontSize="12">ds</text>
      <text x="205" y="166" textAnchor="middle" fill="#fde68a" fontSize="12">x</text>
      <text x="310" y="166" textAnchor="middle" fill="#fde68a" fontSize="12">x+dx</text>
      <text x="190" y="98" textAnchor="end" fill="#fde68a" fontSize="12">y</text>
      <text x="316" y="47" fill="#fde68a" fontSize="12">y+dy</text>
    </svg>
  </figure>
);

type PlotProps = {
  label: string;
  axis: "x" | "y";
  lower: number;
  upper: number;
  lowerLabel?: string;
  upperLabel?: string;
  outer: (value: number) => number;
  inner?: (value: number) => number;
  xDomain: [number, number];
  yDomain: [number, number];
};

const RevolvedSolid = ({ label, axis, lower, upper, lowerLabel, upperLabel, outer, inner, degrees }: Pick<PlotProps, "label" | "axis" | "lower" | "upper" | "lowerLabel" | "upperLabel" | "outer" | "inner"> & { degrees: number }) => {
  const width = 460;
  const height = 220;
  const sampleCount = 28;
  const angleCount = 20;
  const sweepCount = degrees > 0 ? angleCount : 0;
  const sweepRadians = degrees / 360 * Math.PI * 2;
  const values = Array.from({ length: sampleCount + 1 }, (_, index) => lower + (upper - lower) * index / sampleCount);
  const radii = values.map(value => Math.abs(outer(value)));
  const innerRadii = inner ? values.map(value => Math.abs(inner(value))) : undefined;
  const lo = lowerLabel ?? (axis === "x" ? "a" : "c");
  const hi = upperLabel ?? (axis === "x" ? "b" : "d");
  const maxRadius = Math.max(...radii, ...(innerRadii ?? []), 0.01);
  const radiusScale = 54 / maxRadius;
  const project = (value: number, radius: number, angle: number) => {
    const r = Math.abs(radius) * radiusScale;
    const radial = r * Math.cos(angle);
    const depth = r * Math.sin(angle) * 0.25;
    const progress = (value - lower) / (upper - lower || 1);
    return axis === "x"
      ? [58 + progress * 324 + depth, 110 - radial * 0.78]
      : [230 + radial * 0.78, 195 - progress * 135 + depth];
  };
  const surfaceCells = (surfaceRadii: number[], prefix: string, color: string) =>
    Array.from({ length: sweepCount }, (_, angleIndex) => {
      const startAngle = angleIndex / sweepCount * sweepRadians;
      const endAngle = (angleIndex + 1) / sweepCount * sweepRadians;
      const points = [
        ...values.map((value, index) => project(value, surfaceRadii[index], startAngle)),
        ...values.slice().reverse().map((value, reverseIndex) => {
          const index = sampleCount - reverseIndex;
          return project(value, surfaceRadii[index], endAngle);
        }),
      ].map(point => point.join(",")).join(" ");
      const lightness = Math.sin((startAngle + endAngle) / 2) > 0 ? 0.5 : 0.24;
      return <polygon key={`${prefix}-face-${angleIndex}`} points={points} fill={color} fillOpacity={lightness} />;
    });
  const meridians = (surfaceRadii: number[], prefix: string) => Array.from({ length: sweepCount ? 10 : 0 }, (_, index) => {
    const angle = index / 9 * sweepRadians;
    const points = values.map((value, sampleIndex) => project(value, surfaceRadii[sampleIndex], angle).join(",")).join(" ");
    return <polyline key={`${prefix}-meridian-${index}`} points={points} fill="none" stroke="#e0f2fe" strokeOpacity=".38" strokeWidth="1" />;
  });
  const rings = (surfaceRadii: number[], prefix: string) => [0, 7, 14, 21, 28].filter(index => sweepCount > 0).map(index => {
    const value = values[index];
    const points = Array.from({ length: sweepCount + 1 }, (_, angleIndex) => {
      const angle = angleIndex / sweepCount * sweepRadians;
      return project(value, surfaceRadii[index], angle).join(",");
    }).join(" ");
    return <polyline key={`${prefix}-ring-${index}`} points={points} fill="none" stroke="#e0f2fe" strokeOpacity=".45" strokeWidth="1" />;
  });
  const endCap = (index: number) => {
    if (!sweepCount) return "";
    const angles = Array.from({ length: sweepCount + 1 }, (_, angleIndex) => angleIndex / sweepCount * sweepRadians);
    const outerPoints = angles.map(angle => {
      return project(values[index], radii[index], angle).join(",");
    });
    const innerPoints = innerRadii
      ? angles.slice().reverse().map(angle => project(values[index], innerRadii[index], angle).join(","))
      : [project(values[index], 0, sweepRadians).join(",")];
    return `M ${[...outerPoints, ...innerPoints].join(" L ")} Z`;
  };
  const axisLine = axis === "x"
    ? { x1: 42, y1: 110, x2: 418, y2: 110 }
    : { x1: 230, y1: 28, x2: 230, y2: 204 };
  const middle = (lower + upper) / 2;
  const middleProgress = (middle - lower) / (upper - lower || 1);
  const outerPoint = project(middle, Math.abs(outer(middle)), 0);
  const innerPoint = inner ? project(middle, Math.abs(inner(middle)), 0) : undefined;
  const axisPoint = axis === "x" ? [58 + middleProgress * 324, 110] : [230, 195 - middleProgress * 135];
  const lowerPoint = axis === "x" ? [58, 110] : [230, 195];
  const upperPoint = axis === "x" ? [382, 110] : [230, 60];
  const outerCurveLabel = axis === "x" ? "y=f(x)" : "x=f(y)";
  const innerCurveLabel = axis === "x" ? "y=g(x)" : "x=g(y)";

  return (
    <figure className="overflow-hidden rounded-2xl border border-violet-200/15 bg-slate-950/45 p-2">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${label} · 3D · 360°`} className="mx-auto w-full max-w-2xl">
        <title>{`${label} · 3D · 360°`}</title>
        <line {...axisLine} stroke="#cbd5e1" strokeOpacity=".65" strokeWidth="1.5" />
        {surfaceCells(radii, "outer", "#22d3ee")}
        {innerRadii && surfaceCells(innerRadii, "inner", "#a78bfa")}
        {sweepCount > 0 && <path d={endCap(0)} fill="#67e8f9" fillOpacity=".42" stroke="#bae6fd" strokeOpacity=".7" />}
        {sweepCount > 0 && <path d={endCap(sampleCount)} fill="#67e8f9" fillOpacity=".42" stroke="#bae6fd" strokeOpacity=".7" />}
        {meridians(radii, "outer")}
        {innerRadii && meridians(innerRadii, "inner")}
        {rings(radii, "outer")}
        {innerRadii && rings(innerRadii, "inner")}
        {sweepCount > 0 && <>
          <line x1={lowerPoint[0]} y1={lowerPoint[1] - 6} x2={lowerPoint[0]} y2={lowerPoint[1] + 6} stroke="#fbbf24" strokeWidth="2" />
          <line x1={upperPoint[0]} y1={upperPoint[1] - 6} x2={upperPoint[0]} y2={upperPoint[1] + 6} stroke="#fbbf24" strokeWidth="2" />
          {axis === "x" ? <>
            <text x={lowerPoint[0]} y="207" textAnchor="middle" fill="#fde68a" fontSize="11">{`x=${lo}`}</text>
            <text x={upperPoint[0]} y="207" textAnchor="middle" fill="#fde68a" fontSize="11">{`x=${hi}`}</text>
            <text x="270" y="48" fill="#f0abfc" fontSize="12">{outerCurveLabel}</text>
            {inner && <text x="270" y="64" fill="#67e8f9" fontSize="12">{innerCurveLabel}</text>}
          </> : <>
            <text x="245" y={lowerPoint[1] + 4} fill="#fde68a" fontSize="11">{`y=${lo}`}</text>
            <text x="245" y={upperPoint[1] + 4} fill="#fde68a" fontSize="11">{`y=${hi}`}</text>
            <text x="295" y="50" fill="#f0abfc" fontSize="12">{outerCurveLabel}</text>
            {inner && <text x="295" y="66" fill="#67e8f9" fontSize="12">{innerCurveLabel}</text>}
          </>}
          <line x1={axisPoint[0]} y1={axisPoint[1]} x2={outerPoint[0]} y2={outerPoint[1]} stroke="#fbbf24" strokeWidth="2" />
          <text x={outerPoint[0] + 4} y={outerPoint[1] - 4} fill="#fde68a" fontSize="11">R</text>
          {innerPoint && <>
            <line x1={axisPoint[0]} y1={axisPoint[1]} x2={innerPoint[0]} y2={innerPoint[1]} stroke="#67e8f9" strokeWidth="2" />
            <text x={innerPoint[0] + 4} y={innerPoint[1] - 4} fill="#67e8f9" fontSize="11">r</text>
          </>}
        </>}
        <text x="414" y="101" fill="#e2e8f0" fontSize="12">x</text>
        <text x="238" y="30" fill="#e2e8f0" fontSize="12">y</text>
        <text x="448" y="16" textAnchor="end" fill="#a5f3fc" fontSize="11">360° · 3D</text>
      </svg>
    </figure>
  );
};

const VolumePlot = ({ label, axis, lower, upper, lowerLabel, upperLabel, outer, inner, xDomain, yDomain }: PlotProps) => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [stage, setStage] = useState(4);
  const [rotation, setRotation] = useState(360);
  const [animating, setAnimating] = useState(false);
  const width = 460;
  const height = 220;
  const margin = 30;
  const sx = (x: number) => margin + (x - xDomain[0]) / (xDomain[1] - xDomain[0]) * (width - 2 * margin);
  const sy = (y: number) => height - margin - (y - yDomain[0]) / (yDomain[1] - yDomain[0]) * (height - 2 * margin);
  const count = 60;
  const values = Array.from({ length: count + 1 }, (_, i) => lower + (upper - lower) * i / count);
  const xy = (value: number, result: number) => axis === "x" ? [sx(value), sy(result)] : [sx(result), sy(value)];
  const outerPoints = values.map(value => xy(value, outer(value)).join(",")).join(" ");
  const basePoints = values.slice().reverse().map(value => xy(value, inner?.(value) ?? 0).join(",")).join(" ");
  const innerPoints = inner ? values.map(value => xy(value, inner(value)).join(",")).join(" ") : "";
  const axisYVisible = yDomain[0] <= 0 && yDomain[1] >= 0;
  const axisXVisible = xDomain[0] <= 0 && xDomain[1] >= 0;
  const lo = lowerLabel ?? (axis === "x" ? "a" : "c");
  const hi = upperLabel ?? (axis === "x" ? "b" : "d");
  const stages = [t.stageCurve, t.stageBounds, t.stageShade, t.stageRotate];

  useEffect(() => {
    if (!animating) return;
    const startedAt = performance.now();
    let frame = 0;
    const animate = (now: number) => {
      const elapsed = now - startedAt;
      if (elapsed < 180) {
        setStage(-1);
        setRotation(0);
      } else if (elapsed < 1030) {
        setStage(1);
        setRotation(0);
      } else if (elapsed < 1880) {
        setStage(2);
        setRotation(0);
      } else if (elapsed < 2730) {
        setStage(3);
        setRotation(0);
      } else if (elapsed < 5230) {
        const progress = (elapsed - 2730) / 2500;
        const eased = 0.5 - Math.cos(progress * Math.PI) / 2;
        setStage(4);
        setRotation(eased * 360);
      } else {
        setStage(4);
        setRotation(360);
        setAnimating(false);
        return;
      }
      frame = window.requestAnimationFrame(animate);
    };
    frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, [animating]);

  const startAnimation = () => {
    setStage(-1);
    setRotation(0);
    setAnimating(true);
  };

  return (
    <div className="grid gap-3 md:grid-cols-2">
      <figure className="overflow-hidden rounded-2xl border border-violet-200/15 bg-slate-950/45 p-2">
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="mx-auto w-full max-w-2xl">
          <title>{label}</title>
          {stage >= 3 && <polygon points={`${outerPoints} ${basePoints}`} fill="#22d3ee" fillOpacity=".22" stroke="none" />}
          {axisYVisible && <line x1={margin} y1={sy(0)} x2={width - margin} y2={sy(0)} stroke="#cbd5e1" strokeOpacity=".8" />}
          {axisXVisible && <line x1={sx(0)} y1={margin} x2={sx(0)} y2={height - margin} stroke="#cbd5e1" strokeOpacity=".8" />}
          <polyline points={outerPoints} pathLength="1" strokeDasharray="1" strokeDashoffset={stage >= 1 ? 0 : 1} fill="none" stroke="#f0abfc" strokeWidth="3" strokeLinejoin="round" style={{ transition: "stroke-dashoffset 800ms ease-out" }} />
          {inner && <polyline points={innerPoints} pathLength="1" strokeDasharray="1" strokeDashoffset={stage >= 1 ? 0 : 1} fill="none" stroke="#67e8f9" strokeWidth="2.5" strokeLinejoin="round" style={{ transition: "stroke-dashoffset 800ms ease-out" }} />}
          {stage >= 2 && (axis === "x" ? <g stroke="#fbbf24" strokeDasharray="4 4">
            <line x1={sx(lower)} y1={margin} x2={sx(lower)} y2={height - margin} />
            <line x1={sx(upper)} y1={margin} x2={sx(upper)} y2={height - margin} />
            <text x={sx(lower)} y={height - margin + 16} textAnchor="middle" fill="#fde68a" stroke="none" fontSize="12">{`x=${lo}`}</text>
            <text x={sx(upper)} y={height - margin + 16} textAnchor="middle" fill="#fde68a" stroke="none" fontSize="12">{`x=${hi}`}</text>
          </g> : <g stroke="#fbbf24" strokeDasharray="4 4">
            <line x1={margin} y1={sy(lower)} x2={width - margin} y2={sy(lower)} />
            <line x1={margin} y1={sy(upper)} x2={width - margin} y2={sy(upper)} />
            <text x={width - margin - 5} y={sy(lower) - 5} textAnchor="end" fill="#fde68a" stroke="none" fontSize="12">{`y=${lo}`}</text>
            <text x={width - margin - 5} y={sy(upper) - 5} textAnchor="end" fill="#fde68a" stroke="none" fontSize="12">{`y=${hi}`}</text>
          </g>)}
          <text x={width - margin + 6} y={axisYVisible ? sy(0) - 6 : height - margin + 14} fill="#e2e8f0" fontSize="13">x</text>
          <text x={axisXVisible ? sx(0) + 6 : margin - 14} y={margin - 8} fill="#e2e8f0" fontSize="13">y</text>
        </svg>
      </figure>
      <RevolvedSolid label={label} axis={axis} lower={lower} upper={upper} lowerLabel={lowerLabel} upperLabel={upperLabel} outer={outer} inner={inner} degrees={stage >= 4 ? rotation : 0} />
      <div className="space-y-2 md:col-span-2">
        <div className="grid grid-cols-2 gap-1 sm:grid-cols-4" aria-label={label}>
          {stages.map((stepLabel, index) => (
            <span key={stepLabel} aria-current={stage === index + 1 ? "step" : undefined} className={`rounded-lg border px-2 py-1.5 text-center text-xs transition-colors ${stage >= index + 1 ? "border-cyan-200/30 bg-cyan-300/10 text-cyan-100" : "border-white/10 bg-white/[.02] text-white/40"}`}>{stepLabel}</span>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" disabled={animating} onClick={startAnimation} className="inline-flex items-center gap-2 rounded-xl border border-cyan-200/20 bg-cyan-300/[.08] px-4 py-2 text-sm text-cyan-100 disabled:cursor-wait disabled:opacity-70">
            {animating ? <RotateCw className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
            {animating ? t.animating : stage === 4 ? t.replayButton : t.animateButton}
          </button>
          <p aria-live="polite" className="text-xs text-slate-300">{stages[Math.max(0, stage - 1)]}</p>
        </div>
      </div>
    </div>
  );
};

const IntroSolids = ({ labels }: { labels: [string, string] }) => (
  <div className="grid gap-3 sm:grid-cols-2">
    <figure className="rounded-2xl border border-violet-200/15 bg-slate-950/45 p-3">
      <svg viewBox="0 0 220 150" role="img" aria-label={labels[0]} className="mx-auto w-full max-w-xs">
        <title>{labels[0]}</title>
        <ellipse cx="110" cy="126" rx="57" ry="12" fill="#22d3ee" fillOpacity=".3" stroke="#67e8f9" />
        <path d="M53 126 110 20 167 126" fill="#67e8f9" fillOpacity=".18" stroke="#e879f9" strokeWidth="3" />
        <path d="M110 20v106" stroke="#cbd5e1" strokeDasharray="4 4" />
        <text x="110" y="146" textAnchor="middle" fill="#e2e8f0" fontSize="13">{labels[0]}</text>
      </svg>
    </figure>
    <figure className="rounded-2xl border border-violet-200/15 bg-slate-950/45 p-3">
      <svg viewBox="0 0 220 150" role="img" aria-label={labels[1]} className="mx-auto w-full max-w-xs">
        <title>{labels[1]}</title>
        <circle cx="110" cy="75" r="52" fill="#22d3ee" fillOpacity=".22" stroke="#e879f9" strokeWidth="3" />
        <ellipse cx="110" cy="75" rx="52" ry="17" fill="none" stroke="#67e8f9" strokeDasharray="4 3" />
        <path d="M110 23v104" stroke="#cbd5e1" strokeDasharray="4 4" />
        <text x="110" y="146" textAnchor="middle" fill="#e2e8f0" fontSize="13">{labels[1]}</text>
      </svg>
    </figure>
  </div>
);

const sectorPath = (angle: number, outer: number, inner: number) => {
  if (angle >= 360) {
    if (inner === 0) return "M 110 30 A 60 60 0 1 1 110 150 A 60 60 0 1 1 110 30 Z";
    return "M 110 30 A 60 60 0 1 1 110 150 A 60 60 0 1 1 110 30 Z M 110 53 A 37 37 0 1 0 110 127 A 37 37 0 1 0 110 53 Z";
  }
  const radians = (angle - 90) * Math.PI / 180;
  const endX = 110 + outer * Math.cos(radians);
  const endY = 90 + outer * Math.sin(radians);
  const innerX = 110 + inner * Math.cos(radians);
  const innerY = 90 + inner * Math.sin(radians);
  const large = angle > 180 ? 1 : 0;
  if (inner === 0) return `M 110 90 L 110 30 A 60 60 0 ${large} 1 ${endX} ${endY} Z`;
  const innerEndX = 110 + inner;
  const innerEndY = 90;
  return `M 110 30 A 60 60 0 ${large} 1 ${endX} ${endY} L ${innerX} ${innerY} A ${inner} ${inner} 0 ${large} 0 ${innerEndX} ${innerEndY} Z`;
};

const RevolutionInteraction = ({ t }: { t: T }) => {
  const [method, setMethod] = useState<"disk" | "shell">("disk");
  const [axis, setAxis] = useState<"x" | "y">("x");
  const [angle, setAngle] = useState(210);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    let current = angle;
    const timer = window.setInterval(() => {
      current = current >= 360 ? 0 : current + 6;
      setAngle(current);
      if (current === 0) setPlaying(false);
    }, 60);
    return () => window.clearInterval(timer);
  }, [playing]);
  const toggleAnimation = () => setPlaying(value => !value);
  const angleRadians = (angle - 90) * Math.PI / 180;
  const rayX = 110 + 60 * Math.cos(angleRadians);
  const rayY = 90 + 60 * Math.sin(angleRadians);
  const path = sectorPath(angle || 0.1, 60, method === "shell" ? 37 : 0);
  return (
    <Panel title={t.interactiveTitle} icon={<RotateCw className="h-5 w-5" aria-hidden="true" />}>
      <p>{t.interactiveText}</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={method === "disk"} onClick={() => setMethod("disk")} className={`rounded-xl border px-4 py-2 text-sm ${method === "disk" ? "border-cyan-300/40 bg-cyan-300/15 text-cyan-100" : "border-white/10 text-white/70"}`}>{t.diskButton}</button>
        <button type="button" aria-pressed={method === "shell"} onClick={() => setMethod("shell")} className={`rounded-xl border px-4 py-2 text-sm ${method === "shell" ? "border-violet-300/40 bg-violet-300/15 text-violet-100" : "border-white/10 text-white/70"}`}>{t.shellButton}</button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-slate-300">{t.axisLabel}:</span>
        <button type="button" aria-pressed={axis === "x"} onClick={() => setAxis("x")} className={`rounded-lg border px-3 py-1.5 text-sm ${axis === "x" ? "border-amber-200/40 bg-amber-300/10 text-amber-100" : "border-white/10 text-white/65"}`}>{t.axisX}</button>
        <button type="button" aria-pressed={axis === "y"} onClick={() => setAxis("y")} className={`rounded-lg border px-3 py-1.5 text-sm ${axis === "y" ? "border-amber-200/40 bg-amber-300/10 text-amber-100" : "border-white/10 text-white/65"}`}>{t.axisY}</button>
      </div>
      <div className="grid items-center gap-3 sm:grid-cols-[220px_1fr]">
        <figure className="rounded-2xl border border-violet-200/15 bg-slate-950/45 p-2">
          <svg viewBox="0 0 220 180" role="img" aria-label={method === "disk" ? t.diskCaption : t.shellCaption} className="mx-auto w-full">
            <title>{method === "disk" ? t.diskCaption : t.shellCaption}</title>
            <circle cx="110" cy="90" r="60" fill="none" stroke="#64748b" strokeDasharray="4 4" />
            <path d={path} fillRule="evenodd" fill={method === "disk" ? "#22d3ee" : "#c084fc"} fillOpacity=".5" stroke={method === "disk" ? "#67e8f9" : "#e879f9"} strokeWidth="2" />
            <line x1="110" y1="90" x2={rayX} y2={rayY} stroke="#fbbf24" strokeWidth="2.5" />
            {axis === "x" ? <line x1="28" y1="90" x2="192" y2="90" stroke="#e2e8f0" strokeWidth="2" /> : <line x1="110" y1="18" x2="110" y2="162" stroke="#e2e8f0" strokeWidth="2" />}
            <circle cx="110" cy="90" r="4" fill="#fbbf24" />
            <text x="110" y="174" textAnchor="middle" fill="#e2e8f0" fontSize="12">{axis === "x" ? t.axisX : t.axisY}</text>
          </svg>
        </figure>
        <div className="space-y-3">
          <label className="block rounded-xl border border-white/10 bg-white/[.03] p-3">
            <span className="flex justify-between gap-2 text-sm"><span>{t.angleLabel}</span><strong className="text-amber-100">{angle}°</strong></span>
            <input aria-label={t.angleLabel} type="range" min="0" max="360" step="1" value={angle} onChange={event => setAngle(Number(event.currentTarget.value))} className="mt-3 w-full accent-amber-300" />
          </label>
          <button type="button" aria-pressed={playing} onClick={toggleAnimation} className="inline-flex items-center gap-2 rounded-xl border border-cyan-200/20 bg-cyan-300/[.08] px-4 py-2 text-sm text-cyan-100">
            {playing ? <RotateCw className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}{playing ? t.pause : t.play}
          </button>
          <p className="text-sm text-slate-300">{method === "disk" ? t.diskCaption : t.shellCaption}</p>
        </div>
      </div>
    </Panel>
  );
};

const Example = ({ title, question, steps, math, answer, plot }: { title: string; question: string; steps: string; math: string; answer: string; plot?: ReactNode }) => (
  <Panel title={title} icon={<Cylinder className="h-5 w-5" aria-hidden="true" />}>
    <p>{question}</p>
    {plot}
    <p>{steps}</p>
    <Formula math={math} />
    <p className="font-semibold text-emerald-100">{answer}</p>
  </Panel>
);

const Challenge = ({ label, question, solution, tone, t }: { label: string; question: string; solution: string; tone: "emerald" | "amber" | "rose"; t: T }) => {
  const [open, setOpen] = useState(false);
  const toneClass = { emerald: "border-emerald-300/30 bg-gradient-to-br from-emerald-400/15 to-teal-400/[.04] text-emerald-100", amber: "border-amber-300/30 bg-gradient-to-br from-amber-400/15 to-orange-400/[.04] text-amber-100", rose: "border-rose-300/30 bg-gradient-to-br from-rose-400/15 to-fuchsia-400/[.04] text-rose-100" }[tone];
  return <article className={`rounded-2xl border p-4 ${toneClass}`}>
    <h3 className="font-display text-sm font-black uppercase tracking-wider">{label}</h3>
    <p className="mt-2 text-sm text-white">{question}</p>
    <button type="button" aria-expanded={open} onClick={() => setOpen(value => !value)} className="mt-3 rounded-lg border border-white/15 bg-black/15 px-3 py-2 text-xs font-semibold text-white">{open ? t.hide : t.show}</button>
    {open && <div className="mt-3 rounded-xl bg-slate-950/50 p-2 text-cyan-100"><BlockMath math={solution} /></div>}
  </article>;
};

const SmaPenerapanIntegralVolumeBendaPutarPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  return <div className="relative min-h-screen overflow-x-hidden bg-[#070b23] text-white">
    <Starfield />
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[540px] bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.2),_transparent_65%)]" />
    <PageNavigation prevPath="/sma/buku-animasi/integral-fungsi" />
    <main className="relative z-10 mx-auto w-full max-w-5xl space-y-5 px-4 pb-20 pt-16">
      <header className="rounded-[2rem] border border-cyan-200/30 bg-gradient-to-br from-cyan-500/20 via-blue-600/15 to-violet-600/20 p-6 text-center shadow-2xl shadow-cyan-950/30 md:p-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/30 bg-cyan-200/10 px-4 py-2 text-[10px] font-black uppercase tracking-[.18em] text-cyan-100"><Sparkles className="h-4 w-4 text-amber-200" aria-hidden="true" />{t.badge}</div>
        <h1 className="font-display text-3xl font-black leading-tight text-cyan-100 md:text-5xl">{t.title}</h1>
        <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-white/70 md:text-base">{t.subtitle}</p>
        <p className="mx-auto mt-5 max-w-3xl rounded-2xl border border-amber-200/20 bg-amber-300/[.07] p-4 font-display text-base font-semibold text-amber-50 md:text-lg">{t.greeting}</p>
      </header>
      <Panel title={t.introTitle} icon={<BookOpen className="h-5 w-5" aria-hidden="true" />}>
        <p>{t.intro}</p>
        <IntroSolids labels={[t.coneLabel, t.sphereLabel]} />
      </Panel>
      <Panel title={t.methodsTitle} icon={<RotateCw className="h-5 w-5" aria-hidden="true" />}>
        <p>{t.methods}</p>
      </Panel>
      <Panel title={t.diskTitle} icon={<Cylinder className="h-5 w-5" aria-hidden="true" />}>
        <p>{t.diskIntro}</p>
        <h3 className="font-display text-base font-bold text-cyan-100">{t.diskXTitle}</h3>
        <p>{t.diskXText}</p>
        <VolumePlot label={t.diskXTitle} axis="x" lower={0} upper={3} lowerLabel="a" upperLabel="b" outer={x => x} xDomain={[-0.4, 3.4]} yDomain={[-0.3, 3.5]} />
        <Formula math={t.diskXFormula} />
        <h3 className="font-display text-base font-bold text-cyan-100">{t.diskYTitle}</h3>
        <p>{t.diskYText}</p>
        <VolumePlot label={t.diskYTitle} axis="y" lower={0} upper={3} lowerLabel="a" upperLabel="b" outer={y => Math.sqrt(y)} xDomain={[-0.5, 2.2]} yDomain={[-0.3, 3.4]} />
        <Formula math={t.diskYFormula} />
      </Panel>
      <Example title={t.ex1Title} question={t.ex1Question} steps={t.ex1Steps} math={t.ex1Math} answer={t.ex1Answer}
        plot={<VolumePlot label={t.ex1Title} axis="x" lower={0} upper={3} lowerLabel="0" upperLabel="3" outer={x => x} xDomain={[-0.4, 3.4]} yDomain={[-0.3, 3.5]} />} />
      <Example title={t.ex2Title} question={t.ex2Question} steps={t.ex2Steps} math={t.ex2Math} answer={t.ex2Answer}
        plot={<VolumePlot label={t.ex2Title} axis="y" lower={2} upper={5} lowerLabel="2" upperLabel="5" outer={y => Math.sqrt(y)} xDomain={[-0.5, 2.8]} yDomain={[1.5, 5.4]} />} />
      <Panel title={t.washerTitle} icon={<Target className="h-5 w-5" aria-hidden="true" />}>
        <p>{t.washerIntro}</p>
        <h3 className="font-display text-base font-bold text-cyan-100">{t.washerXTitle}</h3>
        <VolumePlot label={t.washerXTitle} axis="x" lower={0} upper={5} lowerLabel="a" upperLabel="b" outer={x => 6 * x - x * x} inner={x => x} xDomain={[-0.5, 5.5]} yDomain={[-1, 10]} />
        <Formula math={t.washerXFormula} />
        <h3 className="font-display text-base font-bold text-cyan-100">{t.washerYTitle}</h3>
        <VolumePlot label={t.washerYTitle} axis="y" lower={0} upper={3} lowerLabel="a" upperLabel="b" outer={y => Math.sqrt(y)} inner={y => Math.sqrt(y / 3)} xDomain={[-0.5, 2.2]} yDomain={[-0.3, 3.4]} />
        <Formula math={t.washerYFormula} />
        <p className="rounded-xl border border-amber-200/20 bg-amber-300/[.06] p-3 text-amber-50">{t.washerNote}</p>
      </Panel>
      <Example title={t.ex3Title} question={t.ex3Question} steps={t.ex3Steps} math={t.ex3Math} answer={t.ex3Answer}
        plot={<VolumePlot label={t.ex3Title} axis="x" lower={0} upper={5} lowerLabel="0" upperLabel="5" outer={x => 6 * x - x * x} inner={x => x} xDomain={[-0.5, 5.5]} yDomain={[-1, 10]} />} />
      <Example title={t.ex4Title} question={t.ex4Question} steps={t.ex4Steps} math={t.ex4Math} answer={t.ex4Answer}
        plot={<VolumePlot label={t.ex4Title} axis="y" lower={0} upper={3} lowerLabel="0" upperLabel="3" outer={y => Math.sqrt(y)} inner={y => Math.sqrt(y / 3)} xDomain={[-0.5, 2.2]} yDomain={[-0.3, 3.4]} />} />
      <Panel title={t.shellTitle} icon={<Cylinder className="h-5 w-5" aria-hidden="true" />}>
        <p>{t.shellIntro}</p>
        <h3 className="font-display text-base font-bold text-cyan-100">{t.shellYTitle}</h3>
        <VolumePlot label={t.shellYTitle} axis="x" lower={0} upper={1} lowerLabel="a" upperLabel="b" outer={x => -x * x * x + 4 * x} xDomain={[-0.3, 1.3]} yDomain={[-0.5, 4.5]} />
        <Formula math={t.shellYFormula} />
        <h3 className="font-display text-base font-bold text-cyan-100">{t.shellXTitle}</h3>
        <VolumePlot label={t.shellXTitle} axis="y" lower={0} upper={2} lowerLabel="a" upperLabel="b" outer={y => y} xDomain={[-0.4, 2.5]} yDomain={[-0.4, 2.5]} />
        <Formula math={t.shellXFormula} />
      </Panel>
      <Example title={t.ex5Title} question={t.ex5Question} steps={t.ex5Steps} math={t.ex5Math} answer={t.ex5Answer}
        plot={<VolumePlot label={t.ex5Title} axis="x" lower={0} upper={1} lowerLabel="0" upperLabel="1" outer={x => -x * x * x + 4 * x} xDomain={[-0.3, 1.3]} yDomain={[-0.5, 4.5]} />} />
      <Panel title={t.shellTwoTitle} icon={<Cylinder className="h-5 w-5" aria-hidden="true" />}>
        <p>{t.shellIntro}</p>
        <h3 className="font-display text-base font-bold text-cyan-100">{t.shellTwoTitle}</h3>
        <p>{t.shellTwoX}</p><Formula math={t.shellTwoXFormula} />
        <p>{t.shellTwoY}</p><Formula math={t.shellTwoYFormula} />
        <p className="rounded-xl border border-violet-200/20 bg-violet-300/[.06] p-3 text-violet-50">{t.shellNote}</p>
      </Panel>
      <Example title={t.ex6Title} question={t.ex6Question} steps={t.ex6Steps} math={t.ex6Math} answer={t.ex6Answer}
        plot={<VolumePlot label={t.ex6Title} axis="x" lower={0} upper={2} lowerLabel="0" upperLabel="2" outer={x => x} inner={x => x * x / 3} xDomain={[-0.3, 2.3]} yDomain={[-0.3, 2.5]} />} />
      <RevolutionInteraction t={t} />
      <Panel title={t.practiceTitle} icon={<Target className="h-5 w-5" aria-hidden="true" />}>
        <p>{t.practiceIntro}</p>
        <div className="grid gap-3 md:grid-cols-3">
          <Challenge label={t.easy} question={t.easyQuestion} solution={t.easySolution} tone="emerald" t={t} />
          <Challenge label={t.medium} question={t.mediumQuestion} solution={t.mediumSolution} tone="amber" t={t} />
          <Challenge label={t.hard} question={t.hardQuestion} solution={t.hardSolution} tone="rose" t={t} />
        </div>
      </Panel>
      <Panel title={t.tipsTitle} icon={<Lightbulb className="h-5 w-5" aria-hidden="true" />}>
        <div className="grid gap-3 sm:grid-cols-2">
          {[t.tip1Title, t.tip2Title, t.tip3Title, t.tip4Title].map((title, index) => (
            <article key={title} className={`rounded-2xl border p-4 ${["border-cyan-200/25 bg-cyan-400/10", "border-violet-200/25 bg-violet-400/10", "border-amber-200/25 bg-amber-400/10", "border-emerald-200/25 bg-emerald-400/10"][index]}`}>
              <h3 className="font-display font-bold">0{index + 1} · {title}</h3>
              <p className="mt-2 text-sm text-white/75">{[t.tip1, t.tip2, t.tip3, t.tip4][index]}</p>
            </article>
          ))}
        </div>
      </Panel>
      <Panel title={t.summaryTitle} icon={<CheckCircle2 className="h-5 w-5" aria-hidden="true" />}>
        <ol className="list-decimal space-y-2 pl-5 marker:text-cyan-200"><li>{t.summary1}</li><li>{t.summary2}</li><li>{t.summary3}</li><li>{t.summary4}</li></ol>
        <p className="rounded-xl border border-emerald-200/15 bg-emerald-200/[.045] p-3 text-emerald-50/90">{t.closing}</p>
      </Panel>
      <Panel title={t.arcTitle} icon={<BookOpen className="h-5 w-5" aria-hidden="true" />}>
        <p>{t.arcIntro}</p>
        <ArcLengthDiagram label={t.arcDiagramLabel} />
        <p>{t.arcDerivation}</p>
        <Formula math={t.arcFormulaX} />
        <p>{t.arcTerms}</p>
        <Formula math={t.arcFormulaY} />
        <p className="rounded-xl border border-amber-200/20 bg-amber-300/[.06] p-3 text-amber-50">{t.arcNote}</p>
      </Panel>
      <div className="flex flex-col items-center gap-3 pt-3 text-center">
        <p className="text-xs text-white/45">{t.title} · Numatik</p>
        <a className="rounded-xl border border-cyan-200/20 bg-cyan-300/[.06] px-4 py-2 text-sm text-cyan-100" href="/sma/buku-animasi/integral-fungsi">{t.back}</a>
      </div>
    </main>
  </div>;
};

export default SmaPenerapanIntegralVolumeBendaPutarPage;

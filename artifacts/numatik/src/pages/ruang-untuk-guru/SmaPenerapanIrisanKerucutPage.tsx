import { useState } from "react";
import { BlockMath, InlineMath } from "react-katex";
import { Lightbulb, Sparkles } from "lucide-react";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";

type ConicKey = "circle" | "parabola" | "ellipse" | "hyperbola";
type Step = { text: string; math: string };
type Example = {
  difficulty: string;
  context: string;
  question: string;
  given: string;
  steps: Step[];
  conclusion: string;
  answer: string;
};
type Lesson = {
  title: string;
  summary: string;
  applications: string[];
  examples: Example[];
};
type VisualCopy = {
  title: string;
  description: string;
  ariaLabel: string;
  sliderLabel: string;
};
type Copy = {
  title: string;
  badge: string;
  greeting: string;
  intro: string;
  goal: string;
  keyIdeaTitle: string;
  keyIdea: string;
  labTitle: string;
  labIntro: string;
  selectShape: string;
  parameterLabel: string;
  visuals: Record<ConicKey, VisualCopy>;
  lessonTitle: string;
  problem: string;
  givenLabel: string;
  solution: string;
  conclusion: string;
  difficulty: string[];
  lessons: Lesson[];
  tipsTitle: string;
  tips: string[];
  closing: string;
  visualFormula: Record<ConicKey, string>;
};

const id: Copy = {
  title: "Penerapan Irisan Kerucut pada Kehidupan Nyata",
  badge: "Buku Animasi Matematika · SMA · Irisan Kerucut",
  greeting: "Matematika ada di sekitar kita!",
  intro: "Lingkaran, parabola, elips, dan hiperbola bukan cuma kurva di buku. Bentuk-bentuk ini membantu kita memahami jangkauan radar, reflektor, orbit, hingga cara menentukan lokasi pemancar. Yuk, hubungkan persamaan dengan benda dan teknologi di dunia nyata!",
  goal: "Setelah belajar, kamu dapat mengenali model irisan kerucut pada situasi nyata, memilih persamaan yang tepat, dan menafsirkan hasil hitung sesuai konteks.",
  keyIdeaTitle: "Gagasan utama",
  keyIdea: "Model yang baik dimulai dari mengenali bentuk dan sifat yang dipakai: jarak tetap untuk lingkaran, sifat fokus parabola, jumlah jarak elips, atau selisih jarak hiperbola. Persamaan membantu kita menghitung ukuran dan posisi.",
  labTitle: "Laboratorium bentuk di dunia nyata",
  labIntro: "Pilih bentuk, lalu gerakkan pengatur. Amati bagaimana ukuran atau posisi pada model berubah. Diagram ini skematis—ukurannya tidak selalu sesuai skala benda sebenarnya.",
  selectShape: "Pilih model",
  parameterLabel: "Ubah parameter model",
  visuals: {
    circle: { title: "Jangkauan radar", description: "Semua titik di tepi jangkauan berjarak sama dari antena. Lingkaran memetakan batas cakupan.", ariaLabel: "Diagram jangkauan radar berbentuk lingkaran dengan antena di pusat dan titik bergerak pada tepinya.", sliderLabel: "Jari-jari jangkauan dalam satuan model" },
    parabola: { title: "Reflektor parabola", description: "Sinar yang datang sejajar sumbu dipantulkan menuju fokus. Sifat ini dimanfaatkan pada antena parabola dan lampu sorot.", ariaLabel: "Penampang reflektor parabola dengan fokus serta beberapa sinar pantul menuju fokus.", sliderLabel: "Jarak fokus dari puncak dalam satuan model" },
    ellipse: { title: "Orbit elips", description: "Untuk model orbit elips, benda pusat berada di salah satu fokus. Titik penanda bergerak pada lintasan dengan jumlah jarak ke kedua fokus tetap.", ariaLabel: "Lintasan elips dengan dua fokus dan titik orbit yang dapat digerakkan.", sliderLabel: "Posisi benda pada orbit dalam derajat" },
    hyperbola: { title: "Menentukan lokasi dengan selisih jarak", description: "Jika selisih jarak suatu sinyal ke dua pemancar diketahui, lokasinya berada pada salah satu cabang hiperbola.", ariaLabel: "Dua cabang hiperbola, dua pemancar pada fokus, dan titik lokasi dengan selisih jarak tetap.", sliderLabel: "Posisi titik pada cabang hiperbola" },
  },
  lessonTitle: "Empat bentuk, banyak kegunaan",
  problem: "Situasi",
  givenLabel: "Informasi",
  solution: "Langkah penyelesaian",
  conclusion: "Makna hasil",
  difficulty: ["Mudah", "Sedang", "Sulit"],
  lessons: [
    {
      title: "Lingkaran: batas jangkauan dan zona aman",
      summary: "Lingkaran adalah kumpulan titik yang berjarak sama dari satu pusat. Sifat ini cocok untuk memetakan jangkauan radar, area penyiraman sprinkler, atau zona aman dengan jarak batas yang seragam.",
      applications: ["Peta cakupan radar atau pemancar", "Area siraman sprinkler", "Zona aman di sekitar fasilitas"],
      examples: [
        { difficulty: "Mudah", context: "Sebuah radar memiliki jangkauan mendatar sejauh 6 kilometer ke segala arah.", question: "Berapa luas wilayah yang terjangkau, jika wilayah dianggap datar?", given: String.raw`r=6\,\mathrm{km}`, steps: [
          { text: "Batas jangkauan berupa lingkaran, jadi luasnya dihitung dengan rumus luas lingkaran.", math: String.raw`A=\pi r^2` },
          { text: "Masukkan jari-jari radar. Gunakan nilai pendekatan pi untuk memperoleh perkiraan luas.", math: String.raw`A=\pi(6)^2=36\pi\approx113{,}1\,\mathrm{km}^2` },
        ], conclusion: "Model lingkaran memperkirakan luas cakupan radar sekitar 113 kilometer persegi, dengan asumsi sinyal mencapai jarak yang sama ke segala arah.", answer: String.raw`A=36\pi\approx113{,}1\,\mathrm{km}^2` },
        { difficulty: "Sedang", context: "Pusat sprinkler taman ditandai pada sebuah peta, dan air menyiram hingga radius 5 meter.", question: "Tuliskan persamaan batas area siraman dan tentukan diameternya.", given: String.raw`C=(3,-2),\quad r=5\,\mathrm{m}`, steps: [
          { text: "Persamaan lingkaran berpusat pada suatu titik menggunakan bentuk baku berikut.", math: String.raw`(x-h)^2+(y-k)^2=r^2` },
          { text: "Substitusikan pusat dan jari-jari sprinkler. Diameter adalah dua kali jari-jari.", math: String.raw`(x-3)^2+(y+2)^2=25,\qquad d=2r=10\,\mathrm{m}` },
        ], conclusion: "Batas siraman dimodelkan oleh lingkaran berdiameter 10 meter.", answer: String.raw`(x-3)^2+(y+2)^2=25,\quad d=10\,\mathrm{m}` },
        { difficulty: "Sulit", context: "Sebuah zona aman memiliki radius 5 kilometer. Posisi pusat dan sebuah drone ditandai pada peta.", question: "Apakah drone berada di dalam zona, tepat di batas, atau di luar?", given: String.raw`C=(2,-1),\quad P=(6,2),\quad r=5\,\mathrm{km}`, steps: [
          { text: "Hitung jarak titik drone ke pusat menggunakan rumus jarak dua titik.", math: String.raw`CP=\sqrt{(6-2)^2+(2-(-1))^2}` },
          { text: "Bandingkan jarak itu dengan radius zona aman.", math: String.raw`CP=\sqrt{16+9}=\sqrt{25}=5\,\mathrm{km}=r` },
        ], conclusion: "Karena jarak drone sama dengan radius, posisinya tepat pada batas zona aman.", answer: String.raw`CP=r=5\,\mathrm{km}` },
      ],
    },
    {
      title: "Parabola: reflektor dan lintasan benda",
      summary: "Parabola memiliki sifat refleksi: sinar sejajar sumbu pantulannya melewati fokus. Bentuk lengkungnya juga memodelkan lintasan benda yang bergerak tanpa hambatan udara, serta dapat mendekati bentuk beberapa lengkungan bangunan.",
      applications: ["Antena parabola dan reflektor lampu", "Lintasan ideal bola atau air mancur", "Perkiraan profil lengkungan tertentu"],
      examples: [
        { difficulty: "Mudah", context: "Penampang antena parabola memiliki lebar 8 meter dan kedalaman 2 meter. Tetapkan puncak sebagai titik asal dan sumbu simetrinya tegak.", question: "Tentukan fokus dan persamaan penampang antena.", given: String.raw`W=8\,\mathrm{m},\quad D=2\,\mathrm{m}`, steps: [
          { text: "Tepi antena berada 4 meter dari sumbu dan 2 meter di atas puncak. Gunakan hubungan titik pada parabola.", math: String.raw`(4)^2=4p(2)\quad\Rightarrow\quad p=2` },
          { text: "Fokus berjarak sebesar parameter fokus dari puncak pada sumbu simetri. Substitusikan nilainya.", math: String.raw`F=(0,2),\qquad x^2=8y` },
        ], conclusion: "Fokus berada 2 meter dari puncak pada sumbu simetri. Dalam model ideal, sinyal yang sejajar sumbu dipantulkan menuju fokus tersebut.", answer: String.raw`F=(0,2),\quad x^2=8y` },
        { difficulty: "Sedang", context: "Profil sebuah gerbang mengikuti persamaan parabola yang ditampilkan. Kedua koordinat diukur dalam meter.", question: "Berapa tinggi lengkungan pada posisi 2 meter dari tengah gerbang?", given: String.raw`y=12-\frac34x^2,\quad x=2\,\mathrm{m}`, steps: [
          { text: "Masukkan jarak mendatar yang diketahui ke model ketinggian.", math: String.raw`y=12-\frac34(2)^2` },
          { text: "Hitung nilai kuadrat dan sederhanakan hasilnya.", math: String.raw`y=12-3=9\,\mathrm{m}` },
        ], conclusion: "Pada jarak 2 meter dari tengah gerbang, lengkungan berada pada ketinggian 9 meter.", answer: String.raw`y=9\,\mathrm{m}` },
        { difficulty: "Sulit", context: "Lintasan bola pada model ideal mengikuti persamaan kuadrat di bawah. Ketinggian dan jarak mendatar menggunakan meter.", question: "Tentukan tinggi maksimum dan jarak mendatar saat bola kembali ke tanah.", given: String.raw`y=-0{,}2x^2+2x`, steps: [
          { text: "Gunakan koordinat mendatar titik puncak, dengan koefisien dari persamaan yang diberikan.", math: String.raw`x_v=-\frac{2}{2(-0{,}2)}=5` },
          { text: "Hitung tinggi pada puncak, lalu tentukan posisi ketika bola menyentuh tanah.", math: String.raw`y(5)=5\,\mathrm{m},\qquad 0=x(-0{,}2x+2)\Rightarrow x=10\,\mathrm{m}` },
        ], conclusion: "Dalam model tanpa hambatan udara, bola mencapai tinggi maksimum 5 meter dan kembali ke tanah 10 meter dari titik awal.", answer: String.raw`y_{\max}=5\,\mathrm{m},\quad x_L=10\,\mathrm{m}` },
      ],
    },
    {
      title: "Elips: orbit dan ruang akustik",
      summary: "Pada elips, jumlah jarak dari setiap titik ke dua fokus selalu tetap. Model ini muncul pada lintasan orbit benda langit dan menjelaskan pemusatan pantulan suara pada ruang berbentuk elips.",
      applications: ["Model orbit planet atau satelit", "Ruang pantul suara berbentuk elips", "Desain denah atau lintasan oval"],
      examples: [
        { difficulty: "Mudah", context: "Sebuah orbit elips memiliki setengah sumbu mayor 5 satuan astronomi dan setengah sumbu minor 4,8 satuan astronomi.", question: "Hitung jarak pusat ke fokus dan jarak terdekat serta terjauh benda dari fokus tersebut.", given: String.raw`a=5\,\mathrm{SA},\quad b=4{,}8\,\mathrm{SA}`, steps: [
          { text: "Pada elips, kuadrat jarak fokus memenuhi c kuadrat sama dengan a kuadrat dikurangi b kuadrat.", math: String.raw`c=\sqrt{a^2-b^2}=\sqrt{25-23{,}04}=1{,}4\,\mathrm{SA}` },
          { text: "Jarak pada ujung sumbu mayor adalah a dikurangi c dan a ditambah c.", math: String.raw`r_{\min}=a-c=3{,}6\,\mathrm{SA},\quad r_{\max}=a+c=6{,}4\,\mathrm{SA}` },
        ], conclusion: "Jika benda pusat berada di salah satu fokus, jarak model ke benda itu berubah dari 3,6 hingga 6,4 satuan astronomi. Gambar orbit di sini tidak dibuat sesuai skala.", answer: String.raw`c=1{,}4\,\mathrm{SA},\quad r_{\min}=3{,}6\,\mathrm{SA},\quad r_{\max}=6{,}4\,\mathrm{SA}` },
        { difficulty: "Sedang", context: "Sebuah ruang pantul ideal memiliki penampang elips dengan setengah sumbu mayor 10 meter dan setengah sumbu minor 6 meter.", question: "Berapa jarak antara dua fokus dan jumlah jarak dari titik di dinding elips ke kedua fokus?", given: String.raw`a=10\,\mathrm{m},\quad b=6\,\mathrm{m}`, steps: [
          { text: "Tentukan c menggunakan hubungan fokus pada elips.", math: String.raw`c=\sqrt{a^2-b^2}=\sqrt{100-36}=8\,\mathrm{m}` },
          { text: "Jarak antar fokus adalah 2c, sedangkan jumlah jarak ke dua fokus adalah 2a.", math: String.raw`F_1F_2=2c=16\,\mathrm{m},\quad PF_1+PF_2=2a=20\,\mathrm{m}` },
        ], conclusion: "Dua fokus berjarak 16 meter, dan jumlah jarak dari titik mana pun pada elips ke keduanya tetap 20 meter. Ini menerangkan sifat pantulan pada model ideal.", answer: String.raw`F_1F_2=16\,\mathrm{m},\quad PF_1+PF_2=20\,\mathrm{m}` },
        { difficulty: "Sulit", context: "Sebuah papan oval pada denah memiliki pusat dan panjang kedua sumbu seperti yang diberikan.", question: "Tuliskan persamaan elips dan tentukan koordinat fokusnya.", given: String.raw`C=(1,2),\quad 2a=12,\quad 2b=8`, steps: [
          { text: "Tentukan setengah sumbu mayor dan minor. Karena sumbu mayor mendatar, letakkan kuadrat setengah sumbu mayor di bawah suku horizontal.", math: String.raw`a=6,\quad b=4,\quad \frac{(x-1)^2}{36}+\frac{(y-2)^2}{16}=1` },
          { text: "Hitung jarak fokus lalu geser dari pusat ke kiri dan kanan.", math: String.raw`c=\sqrt{36-16}=2\sqrt5,\quad F_{1,2}=(1\pm2\sqrt5,\,2)` },
        ], conclusion: "Persamaan tersebut memetakan tepi papan oval; kedua fokus terletak pada garis tengah mendatar.", answer: String.raw`\frac{(x-1)^2}{36}+\frac{(y-2)^2}{16}=1,\quad F_{1,2}=(1\pm2\sqrt5,2)` },
      ],
    },
    {
      title: "Hiperbola: lokasi sinyal dan cermin khusus",
      summary: "Pada hiperbola, nilai mutlak selisih jarak ke dua fokus selalu tetap. Sifat ini digunakan dalam metode penentuan lokasi berbasis selisih waktu atau jarak sinyal; cermin hiperbolik juga digunakan pada rancangan teleskop tertentu.",
      applications: ["Pelokasian sinyal dari dua pemancar", "Profil penampang menara pendingin", "Cermin sekunder pada teleskop tertentu"],
      examples: [
        { difficulty: "Mudah", context: "Dua pemancar berada di sisi berlawanan dari suatu titik pusat. Selisih jarak sinyal dari sebuah lokasi ke kedua pemancar adalah 6 kilometer.", question: "Tentukan persamaan hiperbola lokasi yang mungkin.", given: String.raw`F_1=(-5,0),\quad F_2=(5,0),\quad |PF_1-PF_2|=6\,\mathrm{km}`, steps: [
          { text: "Setengah selisih jarak adalah a, sedangkan jarak pusat ke fokus adalah c.", math: String.raw`2a=6\Rightarrow a=3,\qquad c=5` },
          { text: "Hitung b kuadrat dengan hubungan hiperbola, lalu gunakan sumbu mendatar.", math: String.raw`b^2=c^2-a^2=25-9=16,\quad \frac{x^2}{9}-\frac{y^2}{16}=1` },
        ], conclusion: "Lokasi berada pada salah satu cabang hiperbola ini; informasi tambahan diperlukan untuk memilih cabang atau menentukan satu titik pasti.", answer: String.raw`\frac{x^2}{9}-\frac{y^2}{16}=1` },
        { difficulty: "Sedang", context: "Penampang sederhana sebuah menara pendingin mengikuti model hiperbola di bawah. Koordinat vertikal menunjukkan tinggi dalam meter.", question: "Berapa lebar penampang pada ketinggian 3 meter?", given: String.raw`\frac{x^2}{16}-\frac{y^2}{9}=1,\quad y=3\,\mathrm{m}`, steps: [
          { text: "Substitusikan ketinggian ke model untuk menemukan jarak mendatar dari sumbu tengah.", math: String.raw`\frac{x^2}{16}-1=1\Rightarrow x^2=32\Rightarrow x=4\sqrt2\,\mathrm{m}` },
          { text: "Lebar penuh membentang dari sisi kiri ke kanan, jadi kalikan jarak setengah lebar dengan dua.", math: String.raw`w=2x=8\sqrt2\approx11{,}3\,\mathrm{m}` },
        ], conclusion: "Model memperkirakan lebar sekitar 11,3 meter pada ketinggian tersebut. Bentuk menara sebenarnya adalah permukaan tiga dimensi, bukan kurva datar ini.", answer: String.raw`w=8\sqrt2\approx11{,}3\,\mathrm{m}` },
        { difficulty: "Sulit", context: "Cermin sekunder sebuah teleskop dimodelkan oleh salah satu cabang hiperbola. Ukuran parameternya diberikan di bawah.", question: "Tentukan fokus dan asimtot model cermin tersebut.", given: String.raw`a=3,\quad b=4,\quad \frac{x^2}{a^2}-\frac{y^2}{b^2}=1`, steps: [
          { text: "Hitung jarak pusat ke fokus menggunakan jumlah kuadrat kedua parameter.", math: String.raw`c=\sqrt{a^2+b^2}=\sqrt{9+16}=5` },
          { text: "Untuk sumbu mendatar, fokus berada pada (±c, 0) dan asimtot memiliki gradien ±b per a.", math: String.raw`F_{1,2}=(\pm5,0),\qquad y=\pm\frac43x` },
        ], conclusion: "Fokus dan arah asimtot membantu menentukan geometri optik dalam rancangan ideal; cermin nyata memerlukan parameter desain tambahan.", answer: String.raw`F_{1,2}=(\pm5,0),\quad y=\pm\frac43x` },
      ],
    },
  ],
  tipsTitle: "Tips cepat memilih model",
  tips: [
    "Titik-titik yang berjarak sama dari satu pusat? Coba model lingkaran.",
    "Ada reflektor yang mengumpulkan sinar sejajar ke satu titik? Periksa sifat fokus parabola.",
    "Dua jarak yang jumlahnya tetap? Itu petunjuk kuat untuk elips.",
    "Selisih dua jarak yang tetap? Pertimbangkan hiperbola.",
    "Tulis satuan, titik asal, dan asumsi model sebelum berhitung. Model matematika adalah pendekatan, bukan selalu salinan sempurna benda nyata.",
  ],
  closing: "Keren! Sekarang kamu bisa melihat irisan kerucut sebagai alat untuk membaca dan merancang dunia nyata.",
  visualFormula: {
    circle: String.raw`A=\pi r^2`,
    parabola: String.raw`x^2=4py`,
    ellipse: String.raw`PF_1+PF_2=2a`,
    hyperbola: String.raw`|PF_1-PF_2|=2a`,
  },
};

const en: Copy = {
  title: "Conic Sections in Real Life",
  badge: "Animated Mathematics Book · High School · Conic Sections",
  greeting: "Math is all around us!",
  intro: "Circles, parabolas, ellipses, and hyperbolas are more than curves on a page. They help us understand radar coverage, reflectors, orbits, and even how transmitters can locate a signal. Let’s connect equations to objects and technology in the real world!",
  goal: "By the end, you can recognize conic models in real situations, choose a suitable equation, and interpret the result in context.",
  keyIdeaTitle: "Big idea",
  keyIdea: "A useful model starts by identifying the shape and property involved: constant distance for a circle, the parabola’s focus property, the ellipse’s distance sum, or the hyperbola’s distance difference. Equations help calculate size and position.",
  labTitle: "Real-world shape lab",
  labIntro: "Choose a shape and move its control. Observe how the size or position in the model changes. These diagrams are schematic and may not be drawn to the scale of real objects.",
  selectShape: "Choose a model",
  parameterLabel: "Change the model parameter",
  visuals: {
    circle: { title: "Radar coverage", description: "Every point on the edge is equally far from the antenna. A circle maps the coverage boundary.", ariaLabel: "Circular radar coverage diagram with an antenna at the center and a point moving along the edge.", sliderLabel: "Coverage radius in model units" },
    parabola: { title: "Parabolic reflector", description: "Rays parallel to the axis reflect through the focus. This property is used in satellite dishes and spotlights.", ariaLabel: "Cross-section of a parabolic reflector with its focus and several reflected rays converging at the focus.", sliderLabel: "Focal distance from the vertex in model units" },
    ellipse: { title: "Elliptical orbit", description: "In an elliptical orbit model, the central body is at one focus. The marker moves along a path where the sum of distances to both foci stays constant.", ariaLabel: "Elliptical orbit with two foci and a movable orbital point.", sliderLabel: "Object position on the orbit in degrees" },
    hyperbola: { title: "Locating a signal from a distance difference", description: "If the difference between a signal’s distances to two transmitters is known, its location lies on one branch of a hyperbola.", ariaLabel: "Two hyperbola branches, transmitters at the foci, and a location point with a constant distance difference.", sliderLabel: "Point position on the hyperbola branch" },
  },
  lessonTitle: "Four shapes, many uses",
  problem: "Situation",
  givenLabel: "Information",
  solution: "Solution steps",
  conclusion: "What the result means",
  difficulty: ["Easy", "Medium", "Hard"],
  lessons: [
    { title: "Circle: coverage and safety zones", summary: "A circle is the set of points equally distant from one center. This property models radar coverage, sprinkler areas, or safety zones with a uniform boundary distance.", applications: ["Radar or transmitter coverage maps", "Sprinkler range", "Safety zones around a facility"], examples: [
      { difficulty: "Easy", context: "A radar has a ground range of 6 kilometers in every direction.", question: "What area is covered, assuming flat terrain?", given: String.raw`r=6\,\mathrm{km}`, steps: [{ text: "The coverage boundary is circular, so use the circle area formula.", math: String.raw`A=\pi r^2` }, { text: "Substitute the radius and use an approximation for pi.", math: String.raw`A=\pi(6)^2=36\pi\approx113.1\,\mathrm{km}^2` }], conclusion: "The circular model estimates radar coverage at about 113 square kilometers, assuming the signal reaches equally far in every direction.", answer: String.raw`A=36\pi\approx113.1\,\mathrm{km}^2` },
      { difficulty: "Medium", context: "A garden sprinkler is marked on a map and sprays up to a radius of 5 meters.", question: "Write the equation of its boundary and find its diameter.", given: String.raw`C=(3,-2),\quad r=5\,\mathrm{m}`, steps: [{ text: "A circle with a given center has this standard equation.", math: String.raw`(x-h)^2+(y-k)^2=r^2` }, { text: "Substitute the center and radius. The diameter is twice the radius.", math: String.raw`(x-3)^2+(y+2)^2=25,\qquad d=2r=10\,\mathrm{m}` }], conclusion: "The watering boundary is a circle with a diameter of 10 meters.", answer: String.raw`(x-3)^2+(y+2)^2=25,\quad d=10\,\mathrm{m}` },
      { difficulty: "Hard", context: "A safety zone has a 5-kilometer radius. The center and a drone’s position are marked on a map.", question: "Is the drone inside the zone, on its boundary, or outside?", given: String.raw`C=(2,-1),\quad P=(6,2),\quad r=5\,\mathrm{km}`, steps: [{ text: "Find the distance from the drone to the center using the distance formula.", math: String.raw`CP=\sqrt{(6-2)^2+(2-(-1))^2}` }, { text: "Compare this distance with the safety-zone radius.", math: String.raw`CP=\sqrt{16+9}=\sqrt{25}=5\,\mathrm{km}=r` }], conclusion: "Since the drone’s distance equals the radius, it lies exactly on the safety-zone boundary.", answer: String.raw`CP=r=5\,\mathrm{km}` },
    ] },
    { title: "Parabola: reflectors and trajectories", summary: "A parabola has a reflection property: rays parallel to its axis reflect through the focus. Its curve also models the path of an object moving without air resistance and can approximate some architectural arches.", applications: ["Satellite dishes and lamp reflectors", "Ideal ball or fountain trajectories", "Approximate profiles of some arches"], examples: [
      { difficulty: "Easy", context: "A satellite dish cross-section is 8 meters wide and 2 meters deep. Place its vertex at the origin, with a vertical axis of symmetry.", question: "Find the focus and equation of the dish cross-section.", given: String.raw`W=8\,\mathrm{m},\quad D=2\,\mathrm{m}`, steps: [{ text: "The rim is 4 meters from the axis and 2 meters above the vertex. Use the point-on-parabola relationship.", math: String.raw`(4)^2=4p(2)\quad\Rightarrow\quad p=2` }, { text: "The focus is one focal parameter from the vertex along the axis. Substitute that value.", math: String.raw`F=(0,2),\qquad x^2=8y` }], conclusion: "The focus is 2 meters from the vertex along the axis. In an ideal model, signals parallel to the axis reflect toward that focus.", answer: String.raw`F=(0,2),\quad x^2=8y` },
      { difficulty: "Medium", context: "A gateway arch follows the parabola shown below. Both coordinates are measured in meters.", question: "How high is the arch 2 meters from its center?", given: String.raw`y=12-\frac34x^2,\quad x=2\,\mathrm{m}`, steps: [{ text: "Substitute the given horizontal distance into the height model.", math: String.raw`y=12-\frac34(2)^2` }, { text: "Evaluate the square and simplify.", math: String.raw`y=12-3=9\,\mathrm{m}` }], conclusion: "At a horizontal distance of 2 meters from the center, the arch is 9 meters high.", answer: String.raw`y=9\,\mathrm{m}` },
      { difficulty: "Hard", context: "An ideal ball trajectory follows the quadratic equation below. Height and horizontal distance are measured in meters.", question: "Find the maximum height and the horizontal distance when the ball returns to the ground.", given: String.raw`y=-0.2x^2+2x`, steps: [{ text: "Use the horizontal coordinate of the vertex, with coefficients from the given equation.", math: String.raw`x_v=-\frac{2}{2(-0.2)}=5` }, { text: "Find the height at the vertex, then solve for the position where the ball reaches the ground.", math: String.raw`y(5)=5\,\mathrm{m},\qquad 0=x(-0.2x+2)\Rightarrow x=10\,\mathrm{m}` }], conclusion: "Without air resistance, the model gives a maximum height of 5 meters and a landing point 10 meters from the start.", answer: String.raw`y_{\max}=5\,\mathrm{m},\quad x_L=10\,\mathrm{m}` },
    ] },
    { title: "Ellipse: orbits and acoustics", summary: "For an ellipse, the sum of distances from any point to the two foci is constant. This models celestial orbits and explains how sound reflections behave in an ideal elliptical room.", applications: ["Planetary or satellite orbit models", "Elliptical sound-reflection rooms", "Oval layouts and tracks"], examples: [
      { difficulty: "Easy", context: "An elliptical orbit has a semi-major axis of 5 astronomical units and a semi-minor axis of 4.8 astronomical units.", question: "Find the center-to-focus distance and the object’s nearest and farthest distances from that focus.", given: String.raw`a=5\,\mathrm{AU},\quad b=4.8\,\mathrm{AU}`, steps: [{ text: "For an ellipse, the square of the focal distance is a squared minus b squared.", math: String.raw`c=\sqrt{a^2-b^2}=\sqrt{25-23.04}=1.4\,\mathrm{AU}` }, { text: "Distances at the ends of the major axis are a minus c and a plus c.", math: String.raw`r_{\min}=a-c=3.6\,\mathrm{AU},\quad r_{\max}=a+c=6.4\,\mathrm{AU}` }], conclusion: "If the central body is at one focus, the model distance varies from 3.6 to 6.4 AU. The orbit drawing is not to scale.", answer: String.raw`c=1.4\,\mathrm{AU},\quad r_{\min}=3.6\,\mathrm{AU},\quad r_{\max}=6.4\,\mathrm{AU}` },
      { difficulty: "Medium", context: "An ideal sound-reflection room has an elliptical cross-section with semi-major axis 10 meters and semi-minor axis 6 meters.", question: "What is the distance between the foci, and what is the sum of distances from a point on the ellipse to both foci?", given: String.raw`a=10\,\mathrm{m},\quad b=6\,\mathrm{m}`, steps: [{ text: "Find c using the ellipse focus relationship.", math: String.raw`c=\sqrt{a^2-b^2}=\sqrt{100-36}=8\,\mathrm{m}` }, { text: "The foci are 2c apart, while the sum of distances to them is 2a.", math: String.raw`F_1F_2=2c=16\,\mathrm{m},\quad PF_1+PF_2=2a=20\,\mathrm{m}` }], conclusion: "The foci are 16 meters apart, and the sum of distances from any point on the ellipse to them stays 20 meters. This explains the idealized reflection property.", answer: String.raw`F_1F_2=16\,\mathrm{m},\quad PF_1+PF_2=20\,\mathrm{m}` },
      { difficulty: "Hard", context: "An oval sign on a map has a specified center and axis lengths.", question: "Write the ellipse equation and find its foci.", given: String.raw`C=(1,2),\quad 2a=12,\quad 2b=8`, steps: [{ text: "Find the semi-major and semi-minor axes. Since the major axis is horizontal, place its squared length under the horizontal term.", math: String.raw`a=6,\quad b=4,\quad \frac{(x-1)^2}{36}+\frac{(y-2)^2}{16}=1` }, { text: "Find the focal distance and shift left and right from the center.", math: String.raw`c=\sqrt{36-16}=2\sqrt5,\quad F_{1,2}=(1\pm2\sqrt5,\,2)` }], conclusion: "The equation maps the oval sign’s edge; both foci lie along its horizontal centerline.", answer: String.raw`\frac{(x-1)^2}{36}+\frac{(y-2)^2}{16}=1,\quad F_{1,2}=(1\pm2\sqrt5,2)` },
    ] },
    { title: "Hyperbola: signal location and specialized mirrors", summary: "For a hyperbola, the absolute difference in distances to the two foci is constant. This property appears in signal-location methods based on distance or time differences; hyperbolic mirrors are also used in some telescope designs.", applications: ["Signal location from two transmitters", "Cooling-tower cross-section profiles", "Secondary mirrors in some telescopes"], examples: [
      { difficulty: "Easy", context: "Two transmitters lie on opposite sides of a central point. A signal location differs in distance from them by 6 kilometers.", question: "Find the equation of the possible-location hyperbola.", given: String.raw`F_1=(-5,0),\quad F_2=(5,0),\quad |PF_1-PF_2|=6\,\mathrm{km}`, steps: [{ text: "Half the distance difference is the semi-transverse axis, and the center-to-focus distance is the focal distance.", math: String.raw`2a=6\Rightarrow a=3,\qquad c=5` }, { text: "Find the other semi-axis using the hyperbola relationship, then use a horizontal transverse axis.", math: String.raw`b^2=c^2-a^2=25-9=16,\quad \frac{x^2}{9}-\frac{y^2}{16}=1` }], conclusion: "The location lies on one branch of this hyperbola; more information is needed to choose the branch or identify one exact point.", answer: String.raw`\frac{x^2}{9}-\frac{y^2}{16}=1` },
      { difficulty: "Medium", context: "A simplified cooling-tower cross-section follows the hyperbola shown below. The vertical coordinate measures height in meters.", question: "What is the cross-section width at a height of 3 meters?", given: String.raw`\frac{x^2}{16}-\frac{y^2}{9}=1,\quad y=3\,\mathrm{m}`, steps: [{ text: "Substitute the height to find the horizontal distance from the centerline.", math: String.raw`\frac{x^2}{16}-1=1\Rightarrow x^2=32\Rightarrow x=4\sqrt2\,\mathrm{m}` }, { text: "The full width runs from the left side to the right, so double the half-width.", math: String.raw`w=2x=8\sqrt2\approx11.3\,\mathrm{m}` }], conclusion: "The model estimates a width of about 11.3 meters at that height. An actual tower is a three-dimensional surface, not this flat curve.", answer: String.raw`w=8\sqrt2\approx11.3\,\mathrm{m}` },
      { difficulty: "Hard", context: "A secondary telescope mirror is modeled by one branch of a hyperbola. Its parameter values are given below.", question: "Find the foci and asymptotes of the mirror model.", given: String.raw`a=3,\quad b=4,\quad \frac{x^2}{a^2}-\frac{y^2}{b^2}=1`, steps: [{ text: "Find the center-to-focus distance from the sum of the squared parameters.", math: String.raw`c=\sqrt{a^2+b^2}=\sqrt{9+16}=5` }, { text: "For a horizontal transverse axis, the foci lie along that axis and asymptote slopes are the ratio of the semi-axes.", math: String.raw`F_{1,2}=(\pm5,0),\qquad y=\pm\frac43x` }], conclusion: "Foci and asymptote directions help define the geometry in an ideal optical design; real mirrors need additional design parameters.", answer: String.raw`F_{1,2}=(\pm5,0),\quad y=\pm\frac43x` },
    ] },
  ],
  tipsTitle: "Quick tips for choosing a model",
  tips: ["Points equally far from one center? Try a circle.", "A reflector gathers parallel rays at one point? Check the parabola’s focus property.", "A constant sum of two distances? That strongly suggests an ellipse.", "A constant difference of two distances? Consider a hyperbola.", "Write units, origin, and assumptions before calculating. A mathematical model is an approximation, not always a perfect copy of a real object."],
  closing: "Excellent! You can now see conic sections as tools for understanding and designing the real world.",
  visualFormula: { circle: String.raw`A=\pi r^2`, parabola: String.raw`x^2=4py`, ellipse: String.raw`PF_1+PF_2=2a`, hyperbola: String.raw`|PF_1-PF_2|=2a` },
};

const msMY: Copy = {
  title: "Aplikasi Keratan Kon dalam Kehidupan Sebenar",
  badge: "Buku Animasi Matematik · Sekolah Menengah · Keratan Kon",
  greeting: "Matematik ada di sekeliling kita!",
  intro: "Bulatan, parabola, elips dan hiperbola bukan sekadar lengkung dalam buku. Bentuk-bentuk ini membantu kita memahami liputan radar, pemantul, orbit dan cara menentukan lokasi pemancar. Mari hubungkan persamaan dengan objek dan teknologi dalam dunia sebenar!",
  goal: "Selepas belajar, kamu boleh mengenal pasti model keratan kon dalam situasi sebenar, memilih persamaan yang sesuai dan mentafsir hasil pengiraan mengikut konteks.",
  keyIdeaTitle: "Idea utama",
  keyIdea: "Model yang baik bermula dengan mengenal pasti bentuk dan sifat yang digunakan: jarak tetap bagi bulatan, sifat fokus parabola, jumlah jarak elips atau beza jarak hiperbola. Persamaan membantu kita mengira saiz dan kedudukan.",
  labTitle: "Makmal bentuk dalam dunia sebenar",
  labIntro: "Pilih bentuk dan gerakkan pelaras. Perhatikan perubahan saiz atau kedudukan dalam model. Rajah ini bersifat skematik dan tidak semestinya mengikut skala objek sebenar.",
  selectShape: "Pilih model",
  parameterLabel: "Ubah parameter model",
  visuals: {
    circle: { title: "Liputan radar", description: "Semua titik di pinggir liputan berada pada jarak yang sama dari antena. Bulatan memetakan sempadan liputan.", ariaLabel: "Rajah liputan radar berbentuk bulatan dengan antena di pusat dan titik bergerak pada pinggir.", sliderLabel: "Jejari liputan dalam unit model" },
    parabola: { title: "Pemantul parabola", description: "Sinar yang datang selari dengan paksi dipantulkan melalui fokus. Sifat ini digunakan pada piring satelit dan lampu sorot.", ariaLabel: "Keratan rentas pemantul parabola dengan fokus serta beberapa sinar pantulan menuju fokus.", sliderLabel: "Jarak fokus dari puncak dalam unit model" },
    ellipse: { title: "Orbit elips", description: "Dalam model orbit elips, objek pusat berada pada satu fokus. Penanda bergerak pada lintasan yang jumlah jaraknya ke kedua-dua fokus sentiasa tetap.", ariaLabel: "Orbit elips dengan dua fokus dan titik orbit yang boleh digerakkan.", sliderLabel: "Kedudukan objek pada orbit dalam darjah" },
    hyperbola: { title: "Menentukan lokasi melalui beza jarak", description: "Jika beza jarak sesuatu isyarat ke dua pemancar diketahui, lokasinya berada pada salah satu cabang hiperbola.", ariaLabel: "Dua cabang hiperbola, pemancar pada fokus dan titik lokasi dengan beza jarak tetap.", sliderLabel: "Kedudukan titik pada cabang hiperbola" },
  },
  lessonTitle: "Empat bentuk, banyak kegunaan",
  problem: "Situasi",
  givenLabel: "Maklumat",
  solution: "Langkah penyelesaian",
  conclusion: "Maksud hasil",
  difficulty: ["Mudah", "Sederhana", "Sukar"],
  lessons: [
    { title: "Bulatan: liputan dan zon keselamatan", summary: "Bulatan ialah himpunan titik yang sama jarak dari satu pusat. Sifat ini sesuai untuk memetakan liputan radar, kawasan siraman pemercik atau zon keselamatan dengan jarak sempadan yang seragam.", applications: ["Peta liputan radar atau pemancar", "Kawasan siraman pemercik", "Zon keselamatan di sekitar kemudahan"], examples: [
      { difficulty: "Mudah", context: "Sebuah radar mempunyai liputan darat sejauh 6 kilometer ke semua arah.", question: "Berapakah luas kawasan yang diliputi jika kawasan dianggap rata?", given: String.raw`r=6\,\mathrm{km}`, steps: [{ text: "Sempadan liputan berbentuk bulatan, jadi gunakan rumus luas bulatan.", math: String.raw`A=\pi r^2` }, { text: "Gantikan jejari dan gunakan anggaran pi.", math: String.raw`A=\pi(6)^2=36\pi\approx113.1\,\mathrm{km}^2` }], conclusion: "Model bulatan menganggarkan liputan radar sekitar 113 kilometer persegi, dengan andaian isyarat mencapai jarak yang sama ke semua arah.", answer: String.raw`A=36\pi\approx113.1\,\mathrm{km}^2` },
      { difficulty: "Sederhana", context: "Pemercik taman ditandakan pada peta dan menyiram sehingga jejari 5 meter.", question: "Tulis persamaan sempadan kawasan siraman dan cari diameternya.", given: String.raw`C=(3,-2),\quad r=5\,\mathrm{m}`, steps: [{ text: "Bulatan dengan pusat yang diketahui mempunyai persamaan piawai berikut.", math: String.raw`(x-h)^2+(y-k)^2=r^2` }, { text: "Gantikan pusat dan jejari. Diameter ialah dua kali jejari.", math: String.raw`(x-3)^2+(y+2)^2=25,\qquad d=2r=10\,\mathrm{m}` }], conclusion: "Sempadan siraman dimodelkan oleh bulatan berdiameter 10 meter.", answer: String.raw`(x-3)^2+(y+2)^2=25,\quad d=10\,\mathrm{m}` },
      { difficulty: "Sukar", context: "Zon keselamatan mempunyai jejari 5 kilometer. Pusat zon dan kedudukan dron ditandakan pada peta.", question: "Adakah dron berada di dalam zon, pada sempadan atau di luar?", given: String.raw`C=(2,-1),\quad P=(6,2),\quad r=5\,\mathrm{km}`, steps: [{ text: "Cari jarak dron ke pusat menggunakan rumus jarak dua titik.", math: String.raw`CP=\sqrt{(6-2)^2+(2-(-1))^2}` }, { text: "Bandingkan jarak ini dengan jejari zon keselamatan.", math: String.raw`CP=\sqrt{16+9}=\sqrt{25}=5\,\mathrm{km}=r` }], conclusion: "Oleh sebab jarak dron sama dengan jejari, kedudukannya tepat pada sempadan zon keselamatan.", answer: String.raw`CP=r=5\,\mathrm{km}` },
    ] },
    { title: "Parabola: pemantul dan lintasan", summary: "Parabola mempunyai sifat pantulan: sinar selari dengan paksi dipantulkan melalui fokus. Lengkungnya juga memodelkan lintasan objek tanpa rintangan udara dan boleh menghampiri bentuk sesetengah gerbang.", applications: ["Piring satelit dan pemantul lampu", "Lintasan ideal bola atau air pancut", "Anggaran profil sesetengah gerbang"], examples: [
      { difficulty: "Mudah", context: "Keratan rentas piring satelit selebar 8 meter dan sedalam 2 meter. Tetapkan puncaknya sebagai titik asal dan paksi simetri tegak.", question: "Cari fokus dan persamaan keratan rentas piring.", given: String.raw`W=8\,\mathrm{m},\quad D=2\,\mathrm{m}`, steps: [{ text: "Tepi piring berada 4 meter dari paksi dan 2 meter di atas puncak. Gunakan hubungan titik pada parabola.", math: String.raw`(4)^2=4p(2)\quad\Rightarrow\quad p=2` }, { text: "Fokus berada sejauh parameter fokus dari puncak pada paksi simetri. Gantikan nilainya.", math: String.raw`F=(0,2),\qquad x^2=8y` }], conclusion: "Fokus berada 2 meter dari puncak pada paksi simetri. Dalam model ideal, isyarat yang selari dengan paksi dipantulkan ke fokus itu.", answer: String.raw`F=(0,2),\quad x^2=8y` },
      { difficulty: "Sederhana", context: "Profil gerbang mengikuti persamaan parabola yang ditunjukkan di bawah. Kedua-dua koordinat diukur dalam meter.", question: "Berapakah tinggi gerbang pada kedudukan 2 meter dari tengahnya?", given: String.raw`y=12-\frac34x^2,\quad x=2\,\mathrm{m}`, steps: [{ text: "Gantikan jarak mengufuk yang diketahui ke dalam model ketinggian.", math: String.raw`y=12-\frac34(2)^2` }, { text: "Kira kuasa dua dan ringkaskan.", math: String.raw`y=12-3=9\,\mathrm{m}` }], conclusion: "Pada jarak mengufuk 2 meter dari tengah, gerbang berada pada ketinggian 9 meter.", answer: String.raw`y=9\,\mathrm{m}` },
      { difficulty: "Sukar", context: "Lintasan ideal sebiji bola mengikuti persamaan kuadratik di bawah. Tinggi dan jarak mengufuk dalam meter.", question: "Cari tinggi maksimum dan jarak mengufuk apabila bola kembali ke tanah.", given: String.raw`y=-0.2x^2+2x`, steps: [{ text: "Gunakan koordinat mengufuk titik puncak dengan pekali daripada persamaan yang diberi.", math: String.raw`x_v=-\frac{2}{2(-0.2)}=5` }, { text: "Cari ketinggian di puncak, kemudian tentukan kedudukan apabila bola menyentuh tanah.", math: String.raw`y(5)=5\,\mathrm{m},\qquad 0=x(-0.2x+2)\Rightarrow x=10\,\mathrm{m}` }], conclusion: "Tanpa rintangan udara, model memberikan tinggi maksimum 5 meter dan titik pendaratan 10 meter dari tempat mula.", answer: String.raw`y_{\max}=5\,\mathrm{m},\quad x_L=10\,\mathrm{m}` },
    ] },
    { title: "Elips: orbit dan akustik", summary: "Bagi elips, jumlah jarak dari mana-mana titik ke dua fokus sentiasa tetap. Model ini menerangkan orbit objek langit serta pantulan bunyi dalam ruang elips yang ideal.", applications: ["Model orbit planet atau satelit", "Ruang pantulan bunyi berbentuk elips", "Pelan dan trek bujur"], examples: [
      { difficulty: "Mudah", context: "Orbit elips mempunyai separuh paksi major 5 unit astronomi dan separuh paksi minor 4.8 unit astronomi.", question: "Cari jarak pusat ke fokus serta jarak paling dekat dan paling jauh objek dari fokus tersebut.", given: String.raw`a=5\,\mathrm{AU},\quad b=4.8\,\mathrm{AU}`, steps: [{ text: "Bagi elips, kuasa dua jarak fokus ialah a kuasa dua tolak b kuasa dua.", math: String.raw`c=\sqrt{a^2-b^2}=\sqrt{25-23.04}=1.4\,\mathrm{AU}` }, { text: "Jarak pada hujung paksi major ialah a tolak c dan a tambah c.", math: String.raw`r_{\min}=a-c=3.6\,\mathrm{AU},\quad r_{\max}=a+c=6.4\,\mathrm{AU}` }], conclusion: "Jika objek pusat berada pada satu fokus, jarak model berubah antara 3.6 hingga 6.4 AU. Lukisan orbit tidak mengikut skala.", answer: String.raw`c=1.4\,\mathrm{AU},\quad r_{\min}=3.6\,\mathrm{AU},\quad r_{\max}=6.4\,\mathrm{AU}` },
      { difficulty: "Sederhana", context: "Ruang pantulan bunyi ideal mempunyai keratan rentas elips dengan separuh paksi major 10 meter dan separuh paksi minor 6 meter.", question: "Berapakah jarak antara fokus dan jumlah jarak dari satu titik pada elips ke kedua-dua fokus?", given: String.raw`a=10\,\mathrm{m},\quad b=6\,\mathrm{m}`, steps: [{ text: "Cari c menggunakan hubungan fokus elips.", math: String.raw`c=\sqrt{a^2-b^2}=\sqrt{100-36}=8\,\mathrm{m}` }, { text: "Jarak antara fokus ialah 2c, manakala jumlah jarak ke fokus ialah 2a.", math: String.raw`F_1F_2=2c=16\,\mathrm{m},\quad PF_1+PF_2=2a=20\,\mathrm{m}` }], conclusion: "Dua fokus berjarak 16 meter dan jumlah jarak dari mana-mana titik elips kepada kedua-duanya kekal 20 meter. Ini menerangkan sifat pantulan ideal.", answer: String.raw`F_1F_2=16\,\mathrm{m},\quad PF_1+PF_2=20\,\mathrm{m}` },
      { difficulty: "Sukar", context: "Papan bujur pada peta mempunyai pusat dan panjang kedua-dua paksi seperti yang diberikan.", question: "Tulis persamaan elips dan cari koordinat fokusnya.", given: String.raw`C=(1,2),\quad 2a=12,\quad 2b=8`, steps: [{ text: "Cari separuh paksi major dan minor. Oleh sebab paksi major mengufuk, letakkan kuasa dua separuh paksi major di bawah sebutan mengufuk.", math: String.raw`a=6,\quad b=4,\quad \frac{(x-1)^2}{36}+\frac{(y-2)^2}{16}=1` }, { text: "Cari jarak fokus dan anjak ke kiri dan kanan dari pusat.", math: String.raw`c=\sqrt{36-16}=2\sqrt5,\quad F_{1,2}=(1\pm2\sqrt5,\,2)` }], conclusion: "Persamaan memetakan pinggir papan bujur; kedua-dua fokus terletak pada garis tengah mengufuk.", answer: String.raw`\frac{(x-1)^2}{36}+\frac{(y-2)^2}{16}=1,\quad F_{1,2}=(1\pm2\sqrt5,2)` },
    ] },
    { title: "Hiperbola: lokasi isyarat dan pemantul khusus", summary: "Pada hiperbola, nilai mutlak beza jarak ke dua fokus sentiasa tetap. Sifat ini digunakan dalam kaedah lokasi isyarat berdasarkan beza jarak atau masa; cermin hiperbola juga digunakan dalam reka bentuk teleskop tertentu.", applications: ["Lokasi isyarat daripada dua pemancar", "Profil keratan rentas menara penyejuk", "Cermin sekunder pada teleskop tertentu"], examples: [
      { difficulty: "Mudah", context: "Dua pemancar berada pada sisi bertentangan satu titik pusat. Beza jarak isyarat dari satu lokasi ke kedua-dua pemancar ialah 6 kilometer.", question: "Cari persamaan hiperbola bagi lokasi yang mungkin.", given: String.raw`F_1=(-5,0),\quad F_2=(5,0),\quad |PF_1-PF_2|=6\,\mathrm{km}`, steps: [{ text: "Separuh beza jarak ialah separuh paksi transversal, manakala jarak pusat ke fokus ialah jarak fokus.", math: String.raw`2a=6\Rightarrow a=3,\qquad c=5` }, { text: "Cari separuh paksi yang satu lagi melalui hubungan hiperbola, kemudian gunakan paksi transversal mengufuk.", math: String.raw`b^2=c^2-a^2=25-9=16,\quad \frac{x^2}{9}-\frac{y^2}{16}=1` }], conclusion: "Lokasi berada pada salah satu cabang hiperbola ini; maklumat tambahan diperlukan untuk memilih cabang atau mencari satu titik tepat.", answer: String.raw`\frac{x^2}{9}-\frac{y^2}{16}=1` },
      { difficulty: "Sederhana", context: "Keratan rentas ringkas menara penyejuk mengikuti model hiperbola di bawah. Koordinat menegak mewakili tinggi dalam meter.", question: "Berapakah lebar keratan rentas pada ketinggian 3 meter?", given: String.raw`\frac{x^2}{16}-\frac{y^2}{9}=1,\quad y=3\,\mathrm{m}`, steps: [{ text: "Gantikan ketinggian ke dalam model untuk mencari jarak mengufuk dari garis tengah.", math: String.raw`\frac{x^2}{16}-1=1\Rightarrow x^2=32\Rightarrow x=4\sqrt2\,\mathrm{m}` }, { text: "Lebar penuh merentang dari kiri ke kanan, jadi gandakan separuh lebarnya.", math: String.raw`w=2x=8\sqrt2\approx11.3\,\mathrm{m}` }], conclusion: "Model menganggarkan lebar sekitar 11.3 meter pada ketinggian tersebut. Menara sebenar ialah permukaan tiga dimensi, bukan lengkung rata ini.", answer: String.raw`w=8\sqrt2\approx11.3\,\mathrm{m}` },
      { difficulty: "Sukar", context: "Cermin sekunder teleskop dimodelkan oleh salah satu cabang hiperbola. Nilai parameternya diberikan di bawah.", question: "Cari fokus dan asimptot bagi model cermin tersebut.", given: String.raw`a=3,\quad b=4,\quad \frac{x^2}{a^2}-\frac{y^2}{b^2}=1`, steps: [{ text: "Cari jarak pusat ke fokus menggunakan jumlah kuasa dua parameter sumbu.", math: String.raw`c=\sqrt{a^2+b^2}=\sqrt{9+16}=5` }, { text: "Bagi sumbu transversal mengufuk, fokus terletak pada paksi itu dan kecerunan asimptot ialah nisbah separuh paksi.", math: String.raw`F_{1,2}=(\pm5,0),\qquad y=\pm\frac43x` }], conclusion: "Fokus dan arah asimptot membantu menentukan geometri dalam reka bentuk optik ideal; cermin sebenar memerlukan parameter reka bentuk tambahan.", answer: String.raw`F_{1,2}=(\pm5,0),\quad y=\pm\frac43x` },
    ] },
  ],
  tipsTitle: "Petua pantas memilih model",
  tips: ["Titik yang sama jarak daripada satu pusat? Cuba model bulatan.", "Pemantul mengumpulkan sinar selari pada satu titik? Semak sifat fokus parabola.", "Jumlah dua jarak sentiasa tetap? Itu petunjuk kuat bagi elips.", "Beza dua jarak sentiasa tetap? Pertimbangkan hiperbola.", "Catat unit, titik asal dan andaian sebelum mengira. Model matematik ialah anggaran, bukan semestinya salinan sempurna objek sebenar."],
  closing: "Hebat! Kini kamu boleh melihat keratan kon sebagai alat untuk memahami dan mereka bentuk dunia sebenar.",
  visualFormula: { circle: String.raw`A=\pi r^2`, parabola: String.raw`x^2=4py`, ellipse: String.raw`PF_1+PF_2=2a`, hyperbola: String.raw`|PF_1-PF_2|=2a` },
};

const ja: Copy = {
  title: "円錐曲線の実生活での応用",
  badge: "アニメーション数学 · 高校 · 円錐曲線",
  greeting: "数学は身近なところにある！",
  intro: "円、放物線、楕円、双曲線は教科書の曲線だけではありません。レーダーの範囲、反射器、軌道、送信機による位置特定などを理解するのに役立ちます。方程式と現実の物や技術を結び付けましょう！",
  goal: "学習後は、現実の状況に円錐曲線のモデルを見つけ、適切な方程式を選び、結果を文脈に沿って解釈できます。",
  keyIdeaTitle: "大切な考え方",
  keyIdea: "よいモデルは、使う形と性質を見分けることから始まります。円では一定の距離、放物線では焦点の性質、楕円では距離の和、双曲線では距離の差を使います。方程式から大きさや位置を計算できます。",
  labTitle: "身近な形の実験室",
  labIntro: "形を選び、スライダーを動かしましょう。モデルの大きさや位置がどう変わるか観察します。図は模式図で、実物の縮尺とは異なる場合があります。",
  selectShape: "モデルを選ぶ",
  parameterLabel: "モデルの値を変更",
  visuals: {
    circle: { title: "レーダーの範囲", description: "範囲の端にある点はすべてアンテナから等距離です。円で範囲の境界を表せます。", ariaLabel: "中心にアンテナがあり、円周上を点が動くレーダー範囲の図。", sliderLabel: "モデル単位での範囲の半径" },
    parabola: { title: "放物線反射器", description: "軸に平行に入射した光線は焦点を通るように反射します。この性質はパラボラアンテナやスポットライトに利用されます。", ariaLabel: "焦点と複数の反射光線を示した放物線反射器の断面図。", sliderLabel: "頂点から焦点までの距離" },
    ellipse: { title: "楕円軌道", description: "楕円軌道のモデルでは、中心となる天体は一方の焦点にあります。点を動かすと、二つの焦点までの距離の和が一定の軌道を確認できます。", ariaLabel: "二つの焦点と動かせる軌道上の点を示す楕円軌道。", sliderLabel: "軌道上の位置（度）" },
    hyperbola: { title: "距離差による位置特定", description: "信号源二つまでの距離の差が分かると、その位置は双曲線の一方の枝上にあります。", ariaLabel: "二つの双曲線の枝、焦点にある送信機、一定の距離差をもつ位置の点。", sliderLabel: "双曲線の枝上の位置" },
  },
  lessonTitle: "四つの形と多くの活用例",
  problem: "状況",
  givenLabel: "情報",
  solution: "解き方",
  conclusion: "結果の意味",
  difficulty: ["基本", "標準", "発展"],
  lessons: [
    { title: "円：通信範囲と安全区域", summary: "円は、一つの中心から等距離にある点の集まりです。この性質はレーダー範囲、散水範囲、境界までの距離が一様な安全区域のモデルに使えます。", applications: ["レーダーや送信機の範囲図", "スプリンクラーの散水範囲", "施設周辺の安全区域"], examples: [
      { difficulty: "基本", context: "レーダーは平地で、全方向に6キロメートル届きます。", question: "地面を平面とみなすと、範囲の面積はいくらですか。", given: String.raw`r=6\,\mathrm{km}`, steps: [{ text: "範囲の境界は円なので、円の面積の公式を使います。", math: String.raw`A=\pi r^2` }, { text: "半径を代入し、円周率を近似します。", math: String.raw`A=\pi(6)^2=36\pi\approx113.1\,\mathrm{km}^2` }], conclusion: "信号が全方向に同じ距離だけ届くと仮定すると、範囲は約113平方キロメートルです。", answer: String.raw`A=36\pi\approx113.1\,\mathrm{km}^2` },
      { difficulty: "標準", context: "庭のスプリンクラーは地図上に示され、半径5メートルまで散水します。", question: "散水範囲の境界の式と直径を求めましょう。", given: String.raw`C=(3,-2),\quad r=5\,\mathrm{m}`, steps: [{ text: "中心が定まった円は、次の標準形で表せます。", math: String.raw`(x-h)^2+(y-k)^2=r^2` }, { text: "中心と半径を代入します。直径は半径の2倍です。", math: String.raw`(x-3)^2+(y+2)^2=25,\qquad d=2r=10\,\mathrm{m}` }], conclusion: "散水境界は直径10メートルの円で表されます。", answer: String.raw`(x-3)^2+(y+2)^2=25,\quad d=10\,\mathrm{m}` },
      { difficulty: "発展", context: "安全区域の半径は5キロメートルです。中心とドローンの位置は地図上に示されています。", question: "ドローンは区域内、境界上、区域外のどこにありますか。", given: String.raw`C=(2,-1),\quad P=(6,2),\quad r=5\,\mathrm{km}`, steps: [{ text: "2点間の距離の公式で、ドローンから中心までの距離を求めます。", math: String.raw`CP=\sqrt{(6-2)^2+(2-(-1))^2}` }, { text: "距離を安全区域の半径と比較します。", math: String.raw`CP=\sqrt{16+9}=\sqrt{25}=5\,\mathrm{km}=r` }], conclusion: "ドローンまでの距離は半径と等しいため、安全区域の境界上にあります。", answer: String.raw`CP=r=5\,\mathrm{km}` },
    ] },
    { title: "放物線：反射器と物体の軌道", summary: "放物線には反射の性質があります。軸に平行な光線は反射して焦点を通ります。また、空気抵抗を無視した物体の軌道や、一部のアーチの近似にも使えます。", applications: ["衛星アンテナやランプの反射器", "ボールや噴水の理想的な軌道", "一部のアーチの近似"], examples: [
      { difficulty: "基本", context: "衛星アンテナの断面は幅8メートル、深さ2メートルです。頂点を原点、対称軸を垂直にします。", question: "断面の焦点と方程式を求めましょう。", given: String.raw`W=8\,\mathrm{m},\quad D=2\,\mathrm{m}`, steps: [{ text: "縁は軸から4メートル、頂点から上に2メートルです。放物線上の点の関係を使います。", math: String.raw`(4)^2=4p(2)\quad\Rightarrow\quad p=2` }, { text: "焦点は軸上で頂点から焦点パラメーターだけ離れた点です。", math: String.raw`F=(0,2),\qquad x^2=8y` }], conclusion: "焦点は頂点から軸に沿って2メートルの位置です。理想モデルでは、軸に平行な信号がそこへ反射します。", answer: String.raw`F=(0,2),\quad x^2=8y` },
      { difficulty: "標準", context: "門のアーチは下の放物線の式で表されます。どちらの座標もメートル単位です。", question: "中央から2メートル離れた位置での高さはいくらですか。", given: String.raw`y=12-\frac34x^2,\quad x=2\,\mathrm{m}`, steps: [{ text: "与えられた水平距離を高さのモデルに代入します。", math: String.raw`y=12-\frac34(2)^2` }, { text: "二乗を計算して整理します。", math: String.raw`y=12-3=9\,\mathrm{m}` }], conclusion: "中央から水平に2メートルの位置で、アーチの高さは9メートルです。", answer: String.raw`y=9\,\mathrm{m}` },
      { difficulty: "発展", context: "理想化したボールの軌道は下の二次式に従います。高さと水平距離の単位はメートルです。", question: "最高点の高さと、地面に戻るまでの水平距離を求めましょう。", given: String.raw`y=-0.2x^2+2x`, steps: [{ text: "与えられた式の係数を使い、頂点の水平座標を求めます。", math: String.raw`x_v=-\frac{2}{2(-0.2)}=5` }, { text: "頂点の高さを求め、ボールが地面に達する位置を計算します。", math: String.raw`y(5)=5\,\mathrm{m},\qquad 0=x(-0.2x+2)\Rightarrow x=10\,\mathrm{m}` }], conclusion: "空気抵抗を無視すると、最高点は5メートルで、投げた位置から10メートル先に着地します。", answer: String.raw`y_{\max}=5\,\mathrm{m},\quad x_L=10\,\mathrm{m}` },
    ] },
    { title: "楕円：軌道と音響", summary: "楕円上のどの点でも、二つの焦点までの距離の和は一定です。このモデルは天体の軌道や、理想的な楕円形の部屋での音の反射を説明します。", applications: ["惑星や衛星の軌道モデル", "楕円形の音響空間", "楕円形の配置やトラック"], examples: [
      { difficulty: "基本", context: "楕円軌道の長半径は5天文単位、短半径は4.8天文単位です。", question: "中心から焦点までの距離と、焦点から見た物体の最短・最長距離を求めましょう。", given: String.raw`a=5\,\mathrm{AU},\quad b=4.8\,\mathrm{AU}`, steps: [{ text: "楕円では焦点距離の二乗は a二乗からb二乗を引いた値です。", math: String.raw`c=\sqrt{a^2-b^2}=\sqrt{25-23.04}=1.4\,\mathrm{AU}` }, { text: "長軸の端での距離は a-c と a+c です。", math: String.raw`r_{\min}=a-c=3.6\,\mathrm{AU},\quad r_{\max}=a+c=6.4\,\mathrm{AU}` }], conclusion: "中心天体が一方の焦点にあるとすると、距離は3.6から6.4 AUまで変化します。図は縮尺どおりではありません。", answer: String.raw`c=1.4\,\mathrm{AU},\quad r_{\min}=3.6\,\mathrm{AU},\quad r_{\max}=6.4\,\mathrm{AU}` },
      { difficulty: "標準", context: "理想的な音響室の断面は、長半径10メートル、短半径6メートルの楕円です。", question: "焦点間の距離と、楕円上の点から二つの焦点までの距離の和を求めましょう。", given: String.raw`a=10\,\mathrm{m},\quad b=6\,\mathrm{m}`, steps: [{ text: "楕円の焦点の関係から c を求めます。", math: String.raw`c=\sqrt{a^2-b^2}=\sqrt{100-36}=8\,\mathrm{m}` }, { text: "焦点間の距離は2c、二焦点までの距離の和は2aです。", math: String.raw`F_1F_2=2c=16\,\mathrm{m},\quad PF_1+PF_2=2a=20\,\mathrm{m}` }], conclusion: "焦点間は16メートルで、楕円上の点から二焦点までの距離の和は20メートルです。これは理想モデルの反射特性を説明します。", answer: String.raw`F_1F_2=16\,\mathrm{m},\quad PF_1+PF_2=20\,\mathrm{m}` },
      { difficulty: "発展", context: "地図上の楕円形看板には、中心と二つの軸の長さが定められています。", question: "楕円の方程式と焦点の座標を求めましょう。", given: String.raw`C=(1,2),\quad 2a=12,\quad 2b=8`, steps: [{ text: "長半軸と短半軸を求めます。長軸が水平なので、長半軸の二乗を水平項の分母に置きます。", math: String.raw`a=6,\quad b=4,\quad \frac{(x-1)^2}{36}+\frac{(y-2)^2}{16}=1` }, { text: "焦点距離を求め、中心から左右に移動します。", math: String.raw`c=\sqrt{36-16}=2\sqrt5,\quad F_{1,2}=(1\pm2\sqrt5,\,2)` }], conclusion: "方程式は看板の縁を表し、二つの焦点は水平な中心線上にあります。", answer: String.raw`\frac{(x-1)^2}{36}+\frac{(y-2)^2}{16}=1,\quad F_{1,2}=(1\pm2\sqrt5,2)` },
    ] },
    { title: "双曲線：信号位置と特殊な鏡", summary: "双曲線では、二つの焦点までの距離の差の絶対値が一定です。この性質は距離差や時間差に基づく信号位置特定に現れ、双曲面鏡は一部の望遠鏡にも使われます。", applications: ["二つの送信機による信号位置特定", "冷却塔の断面モデル", "一部の望遠鏡の副鏡"], examples: [
      { difficulty: "基本", context: "二つの送信機は中心点の反対側にあります。ある位置までの信号距離の差は6キロメートルです。", question: "可能な位置を表す双曲線の方程式を求めましょう。", given: String.raw`F_1=(-5,0),\quad F_2=(5,0),\quad |PF_1-PF_2|=6\,\mathrm{km}`, steps: [{ text: "距離差の半分が横半軸、中心から焦点までの距離が焦点距離です。", math: String.raw`2a=6\Rightarrow a=3,\qquad c=5` }, { text: "双曲線の関係からもう一方の半軸を求め、横軸方向の形にします。", math: String.raw`b^2=c^2-a^2=25-9=16,\quad \frac{x^2}{9}-\frac{y^2}{16}=1` }], conclusion: "位置はこの双曲線の一方の枝上にあります。枝や一点を特定するには追加情報が必要です。", answer: String.raw`\frac{x^2}{9}-\frac{y^2}{16}=1` },
      { difficulty: "標準", context: "冷却塔の簡略断面は、下の双曲線モデルに従います。垂直座標は高さをメートルで表します。", question: "高さ3メートルでの断面の幅を求めましょう。", given: String.raw`\frac{x^2}{16}-\frac{y^2}{9}=1,\quad y=3\,\mathrm{m}`, steps: [{ text: "高さを代入し、中心線から端までの水平距離を求めます。", math: String.raw`\frac{x^2}{16}-1=1\Rightarrow x^2=32\Rightarrow x=4\sqrt2\,\mathrm{m}` }, { text: "幅全体は左右に広がるため、半分の幅を2倍します。", math: String.raw`w=2x=8\sqrt2\approx11.3\,\mathrm{m}` }], conclusion: "この高さでの幅は約11.3メートルです。実際の塔は三次元の曲面であり、この平面曲線そのものではありません。", answer: String.raw`w=8\sqrt2\approx11.3\,\mathrm{m}` },
      { difficulty: "発展", context: "望遠鏡の副鏡は双曲線の一方の枝でモデル化されます。パラメーターは下に示されています。", question: "焦点と漸近線を求めましょう。", given: String.raw`a=3,\quad b=4,\quad \frac{x^2}{a^2}-\frac{y^2}{b^2}=1`, steps: [{ text: "二つの軸パラメーターの二乗和から焦点距離を求めます。", math: String.raw`c=\sqrt{a^2+b^2}=\sqrt{9+16}=5` }, { text: "横軸方向では焦点がその軸上にあり、漸近線の傾きは半軸の比です。", math: String.raw`F_{1,2}=(\pm5,0),\qquad y=\pm\frac43x` }], conclusion: "焦点と漸近線の方向は理想的な光学設計の形状を定める助けになります。実際の鏡には追加の設計値が必要です。", answer: String.raw`F_{1,2}=(\pm5,0),\quad y=\pm\frac43x` },
    ] },
  ],
  tipsTitle: "モデル選びのヒント",
  tips: ["一つの中心から等距離の点？円を考えましょう。", "平行な光線を一点に集める反射器？放物線の焦点の性質を確認しましょう。", "二つの距離の和が一定？楕円の可能性が高いです。", "二つの距離の差が一定？双曲線を考えましょう。", "計算前に単位、原点、仮定を書きましょう。数学モデルは近似であり、実物の完全な複製とは限りません。"],
  closing: "すばらしい！円錐曲線を現実の世界を理解し、設計するための道具として見られるようになりました。",
  visualFormula: { circle: String.raw`A=\pi r^2`, parabola: String.raw`x^2=4py`, ellipse: String.raw`PF_1+PF_2=2a`, hyperbola: String.raw`|PF_1-PF_2|=2a` },
};

const zhCN: Copy = {
  title: "圆锥曲线在现实生活中的应用",
  badge: "动画数学教材 · 高中 · 圆锥曲线",
  greeting: "数学就在我们身边！",
  intro: "圆、抛物线、椭圆和双曲线不只是课本上的曲线。它们能帮助我们理解雷达覆盖范围、反射器、轨道，以及如何利用发射器确定信号位置。让我们把方程和现实中的物体与技术联系起来吧！",
  goal: "学习后，你可以识别现实情境中的圆锥曲线模型，选择合适的方程，并结合情境解释计算结果。",
  keyIdeaTitle: "核心想法",
  keyIdea: "建立模型要先判断形状及其性质：圆上的点到圆心距离相等，抛物线利用焦点性质，椭圆利用距离和，双曲线利用距离差。方程可以帮助我们计算大小和位置。",
  labTitle: "现实形状实验室",
  labIntro: "选择一种形状并拖动滑块，观察模型的大小或位置如何变化。图示为示意图，不一定按真实物体的比例绘制。",
  selectShape: "选择模型",
  parameterLabel: "调整模型参数",
  visuals: {
    circle: { title: "雷达覆盖范围", description: "覆盖边界上的点到天线距离相等。可以用圆表示覆盖边界。", ariaLabel: "圆形雷达覆盖示意图，天线位于圆心，圆周上的点可以移动。", sliderLabel: "模型单位的覆盖半径" },
    parabola: { title: "抛物面反射器", description: "平行于对称轴的光线反射后经过焦点。这一性质用于卫星天线和聚光灯。", ariaLabel: "抛物面反射器剖面图，显示焦点以及汇聚到焦点的多条反射光线。", sliderLabel: "顶点到焦点的模型距离" },
    ellipse: { title: "椭圆轨道", description: "在椭圆轨道模型中，中心天体位于一个焦点。标记沿轨道移动时，到两个焦点的距离和保持不变。", ariaLabel: "显示两个焦点和可移动轨道点的椭圆轨道。", sliderLabel: "物体在轨道上的位置（度）" },
    hyperbola: { title: "利用距离差确定位置", description: "如果已知某信号位置到两个发射器的距离差，该位置就在双曲线的一支上。", ariaLabel: "双曲线的两支、位于焦点的两个发射器，以及距离差固定的位置点。", sliderLabel: "双曲线分支上的点位置" },
  },
  lessonTitle: "四种曲线，多种用途",
  problem: "情境",
  givenLabel: "已知信息",
  solution: "解题步骤",
  conclusion: "结果的含义",
  difficulty: ["简单", "中等", "困难"],
  lessons: [
    { title: "圆：覆盖范围与安全区域", summary: "圆是到一个定点距离相等的点的集合。这一性质适合表示雷达覆盖范围、洒水区域，或边界距离均匀的安全区域。", applications: ["雷达或发射器覆盖图", "喷灌范围", "设施周边的安全区域"], examples: [
      { difficulty: "简单", context: "雷达在平地上向各个方向的探测距离都是6千米。", question: "假设地面是平面，覆盖面积是多少？", given: String.raw`r=6\,\mathrm{km}`, steps: [{ text: "覆盖边界是圆形，因此使用圆面积公式。", math: String.raw`A=\pi r^2` }, { text: "代入半径，并用圆周率的近似值计算。", math: String.raw`A=\pi(6)^2=36\pi\approx113.1\,\mathrm{km}^2` }], conclusion: "假设信号向各个方向传播距离相同，圆形模型估算覆盖面积约为113平方千米。", answer: String.raw`A=36\pi\approx113.1\,\mathrm{km}^2` },
      { difficulty: "中等", context: "花园喷灌器在地图上标出了中心，喷水半径为5米。", question: "写出喷水边界的方程，并求直径。", given: String.raw`C=(3,-2),\quad r=5\,\mathrm{m}`, steps: [{ text: "已知圆心的圆可以用下面的标准方程表示。", math: String.raw`(x-h)^2+(y-k)^2=r^2` }, { text: "代入圆心和半径。直径是半径的两倍。", math: String.raw`(x-3)^2+(y+2)^2=25,\qquad d=2r=10\,\mathrm{m}` }], conclusion: "喷水边界可表示为直径10米的圆。", answer: String.raw`(x-3)^2+(y+2)^2=25,\quad d=10\,\mathrm{m}` },
      { difficulty: "困难", context: "安全区域的半径为5千米，区域中心和无人机位置已在地图上标出。", question: "无人机在区域内、边界上，还是区域外？", given: String.raw`C=(2,-1),\quad P=(6,2),\quad r=5\,\mathrm{km}`, steps: [{ text: "用两点间距离公式计算无人机到中心的距离。", math: String.raw`CP=\sqrt{(6-2)^2+(2-(-1))^2}` }, { text: "将距离与安全区域半径比较。", math: String.raw`CP=\sqrt{16+9}=\sqrt{25}=5\,\mathrm{km}=r` }], conclusion: "无人机到中心的距离等于半径，因此恰好位于安全区域边界上。", answer: String.raw`CP=r=5\,\mathrm{km}` },
    ] },
    { title: "抛物线：反射器与运动轨迹", summary: "抛物线具有反射性质：平行于对称轴的光线反射后经过焦点。它也可描述忽略空气阻力时物体的运动轨迹，并近似表示一些建筑拱形。", applications: ["卫星天线和灯具反射器", "球或喷泉的理想轨迹", "某些拱形的近似轮廓"], examples: [
      { difficulty: "简单", context: "卫星天线剖面宽8米、深2米。设顶点为原点，对称轴竖直。", question: "求天线剖面的焦点和方程。", given: String.raw`W=8\,\mathrm{m},\quad D=2\,\mathrm{m}`, steps: [{ text: "边缘距对称轴4米，且比顶点高2米。使用抛物线上点的关系。", math: String.raw`(4)^2=4p(2)\quad\Rightarrow\quad p=2` }, { text: "焦点沿对称轴距顶点一个焦参数。", math: String.raw`F=(0,2),\qquad x^2=8y` }], conclusion: "焦点在顶点沿对称轴2米处。理想情况下，平行于轴的信号反射后汇聚到该焦点。", answer: String.raw`F=(0,2),\quad x^2=8y` },
      { difficulty: "中等", context: "拱门轮廓符合下方的抛物线方程，两个坐标都以米为单位。", question: "在距拱门中心2米处，拱门有多高？", given: String.raw`y=12-\frac34x^2,\quad x=2\,\mathrm{m}`, steps: [{ text: "将已知的水平距离代入高度模型。", math: String.raw`y=12-\frac34(2)^2` }, { text: "计算平方并化简。", math: String.raw`y=12-3=9\,\mathrm{m}` }], conclusion: "在距离中心水平2米的位置，拱门高度为9米。", answer: String.raw`y=9\,\mathrm{m}` },
      { difficulty: "困难", context: "理想球体轨迹符合下方的二次方程，高度和水平距离以米为单位。", question: "求最高点高度，以及球落回地面时的水平距离。", given: String.raw`y=-0.2x^2+2x`, steps: [{ text: "利用已知方程的系数求顶点的水平坐标。", math: String.raw`x_v=-\frac{2}{2(-0.2)}=5` }, { text: "计算顶点高度，再求球到达地面的位置。", math: String.raw`y(5)=5\,\mathrm{m},\qquad 0=x(-0.2x+2)\Rightarrow x=10\,\mathrm{m}` }], conclusion: "忽略空气阻力时，球的最高点为5米，落地点距起点10米。", answer: String.raw`y_{\max}=5\,\mathrm{m},\quad x_L=10\,\mathrm{m}` },
    ] },
    { title: "椭圆：轨道与声学空间", summary: "椭圆上任一点到两个焦点的距离和不变。该模型可用于天体轨道，也能解释理想椭圆形房间中的声音反射。", applications: ["行星或卫星轨道模型", "椭圆形声音反射空间", "椭圆布局和跑道"], examples: [
      { difficulty: "简单", context: "一个椭圆轨道的半长轴为5天文单位，半短轴为4.8天文单位。", question: "求中心到焦点的距离，以及物体到该焦点的最近和最远距离。", given: String.raw`a=5\,\mathrm{AU},\quad b=4.8\,\mathrm{AU}`, steps: [{ text: "椭圆焦距满足 c 的平方等于 a 的平方减 b 的平方。", math: String.raw`c=\sqrt{a^2-b^2}=\sqrt{25-23.04}=1.4\,\mathrm{AU}` }, { text: "长轴两端的距离分别为 a 减 c 和 a 加 c。", math: String.raw`r_{\min}=a-c=3.6\,\mathrm{AU},\quad r_{\max}=a+c=6.4\,\mathrm{AU}` }], conclusion: "若中心天体位于一个焦点，模型距离在3.6至6.4 AU之间变化。轨道示意图不按比例绘制。", answer: String.raw`c=1.4\,\mathrm{AU},\quad r_{\min}=3.6\,\mathrm{AU},\quad r_{\max}=6.4\,\mathrm{AU}` },
      { difficulty: "中等", context: "理想声学空间的椭圆截面半长轴为10米，半短轴为6米。", question: "求两焦点间距，以及椭圆上一点到两焦点距离之和。", given: String.raw`a=10\,\mathrm{m},\quad b=6\,\mathrm{m}`, steps: [{ text: "利用椭圆焦点关系求 c。", math: String.raw`c=\sqrt{a^2-b^2}=\sqrt{100-36}=8\,\mathrm{m}` }, { text: "焦点间距为 2c，到两焦点距离之和为 2a。", math: String.raw`F_1F_2=2c=16\,\mathrm{m},\quad PF_1+PF_2=2a=20\,\mathrm{m}` }], conclusion: "两焦点相距16米，椭圆上任一点到两焦点的距离和恒为20米。这解释了理想模型中的反射性质。", answer: String.raw`F_1F_2=16\,\mathrm{m},\quad PF_1+PF_2=20\,\mathrm{m}` },
      { difficulty: "困难", context: "地图上的椭圆形标牌给出了中心和两条轴的长度。", question: "写出椭圆方程并求焦点坐标。", given: String.raw`C=(1,2),\quad 2a=12,\quad 2b=8`, steps: [{ text: "求长半轴和短半轴。长轴水平，因此将长半轴的平方放在水平项的分母。", math: String.raw`a=6,\quad b=4,\quad \frac{(x-1)^2}{36}+\frac{(y-2)^2}{16}=1` }, { text: "求焦距，并从中心向左右平移。", math: String.raw`c=\sqrt{36-16}=2\sqrt5,\quad F_{1,2}=(1\pm2\sqrt5,\,2)` }], conclusion: "方程表示椭圆形标牌的边缘，两个焦点位于水平中心线上。", answer: String.raw`\frac{(x-1)^2}{36}+\frac{(y-2)^2}{16}=1,\quad F_{1,2}=(1\pm2\sqrt5,2)` },
    ] },
    { title: "双曲线：信号定位与特殊反射镜", summary: "双曲线上任一点到两个焦点的距离差的绝对值不变。根据距离差或时间差定位信号会用到这一性质；某些望远镜设计也会用到双曲面镜。", applications: ["由两个发射器定位信号", "冷却塔截面轮廓", "某些望远镜的副镜"], examples: [
      { difficulty: "简单", context: "两个发射器位于中心点的两侧。某信号位置到它们的距离差为6千米。", question: "求可能位置对应的双曲线方程。", given: String.raw`F_1=(-5,0),\quad F_2=(5,0),\quad |PF_1-PF_2|=6\,\mathrm{km}`, steps: [{ text: "距离差的一半是横向半轴，中心到焦点的距离是焦距。", math: String.raw`2a=6\Rightarrow a=3,\qquad c=5` }, { text: "利用双曲线关系求另一个半轴，并写出横轴方向的形式。", math: String.raw`b^2=c^2-a^2=25-9=16,\quad \frac{x^2}{9}-\frac{y^2}{16}=1` }], conclusion: "位置在双曲线的一支上；还需要更多信息来确定是哪一支或具体位置。", answer: String.raw`\frac{x^2}{9}-\frac{y^2}{16}=1` },
      { difficulty: "中等", context: "简化的冷却塔截面符合下方的双曲线模型。竖直坐标表示以米为单位的高度。", question: "在高度3米处，截面宽度是多少？", given: String.raw`\frac{x^2}{16}-\frac{y^2}{9}=1,\quad y=3\,\mathrm{m}`, steps: [{ text: "代入高度，求中心线到侧边的水平距离。", math: String.raw`\frac{x^2}{16}-1=1\Rightarrow x^2=32\Rightarrow x=4\sqrt2\,\mathrm{m}` }, { text: "完整宽度包括左右两侧，因此将半宽乘以2。", math: String.raw`w=2x=8\sqrt2\approx11.3\,\mathrm{m}` }], conclusion: "模型估算该高度处的宽度约为11.3米。真实冷却塔是三维曲面，不是这条平面曲线。", answer: String.raw`w=8\sqrt2\approx11.3\,\mathrm{m}` },
      { difficulty: "困难", context: "某望远镜的副镜用双曲线的一支建模，参数值见下方。", question: "求焦点和渐近线。", given: String.raw`a=3,\quad b=4,\quad \frac{x^2}{a^2}-\frac{y^2}{b^2}=1`, steps: [{ text: "用两个轴参数的平方和求中心到焦点的距离。", math: String.raw`c=\sqrt{a^2+b^2}=\sqrt{9+16}=5` }, { text: "横轴方向的焦点位于该轴上，渐近线斜率等于半轴之比。", math: String.raw`F_{1,2}=(\pm5,0),\qquad y=\pm\frac43x` }], conclusion: "焦点和渐近线方向有助于确定理想光学设计中的几何形状；实际镜面还需要其他设计参数。", answer: String.raw`F_{1,2}=(\pm5,0),\quad y=\pm\frac43x` },
    ] },
  ],
  tipsTitle: "快速选择模型",
  tips: ["到一个中心距离相等的点？考虑圆。", "反射器把平行光线汇聚到一点？检查抛物线的焦点性质。", "两段距离之和固定？很可能是椭圆。", "两段距离之差固定？考虑双曲线。", "计算前写清单位、原点和假设。数学模型是近似，不一定是现实物体的完美复制。"],
  closing: "太棒了！现在你可以把圆锥曲线当作理解和设计现实世界的工具。",
  visualFormula: { circle: String.raw`A=\pi r^2`, parabola: String.raw`x^2=4py`, ellipse: String.raw`PF_1+PF_2=2a`, hyperbola: String.raw`|PF_1-PF_2|=2a` },
};

const ru: Copy = {
  title: "Применение конических сечений в реальной жизни",
  badge: "Анимированный учебник математики · Старшая школа · Конические сечения",
  greeting: "Математика повсюду!",
  intro: "Окружность, парабола, эллипс и гипербола — не просто кривые из учебника. Они помогают понять зону действия радара, отражатели, орбиты и способы определения положения передатчика. Свяжем уравнения с реальными объектами и технологиями!",
  goal: "После занятия ты сможешь распознавать модели конических сечений в жизненных ситуациях, выбирать подходящее уравнение и объяснять результат с учётом контекста.",
  keyIdeaTitle: "Главная идея",
  keyIdea: "Хорошая модель начинается с выбора формы и её свойства: постоянное расстояние для окружности, свойство фокуса параболы, сумма расстояний для эллипса или разность расстояний для гиперболы. Уравнения помогают вычислить размеры и положение.",
  labTitle: "Лаборатория реальных форм",
  labIntro: "Выбери форму и передвинь ползунок. Посмотри, как меняются размер или положение модели. Схемы условны и могут не соответствовать масштабу реальных объектов.",
  selectShape: "Выбери модель",
  parameterLabel: "Измени параметр модели",
  visuals: {
    circle: { title: "Зона действия радара", description: "Все точки на границе находятся на одинаковом расстоянии от антенны. Окружность показывает границу покрытия.", ariaLabel: "Круговая зона радара: антенна в центре и перемещаемая точка на окружности.", sliderLabel: "Радиус покрытия в условных единицах" },
    parabola: { title: "Параболический отражатель", description: "Лучи, параллельные оси, после отражения проходят через фокус. Это свойство используют спутниковые антенны и прожекторы.", ariaLabel: "Сечение параболического отражателя с фокусом и несколькими отражёнными лучами, сходящимися в фокусе.", sliderLabel: "Расстояние от вершины до фокуса" },
    ellipse: { title: "Эллиптическая орбита", description: "В модели эллиптической орбиты центральное тело находится в одном из фокусов. Точка движется по траектории, где сумма расстояний до двух фокусов постоянна.", ariaLabel: "Эллиптическая орбита с двумя фокусами и перемещаемой точкой.", sliderLabel: "Положение объекта на орбите в градусах" },
    hyperbola: { title: "Определение положения по разности расстояний", description: "Если известна разность расстояний сигнала до двух передатчиков, его положение лежит на одной ветви гиперболы.", ariaLabel: "Две ветви гиперболы, передатчики в фокусах и точка положения с постоянной разностью расстояний.", sliderLabel: "Положение точки на ветви гиперболы" },
  },
  lessonTitle: "Четыре формы — множество применений",
  problem: "Ситуация",
  givenLabel: "Дано",
  solution: "Решение по шагам",
  conclusion: "Смысл результата",
  difficulty: ["Лёгкий", "Средний", "Сложный"],
  lessons: [
    { title: "Окружность: покрытие и безопасные зоны", summary: "Окружность — множество точек на одинаковом расстоянии от одного центра. Это свойство подходит для моделирования зоны радара, полива или безопасной области с равномерным расстоянием до границы.", applications: ["Карты покрытия радара или передатчика", "Зона полива разбрызгивателя", "Безопасная зона вокруг объекта"], examples: [
      { difficulty: "Лёгкий", context: "Радар действует на расстоянии 6 километров во всех направлениях по ровной местности.", question: "Какова площадь покрытия, если считать местность плоской?", given: String.raw`r=6\,\mathrm{km}`, steps: [{ text: "Граница покрытия имеет форму окружности, поэтому используем формулу площади.", math: String.raw`A=\pi r^2` }, { text: "Подставим радиус и приближённое значение пи.", math: String.raw`A=\pi(6)^2=36\pi\approx113{,}1\,\mathrm{km}^2` }], conclusion: "Если сигнал распространяется одинаково далеко во всех направлениях, площадь покрытия составляет примерно 113 квадратных километров.", answer: String.raw`A=36\pi\approx113{,}1\,\mathrm{km}^2` },
      { difficulty: "Средний", context: "Разбрызгиватель в саду отмечен на карте; радиус полива равен 5 метрам.", question: "Запиши уравнение границы полива и найди диаметр.", given: String.raw`C=(3,-2),\quad r=5\,\mathrm{m}`, steps: [{ text: "Окружность с заданным центром можно записать в стандартном виде.", math: String.raw`(x-h)^2+(y-k)^2=r^2` }, { text: "Подставим центр и радиус. Диаметр равен удвоенному радиусу.", math: String.raw`(x-3)^2+(y+2)^2=25,\qquad d=2r=10\,\mathrm{m}` }], conclusion: "Граница полива — окружность диаметром 10 метров.", answer: String.raw`(x-3)^2+(y+2)^2=25,\quad d=10\,\mathrm{m}` },
      { difficulty: "Сложный", context: "Радиус безопасной зоны равен 5 километрам. Центр зоны и положение дрона отмечены на карте.", question: "Дрон внутри зоны, на границе или снаружи?", given: String.raw`C=(2,-1),\quad P=(6,2),\quad r=5\,\mathrm{km}`, steps: [{ text: "Найдём расстояние от дрона до центра по формуле расстояния между точками.", math: String.raw`CP=\sqrt{(6-2)^2+(2-(-1))^2}` }, { text: "Сравним это расстояние с радиусом зоны.", math: String.raw`CP=\sqrt{16+9}=\sqrt{25}=5\,\mathrm{km}=r` }], conclusion: "Расстояние до дрона равно радиусу, значит, он находится точно на границе зоны.", answer: String.raw`CP=r=5\,\mathrm{km}` },
    ] },
    { title: "Парабола: отражатели и траектории", summary: "Парабола обладает отражательным свойством: лучи, параллельные её оси, после отражения проходят через фокус. Она также моделирует движение без сопротивления воздуха и приближённую форму некоторых арок.", applications: ["Спутниковые антенны и отражатели ламп", "Идеальные траектории мяча или фонтана", "Приближённый профиль некоторых арок"], examples: [
      { difficulty: "Лёгкий", context: "Сечение спутниковой антенны имеет ширину 8 метров и глубину 2 метра. Вершина — начало координат, ось симметрии вертикальна.", question: "Найди фокус и уравнение сечения антенны.", given: String.raw`W=8\,\mathrm{m},\quad D=2\,\mathrm{m}`, steps: [{ text: "Край находится на расстоянии 4 метров от оси и на 2 метра выше вершины. Используем соотношение для точки параболы.", math: String.raw`(4)^2=4p(2)\quad\Rightarrow\quad p=2` }, { text: "Фокус отстоит от вершины на фокальный параметр вдоль оси симметрии.", math: String.raw`F=(0,2),\qquad x^2=8y` }], conclusion: "Фокус находится в 2 метрах от вершины на оси симметрии. В идеальной модели параллельные оси сигналы отражаются в эту точку.", answer: String.raw`F=(0,2),\quad x^2=8y` },
      { difficulty: "Средний", context: "Профиль арки соответствует уравнению параболы ниже. Обе координаты измеряются в метрах.", question: "Какова высота арки на расстоянии 2 метров от её центра?", given: String.raw`y=12-\frac34x^2,\quad x=2\,\mathrm{m}`, steps: [{ text: "Подставим заданное горизонтальное расстояние в модель высоты.", math: String.raw`y=12-\frac34(2)^2` }, { text: "Вычислим квадрат и упростим выражение.", math: String.raw`y=12-3=9\,\mathrm{m}` }], conclusion: "На расстоянии 2 метров по горизонтали от центра высота арки равна 9 метрам.", answer: String.raw`y=9\,\mathrm{m}` },
      { difficulty: "Сложный", context: "Идеальная траектория мяча описывается приведённым ниже квадратным уравнением. Высота и горизонтальное расстояние измеряются в метрах.", question: "Найди максимальную высоту и горизонтальное расстояние до места приземления.", given: String.raw`y=-0{,}2x^2+2x`, steps: [{ text: "Используем коэффициенты уравнения, чтобы найти горизонтальную координату вершины.", math: String.raw`x_v=-\frac{2}{2(-0{,}2)}=5` }, { text: "Вычислим высоту в вершине и найдём положение, где мяч касается земли.", math: String.raw`y(5)=5\,\mathrm{m},\qquad 0=x(-0{,}2x+2)\Rightarrow x=10\,\mathrm{m}` }], conclusion: "Без сопротивления воздуха мяч поднимается на 5 метров и приземляется в 10 метрах от точки старта.", answer: String.raw`y_{\max}=5\,\mathrm{m},\quad x_L=10\,\mathrm{m}` },
    ] },
    { title: "Эллипс: орбиты и акустика", summary: "Для любой точки эллипса сумма расстояний до двух фокусов постоянна. Модель описывает орбиты небесных тел и объясняет отражение звука в идеальном эллиптическом помещении.", applications: ["Модели орбит планет и спутников", "Эллиптические акустические помещения", "Овальные площадки и дорожки"], examples: [
      { difficulty: "Лёгкий", context: "Большая и малая полуоси эллиптической орбиты имеют заданные длины.", question: "Найди расстояние от центра до фокуса, а также минимальное и максимальное расстояния тела до этого фокуса.", given: String.raw`a=5\,\mathrm{AU},\quad b=4{,}8\,\mathrm{AU}`, steps: [{ text: "Для эллипса квадрат расстояния до фокуса равен квадрату большой полуоси минус квадрат малой полуоси.", math: String.raw`c=\sqrt{a^2-b^2}=\sqrt{25-23{,}04}=1{,}4\,\mathrm{AU}` }, { text: "На концах большой оси расстояния равны длине полуоси минус фокальное расстояние и их сумме.", math: String.raw`r_{\min}=a-c=3{,}6\,\mathrm{AU},\quad r_{\max}=a+c=6{,}4\,\mathrm{AU}` }], conclusion: "Если центральное тело находится в одном из фокусов, расстояние в модели меняется от 3,6 до 6,4 а.е. Схема орбиты не выполнена в масштабе.", answer: String.raw`c=1{,}4\,\mathrm{AU},\quad r_{\min}=3{,}6\,\mathrm{AU},\quad r_{\max}=6{,}4\,\mathrm{AU}` },
      { difficulty: "Средний", context: "Сечение идеального акустического помещения — эллипс с большой полуосью 10 метров и малой полуосью 6 метров.", question: "Найди расстояние между фокусами и сумму расстояний от точки эллипса до обоих фокусов.", given: String.raw`a=10\,\mathrm{m},\quad b=6\,\mathrm{m}`, steps: [{ text: "Вычислим c по соотношению для фокусов эллипса.", math: String.raw`c=\sqrt{a^2-b^2}=\sqrt{100-36}=8\,\mathrm{m}` }, { text: "Расстояние между фокусами равно 2c, а сумма расстояний до них — 2a.", math: String.raw`F_1F_2=2c=16\,\mathrm{m},\quad PF_1+PF_2=2a=20\,\mathrm{m}` }], conclusion: "Фокусы удалены друг от друга на 16 метров, а сумма расстояний от любой точки эллипса до них равна 20 метрам. Так проявляется идеальное свойство отражения.", answer: String.raw`F_1F_2=16\,\mathrm{m},\quad PF_1+PF_2=20\,\mathrm{m}` },
      { difficulty: "Сложный", context: "Овальная вывеска на плане имеет центр (1, 2), горизонтальную большую ось длиной 12 метров и малую ось длиной 8 метров.", question: "Запиши уравнение эллипса и найди координаты фокусов.", given: String.raw`C=(1,2),\quad 2a=12,\quad 2b=8`, steps: [{ text: "Полуоси равны 6 и 4. Большая ось горизонтальна, поэтому под членом с x стоит a в квадрате.", math: String.raw`a=6,\quad b=4,\quad \frac{(x-1)^2}{36}+\frac{(y-2)^2}{16}=1` }, { text: "Найдём расстояние до фокуса и сместимся от центра влево и вправо.", math: String.raw`c=\sqrt{36-16}=2\sqrt5,\quad F_{1,2}=(1\pm2\sqrt5,\,2)` }], conclusion: "Уравнение задаёт край вывески; оба фокуса лежат на горизонтальной средней линии.", answer: String.raw`\frac{(x-1)^2}{36}+\frac{(y-2)^2}{16}=1,\quad F_{1,2}=(1\pm2\sqrt5,2)` },
    ] },
    { title: "Гипербола: положение сигнала и специальные зеркала", summary: "Для гиперболы модуль разности расстояний до двух фокусов постоянен. Это свойство используют для определения положения сигнала по разности расстояний или времени; гиперболические зеркала применяют и в некоторых телескопах.", applications: ["Определение положения по двум передатчикам", "Профиль сечения градирни", "Вторичные зеркала некоторых телескопов"], examples: [
      { difficulty: "Лёгкий", context: "Два передатчика расположены в точках (-5, 0) и (5, 0). Разность расстояний от сигнала до них равна 6 километрам.", question: "Запиши гиперболу возможных положений.", given: String.raw`F_1=(-5,0),\quad F_2=(5,0),\quad |PF_1-PF_2|=6\,\mathrm{km}`, steps: [{ text: "Половина разности расстояний равна a, а расстояние от центра до фокуса — c.", math: String.raw`2a=6\Rightarrow a=3,\qquad c=5` }, { text: "Найдём b в квадрате по соотношению гиперболы и запишем горизонтальную форму.", math: String.raw`b^2=c^2-a^2=25-9=16,\quad \frac{x^2}{9}-\frac{y^2}{16}=1` }], conclusion: "Положение лежит на одной ветви этой гиперболы; чтобы выбрать ветвь или точку, нужны дополнительные сведения.", answer: String.raw`\frac{x^2}{9}-\frac{y^2}{16}=1` },
      { difficulty: "Средний", context: "Упрощённое сечение градирни подчиняется приведённой ниже модели гиперболы. Вертикальная координата показывает высоту в метрах.", question: "Какова ширина сечения на высоте 3 метра?", given: String.raw`\frac{x^2}{16}-\frac{y^2}{9}=1,\quad y=3\,\mathrm{m}`, steps: [{ text: "Подставим высоту в модель и найдём горизонтальное расстояние от центральной линии.", math: String.raw`\frac{x^2}{16}-1=1\Rightarrow x^2=32\Rightarrow x=4\sqrt2\,\mathrm{m}` }, { text: "Полная ширина включает обе стороны, поэтому удвоим половину ширины.", math: String.raw`w=2x=8\sqrt2\approx11{,}3\,\mathrm{m}` }], conclusion: "Модель оценивает ширину примерно в 11,3 метра на этой высоте. Реальная градирня — трёхмерная поверхность, а не плоская кривая.", answer: String.raw`w=8\sqrt2\approx11{,}3\,\mathrm{m}` },
      { difficulty: "Сложный", context: "Вторичное зеркало телескопа моделируется одной ветвью гиперболы. Значения параметров указаны ниже.", question: "Найди фокусы и асимптоты модели зеркала.", given: String.raw`a=3,\quad b=4,\quad \frac{x^2}{a^2}-\frac{y^2}{b^2}=1`, steps: [{ text: "Найдём расстояние от центра до фокуса по сумме квадратов параметров осей.", math: String.raw`c=\sqrt{a^2+b^2}=\sqrt{9+16}=5` }, { text: "При горизонтальной поперечной оси фокусы лежат на ней, а наклон асимптот равен отношению полуосей.", math: String.raw`F_{1,2}=(\pm5,0),\qquad y=\pm\frac43x` }], conclusion: "Фокусы и направления асимптот помогают задать геометрию в идеальном оптическом проекте; реальному зеркалу нужны дополнительные параметры.", answer: String.raw`F_{1,2}=(\pm5,0),\quad y=\pm\frac43x` },
    ] },
  ],
  tipsTitle: "Как быстро выбрать модель",
  tips: ["Точки на одинаковом расстоянии от одного центра? Попробуй окружность.", "Отражатель собирает параллельные лучи в одной точке? Проверь свойство фокуса параболы.", "Сумма двух расстояний постоянна? Вероятно, это эллипс.", "Разность двух расстояний постоянна? Рассмотри гиперболу.", "Перед вычислениями укажи единицы, начало координат и допущения. Математическая модель — приближение, а не всегда точная копия объекта."],
  closing: "Отлично! Теперь конические сечения помогают тебе понимать и проектировать реальный мир.",
  visualFormula: { circle: String.raw`A=\pi r^2`, parabola: String.raw`x^2=4py`, ellipse: String.raw`PF_1+PF_2=2a`, hyperbola: String.raw`|PF_1-PF_2|=2a` },
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, Copy>;

const shapeOrder: ConicKey[] = ["circle", "parabola", "ellipse", "hyperbola"];
const initialParameter: Record<ConicKey, number> = { circle: 3.5, parabola: 3.2, ellipse: 45, hyperbola: 0.65 };
const rangeSettings: Record<ConicKey, { min: number; max: number; step: number }> = {
  circle: { min: 2, max: 5, step: 0.1 },
  parabola: { min: 2, max: 5, step: 0.1 },
  ellipse: { min: 0, max: 360, step: 1 },
  hyperbola: { min: 0.2, max: 1.2, step: 0.01 },
};

const RealWorldLab = ({ copy, language }: { copy: Copy; language: Language }) => {
  const [shape, setShape] = useState<ConicKey>("circle");
  const [parameter, setParameter] = useState(initialParameter.circle);
  const visual = copy.visuals[shape];
  const width = 640;
  const height = 360;
  const centerX = 320;
  const centerY = 180;
  const scale = 34;
  const xSvg = (x: number) => centerX + x * scale;
  const ySvg = (y: number) => centerY - y * scale;
  const orbitAngle = parameter * Math.PI / 180;
  const ellipseA = 5;
  const ellipseB = 3.2;
  const ellipseC = Math.sqrt(ellipseA ** 2 - ellipseB ** 2);
  const ellipsePoint = { x: ellipseA * Math.cos(orbitAngle), y: ellipseB * Math.sin(orbitAngle) };
  const hyperbolaA = 2;
  const hyperbolaB = 1.4;
  const hyperbolaC = Math.sqrt(hyperbolaA ** 2 + hyperbolaB ** 2);
  const hyperbolaPoint = { x: hyperbolaA * Math.cosh(parameter), y: hyperbolaB * Math.sinh(parameter) };
  const parabolaPath = Array.from({ length: 61 }, (_, index) => {
    const x = -5 + index / 6;
    const y = x ** 2 / (4 * parameter);
    return `${index === 0 ? "M" : "L"}${xSvg(x)},${ySvg(-1 + y)}`;
  }).join(" ");
  const hyperbolaPath = (sign: number) => Array.from({ length: 61 }, (_, index) => {
    const t = -1.2 + index * 0.04;
    return `${index === 0 ? "M" : "L"}${xSvg(sign * hyperbolaA * Math.cosh(t))},${ySvg(hyperbolaB * Math.sinh(t))}`;
  }).join(" ");
  const range = rangeSettings[shape];
  const formatParameter = (value: number, digits = 1) =>
    value.toFixed(digits).replace(".", language === "id" || language === "ru" ? "," : ".");
  const currentFormula = shape === "circle"
    ? String.raw`r=${formatParameter(parameter)},\quad A=\pi r^2`
    : shape === "parabola"
      ? String.raw`x^2=4(${formatParameter(parameter)})(y+1),\quad F=(0,${formatParameter(parameter - 1)})`
      : shape === "ellipse"
        ? String.raw`\theta=${parameter}^\circ,\quad PF_1+PF_2=2a=10`
        : String.raw`|PF_1-PF_2|=2a=4`;

  const chooseShape = (nextShape: ConicKey) => {
    setShape(nextShape);
    setParameter(initialParameter[nextShape]);
  };

  return (
    <section className="overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[linear-gradient(145deg,rgba(8,47,73,.55),rgba(12,18,39,.97))]">
      <header className="border-b border-white/10 px-5 py-5 sm:px-7">
        <h2 className="font-display text-xl font-black text-white sm:text-2xl">{copy.labTitle}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">{copy.labIntro}</p>
      </header>
      <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[1.1fr_.9fr]">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#07101f]/80 p-2">
          <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={visual.ariaLabel} className="h-auto w-full">
            <defs>
              <pattern id="conic-world-grid" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M34 0H0V34" fill="none" stroke="#64748b" strokeOpacity=".22" /></pattern>
              <marker id="conic-world-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="none" stroke="#fbbf24" strokeWidth="1.5" /></marker>
            </defs>
            <rect width={width} height={height} rx="16" fill="url(#conic-world-grid)" />
            <line x1="20" y1={centerY} x2={width - 20} y2={centerY} stroke="#cbd5e1" strokeOpacity=".5" />
            <line x1={centerX} y1="20" x2={centerX} y2={height - 20} stroke="#cbd5e1" strokeOpacity=".5" />
            {shape === "circle" && <>
              <circle cx={centerX} cy={centerY} r={parameter * scale} fill="#22d3ee" fillOpacity=".08" stroke="#67e8f9" strokeWidth="3" />
              <line x1={centerX} y1={centerY} x2={xSvg(parameter)} y2={centerY} stroke="#fbbf24" strokeWidth="2" />
              <circle cx={centerX} cy={centerY} r="7" fill="#fb7185" stroke="white" strokeWidth="2" />
              <circle cx={xSvg(parameter)} cy={centerY} r="8" fill="#fbbf24" stroke="white" strokeWidth="2" />
              <text x={centerX + 9} y={centerY - 12} fill="#fecdd3" fontSize="13">O</text>
              <text x={xSvg(parameter) + 10} y={centerY - 12} fill="#fde68a" fontSize="13">P</text>
              <text x={centerX + parameter * scale / 2 - 5} y={centerY - 10} fill="#fef3c7" fontSize="13">r</text>
            </>}
            {shape === "parabola" && <>
              <path d={parabolaPath} fill="none" stroke="#67e8f9" strokeWidth="4" />
              {[-3.4, 3.4].map((x) => {
                const y = -1 + x ** 2 / (4 * parameter);
                return <g key={x}>
                  <line x1={xSvg(x)} y1={ySvg(y + 1.8)} x2={xSvg(x)} y2={ySvg(y)} stroke="#fbbf24" strokeWidth="2" markerEnd="url(#conic-world-arrow)" />
                  <line x1={xSvg(x)} y1={ySvg(y)} x2={centerX} y2={ySvg(-1 + parameter)} stroke="#fb7185" strokeWidth="2" strokeDasharray="5 4" />
                  <circle cx={xSvg(x)} cy={ySvg(y)} r="5" fill="#fbbf24" />
                </g>;
              })}
              <circle cx={centerX} cy={ySvg(-1)} r="6" fill="#67e8f9" />
              <circle cx={centerX} cy={ySvg(-1 + parameter)} r="7" fill="#fb7185" stroke="white" strokeWidth="2" />
              <text x={centerX + 9} y={ySvg(-1 + parameter) - 9} fill="#fecdd3" fontSize="13">F</text>
              <text x={centerX + 9} y={ySvg(-1) + 17} fill="#a5f3fc" fontSize="13">V</text>
            </>}
            {shape === "ellipse" && <>
              <ellipse cx={centerX} cy={centerY} rx={ellipseA * scale} ry={ellipseB * scale} fill="#a78bfa" fillOpacity=".07" stroke="#c4b5fd" strokeWidth="3" />
              <line x1={xSvg(-ellipseC)} y1={centerY} x2={xSvg(ellipseC)} y2={centerY} stroke="#a78bfa" strokeOpacity=".45" strokeDasharray="5 5" />
              <line x1={xSvg(-ellipseC)} y1={centerY} x2={xSvg(ellipsePoint.x)} y2={ySvg(ellipsePoint.y)} stroke="#fb7185" strokeWidth="2" />
              <line x1={xSvg(ellipseC)} y1={centerY} x2={xSvg(ellipsePoint.x)} y2={ySvg(ellipsePoint.y)} stroke="#fbbf24" strokeWidth="2" />
              <circle cx={xSvg(-ellipseC)} cy={centerY} r="7" fill="#fb7185" stroke="white" strokeWidth="2" />
              <circle cx={xSvg(ellipseC)} cy={centerY} r="7" fill="#fbbf24" stroke="white" strokeWidth="2" />
              <circle cx={xSvg(ellipsePoint.x)} cy={ySvg(ellipsePoint.y)} r="8" fill="#67e8f9" stroke="white" strokeWidth="2" />
              <text x={xSvg(-ellipseC) - 5} y={centerY + 22} fill="#fecdd3" fontSize="12">F₁</text>
              <text x={xSvg(ellipseC) - 5} y={centerY + 22} fill="#fde68a" fontSize="12">F₂</text>
              <text x={xSvg(ellipsePoint.x) + 10} y={ySvg(ellipsePoint.y) - 9} fill="#a5f3fc" fontSize="13">P</text>
            </>}
            {shape === "hyperbola" && <>
              <path d={hyperbolaPath(-1)} fill="none" stroke="#c4b5fd" strokeWidth="3" />
              <path d={hyperbolaPath(1)} fill="none" stroke="#c4b5fd" strokeWidth="3" />
              <line x1={xSvg(-hyperbolaC)} y1={centerY} x2={xSvg(hyperbolaC)} y2={centerY} stroke="#64748b" strokeDasharray="4 5" />
              <line x1={xSvg(-hyperbolaC)} y1={centerY} x2={xSvg(hyperbolaPoint.x)} y2={ySvg(hyperbolaPoint.y)} stroke="#fb7185" strokeWidth="2" />
              <line x1={xSvg(hyperbolaC)} y1={centerY} x2={xSvg(hyperbolaPoint.x)} y2={ySvg(hyperbolaPoint.y)} stroke="#fbbf24" strokeWidth="2" />
              <circle cx={xSvg(-hyperbolaC)} cy={centerY} r="7" fill="#fb7185" stroke="white" strokeWidth="2" />
              <circle cx={xSvg(hyperbolaC)} cy={centerY} r="7" fill="#fbbf24" stroke="white" strokeWidth="2" />
              <circle cx={xSvg(hyperbolaPoint.x)} cy={ySvg(hyperbolaPoint.y)} r="8" fill="#67e8f9" stroke="white" strokeWidth="2" />
              <text x={xSvg(-hyperbolaC) - 7} y={centerY + 22} fill="#fecdd3" fontSize="12">T₁</text>
              <text x={xSvg(hyperbolaC) - 7} y={centerY + 22} fill="#fde68a" fontSize="12">T₂</text>
              <text x={xSvg(hyperbolaPoint.x) + 10} y={ySvg(hyperbolaPoint.y) - 9} fill="#a5f3fc" fontSize="13">P</text>
            </>}
          </svg>
        </div>
        <div className="space-y-4">
          <div className="rounded-2xl border border-cyan-200/15 bg-cyan-300/[.06] p-4">
            <p className="text-xs font-black uppercase tracking-wide text-cyan-100">{visual.title}</p>
            <p className="mt-2 text-sm leading-6 text-slate-200">{visual.description}</p>
          </div>
          <p className="text-xs font-black uppercase tracking-wide text-cyan-100">{copy.selectShape}</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label={copy.selectShape}>
            {shapeOrder.map((item) => (
              <button key={item} type="button" onClick={() => chooseShape(item)} aria-pressed={shape === item} className={`rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${shape === item ? "border-cyan-200/50 bg-cyan-300/20 text-white" : "border-white/10 bg-white/[.04] text-slate-300 hover:bg-white/[.09]"}`}>
                {copy.visuals[item].title}
              </button>
            ))}
          </div>
          <BlockMath math={currentFormula} />
          <p className="text-xs font-black uppercase tracking-wide text-cyan-100">{copy.parameterLabel}</p>
          <label className="block text-xs font-bold leading-5 text-slate-200" htmlFor="conic-world-parameter">{visual.sliderLabel} · <InlineMath math={`${formatParameter(parameter, shape === "ellipse" ? 0 : 1)}`} /></label>
          <input id="conic-world-parameter" type="range" min={range.min} max={range.max} step={range.step} value={parameter} onChange={(event) => setParameter(Number(event.target.value))} className="w-full accent-cyan-400" />
        </div>
      </div>
    </section>
  );
};

const LessonSection = ({ lesson, index, copy }: { lesson: Lesson; index: number; copy: Copy }) => (
  <section id={`conic-application-${index + 1}`} className="space-y-5 scroll-mt-24">
    <header className="rounded-[1.75rem] border border-violet-200/20 bg-[linear-gradient(120deg,rgba(124,58,237,.18),rgba(15,23,42,.8))] p-5 sm:p-7">
      <p className="text-xs font-black uppercase tracking-[.16em] text-violet-200">{copy.lessonTitle} · {index + 1}</p>
      <h3 className="mt-2 font-display text-2xl font-black text-white">{lesson.title}</h3>
      <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-200">{lesson.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">{lesson.applications.map((application) => <span key={application} className="rounded-full border border-cyan-200/20 bg-cyan-300/[.07] px-3 py-1.5 text-xs font-semibold text-cyan-50">{application}</span>)}</div>
    </header>
    <div className="grid gap-4 xl:grid-cols-3">
      {lesson.examples.map((example, exampleIndex) => (
        <article key={example.question} className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/75">
          <div className={`border-b border-white/10 px-4 py-4 ${exampleIndex === 0 ? "bg-emerald-400/[.08]" : exampleIndex === 1 ? "bg-amber-300/[.08]" : "bg-fuchsia-400/[.08]"}`}>
            <p className={`text-[10px] font-black uppercase tracking-[.16em] ${exampleIndex === 0 ? "text-emerald-200" : exampleIndex === 1 ? "text-amber-200" : "text-fuchsia-200"}`}>{example.difficulty}</p>
            <p className="mt-2 text-sm font-bold leading-6 text-white">{copy.problem}: {example.context}</p>
          </div>
          <div className="space-y-4 p-4">
            <p className="text-sm leading-6 text-slate-200">{example.question}</p>
            <div className="rounded-xl border border-cyan-200/15 bg-cyan-300/[.05] p-3">
              <p className="text-[10px] font-black uppercase tracking-wider text-cyan-100">{copy.givenLabel}</p>
              <BlockMath math={example.given} />
            </div>
            <div>
              <p className="mb-2 text-[10px] font-black uppercase tracking-wider text-violet-200">{copy.solution}</p>
              <ol className="space-y-3">
                {example.steps.map((step, stepIndex) => (
                  <li key={`${step.text}-${stepIndex}`} className="rounded-xl border border-violet-200/10 bg-violet-300/[.04] p-3">
                    <p className="text-xs leading-5 text-slate-200"><strong className="mr-1 text-violet-200">{stepIndex + 1}.</strong>{step.text}</p>
                    <BlockMath math={step.math} />
                  </li>
                ))}
              </ol>
            </div>
            <blockquote className="rounded-xl border-l-4 border-emerald-300 bg-emerald-300/[.07] p-3">
              <p className="text-[10px] font-black uppercase tracking-wider text-emerald-200">{copy.conclusion}</p>
              <p className="mt-1 text-xs leading-5 text-emerald-50">{example.conclusion}</p>
              <BlockMath math={example.answer} />
            </blockquote>
          </div>
        </article>
      ))}
    </div>
  </section>
);

const SmaPenerapanIrisanKerucutPage = () => {
  const { language } = useLanguage();
  const copy = pickLang(translations, language);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/irisan-kerucut" />
      <main className="relative z-10 mx-auto w-full max-w-7xl space-y-10 px-4 pb-24 pt-8 sm:px-7 sm:pt-12">
        <header className="relative overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[linear-gradient(125deg,#08243a,#181735_55%,#4b1e48)] px-5 py-8 shadow-2xl sm:px-9 sm:py-11">
          <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border border-cyan-100/10" />
          <div className="relative max-w-5xl">
            <div className="mb-5 inline-flex rounded-full border border-cyan-200/25 bg-cyan-200/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.18em] text-cyan-100">{copy.badge}</div>
            <p className="mb-2 text-sm font-black text-amber-200">{copy.greeting}</p>
            <h1 className="font-display text-4xl font-black leading-tight text-white sm:text-6xl">{copy.title}</h1>
            <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-200 sm:text-base">{copy.intro}</p>
            <div className="mt-5 grid gap-4 md:grid-cols-[1.1fr_.9fr]">
              <div className="rounded-2xl border border-amber-200/20 bg-amber-300/[.07] p-4">
                <p className="text-xs font-black uppercase tracking-wider text-amber-200">{copy.keyIdeaTitle}</p>
                <p className="mt-2 text-sm leading-6 text-amber-50">{copy.keyIdea}</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">{shapeOrder.map((shape) => <div key={shape} className="rounded-xl border border-white/10 bg-slate-950/35 px-3 py-2 text-xs text-slate-200"><InlineMath math={copy.visualFormula[shape]} /></div>)}</div>
              </div>
              <div className="rounded-2xl border border-cyan-200/20 bg-slate-950/35 p-4">
                <p className="mb-2 text-xs font-black uppercase tracking-wider text-cyan-100">{copy.goal}</p>
                <svg viewBox="0 0 360 112" role="img" aria-label={copy.visuals.ellipse.ariaLabel} className="w-full">
                  <ellipse cx="180" cy="56" rx="72" ry="38" fill="#a78bfa" fillOpacity=".08" stroke="#c4b5fd" strokeWidth="3" />
                  <path d="M108 56Q180 56 252 56" fill="none" stroke="#fbbf24" strokeDasharray="4 5" />
                  <circle cx="119" cy="56" r="5" fill="#fb7185" /><circle cx="241" cy="56" r="5" fill="#67e8f9" />
                  <circle cx="180" cy="56" r="5" fill="#fbbf24" />
                  <circle cx="128" cy="33" r="3" fill="#fde68a" /><circle cx="232" cy="79" r="3" fill="#fde68a" />
                </svg>
              </div>
            </div>
          </div>
        </header>

        <RealWorldLab copy={copy} language={language} />

        <section className="space-y-8">
          <h2 className="font-display text-2xl font-black text-white sm:text-3xl">{copy.lessonTitle}</h2>
          {copy.lessons.map((lesson, index) => <LessonSection key={lesson.title} lesson={lesson} index={index} copy={copy} />)}
        </section>

        <section className="rounded-[2rem] border border-amber-200/20 bg-[linear-gradient(120deg,rgba(245,158,11,.09),rgba(244,114,182,.07),rgba(34,211,238,.08))] p-5 sm:p-7">
          <h2 className="flex items-center gap-2 font-display text-xl font-black text-amber-100"><Lightbulb className="h-5 w-5" aria-hidden="true" />{copy.tipsTitle}</h2>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">{copy.tips.map((tip, index) => <li key={tip} className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200"><strong className="mr-2 text-cyan-100">{index + 1}.</strong>{tip}</li>)}</ul>
          <p className="mt-5 flex items-center gap-2 text-sm font-bold text-fuchsia-100"><Sparkles className="h-4 w-4" aria-hidden="true" />{copy.closing}</p>
        </section>
      </main>
    </div>
  );
};

export default SmaPenerapanIrisanKerucutPage;
